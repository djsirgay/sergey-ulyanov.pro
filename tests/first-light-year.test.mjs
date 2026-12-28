import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

const dir=new URL('../first-light/year/',import.meta.url);
const read=file=>readFileSync(new URL(file,dir),'utf8');
const markup=read('index.html');
const languages=[...read('../index.html').matchAll(/data-lang="(\w+)"/g)].map(m=>m[1]);
const formats=[...markup.matchAll(/<input type="radio" name="size" value="(\w+)"/g)].map(m=>m[1]);

// The test clock is local to the visitor, independent of the build machine's date.
function openPage(lang,initial=new Date(2026,11,27,12)){
 let now=initial;
 class Clock extends Date {
  constructor(...args){super(...(args.length?args:[now.getTime()]))}
 }
 const events={};
 const listen=(name,fn)=>{events[name]=fn};
 function node(){
  return {
   children:[],
   addEventListener(type,fn){this[type]=fn},
   setAttribute(name,value){this[name]=value},
   add(option){this.children.push(option)}
  };
 }
 const fields=Object.fromEntries([...markup.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],node()]));
 const radios=formats.map(value=>({...node(),value}));
 fields.sizes.querySelectorAll=()=>radios;
 const document={documentElement:{},getElementById:id=>fields[id],addEventListener:listen};
 const window={addEventListener:listen};
 const location={href:'https://example.org/first-light/year/?lang='+lang+'#guide'};
 const history={replaceState(_state,_title,url){location.href=url.href}};
 function Option(name,value){this.name=name;this.value=value}
 const context={window,document,history,location,URL,Option,Date:Clock,
  setTimeout(fn,delay){events.timer=fn;events.delay=delay;return 1},
  clearTimeout(){delete events.timer}};
 runInNewContext(read('../season.js')+read('strings.js')+read('journal.js'),context);
 function advance(date,event='timer'){now=date;events[event]?.()}
 function setLanguage(code){
  fields.language.value=code;
  fields.language.change();
 }
 function select(value){
  const target=radios.find(radio=>radio.value===value);
  for(const radio of radios)radio.checked=radio===target;
  fields.sizes.change({target});
 }
 return {fields,radios,document,location,copy:window.YearPrint,setLanguage,select,advance,events};
}

test('Two Shores is print-only, credits YearCompass and provides a printable fallback',()=>{
 assert.doesNotMatch(markup+read('journal.js'),/textarea|contenteditable|localStorage|sessionStorage|indexedDB|content\.js|<form\b/i);
 assert.match(markup,/yearcompass\.com/);
 assert.match(markup,/Invisible University International/);
 assert.match(markup,/by-nc-sa\/4\.0/);
 assert.match(markup,/id="download" download href="pdf\/en-letter.pdf"/);
 assert.match(markup,/<details>\s*<summary id="guide">/);
 assert.deepEqual(formats,['a4','a5','letter','half']);
 const page=openPage('bad');
 assert.equal(page.document.documentElement.lang,'en');
 assert.equal(page.fields.download.href,'pdf/en-letter.pdf');
 assert.equal(page.fields.title.textContent,'Two Shores');
 assert.equal(languages.length,12);
 assert.deepEqual(Object.keys(page.copy).sort(),languages.slice().sort());
 assert.deepEqual(page.fields.language.children.map(option=>option.value),languages);
});

test('All twelve locales show the lake cover, four guide steps and settings for all four print formats',()=>{
 const originals=new Set();
 for(const lang of languages){
  const {fields,radios,document,copy,select}=openPage(lang);
  const text=copy[lang];
  assert.equal(document.documentElement.lang,lang);
  assert.equal(fields.language['aria-label'],text.language);
  assert.equal(fields.home.href,'../?lang='+lang);
  assert.equal(fields.cover.src,lang+'.jpg');
  assert.ok(fields.cover.alt.includes(text.title));
  assert.ok(document.title.includes(text.title));
  assert.equal(fields.title.textContent,text.title);
  assert.match(fields.lead.textContent,/2026.+2027/);
  assert.equal(fields.guide.textContent,text.guide);
  assert.ok(fields.credit.textContent);
  assert.equal(text.steps.length,4);
  text.steps.forEach((step,i)=>{
   assert.ok(step.trim());
   assert.equal(fields['step'+i].textContent,step.replace('{past}','2026').replace('{next}','2027'));
  });
  const initial=lang==='en'?'letter':'a4';
  assert.deepEqual(radios.filter(r=>r.checked).map(r=>r.value),[initial]);
  assert.equal(fields.download.href,'pdf/'+lang+'-'+initial+'.pdf');
  for(const size of formats){
   select(size);
   const folded=size==='half'||size==='a5';
   const us=size==='letter'||size==='half';
   const originalUS=us&&lang==='en';
   const file=fields.download.href;
   assert.equal(file,'pdf/'+lang+'-'+size+'.pdf');
   assert.equal(fields.caption.textContent,text.download);
   assert.match(fields.paper.textContent,folded?/^20 .*· 5 /:/^20 .*· 10 /);
   assert.ok(fields.paper.textContent.endsWith(us?'(US Letter)':'(A4)'));
   assert.equal(fields.help.textContent,(folded?text.fold:text.full).replace('{sheet}',us?'US Letter':'A4'));
   assert.ok(fields.help.textContent.includes(us?'US Letter':'A4'));
   assert.equal(fields.selected.textContent,({a4:'A4',a5:'A5',letter:'US Letter',half:'Half Letter'})[size]);
   const edition=fields.original.href;
   assert.ok(edition.startsWith('2026-27/'+lang+'-'));
   assert.ok(edition.endsWith('-printable.pdf'));
   assert.equal(fields.original.download,edition.split('/').at(-1));
   if(lang==='lv'){
    assert.match(edition,/-A4-printable.pdf$/);
    assert.match(fields.original.textContent,/A5.+A4/);
   }else if(originalUS){
    assert.match(edition,folded?/-US-half-letter-printable.pdf$/ : /-US-letter-printable.pdf$/);
   }else{
    assert.match(edition,folded?/-A5-printable.pdf$/ : /-A4-printable.pdf$/);
   }
   originals.add(edition);
  }
 }
 assert.equal(originals.size,25);
 for(const file of originals)assert.equal(readFileSync(new URL(file,dir)).toString('ascii',0,5),'%PDF-',file);
});

test('Language switching preserves an explicit format, the guide anchor and the home route',()=>{
 const {fields,location,setLanguage,select}=openPage('en');
 select('half');
 for(const lang of languages){
  setLanguage(lang);
  assert.equal(new URL(location.href).searchParams.get('size'),'half');
  assert.equal(new URL(location.href).searchParams.get('lang'),lang);
  assert.equal(new URL(location.href).hash,'#guide');
  assert.equal(fields.download.href,'pdf/'+lang+'-half.pdf');
  assert.equal(fields.home.href,'../?lang='+lang);
  assert.equal(fields.cover.src,lang+'.jpg');
  assert.match(fields.help.textContent,/US Letter/);
 }
});

test('A shared print link reopens the chosen size and rejects non-format values',()=>{
 const {fields,radios}=openPage('ru&size=half');
 assert.equal(fields.download.href,'pdf/ru-half.pdf');
 assert.equal(fields.paper.textContent,'20 страниц · 5 листов (US Letter)');
 assert.deepEqual(radios.filter(r=>r.checked).map(r=>r.value),['half']);
 assert.equal(openPage('ru&size=constructor').fields.download.href,'pdf/ru-a4.pdf');
});

test('November switches open guides locally without losing their selected paper or language',()=>{
 const {fields,document,location,advance,select,events}=openPage('ru',new Date(2027,9,31,23,59,58));
 select('half');
 assert.equal(events.delay,2000);
 assert.equal(fields.period.textContent,'2026 / 2027');
 assert.equal(fields.download.href,'pdf/ru-half.pdf');
 advance(new Date(2027,10,1));
 assert.equal(fields.download.href,'editions/2027/pdf/ru-half.pdf');
 assert.equal(fields.period.textContent,'2027 / 2028');
 assert.equal(fields.cover.src,'editions/2027/ru.jpg');
 assert.equal(fields.home.href,'../?lang=ru');
 assert.equal(new URL(location.href).searchParams.has('edition'),false);
 advance(new Date(2028,0,1),'focus');
 assert.equal(fields.period.textContent,'2027 / 2028');
 document.hidden=true;
 advance(new Date(2028,9,31),'visibilitychange');
 assert.equal(events.timer,undefined);
 document.hidden=false;
 advance(new Date(2028,10,1),'visibilitychange');
 assert.equal(fields.period.textContent,'2028 / 2029');
 advance(new Date(2031,0,1),'pageshow');
 assert.equal(fields.download.href,'editions/2030/pdf/ru-half.pdf');
});

test('Preview links remain pinned; unknown editions fall back to the nearest current release',()=>{
 const page=openPage('es&edition=2034&size=a5');
 page.setLanguage('tr');
 assert.equal(page.fields.home.href,'../?lang=tr&edition=2034');
 assert.match(page.fields.step2.textContent,/2035 yılında/);
 page.advance(new Date(2032,10,1),'pageshow');
 assert.equal(page.fields.period.textContent,'2034 / 2035');
 assert.equal(page.fields.download.href,'editions/2034/pdf/tr-a5.pdf');
 for(const invalid of ['2025','2037','2031.0','../2032','abc','']){
  const current=openPage('uk&edition='+invalid,new Date(2031,0,1));
  assert.equal(current.fields.download.href,'editions/2030/pdf/uk-a4.pdf');
  assert.equal(current.fields.home.href,'../?lang=uk');
 }
 assert.equal(openPage('en',new Date(2040,3,30)).fields.period.textContent,'2036 / 2037');
});

test('Every annual guide links to its matching cover and four prebuilt files, not a relabeled original',()=>{
 for(let year=2027;year<=2036;year++){
  const {fields}=openPage('en',new Date(year,9,31,23,59));
  assert.equal(fields.period.textContent,(year-1)+' / '+year);
  const live=openPage('en',new Date(year,10,1));
  const folder='editions/'+year+'/';
  for(const lang of languages){
   live.setLanguage(lang);
   const f=live.fields;
   const pair=year+' / '+(year+1);
   assert.ok(live.document.title.includes(pair));
   assert.ok(f.cover.alt.includes(pair));
   assert.equal(f.cover.src,folder+lang+'.jpg');
   assert.equal(readFileSync(new URL(f.cover.src,dir)).readUInt16BE(0),0xffd8);
   assert.match(f.lead.textContent,new RegExp(year+'.+'+(year+1)));
   assert.ok(f.step0.textContent.includes(year));
   assert.ok(f.step2.textContent.includes(year+1));
   assert.doesNotMatch([f.lead,f.step0,f.step1,f.step2,f.step3].map(e=>e.textContent).join(' '),/[{}]/);
   for(const size of formats){
    live.select(size);
    assert.equal(f.download.href,folder+'pdf/'+lang+'-'+size+'.pdf');
    assert.ok(f.download.download.endsWith(year+'-'+(year+1)+'-'+lang+'-'+size+'.pdf'));
    const bytes=readFileSync(new URL(f.download.href,dir));
    assert.equal(bytes.toString('ascii',0,5),'%PDF-');
    assert.ok(bytes.includes(Buffer.from('%%EOF')));
    assert.ok(f.original.href.startsWith('2026-27/'));
    assert.match(f.original.textContent,/2026 \/ 2027/);
   }
  }
 }
});

test('The home story uses the same season, preserving memories and open dialog on rollover',()=>{
 const home=read('../index.html');
 for(const [html,script] of [[home,'story.js'],[markup,'journal.js']]){
  assert.ok(html.includes('season.js?')&&html.indexOf('season.js?')<html.indexOf(script+'?'));
  assert.doesNotMatch(html.split('</head>')[0],/202[67]|year\/en.jpg/);
 }
 const nodes={},handlers={};
 const get=id=>nodes[id]??={setAttribute(){},replaceChildren(...children){this.children=children}};
 const listen=(name,fn)=>{handlers[name]=fn};
 let year=2026;
 const context={
  window:{addEventListener:listen},location:{href:'https://example.org/first-light/'},
  document:{getElementById:get,createElement:()=>({}),addEventListener:listen},
  Date:class extends Date {constructor(...args){super(...(args.length?args:[year,10,1]))}},
  setTimeout(){},clearTimeout(){},URL
 };
 runInNewContext(read('../season.js')+read('../story.js'),context);
 for(const lang of languages){
  year=2026;handlers.focus();
  context.renderStory(lang,'×');
  const story=get('memory').children;
  assert.ok(story.some(p=>p.textContent.includes('2021')));
  for(year=2027;year<=2036;year++){
   handlers.pageshow();
   assert.equal(get('memory').children,story);
   assert.equal(get('yearTitle').textContent,'YearCompass · '+year+' / '+(year+1));
   assert.equal(get('yearStory').href,'./year/?lang='+lang);
   assert.match(get('how').textContent,new RegExp(year+'.+'+(year+1)));
  }
 }
});

test('All twelve covers and 48 lake edition PDFs exist',()=>{
 for(const lang of languages){
  const cover=readFileSync(new URL(lang+'.jpg',dir));
  assert.equal(cover.readUInt16BE(0),0xffd8,lang);
  for(const size of formats){
   const file='pdf/'+lang+'-'+size+'.pdf';
   assert.equal(readFileSync(new URL(file,dir)).toString('ascii',0,5),'%PDF-',file);
  }
 }
});
