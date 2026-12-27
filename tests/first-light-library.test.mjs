import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=path=>readFileSync(new URL('../first-light/'+path,import.meta.url),'utf8');
const languages=[...read('index.html').matchAll(/data-lang="(\w+)"/g)].map(m=>m[1]);
const window={};
for(const script of ['library-copy','journeys','streams'])runInNewContext(read(script+'.js'),{window});
const {BreathJourneys:journeys,BreathWords:words,BreathStreams:media}=window;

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
