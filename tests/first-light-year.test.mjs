import {readFileSync,readdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const dir=new URL('../first-light/year/',import.meta.url);
const read=file=>readFileSync(new URL(file,dir),'utf8');
const markup=read('index.html');
const languages=[...read('../index.html').matchAll(/data-lang="(\w+)"/g)].map(m=>m[1]);
test('YearCompass: no digital workbook or user storage, printable edition with attribution',()=>{
 assert.doesNotMatch(markup+read('journal.js'),/textarea|contenteditable|localStorage|sessionStorage|indexedDB|content\.js|Two Shores|digital/i);
 assert.match(markup,/yearcompass\.com/);
 assert.match(markup,/by-nc-sa\/4\.0/);
 assert.match(markup,/id="download" download/);
});
test('YearCompass: all twelve languages open the actual print files; Latvian uses the imposed A4 file',()=>{
 const found=new Set();
 function node(){return {addEventListener(type,fn){this[type]=fn},setAttribute(){},append(...args){this.children.push(...args)},children:[],replaceChildren(){this.children=[]},add(){}}}
 const fields={},document={documentElement:{},getElementById:id=>fields[id]??=node(),createElement:node};
 const window={};
 const history={replaceState(){}};
 const location={href:'https://example.org/first-light/year/?lang=bad'};
 runInNewContext(read('strings.js')+read('journal.js'),{window,document,history,location,URL,Option:function(){}});
 assert.equal(document.documentElement.lang,'en');
 assert.deepEqual(Object.keys(window.YearPrint).sort(),languages.slice().sort());
 for(const lang of languages){
  fields.language.value=lang;
  fields.language.change();
  assert.equal(document.documentElement.lang,lang);
  assert.equal(fields.cover.src,'2026-27/'+lang+'.jpg');
  assert.ok(readFileSync(new URL(fields.cover.src,dir)).length>500);
  assert.equal(fields.sizes.children.length,lang==='en'?4:lang==='lv'?1:2);
  for(const label of fields.sizes.children){
   const [radio,name]=label.children;radio.change();
   const file=fields.download.href;
   assert.ok(fields.lead.textContent&&fields.caption.textContent&&fields.help.textContent);
   assert.ok(file.startsWith('2026-27/'+lang+'-')&&file.endsWith('-printable.pdf'));
   assert.equal(readFileSync(new URL(file,dir)).subarray(0,5).toString(),'%PDF-');
   if(lang==='lv'){assert.match(name,/A5/);assert.match(file,/-A4-printable.pdf$/)}
   found.add(fields.download.download);
  }
 }
 assert.equal(found.size,25);
 assert.deepEqual([...found].sort(),readdirSync(new URL('2026-27/',dir)).filter(f=>f.endsWith('.pdf')).sort());
});
