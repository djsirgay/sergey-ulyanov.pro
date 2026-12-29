import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const selected=/Of my five entries, “IN PROGRESS” was the one selected for the exhibition/;
const official=/href="https:\/\/www\.complex\.com\/pop-culture\/a\/complexstaff3\/scream-7-complex-la-event"/;

test('SCREAM case distinguishes the five works created from one selected gallery work',()=>{
 const html=read('case-studies/scream-7-complex/index.html');
 assert.match(html,/<h1>SCREAM 7<\/h1>/);
 assert.match(html,/I designed five posters for SCREAM 7/);
 assert.match(html,/“IN PROGRESS” was one of the winning posters exhibited at Complex LA in February 2026/);
 assert.match(html,selected);
 assert.match(html,/directed the artwork and designed all five posters/);
 assert.match(html,/Paramount Pictures and Complex presented the SCREAM 7 showcase/);
 assert.match(html,/Leave two names unchecked/);
 assert.match(html,/Only Gale and Sidney remain/);
 assert.match(html,official);
 assert.doesNotMatch(html,/The five works were presented|A coherent series selected for exhibition|(?:commissioned|hired) by (?:Paramount|Complex)/i);
});

test('case metadata and work summaries do not claim that all five pieces were selected',()=>{
 const html=read('case-studies/scream-7-complex/index.html');
 for(const name of ['description','og:description','twitter:description']){
  const meta=html.match(new RegExp('<meta (?:name|property)="'+name+'" content="([^"]+)"'))?.[1];
  assert.ok(meta?.includes('IN PROGRESS'));
  assert.match(meta,/five posters/);
  assert.match(meta,/“IN PROGRESS” was one of the winning posters/);
 }
 const page=read('work/index.html');
 assert.match(page,/I designed five posters for SCREAM 7\. “IN PROGRESS” was one of the winning posters exhibited at Complex LA/);
 assert.doesNotMatch(page,/Five suspense-driven (?:visual )?directions selected/);
 const evidence=read('evidence/index.html');
 assert.match(evidence,selected);
 assert.doesNotMatch(evidence,/Exhibited visual series/);
});

test('award page distinguishes the fog design from the work on display and preserves the evidence',()=>{
 const page=read('recognition/complex/index.html');
 assert.match(page,/Ghostface in the fog is a separate design/);
 assert.match(page,/My poster “IN PROGRESS” was one of the winning works exhibited at Complex LA in February 2026/);
 assert.match(page,/href="\/assets\/work-2026\/recognition\/scream-exhibition\.webp"/);
 assert.match(page,official);
});
