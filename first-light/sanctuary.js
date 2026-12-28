// Nothing here syncs to a server. Letters and addresses are never part of this store.
function createSanctuary(onError) {
 const key='breath.sanctuary.v1', cacheName='breath-recordings-v1';
 const initial=()=>({hearts:{},completed:{},listening:{},journal:[]});
 // A background tab can resume before its storage event arrives. Refresh
 // before each edit so saving a playhead doesn't overwrite newer notes.
 let data=initial(),snapshot=null;
 function load(){
  try{
   const raw=localStorage.getItem(key);
   if(raw===snapshot)return;
   const stored=raw===null?initial():JSON.parse(raw);
   if(stored&&Array.isArray(stored.journal))data={...initial(),...stored};
   snapshot=raw;
  }catch{ /* Still allow practice when storage is disabled. */ }
 }
 load();
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)load()});
 let warned=false;
 function commit(){
  try{const raw=JSON.stringify(data);localStorage.setItem(key,raw);snapshot=raw;return true}
  catch{if(!warned)onError();warned=true;return false}
 }
 function position(item,ms){
  if(!Number.isFinite(ms)||ms<0)return;
  load();
  const old=data.listening[item.id];
  if(ms<500&&!old)return;
  data.listening[item.id]={ms:Math.floor(ms),time:Date.now()};
  commit();
 }
 function complete(item,finished=true){
  load();
  if(finished){
   data.completed[item.id]=Date.now();
   delete data.listening[item.id];
  }else delete data.completed[item.id];
  commit();
 }
 function note(id,value){
  const entry={id,body:value.trim().slice(0,650),time:Date.now()};
  if(!entry.body)return false;
  load();
  data.journal.unshift(entry);
  if(commit())return true;
  data.journal.shift();
  return false;
 }
 function forget(entry){
  load();
  const before=data.journal;
  // The open confirmation may refer to a note from the previous snapshot.
  const index=before.findIndex(n=>n.id===entry.id&&n.time===entry.time&&n.body===entry.body);
  if(index<0)return;
  data.journal=before.filter((_,i)=>i!==index);
  if(!commit())data.journal=before;
 }
 function favorite(item){
  load();
  if(data.hearts[item.id])delete data.hearts[item.id];
  else data.hearts[item.id]=Date.now();
  commit();
 }
 // A timed practice is a portable plan (translations, track and timer). Its
 // sound engine lives in the offline shell. Spoken recordings stay byte-for-byte.
 const url=item=>new URL(item.file||'./offline-plan/'+item.id,location.href).href;
 const files=new Map();
 async function scan(items){
  try{
   const cache=await caches.open(cacheName);
   const keys=new Set((await cache.keys()).map(r=>r.url));
   for(const item of items){
    if(!keys.has(url(item))){files.delete(item.id);continue}
    const stored=await cache.match(url(item));
    if(stored)files.set(item.id,Number(stored.headers.get('Content-Length'))||item.bytes||0);
   }
  }catch{ /* Storage support is optional. */ }
 }
 async function download(item){
  if(item.video||!await window.BreathInstall.offlineReady())throw Error('offline');
  const cache=await caches.open(cacheName),href=url(item);
  let blob;
  if(item.file){
   const response=await fetch(href,{credentials:'omit',redirect:'error'});
   if(response.status!==200)throw Error('recording');
   blob=await response.blob();
   if(blob.size!==item.bytes||!blob.type.startsWith('audio/'))throw Error('recording');
  }else blob=new Blob([JSON.stringify(item)],{type:'application/json'});
  await cache.put(href,new Response(blob,{headers:{'Content-Type':blob.type,'Content-Length':String(blob.size)}}));
  files.set(item.id,blob.size);
 }
 async function remove(item){
  await (await caches.open(cacheName)).delete(url(item));
  files.delete(item.id);
 }
 async function read(item){
  if(!files.has(item.id))return null;
  const entry=await (await caches.open(cacheName)).match(url(item));
  if(!entry){files.delete(item.id);return null}
  return item.file?entry.blob():entry.json();
 }
 return {get data(){return data},note,forget,favorite,complete,position,files,scan,download,remove,read};
}
