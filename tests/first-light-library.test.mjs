import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=path=>readFileSync(new URL('../first-light/'+path,import.meta.url),'utf8');
const languages=[...read('index.html').matchAll(/data-lang="(\w+)"/g)].map(m=>m[1]);
const window={};
for(const script of ['library-copy','journeys','streams'])runInNewContext(read(script+'.js'),{window});
const {BreathJourneys:journeys,BreathWords:words,BreathStreams:media}=window;

test('The lake and the setup heading share one localized, keyboard-accessible library button',()=>{
 const html=read('index.html');
 const setup=html.match(/<section id="setup">([\s\S]+?)<h1/)[1];
 assert.equal(html.match(/aria-controls="library"/g).length,1);
 assert.match(setup,/<button [^>]*id="explore"[^>]*aria-haspopup="dialog"[^>]*aria-controls="library"[^>]*>[\s\S]*id="domeHit" aria-hidden="true"[\s\S]*id="domeLink"[\s\S]*<\/button>/);
 assert.doesNotMatch(html,/id="eyebrow"/);
 assert.equal(words.en.explore,'All meditations');
 assert.equal(words.ru.explore,'Все медитации');
 const {$}=library();
 assert.equal($('domeLink').textContent,words.pl.explore);
 $('explore').onclick();
 assert.equal($('library').open,true);
});

test('A New Breath: all course days have a title, an instruction and a reflection in every UI language',()=>{
 assert.deepEqual(Object.fromEntries(journeys.map(g=>[g.id,g.lessons.length])),
  {beginning:21,first:7,night:7,release:14,sound:3,pause:3});
 for(const lang of languages){
  for(const key of Object.keys(words.en))assert.ok(words[lang][key]?.trim(),lang+' '+key);
  for(const g of journeys){
   assert.ok(g.titles[lang]);
   for(const item of g.lessons){
    assert.ok([1,3,5,10,15,20,30].includes(item.minutes));
    assert.ok(Number.isInteger(item.track)&&item.track>=0&&item.track<=6);
    const tuple=item.copy[lang];
    assert.equal(tuple.length,3);
    assert.ok(tuple.every(s=>s.trim()));
   }
  }
 }
});
test('A New Breath: only audio in the practice library, with the correct language on each shelf',()=>{
 const recordings=media.flatMap(g=>g.lessons);
 assert.equal(new Set(recordings.map(i=>i.id)).size,recordings.length);
 assert.equal(new Set(recordings.map(i=>i.file)).size,recordings.length);
 const totals={en:10,ru:9,be:5,uk:5,it:7,tr:5,es:9,pl:5,lt:5,lv:5,et:5,ro:5};
 for(const lang of languages){
  const shelf=window.BreathInLanguage(recordings,lang);
  assert.equal(shelf.length,totals[lang]);
  assert.ok(shelf.every(i=>i.language===lang));
  const local=window.BreathInLanguage(media.find(g=>g.id==='lake').lessons,lang);
  assert.deepEqual([...local.map(i=>i.seconds)],[60,90,120,180,240]);
  assert.ok(local.every(i=>i.file==='audio/'+i.id+'.mp3'&&i.id.startsWith('lake-'+lang+'-')));
  assert.equal(window.BreathInLanguage(journeys[0].lessons,lang).length,21);
  assert.ok(window.BreathVoices[lang].credit&&window.BreathVoices[lang].source);
 }
 for(const item of recordings){
  assert.ok(!item.video&&item.name.trim()&&item.credit.trim());
  assert.match(item.file,/^audio\/[\w.-]+\.(wav|mp3)$/);
  assert.equal(readFileSync(new URL('../first-light/'+item.file,import.meta.url)).length,item.bytes);
  assert.ok(item.seconds>0&&item.length.includes(':'));
 }
 assert.doesNotMatch(read('library.js'),/iframe|youtube|item\.video/i);
 assert.doesNotMatch(read('index.html'),/<(?:iframe|script|audio|img)\b[^>]*\bsrc="https?:/);
 assert.doesNotMatch(read('sw.js'),/\.(wav|mp3)\b/);
});
test('A New Breath: old audio bookmarks still address the same lessons after switching languages',()=>{
 const catalog=media.find(g=>g.id==='ucla').lessons;
 for(const [number,path] of ['Body-Scan-Meditation.mp3','01_Breathing_Meditation.mp3','Russian-bodyscan.mp3','Spanish-bodyscan.mp3','Italian-Shortbodyscan.wav'].entries()){
  assert.equal(catalog.find(i=>i.id==='ucla-'+(number+1)).file,'audio/'+path);
 }
});

function library(overrides={}){
 const node=()=>({
  children:[],style:{},append(...items){this.children.push(...items)},prepend(...items){this.children.unshift(...items)},
  replaceChildren(){this.children=[]},classList:{add(){}},focus(){},setAttribute(k,v){this[k]=v},
  addEventListener(){},showModal(){this.open=true},close(){this.open=false},querySelector(){return null}
 });
 const fields={},$=id=>fields[id]??=node(),shelf=$('shelf');
 const events={},sources=[];
 const document={createElement:tag=>tag==='audio'?{
  ...node(),pause(){},removeAttribute(){},load(){},set src(url){sources.push(url)}
 }:node(),createElementNS:node};
 const [ru,pl]=['ru','pl'].map(code=>media[0].lessons.find(i=>i.language===code));
 const db={
  data:{journal:[],hearts:{[ru.id]:1},completed:{[ru.id]:1},
   listening:{[ru.id]:{time:2,ms:13000},[pl.id]:{time:1,ms:5000}}},
  files:new Map([[ru.id,ru.bytes],['first-1',500]]),scan:async()=>{},
  read:async()=>({id:'first-1',minutes:journeys.find(g=>g.id==='first').lessons[0].minutes,copy:{en:['old']}}),
  ...overrides
 };
 const context={window:{...window,addEventListener(k,fn){events[k]=fn},BreathInstall:{offlineReady:async()=>true}},
  lang:'pl',document,$,text:(id,v)=>{$(id).textContent=v},createSanctuary:()=>db,
  state:'setup',syncSound(){},extra:{pl:{sounds:[]}},filmCopy:{pl:['','']},URL:{createObjectURL:()=>'blob:saved'},
  beginJourney:item=>{events.started=item}};
 runInNewContext(read('library.js'),context);
 const rows=()=>shelf.children.filter(e=>e.className==='dRow').map(row=>row.children[0]);
 const info=row=>row.children[1].children.map(n=>n.textContent);
 const tabs=()=>shelf.children.filter(e=>e.className==='dTab');
 return {$,shelf,db,ru,pl,rows,info,tabs,events,sources};
}

test('A New Breath: my library keeps every language, while the catalog and its resume row stay local',async()=>{
 const {$,ru,pl,rows,info,tabs}=library();
 await Promise.resolve();
 $('explore').onclick();
 assert.equal(info(rows()[0])[0],pl.name);
 for(const [i,count] of [2,1,2,1,0].entries()){
  $('mine').onclick();
  const tab=tabs()[i];
  assert.equal(tab.children[1].textContent,String(count));
  if(!count)continue;
  tab.onclick();
  assert.equal(rows().length,count);
  const russian=rows().find(r=>info(r)[0]===ru.name);
  assert.ok(russian);
  assert.ok(info(russian)[1].includes('Русский'));
  assert.ok(!info(russian)[1].includes('Polski'));
 }
});

test('A New Breath: navigating back preserves unsaved reflection drafts only until successfully saved',async()=>{
 const {$,db,shelf,ru,rows,info,tabs,events}=library();
 await Promise.resolve();
 $('explore').onclick();
 const reflection=()=>shelf.children.find(e=>e.className==='dReflect').children;
 const back=()=>shelf.children.find(e=>e.className==='dTrail').children[0].onclick();
 $('mine').onclick();tabs()[2].onclick();
 rows().find(row=>info(row)[0]!==ru.name).onclick();
 const draft=reflection()[1];
 draft.value='Not ready yet';draft.oninput();
 back();
 rows().find(row=>info(row)[0]!==ru.name).onclick();
 assert.equal(reflection()[1].value,draft.value);
 assert.equal(db.data.journal.length,0);
 db.note=()=>false;
 reflection()[2].onclick();
 back();
 rows().find(row=>info(row)[0]!==ru.name).onclick();
 assert.equal(reflection()[1].value,draft.value);
 db.note=()=>true;
 reflection()[2].onclick();
 back();
 rows().find(row=>info(row)[0]!==ru.name).onclick();
 assert.equal(reflection()[1].value,'');
 await shelf.children.find(e=>e.className==='dActions').children[0].onclick();
 assert.equal(events.started.id,'first-1');
 assert.ok(events.started.copy.pl[1]);
});

test('A New Breath: a rewind to zero and final playhead position survive leaving the page',async()=>{
 const {$,db,shelf,pl,rows,events}=library();
 await Promise.resolve();
 db.position=(item,ms)=>{db.data.listening[item.id]={ms,time:5}};
 $('explore').onclick();
 rows()[0].onclick();
 const audio=shelf.children.find(e=>e.onloadedmetadata);
 audio.duration=60;audio.onloadedmetadata();
 assert.equal(audio.currentTime,5);
 audio.currentTime=0;audio.onpause();
 assert.equal(db.data.listening[pl.id].ms,0);
 audio.currentTime=12.5;events.pagehide();
 assert.equal(db.data.listening[pl.id].ms,12500);
});

test('A New Breath: opening a saved recording before the offline index is ready never requests a remote stream',async()=>{
 let finishScan;
 const {$,rows,db,pl,sources}=library({
  scan:()=>new Promise(resolve=>{finishScan=resolve}),
  read:async()=>new Blob(['recording'])
 });
 $('explore').onclick();
 rows()[0].onclick();
 assert.deepEqual(sources,[]);
 db.files.set(pl.id,pl.bytes);
 finishScan();
 await new Promise(resolve=>setImmediate(resolve));
 assert.deepEqual(sources,['blob:saved']);
});
