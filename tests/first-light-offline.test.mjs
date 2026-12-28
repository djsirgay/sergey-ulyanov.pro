import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=(path,encoding='utf8')=>readFileSync(new URL('../first-light/'+path,import.meta.url),encoding);
const scope='https://example.org/first-light/';

test('A New Breath: standalone installation opens the meditation, with real PNG icons',()=>{
 const manifest=JSON.parse(read('manifest.webmanifest'));
 for(const field of ['scope','id','start_url'])assert.equal(new URL(manifest[field],scope).href,scope);
 assert.equal(manifest.display,'standalone');
 assert.equal(manifest.name,'A New Breath');
 const html=read('index.html');
 assert.match(html,/rel="manifest" href="manifest.webmanifest"/);
 const mark=read('star.svg').match(/<path d="([^"]+)"/)[1];
 assert.ok(read('compass.svg').includes(mark));
 for(const page of ['index.html','year/index.html']){
  const head=read(page).split('</head>')[0];
  const icons=[...head.matchAll(/<link rel="(icon|apple-touch-icon)" href="([^"]+)" sizes="([^"]+)"/g)]
   .map(([,rel,path,size])=>[rel,new URL(path,scope+page).pathname,size]);
  for(const [name,size] of [['compass.svg','any'],['compass-16.png','16x16'],['compass-32.png','32x32'],['icon-180.png','180x180']]){
   const kind=size==='180x180'?'apple-touch-icon':'icon';
   assert.ok(icons.some(([rel,url,dims])=>rel===kind&&url==='/first-light/'+name&&dims===size),page+' '+name);
  }
 }
 assert.ok(manifest.icons.some(item=>item.purpose==='maskable'&&item.sizes==='512x512'));
 const browserIcons=[16,32].map(n=>({src:'compass-'+n+'.png',sizes:n+'x'+n}));
 for(const item of [...manifest.icons,...browserIcons,{src:'icon-180.png',sizes:'180x180'}]){
  const data=read(item.src,null);
  assert.equal(data.toString('ascii',1,4),'PNG');
  assert.equal(data.readUInt32BE(16)+'x'+data.readUInt32BE(20),item.sizes);
 }
});

test('A New Breath: offline navigation reuses one complete public shell without storing personal URLs',async()=>{
 const events={},stored=new Map(),deleted=[];
 const shell={
  async addAll(requests){
   for(const req of requests){
    assert.ok(req.url.startsWith(scope));
    assert.equal(req.credentials,'omit');
    const path=req.url.slice(scope.length).split('?')[0]||'index.html';
    stored.set(req.url,read(path,null));
   }
  },
  async keys(){return [...stored.keys()].map(url=>({url}))}
 };
 let version;
 const caches={
  async open(name){version=name;return shell},
  async match(url,options){assert.equal(options.cacheName,version);return stored.get(url)},
  async keys(){return [version,'a-new-breath-shell-old','breath-ucla-v1','another-site']},
  async delete(name){deleted.push(name)}
 };
 const self={
  registration:{scope},clients:{claim(){}},skipWaiting(){},
  addEventListener(name,callback){events[name]=callback}
 };
 runInNewContext(read('sw.js'),{self,caches,URL,Request,fetch:()=>assert.fail('offline')});
 let promise,ready;
 const waitUntil=value=>{promise=value};
 const probe=async()=>{
  events.message({waitUntil,data:'breath:ready',ports:[{postMessage(v){ready=v}}]});
  await promise;return ready;
 };
 events.install({waitUntil});
 await promise;
 events.activate({waitUntil});
 await promise;
 assert.deepEqual(deleted,['a-new-breath-shell-old']);
 assert.ok(await probe());
 function request(url,mode='cors',method='GET'){
  let response;
  events.fetch({request:{url,mode,method},respondWith:p=>{response=p}});
  return response;
 }
 const html=read('index.html');
 for(const [,asset] of html.matchAll(/(?:src|href)="([^":]+\.(?:css|js|svg|png|webmanifest)(?:\?[^"]*)?)"/g)){
  assert.ok(await request(scope+asset),'Missing shell asset: '+asset);
 }
 for(const path of ['', '?lang=uk&sleep=1', 'index.html?lang=be', '?secret=test']){
  assert.equal((await request(scope+path,'navigate')).toString(),html);
 }
 for(const path of ['year/?lang=be','year/index.html?lang=uk']){
  assert.equal((await request(scope+path,'navigate')).toString(),read('year/index.html'));
 }
 for(const {src} of JSON.parse(read('manifest.webmanifest')).icons){
  assert.ok(await request(scope+src),'Missing launcher icon: '+src);
 }
 for(const [,asset] of read('year/index.html').matchAll(/(?:src|href)="([^":]+\.(?:css|js|svg|png|webmanifest)(?:\?[^"]*)?)"/g)){
  assert.ok(await request(new URL(asset,scope+'year/').href),'Missing journal asset: '+asset);
 }
 assert.equal(request(scope+'year/pdf/en-a4.pdf'),undefined);
 assert.equal(request(scope,'navigate','POST'),undefined);
 assert.equal(request(scope+'?token=abc'),undefined);
 assert.equal(request(scope+'api/letters','navigate'),undefined);
 assert.equal(request('https://example.org/','navigate'),undefined);
 assert.equal(request('https://example.net/media.mp3'),undefined);
 assert.ok(![...stored.keys()].some(url=>/lang=|secret=|token=/.test(url)));
 stored.delete(scope);
 assert.equal(await probe(),false);
});

test('Only on-demand edition covers enter the offline cache; no decade-wide PDF downloads or query strings',async()=>{
 const events={},stored=new Map();
 const self={registration:{scope},addEventListener(name,fn){events[name]=fn}};
 const caches={
  async open(){return {put:async(k,v)=>stored.set(k,v)}},
  async match(k){return stored.get(k)}
 };
 let calls=0;
 const fetch=async()=>{
  calls++;
  return new Response('cover',{headers:{'Content-Type':'image/jpeg'}});
 };
 runInNewContext(read('sw.js'),{self,caches,URL,fetch});
 function request(path){
  let response;
  events.fetch({request:{method:'GET',url:scope+path},respondWith:p=>{response=p}});
  return response;
 }
 const cover='year/editions/2036/ru.jpg';
 assert.equal(await (await request(cover)).text(),'cover');
 assert.equal(await (await request(cover)).text(),'cover');
 assert.equal(calls,1);
 assert.deepEqual([...stored.keys()],[scope+cover]);
 for(const path of [cover+'?token=test','year/editions/2037/en.jpg','year/editions/2036/pdf/ru-half.pdf']){
  assert.equal(request(path),undefined);
 }
});

test('A New Breath: installation requires an explicit action and reports absent offline support',async()=>{
 const events={};
 const window={matchMedia:()=>({matches:false}),addEventListener:(name,fn)=>{events[name]=fn},dispatchEvent(){}};
 runInNewContext(read('install.js'),{window,navigator:{},setTimeout,clearTimeout,Event});
 const api=window.BreathInstall;
 assert.equal(await api.offlineReady(),false);
 assert.equal(await api.prompt(),false);
 let prompts=0;
 events.beforeinstallprompt({preventDefault(){},prompt(){prompts++},userChoice:Promise.resolve({outcome:'accepted'})});
 assert.ok(api.canPrompt());
 assert.equal(prompts,0);
 assert.ok(await api.prompt());
 assert.equal(prompts,1);
 assert.equal(api.canPrompt(),false);
 events.appinstalled();
 assert.ok(api.installed());
});

test('A New Breath: an offline relaunch can confirm a previously installed shell',async()=>{
 const window={matchMedia:()=>({matches:true}),addEventListener(){},dispatchEvent(){}};
 const registration={scope,active:{postMessage(name,[port]){port.postMessage(name==='breath:ready');port.close()}}};
 const serviceWorker={register:async()=>{throw Error('network down')},getRegistration:async()=>registration,
  ready:Promise.resolve(registration),addEventListener(){}};
 runInNewContext(read('install.js'),{window,navigator:{serviceWorker},location:new URL(scope+'?lang=be'),
  URL,MessageChannel,setTimeout,clearTimeout,Event});
 assert.equal(await window.BreathInstall.offlineReady(),true);
 assert.ok(window.BreathInstall.installed());
});
