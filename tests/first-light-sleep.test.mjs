import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

test('A New Breath: all future letters preserve the local time and clamp leap days to February 28',()=>{
 const {context}=session();
 for(const [month,day] of [[1,29],[2,31],[11,31]]){
  context.Date=class extends Date{
   constructor(){super(2028,month,day,11,30)}
  };
  for(const years of [1,5,10]){
   const target=runInNewContext('future('+years+')',context);
   assert.equal(target.getFullYear(),2028+years);
   assert.equal(target.getMonth(),month);
   assert.equal(target.getDate(),month===1?28:day);
   assert.equal(target.getHours(),11);
   assert.equal(target.getMinutes(),30);
  }
 }
});
const read=file=>readFileSync(new URL('../first-light/'+file,import.meta.url),'utf8');
const markup=read('index.html');
const labels=Object.fromEntries([...markup.matchAll(/data-lang="(\w+)">([^<]+)<\/button>/g)].map(m=>[m[1],m[2]]));
const languages=Object.keys(labels);
const tracks=[...markup.matchAll(/<option value="(\d+)"/g)];
const source=['future-copy','letters','gift'].map(name=>read(name+'.js')).join('\n');

// Use the page's actual controls and timers with a virtual night, no network.
function session(query='',storage,installed=false,autoplay=true){
 let time=0,tick=null,alarm=null;
 const fields={},events={},calls=[],onShow=[];
 const node=()=>({
  children:[],dataset:{},classList:{toggle(){},add(){}},style:{setProperty(){}},focus(){},
  value:'',setCustomValidity(){},reset(){},replaceChildren(...children){this.children=children},
  showModal(){this.open=true},close(){this.open=false;this.onclose?.()},
  setAttribute(k,v){this[k]=v},append(...items){this.children.push(...items)},add(child){this.children.push(child)},
  prepend(...items){this.children.unshift(...items)},addEventListener(){},
  querySelectorAll:()=>languages.map(lang=>({...node(),lang,dataset:{lang},textContent:labels[lang]}))
 });
 const $=id=>fields[id]??=node();
 $('track').options=tracks.map(node);
 const document={
  body:node(),documentElement:node(),getElementById:$,querySelector:$,createElement:node,
  addEventListener:(name,fn)=>{events[name]=fn}
 };
 const location=new URL('https://example.org/first-light/'+query);
 const context={
  document,location,URL,Option:class{},history:{replaceState:(_,__,url)=>{location.href=new URL(url,location).href}},
  window:{scrollTo(){},addEventListener(name,fn){if(name==='pageshow')onShow.push(fn)},BreathInstall:{installed:()=>installed}},localStorage:storage,
  navigator:{},Date:class extends Date{static now(){return time}},performance:{now:()=>time},
  requestAnimationFrame:fn=>{tick=fn},cancelAnimationFrame:()=>{tick=null},
  setTimeout:(fn,ms)=>{tick=fn;alarm=time+ms},clearTimeout:()=>{tick=null;alarm=null},
  makeLakeAudio:report=>({
   play(...args){calls.push(args);report(autoplay?'playing':'waiting')},stop(){calls.push('stop');report('off')},
   finish:()=>calls.push('chime'),resume(){calls.push('resume');autoplay=true;report('playing')}
  })
 };
 runInNewContext(source,context);
 for(const fn of onShow)fn({persisted:false});
 return {$,calls,location,context,events,
  advance:ms=>{time+=ms;if(tick&&(alarm===null||time>=alarm))tick()},
  hide:hidden=>{document.hidden=hidden;events.visibilitychange()}
 };
}

test('A New Breath: the water cue is only offered for a blocked preview, in the current language',()=>{
 assert.match(markup,/<button type="button" id="waterCue" aria-describedby="waterWords" disabled hidden>/);
 assert.match(markup,/<span id="touchLabel">Touch<\/span>\s*<\/button>\s*<span id="waterWords" hidden>/);
 const labels={lv:'Pieskaries',lt:'Paliesk',ro:'Atinge',et:'Puuduta',pl:'Dotknij',it:'Tocca',
  ru:'Коснись',tr:'Dokun',be:'Дакраніся',en:'Touch',uk:'Торкнися',es:'Toca'};
 assert.equal(session().$('waterCue').disabled,true);
 const prompts=new Set();
 for(const lang of languages){
  const {$,calls,context,hide}=session('?lang='+lang,null,false,false);
  assert.deepEqual(calls,[[1,null]]);
  assert.equal($('waterCue').disabled,false);
  assert.equal($('waterCue').hidden,false);
  assert.equal($('touchLabel').textContent,labels[lang]);
  prompts.add($('waterWords').textContent.trim());
  context.changeLanguage('ru');
  assert.equal($('touchLabel').textContent,'Коснись');
  assert.match($('waterWords').textContent,/Коснись воды/);
  hide(true);
  assert.equal($('waterCue').disabled,true);
  hide(false);
  assert.equal($('waterCue').disabled,false);
  $('start').onclick();
  assert.equal($('waterCue').hidden,true);
 }
 assert.equal(prompts.size,languages.length);
 const bath=session('?lang=en&sound=bath',null,false,false);
 assert.equal(bath.$('touchLabel').textContent,'Touch');
 assert.match(bath.$('waterWords').textContent,/Sound bath/);
 assert.equal(session('#letter',null,false,false).$('waterCue').hidden,true);
});

test('A New Breath: one gesture starts the lake, not a timer, and a follow-up click cannot undo it',()=>{
 for(const id of ['waterCue','scene','track']){
  const {$,events,calls}=session('',null,false,false);
  const fire=type=>events[type]({type,target:{closest:selector=>selector.includes('#'+id)}});
  fire('touchend');
  assert.equal($('sound').dataset.state,'playing');
  assert.equal($('waterCue').disabled,true);
  fire('click');
  assert.equal($('sound').dataset.state,'playing');
  assert.equal($('setup').hidden,false);
  assert.equal($('track').value,'1');
  $('listen').onclick();
  fire('touchend');fire('click');
  assert.equal(calls.at(-1),'stop');
  assert.equal($('waterCue').disabled,true);
 }
});

test('A New Breath: the standalone letter keeps the selected sound across navigation and tab changes',()=>{
 const {$,calls,location,hide,advance}=session('?lang=ru&sound=bath');
 assert.deepEqual(calls,[[6,null]]);
 $('futureLink').onclick({preventDefault(){}});
 assert.equal(location.hash,'#letter');
 assert.equal($('done').hidden,false);
 assert.equal($('sound').hidden,false);
 assert.equal($('listen').hidden,false);
 assert.deepEqual(calls,[[6,null]]);
 hide(true);hide(false);
 assert.deepEqual(calls,[[6,null],'stop',[6,null]]);
 $('backLake').onclick();
 assert.equal(location.hash,'');
 assert.equal(location.search,'?lang=ru&sound=bath');
 assert.equal($('setup').hidden,false);
 assert.deepEqual(calls.at(-1),[6,null]);
 $('times').children[0].onclick();$('start').onclick();
 // The same letter form shown after a timer must not restart the lake.
 advance(68000);
 assert.equal($('done').hidden,false);
 assert.equal($('sound').hidden,true);
 assert.equal(calls.at(-1),'chime');
 $('again').onclick();
 assert.equal(calls.at(-1),'stop');
});

test('A New Breath: opening a shared letter starts waves but opening a cancellation link stays silent',()=>{
 const {$,calls,hide}=session('#letter');
 assert.deepEqual(calls,[[1,null]]);
 $('listen').onclick();
 hide(true);hide(false);
 $('again').onclick();
 assert.equal($('track').value,'0');
 assert.ok(calls.slice(1).every(value=>value==='stop'));
 const cancel=session('#cancel='+'a'.repeat(32)+'.'+'b'.repeat(32));
 assert.equal(cancel.$('sound').hidden,true);
 assert.deepEqual(cancel.calls,[]);
});

test('A New Breath: story, video and direct postcard leave the same background running',()=>{
 const {$,calls,context}=session();
 context.window.BreathContact={start:()=>$('film').showModal()};
 $('about').onclick();
 assert.equal($('story').open,true);
 $('story').close();
 $('special').onclick();
 assert.equal($('player').children.length,1);
 $('film').close();
 assert.equal($('player').children.length,0);
 $('directNote').onclick();
 assert.equal($('film').open,true);
 $('film').close();
 assert.deepEqual(calls,[[1,null]]);
});

test('Install help follows timer completion, never playback or a direct letter, and keeps a draft intact',()=>{
 const {$,context,advance}=session('?lang=ru');
 const {window,document}=context;
 document.createElementNS=document.createElement;
 context.createSanctuary=()=>({data:{completed:{}},scan:async()=>{}});
 Object.assign(window.BreathInstall,{offlineReady:async()=>true,canPrompt:()=>false});
 for(const file of ['library-copy','install-guide','journeys','streams','library'])runInNewContext(read(file+'.js'),context);
 assert.ok($('afterInstall').hidden);
 $('futureLink').onclick({preventDefault(){}});
 assert.ok($('afterInstall').hidden);
 $('backLake').onclick();
 $('times').children[0].onclick();$('start').onclick();
 assert.ok($('afterInstall').hidden);
 advance(68000);
 assert.equal($('afterInstall').hidden,false);
 $('message').value='Only for me';
 $('afterInstall').children[0].onclick();
 assert.ok($('installHelp').open);
 $('closeInstall').onclick();
 assert.equal($('message').value,'Only for me');
});

test('A New Breath: only the selected lesson silences the lake, and leaving it respects mute',async()=>{
 const {$,calls,context,hide}=session('?lang=ru');
 const {document,window}=context;
 const create=document.createElement;
 document.createElementNS=create;
 document.createElement=tag=>tag==='audio'?{
  ...create(),pause:()=>calls.push('pause recording'),removeAttribute(){},load(){}
 }:create();
 context.createSanctuary=()=>({
  data:{completed:{},listening:{},hearts:{},journal:[]},files:new Map(),scan:async()=>{}
 });
 window.BreathInstall.offlineReady=async()=>true;
 for(const file of ['library-copy','install-guide','journeys','streams','library'])runInNewContext(read(file+'.js'),context);
 await Promise.resolve();
 const find=cls=>$('shelf').children.find(node=>node.className===cls);
 const group=id=>find('dGrid').children.find(node=>node.className==='dCover art-'+id).onclick();
 const lesson=()=>find('dRow').children[0].onclick();
 $('explore').onclick();
 $('mine').onclick();
 $('browse').onclick();
 group('lake');
 assert.deepEqual(calls,[[1,null]]);
 lesson();
 assert.equal(calls.at(-1),'stop');
 hide(true);hide(false);
 assert.ok(calls.slice(1).every(value=>value==='stop'));
 find('dTrail').children[0].onclick();
 assert.deepEqual(calls.slice(-2),['pause recording',[1,null]]);
 lesson();$('closeDome').onclick();
 assert.deepEqual(calls.slice(-3),['stop','pause recording',[1,null]]);
 $('listen').onclick();
 const mutedAt=calls.length;
 $('explore').onclick();
 group('first');lesson();$('closeDome').onclick();
 assert.equal($('track').value,'0');
 assert.ok(calls.slice(mutedAt).every(value=>value==='stop'));
});

test('A New Breath: only the installed app restores the chosen language, and explicit links win',()=>{
 const data=new Map(),store={getItem:key=>data.get(key),setItem:(key,v)=>data.set(key,v)};
 const launch=(query='',installed=true,storage=store)=>session(query,storage,installed).context.document.documentElement.lang;
 assert.equal(launch(),'en');
 session('?lang=be',store,false);
 assert.equal(launch(),'be');
 assert.equal(launch('',false),'en');
 assert.equal(launch(),'be');
 session('',store,true).context.changeLanguage('uk');
 assert.equal(launch(),'uk');
 assert.equal(launch('?lang=pl&sleep=1&sound=bath'),'pl');
 assert.equal(launch('?lang=unknown'),'en');
 assert.equal(launch(),'pl');
 assert.equal(launch('',true,{getItem:()=>'constructor'}),'en');
 const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};
 assert.equal(launch('',true,blocked),'en');
 assert.equal(launch('?lang=ro',true,blocked),'ro');
});

test('A New Breath: mobile and desktop show BY and UA while shared links keep be and uk',()=>{
 assert.deepEqual(labels,{lv:'LV',lt:'LT',ro:'RO',et:'ET',pl:'PL',it:'IT',ru:'RU',tr:'TR',be:'BY',en:'EN',uk:'UA',es:'ES'});
 for(const lang of languages){
  const {$,context,location}=session('?lang='+lang+'&sleep=1&sound=bath');
  assert.equal($('nav').dataset.current,labels[lang]);
  assert.deepEqual($('nav').children[0].children.map(option=>option.lang),languages);
  assert.equal(context.document.documentElement.lang,lang);
  for(const code of ['uk','be','en']){
   context.changeLanguage(code);
   assert.equal($('nav').dataset.current,labels[code]);
   assert.equal(context.document.documentElement.lang,code);
   assert.equal(location.search,'?lang='+code+'&sleep=1&sound=bath');
  }
 }
});

test('A New Breath: a course checkpoints partial time, credits only completion and restores the lake',()=>{
 const {$,context,calls,advance}=session('?lang=en&sleep=1&sound=bath');
 const events=[];
 context.window.BreathLibrary={
  paint(){}, complete:item=>events.push(['done',item.id]),
  position:(item,offset)=>events.push(['time',offset]),
  returnTo:item=>events.push(['return',item.id])
 };
 const item={id:'first-1',copy:{en:['Calm','Listen','What did you hear?']},minutes:1,track:2,paced:true};
 context.beginJourney(item);
 assert.equal($('guide').textContent,'Listen');
 assert.equal($('track').value,'2');
 advance(12500);
 $('end').onclick();
 assert.deepEqual(events,[['time',4500],['return','first-1']]);
 assert.equal($('track').value,'6');
 assert.equal($('sleep')['aria-pressed'],'true');
 assert.deepEqual(calls.at(-1),[6,null]);
 context.beginJourney(item,4500);
 assert.equal($('clock').textContent,'00:56');
 advance(55500);
 assert.equal($('done').hidden,false);
 assert.deepEqual(events.at(-1),['done','first-1']);
 assert.equal(calls.at(-1),'chime');
 $('again').onclick();
 assert.deepEqual(events.at(-1),['return','first-1']);
 context.beginJourney(item);
 advance(68000);
 $('backLake').onclick();
 assert.deepEqual(events.at(-1),['done','first-1'],'back to lake does not reopen the course');
 assert.equal($('track').value,'6');
 assert.deepEqual(calls.at(-1),[6,null]);
 $('listen').onclick();
 context.beginJourney(item);
 $('end').onclick();
 assert.equal($('track').value,'0');
 assert.equal(calls.at(-1),'stop');
 // A timer ended with its track still selected is also a quiet preview.
 $('listen').onclick();
 $('start').onclick();$('end').onclick();
 context.beginJourney(item);$('end').onclick();
 assert.equal($('track').value,'6');
 assert.equal(calls.at(-1),'stop');
});

test('Starting from a scrolled phone resets the viewport once, not on resume',()=>{
 const {$,context}=session('?lang=ru');
 const scroll=[];
 context.window.scrollTo=(x,y)=>scroll.push([x,y]);
 $('start').onclick();
 $('pause').onclick();$('pause').onclick();
 assert.deepEqual(scroll,[[0,0]]);
});

test('A New Breath: sleep is ten hours, survives hiding, pauses explicitly and ends quietly',()=>{
 const {$,calls,advance,hide}=session('?lang=en&sleep=1&sound=bath');
 assert.equal($('track').value,'6');
 assert.equal($('sleep')['aria-pressed'],'true');
 $('start').onclick();
 assert.deepEqual(calls.at(-1),[6,36000]);
 assert.equal($('clock').textContent,'10:00:00');
 advance(1000);
 assert.equal($('clock').textContent,'09:59:59');
 $('pause').onclick();
 advance(123456);
 $('pause').onclick();
 assert.deepEqual(calls.at(-1),[6,35999]);
 hide(true);
 assert.notEqual(calls.at(-1),'stop');
 advance(35969000);
 hide(false);
 assert.equal($('clock').textContent,'00:00:30');
 assert.deepEqual(calls.at(-1),[6,30]);
 hide(true);
 advance(30000);
 assert.equal($('done').hidden,false);
 assert.equal(calls.at(-1),'stop');
 assert.ok(!calls.includes('chime'));
});

test('A New Breath: twelve languages, separate ten-minute session, original pause and chime',()=>{
 assert.deepEqual(languages,['lv','lt','ro','et','pl','it','ru','tr','be','en','uk','es']);
 for(const lang of languages){
  const {$,calls,advance,hide,location}=session('?lang='+lang);
  assert.equal($('track').value,'1');
  assert.ok($('track').options[6].textContent);
  $('sleep').onclick();
  assert.match($('sleepLabel').textContent,/10/);
  assert.equal(location.searchParams.get('sleep'),'1');
  $('times').children.find(b=>Number(b.value)===10).onclick();
  assert.equal(location.searchParams.has('sleep'),false);
  assert.equal($('mode').hidden,false);
  $('start').onclick();
  assert.equal($('clock').textContent,'8');
  advance(8000);
  assert.equal($('clock').textContent,'10:00');
  hide(true);
  assert.equal(calls.at(-1),'stop');
  hide(false);
  $('pause').onclick();
  advance(600000);
  assert.equal(calls.at(-1),'chime');
  assert.equal($('sound').hidden,true);
  $('again').onclick();
  assert.equal(calls.at(-1),'stop');
 }
});
