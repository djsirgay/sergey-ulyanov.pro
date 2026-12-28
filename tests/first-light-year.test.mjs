import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

const dir=new URL('../first-light/year/',import.meta.url);
const read=file=>readFileSync(new URL(file,dir),'utf8');
const markup=read('index.html');
const languages=[...read('../index.html').matchAll(/data-lang="(\w+)"/g)].map(m=>m[1]);
const formats=[...markup.matchAll(/<input type="radio" name="size" value="(\w+)"/g)].map(m=>m[1]);

function openPage(lang){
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
 const document={documentElement:{},getElementById:id=>fields[id]};
 const window={};
 const location={href:'https://example.org/first-light/year/?lang='+lang+'#guide'};
 const history={replaceState(_state,_title,url){location.href=url.href}};
 function Option(name,value){this.name=name;this.value=value}
 runInNewContext(read('strings.js')+read('journal.js'),{window,document,history,location,URL,Option});
 function setLanguage(code){
  fields.language.value=code;
  fields.language.change();
 }
 function select(value){
  const target=radios.find(radio=>radio.value===value);
  for(const radio of radios)radio.checked=radio===target;
  fields.sizes.change({target});
 }
 return {fields,radios,document,location,copy:window.YearPrint,setLanguage,select};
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
   assert.equal(fields['step'+i].textContent,step);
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
