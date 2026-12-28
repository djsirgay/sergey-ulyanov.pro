import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const base = new URL('../first-light/', import.meta.url);
const script = file => readFileSync(new URL(file, base), 'utf8');
const streams = runInNewContext(script('streams.js')+'\nwindow.BreathStreams', {window:{}});
const spoken = streams.find(series => series.id==='ucla').lessons;
const recording = {...spoken[0],id:'ucla-0'};
const plan = {id:'quiet-morning',minutes:5,track:2,title:'Quiet morning'};

// Recreate browser tabs against the same persistent storage. Never use a live network.
function device(){
 const state = {shellReady:true, canWrite:true, warnings:0, requests:[]};
 const items = new Map(), cache = new Map();
 const localStorage = {
  getItem:key=>items.get(key)??null,
  setItem(key,value){if(!state.canWrite)throw Error('quota');items.set(key,value)}
 };
 const caches = {async open(name){
  assert.equal(name,'breath-recordings-v1');
  return {
   async keys(){return [...cache.keys()].map(url=>({url}))},
   async put(url,response){cache.set(url,response.clone())},
   async match(url){return cache.get(url)?.clone()},
   async delete(url){return cache.delete(url)}
  };
 }};
 function open(){
  const window = {addEventListener(){},BreathInstall:{offlineReady:async()=>state.shellReady}};
  const fetch = async (url,options)=>{
   state.requests.push(url);
   assert.equal(options.credentials,'omit');
   assert.equal(options.redirect,'error');
   assert.equal(url,'https://example.org/first-light/'+recording.file);
   return state.response();
  };
  const context = {window,caches,localStorage,URL,Blob,Response,fetch,
   location:new URL('https://example.org/first-light/?lang=it#letter')};
  return runInNewContext(script('sanctuary.js')+'\ncreateSanctuary',context)(()=>state.warnings++);
 }
 return Object.assign(state,{open,cache});
}

test('A New Breath: resume, completion and favorites persist independently across launches',()=>{
 const storage=device(), first=storage.open();
 for(const ms of [NaN,Infinity,-100,499])first.position(plan,ms);
 assert.equal(first.data.listening[plan.id],undefined);
 first.position(plan,10240.9);
 first.favorite(plan);
 const second=storage.open();
 assert.equal(second.data.listening[plan.id].ms,10240);
 assert.ok(second.data.hearts[plan.id]);
 second.complete(plan);
 const third=storage.open();
 assert.equal(third.data.listening[plan.id],undefined);
 assert.ok(third.data.completed[plan.id]);
 assert.ok(third.data.hearts[plan.id]);
 third.favorite(plan);
 assert.ok(storage.open().data.completed[plan.id]);
 third.complete(plan,false);
 const last=storage.open();
 assert.equal(last.data.completed[plan.id],undefined);
 assert.equal(last.data.hearts[plan.id],undefined);
});

test('A New Breath: only explicitly forgotten notes disappear, and failed writes roll back',async()=>{
 const storage=device(), first=storage.open();
 assert.equal(first.note(plan.id,'   '),false);
 assert.ok(first.note(plan.id,'  My first thought  '));
 assert.ok(first.note(plan.id,'A second thought'));
 first.complete(plan);
 first.favorite(plan);
 await first.download(plan);
 await first.remove(plan);
 const second=storage.open();
 const [newer,older]=second.data.journal;
 assert.equal(newer.body,'A second thought');
 assert.equal(older.body,'My first thought');
 assert.equal(second.data.journal.length,2);
 storage.canWrite=false;
 second.forget(older);
 assert.equal(second.note(plan.id,'Unsaved'),false);
 assert.equal(second.data.journal.length,2);
 assert.equal(second.data.journal[1],older);
 assert.equal(storage.warnings,1);
 storage.canWrite=true;
 second.forget(older);
 const last=storage.open();
 assert.equal(last.data.journal.length,1);
 assert.equal(last.data.journal[0].body,newer.body);
 assert.equal(storage.requests.length,0);
});

test('A New Breath: a stale tab cannot erase or revive a note while saving playback',()=>{
 const storage=device(), writer=storage.open(), player=storage.open();
 writer.note(plan.id,'Keep me');
 const entry=writer.data.journal[0];
 player.position(recording,12000);
 assert.equal(storage.open().data.journal[0].body,'Keep me');
 player.note(plan.id,'Newer note');
 writer.forget(entry);
 player.position(recording,14000);
 const next=storage.open().data;
 assert.equal(next.journal.length,1);
 assert.equal(next.journal[0].body,'Newer note');
 assert.equal(next.listening[recording.id].ms,14000);
});

test('A New Breath: timed sessions cache a self-contained plan without user data or network',async()=>{
 const storage=device(), first=storage.open();
 first.note(plan.id,'Private note');
 await first.download(plan);
 assert.deepEqual([...storage.cache.keys()],['https://example.org/first-light/offline-plan/'+plan.id]);
 const second=storage.open();
 await second.scan([recording,plan]);
 assert.equal(second.files.size,1);
 assert.equal(second.files.get(plan.id),Buffer.byteLength(JSON.stringify(plan)));
 assert.deepEqual(await second.read(plan),plan);
 await second.remove(plan);
 assert.equal(await second.read(plan),null);
 assert.equal(storage.cache.size,0);
 assert.equal(storage.requests.length,0);
});

test('A New Breath: a complete spoken recording round-trips byte-for-byte and handles eviction',async()=>{
 for(const item of spoken)assert.equal(statSync(new URL(item.file,base)).size,item.bytes,item.file);
 const bytes=readFileSync(new URL(recording.file,base));
 const storage=device(), first=storage.open();
 storage.response=()=>new Response(bytes,{headers:{'Content-Type':'audio/mpeg'}});
 await first.download(recording);
 const second=storage.open();
 await second.scan([recording]);
 assert.equal(second.files.get(recording.id),bytes.length);
 const saved=await second.read(recording);
 assert.equal(saved.type,'audio/mpeg');
 assert.ok(bytes.equals(new Uint8Array(await saved.arrayBuffer())));
 storage.cache.clear(); // Simulate a browser evicting data after the scan.
 assert.equal(await second.read(recording),null);
 assert.equal(second.files.has(recording.id),false);
 assert.equal(storage.requests.length,1);
});

test('A New Breath: no downloads for YouTube, unavailable shell, partial or invalid audio',async()=>{
 const storage=device(), store=storage.open();
 // A stale bookmark from the old video catalog must never be downloaded.
 await assert.rejects(store.download({id:'chopra-1',video:'legacy'}),/offline/);
 storage.shellReady=false;
 for(const item of [plan,recording])await assert.rejects(store.download(item),/offline/);
 assert.equal(storage.requests.length,0);
 storage.shellReady=true;
 const item={...recording,bytes:4};
 for(const [status,type,body] of [[206,'audio/mpeg','test'],[200,'text/html','test'],[200,'audio/mpeg','abc']]){
  storage.response=()=>new Response(body,{status,headers:{'Content-Type':type}});
  await assert.rejects(store.download(item),/recording/);
 }
 assert.equal(storage.cache.size,0);
 assert.equal(store.files.size,0);
});
