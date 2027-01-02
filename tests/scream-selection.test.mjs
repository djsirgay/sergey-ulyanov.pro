import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {workCards} from './work-cards.mjs';
import assert from 'node:assert/strict';

const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const summary='I designed five posters for SCREAM 7. Complex LA exhibited “IN PROGRESS” in February 2026.';
const selected=/Of my five entries, “IN PROGRESS” was the one selected for the exhibition/;
const official=/href="https:\/\/www\.complex\.com\/pop-culture\/a\/complexstaff3\/scream-7-complex-la-event"/;

test('SCREAM case distinguishes the five works created from one selected gallery work',()=>{
 const html=read('case-studies/scream-7-complex/index.html');
 assert.match(html,/<h1>SCREAM 7<\/h1>/);
 assert.match(html,/I designed five posters for SCREAM 7/);
 assert.ok(html.includes('<p class="deck">'+summary+'</p>'));
 assert.match(html,/Complex selected “IN PROGRESS” for its February 2026 exhibition in Los Angeles\./);
 assert.ok(html.includes('alt="IN PROGRESS / Exhibited at Complex LA"'));
 assert.ok(html.includes('alt="Sergéy Ulyanov beside “IN PROGRESS” at Complex LA"'));
 assert.doesNotMatch(html,/\b(?:winner|winning|won)\b/i);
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
  assert.equal(meta,summary);
 }
 const page=read('work/index.html');
 const cards=workCards(page).filter(card=>card.href==='/case-studies/scream-7-complex/');
 assert.equal(cards.length,1);
 const card=cards[0].markup.replace(/>\s+</g,'><');
 assert.ok(card.includes('<h3>SCREAM 7</h3><p>'+summary+'</p><span class="card-outcome">Key art · Complex LA exhibition</span>'));
 assert.doesNotMatch(page,/Five suspense-driven (?:visual )?directions selected/);
 const evidence=read('evidence/index.html');
 assert.match(evidence,selected);
 assert.doesNotMatch(evidence,/Exhibited visual series/);
});

test('the source, About, Work and recognition record consistently identify the exhibited poster',()=>{
 const data=JSON.parse(read('scripts/site-content.json'));
 const project=data.case_plans.find(item=>item.id==='scream7_complex');
 assert.equal(project.card_summary,summary);
 assert.match(project.scope_note,selected);
 assert.equal(project.images[0].caption,'IN PROGRESS / Exhibited at Complex LA');
 assert.doesNotMatch(JSON.stringify(project),/\b(?:winner|winning|won)\b/i);
 for(const file of ['about/index.html','work/index.html']){
  const section=file.startsWith('about/') ? read(file).split('class="experience-grid"')[1] : read(file);
  const card=section.split('href="'+project.route+'"')[1].split('</a>')[0];
  assert.ok(card.includes('<h3>SCREAM 7</h3><p>'+summary+'</p>'),file);
 }
 const record=read('evidence/index.html').split('id="award-complex"')[1].split('</article>')[0];
 assert.match(record,/My poster “IN PROGRESS” was one of the winning works exhibited at Complex LA in February 2026/);
 assert.match(record,/href="\/recognition\/complex\/"/);
 const brandLinks=read('index.html').split('href="'+project.route+'"').slice(1).map(link=>link.split('</a>')[0]);
 for(const [name,src] of [['Paramount Pictures',project.logo],['Complex','/about/marks/complex.svg']]){
  assert.ok(brandLinks.some(link=>link.includes('src="'+src+'"') && link.includes('alt="'+name+'"')),name);
 }
});

test('award page distinguishes the fog design from the work on display and preserves the evidence',()=>{
 const page=read('recognition/complex/index.html');
 assert.match(page,/Ghostface in the fog is a separate design/);
 assert.match(page,/My poster “IN PROGRESS” was one of the winning works exhibited at Complex LA in February 2026/);
 assert.match(page,/href="\/assets\/work-2026\/recognition\/scream-exhibition\.webp"/);
 assert.match(page,official);
});
