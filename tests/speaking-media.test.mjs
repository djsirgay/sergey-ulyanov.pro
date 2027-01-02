import {readFileSync, existsSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('press/index.html', root), 'utf8');
const code = readFileSync(new URL('press/media-filters.js', root), 'utf8');
const css = readFileSync(new URL('styles-speaking.css', root), 'utf8');
const attr = (text, name) => text.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] || '';
const tokens = value => value.split(/\s+/).filter(Boolean);
const textContent = markup => markup.replace(/<[^>]*>/g, ' ').replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|nbsp|lt|gt);/gi, (whole, entity) => {
  if (entity.startsWith('#')) return String.fromCodePoint(entity[1].toLowerCase()==='x' ? parseInt(entity.slice(2),16) : parseInt(entity.slice(1),10));
  return {amp:'&',quot:'"',apos:"'",nbsp:' ',lt:'<',gt:'>'}[entity.toLowerCase()] || whole;
}).replace(/\s+/g,' ').trim();
const entries = [...html.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)].filter(([,attrs])=>attr(attrs,'data-media-language')).map(([markup,attrs,body])=>({
  markup,body,textContent:textContent(body),dataset:{mediaLanguage:attr(attrs,'data-media-language'),mediaTopics:attr(attrs,'data-media-topics'),mediaFormat:attr(attrs,'data-media-format')}
}));
const sections = [...html.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)].filter(([,attrs])=>tokens(attr(attrs,'class')).includes('speaking-media-group')).map(([,attrs,body])=>({id:attr(attrs,'id'),body}));
const declarations = selector => Object.fromEntries([...css.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([,selectors])=>selectors.split(',').map(s=>s.trim()).includes(selector)).flatMap(([, ,body])=>body.split(';').filter(s=>s.includes(':')).map(s=>{const colon=s.indexOf(':');return [s.slice(0,colon).trim(),s.slice(colon+1).trim()];})));

function app() {
  const fields = ['language', 'topic', 'format'].map(() => ({value: 'all'}));
  const search = {value:''};
  const cards = entries.map(entry => ({dataset:{...entry.dataset},textContent:entry.textContent,hidden:false}));
  const groups = sections.map(section => {const children=cards.filter((_,index)=>section.body.includes(entries[index].markup));return {id:section.id,children,hidden:false,contains:card=>children.includes(card)};});
  const handlers = {}, form = {hidden:true,addEventListener:(type,callback)=>{handlers[type]=callback;}}, result = {}, empty = {hidden:true};
  const nodes = {'media-filters':form,'media-results':result,'media-empty':empty,'media-search':search};
  fields.forEach((field,index)=>{nodes['media-'+['language','topic','format'][index]]=field;});
  const document = {getElementById:id=>nodes[id],querySelectorAll:selector=>selector==='[data-media-language]'?cards:groups};
  vm.runInNewContext(code, {document});
  return {fields,search,cards,groups,handlers,form,result,empty};
}

test('media library preserves coverage and groups the interviews without duplicates', () => {
  assert.equal(entries.length,30);
  const a=app();assert.deepEqual(a.groups.map(g=>g.children.length),[10,9,11]);
  assert.equal(new Set(a.groups.flatMap(g=>g.children)).size,entries.length,'Every card belongs to a real library section');
  for (const url of ['nashaniva.com/346625','nashaniva.com/327900','Unfiltered Stories','SlavicSac','news.zerkalo.io/life/64426.html','charter97.org/ru/news/2016/10/19/228176/','gay-refugee-belarus-hollywood/']) assert.ok(html.includes(url), url);
  assert.match(html, /paid audience work for Rockin’ Eve with Ryan Seacrest/);
  assert.doesNotMatch(html,/A Belarusian creator in an American series/);
  assert.doesNotMatch(html,/TeachBK|Laskatukhi/i);
  assert.ok(entries.some(e=>/Nasha Niva/i.test(e.textContent)&&/2015/.test(e.textContent)),'The Nasha Niva 2015 archive is included');
});
test('Chris Court appears once in the English audio archive and links to the publisher',()=>{
  const a=app();
  a.fields[0].value='en';
  a.fields[2].value='audio';
  a.handlers.change();
  assert.equal(a.cards.filter(c=>!c.hidden).length,3);
  a.search.value='chris court';
  a.handlers.input();
  const matches=a.cards.filter(c=>!c.hidden);
  assert.equal(matches.length,1);
  assert.ok(a.groups.find(g=>g.id==='creative-cultural-work').contains(matches[0]));
  assert.ok(entries[a.cards.indexOf(matches[0])].body.includes('href="https://chriscourtshow.podbean.com/e/e349-interview-36-sergey-ulyanov/"'));
});
test('featured stories center on the speaker and keep exhibition coverage in the project record',()=>{
  const selected=html.split('id="interviews"')[1].split('</aside>')[0];
  const stories=[...selected.matchAll(/<a class="speaking-story" href="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(stories.length,3);
  for(const host of ['www.buzzsprout.com','www.reallyfrompod.com','www.humanrightsfirst.org'])
    assert.ok(stories.some(url=>new URL(url).hostname===host),host);
  assert.doesNotMatch(html,/scream|www\.complex\.com/i);
  const project=readFileSync(new URL('case-studies/scream-7-complex/index.html',root),'utf8');
  assert.ok(project.includes('https://www.complex.com/pop-culture/a/complexstaff3/scream-7-complex-la-event'));
});
test('a full side profile sits behind the featured stories while About keeps the straight-on photo',()=>{
  const about='/assets/work-2026/sergey-green-portrait.webp';
  assert.ok(readFileSync(new URL('about/index.html',root),'utf8').includes(about));
  const portrait=html.match(/<figure class="speaking-portrait">(<img [^>]+>)/)?.[1]||'';
  assert.equal(attr(portrait,'src'),'/assets/press/sergey-profile.webp');
  assert.equal(attr(portrait,'width'),'1254');
  assert.equal(attr(portrait,'height'),'1254');
  assert.equal(attr(portrait,'alt'),'Sergéy Ulyanov in profile');
  assert.equal(declarations('.speaking-portrait')['grid-column'],'2');
  assert.equal(declarations('.speaking-portrait')['pointer-events'],'none');
  assert.equal(declarations('.speaking-portrait img').height,'auto');
  assert.equal(declarations('.speaking-portrait img')['object-fit'],'contain');
  assert.ok(+declarations('.speaking-selected')['z-index'] > +declarations('.speaking-portrait')['z-index']);
  assert.match(html,/<svg class="speaking-orbits"[^>]+aria-hidden="true"/);
  assert.match(css,/@media\(min-width:1151px\)\{\s*\.speaking-portrait\{[^}]*width:1\d{2}%/);
  assert.match(css,/@media\(max-width:760px\)\{[^@]*\.speaking-portrait\{[^}]*margin:[^}]*-/);
});
test('legacy URLs, jump anchors, genuine images and boundaries remain explicit', () => {
  for (const id of ['main','public-work','creative-cultural-work','bio','themes','interviews','articles','music','contact']) assert.ok(html.includes(`id="${id}"`));
  for(const [,url] of html.matchAll(/src="(\/[^"?]+)(?:\?[^" ]*)?"/g)) assert.ok(existsSync(new URL(url.slice(1),root)),url);
  assert.match(html,/7\.5 years of LGBTQ\+ communications and community outreach/);
  assert.match(textContent(html),/Welcomed into the Refugee Storytellers Collective community in September 2026/);
  assert.match(html,/English · Written profile/);
  assert.match(html,/pre-order/);
  assert.doesNotMatch(html,/winner\.png|cutout-1|crop-20|keynotes|Stanford researcher|professional speaker for 7\.5/);
});
test('all entries visible initially; controls enabled only after successful setup', () => {
  const a=app();assert.equal(a.form.hidden,false);assert.equal(a.cards.filter(c=>!c.hidden).length,entries.length);assert.equal(a.empty.hidden,true);assert.equal(a.result.textContent,`${entries.length} of ${entries.length} media entries.`);
  assert.match(html, /id="media-filters" hidden/);
});
test('language, topic and format combine as AND filters', () => {
  const a=app();a.fields[0].value='en';a.fields[1].value='lgbtq';a.fields[2].value='video';a.handlers.change();
  const visible=a.cards.filter(c=>!c.hidden);assert.equal(visible.length,2);
  for(const card of visible){assert.ok(tokens(card.dataset.mediaLanguage).includes('en'));assert.ok(tokens(card.dataset.mediaTopics).includes('lgbtq'));assert.ok(tokens(card.dataset.mediaFormat).includes('video'));}
  assert.equal(a.groups[1].hidden,true);
});
test('zero results are explicit; reset clears search and restores all actual groups', () => {
  const a=app();a.fields[0].value='ru';a.search.value='__not-a-real-source_404__';a.handlers.input();assert.equal(a.cards.filter(c=>!c.hidden).length,0);assert.equal(a.empty.hidden,false);assert.ok(a.groups.every(g=>g.hidden));
  a.handlers.reset();assert.equal(a.cards.filter(c=>!c.hidden).length,entries.length);assert.equal(a.empty.hidden,true);assert.ok(a.groups.every(g=>!g.hidden));assert.deepEqual(a.fields.map(f=>f.value),['all','all','all']);assert.equal(a.search.value,'');
});
test('related Russian video conversations remain discoverable with video filter', () => {
  const a=app();a.fields[0].value='ru';a.fields[2].value='video';a.handlers.change();
  const visible=a.cards.filter(c=>!c.hidden);assert.ok(visible.length>=4);
  assert.ok(visible.every(c=>tokens(c.dataset.mediaFormat).includes('video')&&tokens(c.dataset.mediaLanguage).includes('ru')));
  assert.ok(entries.some(e=>/Minsk, displacement, and a new creative chapter/.test(e.textContent)));
  assert.doesNotMatch(html, /href="https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be|vimeo\.com)\//, 'Public video links are omitted at Sergey’s request');
  const gpress2025=entries.find(e=>e.body.includes('gpress.info/2025/02/04/'));
  assert.ok(gpress2025);
  assert.doesNotMatch(gpress2025.body,/S8V_GCyhZRQ|LORfxNFFtfE|LGBxk5ojf9I/,'The 2023 conversations are not falsely grouped as 2025 content');
});
test('Russian guest audio is discoverable and native details provide working themes', () => {
  const a=app();a.fields[0].value='ru';a.fields[2].value='audio';a.handlers.change();assert.equal(a.cards.filter(c=>!c.hidden).length,1);
  const themes=html.match(/<div class="speaking-theme-list">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(themes);assert.equal((themes.match(/<details\b/g)||[]).length,5);
  assert.match(html,/Marketing &amp; creative strategy/);
  assert.match(html, /<section class="speaking-themes" id="themes" aria-labelledby="themes-title">/);
  assert.ok(html.includes('id="themes-title"'));
});
test('RAY profile is featured and the radio card points honestly to the station website', () => {
  const profile=entries.filter(e=>e.body.includes('https://www.slavicsac.com/2026/08/17/ulyanov-ray/'));
  assert.equal(profile.length,1,'The RAY interview has one library card, not a duplicate');
  const radio=entries.find(e=>e.body.includes('375radio.com/en'));
  assert.ok(radio,'The radio card links to the station requested by Sergey');
  assert.match(radio.body,/>Visit 375 Radio ↗<\/a>/);
  assert.doesNotMatch(radio.body,/Listen from 36:00|open\.spotify\.com\/episode\/72cz31/,'Station homepage is not presented as a direct timestamped episode link');
  assert.match(radio.body,/src="\/assets\/press\/belarus-podcast-2026.webp"/,'The original photo supplies Vasil’s unchanged half');
  assert.match(radio.body,/src="\/assets\/press\/belarus-podcast-retouched-20260910.jpg"/);
  assert.match(radio.body,/Retouched preview/);
  assert.match(radio.body,/Russian-language guest conversation|Русский/);
  assert.doesNotMatch(radio.body,/A Belarusian-language conversation/);
  assert.equal(declarations('.press-page .press-card .press-radio-preview .press-radio-retouch')['clip-path'],'inset(0 50% 0 0)','Retouch must affect only Sergey’s left half');
  assert.equal(declarations('.press-page .press-card .press-radio-preview img').transform,'none','Hover must not move the seam between original and retouched halves');
});
test('new media are credited by original source, format and actual segment rather than inflated counts',()=>{
  const podcast=entries.filter(e=>e.body.includes('reallyfrompod.com/podcast/episode-21-sergey-ulyanov-belarus-ukraine-asylum'));
  assert.equal(podcast.length,1);
  assert.equal(podcast[0].dataset.mediaLanguage,'en');
  assert.deepEqual(tokens(podcast[0].dataset.mediaFormat),['audio','article']);
  assert.match(podcast[0].body,/Oct 21, 2026/);
  assert.match(podcast[0].body,/one feature/);
  const rubic=entries.filter(e=>e.body.includes('zhizn-posle-ubezhishha'));
  assert.equal(rubic.length,1);
  assert.equal(rubic[0].dataset.mediaLanguage,'ru','Automatic dubbing is not counted as an original English interview');
  assert.deepEqual(tokens(rubic[0].dataset.mediaFormat),['article','video']);
  assert.match(rubic[0].body,/Sep 4 \/ 17, 2026/);
  assert.match(rubic[0].body,/zhizn-posle-ubezhishha/);
  const belsat=entries.filter(e=>e.body.includes('Раніца з Белсатам'));
  assert.equal(belsat.length,1);
  assert.equal(belsat[0].dataset.mediaFormat, 'video');
  assert.match(belsat[0].body,/35:08/);
  assert.match(belsat[0].body,/September 2026/);
  assert.doesNotMatch(belsat[0].body,/Sep 26|55 tracks|research validation/);
  assert.match(html,/"dateModified":"2027-01-01"/);
});
test('press metadata has readable page-scoped type and primary hover text stays dark',()=>{
  assert.match(css,/\.press-page \.press-source-mark\{font-size:14px/);
  assert.equal(declarations('.press-page .media-language')['font-size'],'14px');
  assert.equal(declarations('.press-page .speaking-story small')['font-size'],'14px');
  assert.equal(declarations('.press-page .btn.primary:hover').color,'#0a0c09');
});
test('multilingual articles appear under each supplied language without duplicate cards',()=>{
  const a=app(), bilingual=a.cards.find(c=>tokens(c.dataset.mediaLanguage).includes('en')&&tokens(c.dataset.mediaLanguage).includes('ru'));
  assert.ok(bilingual,'The bilingual SlavicSac profile has both language labels');
  for(const language of ['en','ru']){a.fields[0].value=language;a.handlers.change();assert.equal(bilingual.hidden,false);}
  a.fields[0].value='be';a.handlers.change();assert.equal(bilingual.hidden,true);
});
test('search matches all words, Unicode normalization, case and visible card text',()=>{
  const a=app();assert.equal(typeof a.handlers.input,'function');
  a.search.value='  SLAVICSAC   ＲＡＹ  ';a.handlers.input();
  const visible=a.cards.filter(c=>!c.hidden);assert.ok(visible.length>0);
  assert.ok(visible.every(c=>/slavicsac/i.test(c.textContent)&&/ray/i.test(c.textContent)));
  assert.equal(a.result.textContent,`${visible.length} of ${entries.length} media entries.`);
  a.search.value+=' __no_such_interview__';a.handlers.input();assert.equal(a.cards.filter(c=>!c.hidden).length,0);
});
test('search and dropdowns intersect; submit is handled without navigation',()=>{
  const a=app();a.fields[0].value='ru';a.fields[1].value='culture';a.fields[2].value='article';a.search.value='ray';
  let prevented=false;a.handlers.submit({preventDefault(){prevented=true;}});assert.equal(prevented,true);
  const visible=a.cards.filter(c=>!c.hidden);assert.ok(visible.length>0);
  assert.ok(visible.every(c=>tokens(c.dataset.mediaLanguage).includes('ru')&&tokens(c.dataset.mediaTopics).includes('culture')&&tokens(c.dataset.mediaFormat).includes('article')&&/ray/i.test(c.textContent)));
  for(const group of a.groups)assert.equal(group.hidden,!group.children.some(c=>!c.hidden));
});
test('plain Sergey search also finds the accented public spelling Sergéy',()=>{
  const a=app();a.search.value='Sergey';a.handlers.input();
  const visible=a.cards.filter(c=>!c.hidden);assert.ok(visible.length>0);
  assert.ok(visible.some(c=>c.textContent.includes('Sergéy')));
  assert.ok(visible.every(c=>(c.textContent+' '+c.dataset.mediaTopics).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().includes('sergey')));
});
test('brand typography and the specific Ocean Grey cover are preserved', () => {
  const css = readFileSync(new URL('styles-speaking.css', root), 'utf8');
  const home = readFileSync(new URL('site-fragments/00-head.html', root), 'utf8');
  const fontStylesheet = text => text.match(/<link href="(https:\/\/fonts\.googleapis\.com\/css2\?family=[^"]+)" rel="stylesheet">/)?.[1];
  assert.equal(fontStylesheet(html),fontStylesheet(home),'Speaking must load the same chosen brand fonts as the main site');
  assert.doesNotMatch(html, /family=Inter/);
  assert.doesNotMatch(css, /font-inter/);
  assert.match(css, /font-family:var\(--brand-display\)/);
  assert.match(html, /src="\/assets\/press\/ray-ocean-grey\.jpg" width="2048" height="2048"/);
  assert.doesNotMatch(html, /folio-02-vinyl\.webp/);
});
test('square sleeve is responsive without stretching its HTML intrinsic height', () => {
  const css = readFileSync(new URL('styles-speaking.css', root), 'utf8');
  const imageRules=[...css.matchAll(/\.speaking-release-artwork>img\{([^}]+)\}/g)].map(match=>match[1]);
  assert.ok(imageRules.length);
  const base=imageRules[0];
  for(const declaration of ['width:100%','max-width:100%','height:auto','aspect-ratio:1 / 1','object-fit:contain']) assert.ok(base.includes(declaration),declaration);
  for(const rule of imageRules) assert.doesNotMatch(rule,/(?:^|;)height:(?!auto(?:;|$))[^;]+/,'No breakpoint may restore a fixed intrinsic height');
  assert.match(css,/grid-template-columns:minmax\(0,\.8fr\) minmax\(0,1\.2fr\)/);
  assert.match(html,/styles-speaking\.css\?v=[^"\s]+/,'The stylesheet remains cache-versioned');
});
test('homepage typography and reachable mobile navigation remain deliberate',()=>{
  assert.equal(declarations('.press-page h1')['font-weight'],'700');
  assert.ok(parseFloat(declarations('.press-page .speaking-intro h1')['line-height'])<=1,'Display leading stays compact like the homepage');
  assert.equal(declarations('.speaking-eyebrow')['font-weight'],'400');
  assert.ok(parseFloat(declarations('.speaking-theme-list summary')['min-height'])>=44);
  const nav=html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/g)||[];
  assert.equal(nav.length,2,'Shared navigation followed by a section index');
  assert.match(nav[1],/class="speaker-index" aria-label="Speaking and media sections"/);
  assert.equal(declarations('.speaker-index').position,'sticky');
  assert.equal(declarations('.speaker-index').top,'var(--speaker-header)');
  assert.deepEqual([...nav[1].matchAll(/href="#([^"]+)"/g)].map(m=>m[1]), ['speaking','articles','projects','bio']);
  assert.doesNotMatch(nav[1],/index-wide|<details/);
  assert.deepEqual([...html.matchAll(/data-press-view="([^"]+)"/g)].map(m=>m[1]), ['speaking','articles','projects','bio']);
  for (const id of ['interviews','themes','bio','authored-research','articles','public-work','creative-cultural-work','media-archive','music','projects','contact']){
    assert.equal(html.split('id="'+id+'"').length,2,id);
  }
  assert.match(css,/\.speaker-index-row > a \{justify-content:center;min-width:44px/);
  assert.match(nav[0],/class="personal-nav[^"]*" aria-label="Primary"/);
  assert.match(nav[0],/href="\/press\/" aria-current="page"/);
  assert.doesNotMatch(html,/speaking-jumps|<style>[^<]*wordmark/);
  assert.doesNotMatch(css,/speaking-jumps|\.wordmark\b/);
  const shared=readFileSync(new URL('styles-portfolio-navigation.css',root),'utf8');
  assert.match(shared,/\.personal-nav \.nav-links > a\s*[,{}][^{]*\{[^}]*min-height:\s*44px/);
  const hero=html.match(/<section class="speaking-hero"[^>]*>([\s\S]*?)<\/section>/)?.[1]||'';
  assert.match(hero,/<a class="btn primary" href="\/work-with-me\/#speaking">Invite me to speak/);
  assert.match(hero,/<a class="speaking-link" href="#articles">Explore all 30 interviews and stories/);
  assert.equal(declarations('.speaking-actions').display,'flex');
  assert.equal(declarations('.speaking-link')['min-height'],'44px');
  const contact=html.split('id="contact"')[1].split('</section>')[0];
  assert.match(contact,/href="mailto:ulyanoow@gmail\.com">ulyanoow@gmail\.com<\/a>/);
  assert.equal((html.match(/href="mailto:/g)||[]).length,1,'Only the visible address opens a mail app');
  assert.equal((html.match(/href="\/work-with-me\/#speaking"/g)||[]).length,2,'Hero and shared contact open the speaking form without a duplicate in Bio');
  assert.ok(contact.includes('href="/work-with-me/#speaking"'));
  for(const [,hash] of html.matchAll(/<a\b[^>]*href="(#[^"]+)"/g))assert.ok(html.includes('id="'+hash.slice(1)+'"'),hash);
  assert.match(css,/prefers-reduced-motion\s*:\s*reduce/);
});
test('vinyl sleeve is a real store link, with correct album title and accessible motion', () => {
  const css = readFileSync(new URL('styles-speaking.css', root), 'utf8');
  const sleeve = html.match(/<a class="speaking-release-art"([\s\S]*?)<\/a>/)?.[1];
  assert.ok(sleeve);
  assert.match(sleeve,/href="https:\/\/www\.nostalgairecordz\.com\/releases\/ray-ocean-grey"/);
  assert.match(sleeve,/aria-label="Explore Sergéy — Ray \(10th Anniversary Edition\)/);
  assert.match(sleeve,/class="speaking-vinyl" aria-hidden="true"/);
  assert.match(sleeve,/src="\/assets\/press\/ray-ocean-grey.jpg"/);
  assert.match(html,/<h3><a [^>]+>Ray <span class="speaking-album-subtitle">\(10th Anniversary Edition\)<\/span>/);
  assert.match(html,/Ocean Grey · Original Edition · Vinyl LP/);
  assert.doesNotMatch(html,/<h2>RAY — Ocean Grey<\/h2>/);
  assert.match(css,/@media\(hover:none\)\{\.speaking-vinyl/);
  assert.match(css,/@media\(prefers-reduced-motion:reduce\)\{\.speaking-vinyl\{transition:none/);
  assert.match(css,/\.speaking-release-art:focus-visible \.speaking-vinyl/);
});
test('the sourced longer story is collapsed and separate from the short bio', () => {
  const story = html.match(/<details class="speaking-longer-story">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(story);
  assert.match(story, /The longer story: displacement, support, and rebuilding/);
  assert.match(story, /via Mexico, spent nearly a month in detention, and was granted asylum in 2024/);
  assert.match(story, /Human Rights First helped connect him with pro bono counsel at Cooley LLP/);
  assert.match(story, /https:\/\/nashaniva\.com\/ru\/339284/);
  assert.match(story, /https:\/\/www\.humanrightsfirst\.org\/library\/never-lose-yourself-how-music-helped-sergey-reclaim-his-future/);
  assert.doesNotMatch(story, /released him|release from detention|legal advice/);
  assert.doesNotMatch(html, /<details class="speaking-longer-story" open/);
});

test('phone photos retain complete frames, including wide phones below 761px', () => {
  assert.equal(declarations('.speaking-story>img')['object-fit'],'contain','Small story previews must not crop faces at either edge');
  assert.match(css,/@media\(max-width:760px\),\(hover:none\) and \(pointer:coarse\)\{\s*\.press-page \.press-card-media\{height:auto;flex:0 0 auto\}/,'Natural photo heights must cover wide phones and touch-device landscape orientation');
  assert.equal(declarations('.press-page .press-card-media img').height,'auto');
  assert.equal(declarations('.press-page .press-card-media img')['object-fit'],'contain');
  assert.equal(declarations('.press-page .press-card:hover .press-card-media img').transform,'none','Touch and mobile hover must not reintroduce edge cropping');
  assert.equal(declarations('.speaking-portrait img')['object-fit'],'contain','Mobile hero portrait keeps its full frame');
});

test('speaker kit offers an introduction for organizers with copy and select fallback',()=>{
  const intro=html.match(/<p id="speaker-short-bio"[^>]*>([\s\S]+?)<\/p>/)?.[1];
  assert.ok(intro && textContent(intro).split(' ').length<85);
  assert.match(intro,/Sergey ϟ Studio/);
  assert.match(intro,/NostalgAI Recordz/);
  assert.match(html,/button hidden type="button" id="copy-bio" aria-controls="speaker-short-bio"/);
  const script=readFileSync(new URL('press/sections.js',root),'utf8');
  assert.ok(script.includes("navigator.clipboard.writeText(bio.textContent.trim())"));
  assert.ok(script.includes('selection.selectAllChildren(bio)'));
});

test('media views retain direct links and each disclosure has a title, source and format',()=>{
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
  for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.equal(ids.filter(id=>id===anchor).length,1,anchor);
  }
  for (const {body,dataset} of entries) {
    assert.match(body,/<h3\b/);
    assert.match(body,/class="detail-label"/);
    assert.match(body,/class="media-language"/);
    assert.ok(dataset.mediaFormat);
  }
  assert.match(html,/aria-controls="media-fields"/);
  assert.ok(ids.includes('media-fields'));
  assert.ok(html.indexOf('/press/media-filters.js') < html.indexOf('/press/sections.js'));
});

test('the speaker introduction and downloadable portrait work independently',()=>{
  const bio = html.split('data-press-view="bio"')[1].split('id="contact"')[0];
  const intro = bio.split('id="speaker-short-bio"')[1].split('</p>')[0];
  assert.match(intro, /LGBTQ\+ rights and the immigrant experience/);
  assert.match(bio, /href="\/assets\/work-2026\/sergey-green-portrait.webp" download=/);
  assert.doesNotMatch(intro, /<img|Download portrait/);
});

test('Projects keeps old anchors and links directly to teaching, research and community work',()=>{
  const projects = html.split('data-press-view="projects"')[1].split('data-press-view="bio"')[0];
  for (const id of ['music','authored-research','related-work']) {
    assert.equal(projects.split('id="'+id+'"').length, 2);
  }
  for(const url of ['https://research.sergey-ulyanov.pro/?lang=en','/joyofphonetics/?guide=teacher',
    '/joyofphonetics/?guide=student','/downloads/GUCHNA-Technical-Report-v1.0.pdf',
    ...['belarusian-language-systems','release-to-commerce','ai-compliance-platform','community-advocacy'].map(slug=>'/case-studies/'+slug+'/')]){
    assert.ok(projects.includes('href="'+url+'"'),url);
  }
});

test('speaker landing gives the media count, profile and story without claiming an award',()=>{
  const landing=html.split('data-press-view="speaking"')[1].split('data-press-view="articles"')[0];
  assert.ok(landing.includes('Explore all '+entries.length+' interviews and stories'));
  assert.ok(landing.includes('www.refugeestorytellerscollective.org/members/sergy-ulyanov'));
  assert.ok(landing.includes('www.humanrightsfirst.org/library/never-lose-yourself'));
  assert.doesNotMatch(landing,/award-winning|spokesperson|speaker for Human Rights First/i);
});

test('project counts follow a single collection, with deep links and first-party evidence',()=>{
  const collection=html.split('data-press-view="projects"')[1].split('data-press-view="bio"')[0];
  const topics=[...collection.matchAll(/data-project-topics="([^"]+)"/g)].map(m=>tokens(m[1]));
  const filters=[...collection.matchAll(/data-project-filter="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(topics.length,12);
  assert.deepEqual(filters,['all','research','ai','learning','music','community']);
  for(const key of filters.slice(1)){
    const anchor='id="projects-'+key+'"';
    assert.ok(collection.split('<header class="project-lead">')[0].includes(anchor));
    assert.ok(collection.includes('href="#projects-'+key+'" data-project-filter="'+key+'"'));
    assert.equal(topics.filter(t=>t.includes(key)).length, {research:4, ai:5, learning:3, music:5, community:2}[key]);
  }
  assert.ok(topics.flat().every(t=>filters.includes(t)));
  assert.ok(collection.includes('https://soundcloud.com/djsirgay/belarus'));
  assert.match(collection,/55 Belarusian-language tracks/);
  assert.doesNotMatch(collection,/I (performed|played) at Burning Man|Stanford/);
  for(const address of ['https://research.sergey-ulyanov.pro/protocol/?lang=en#instrument','/first-light/','/case-studies/label-operations/','https://www.refugeestorytellerscollective.org/members/sergy-ulyanov']){
    assert.ok(collection.includes('href="'+address+'"'),address);
  }
});

test('Every project heading and visual open the same destination without scripting',()=>{
  const projects=html.split('data-press-view="projects"')[1].split('data-press-view="bio"')[0];
  const cards=[...projects.matchAll(/<article [^>]+>([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length,12);
  for(const [,card] of cards){
    const links=[...card.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    const art = links.find(([, ,body])=>/<img |class="project-result"/.test(body));
    const title = links.find(([markup,,body])=>body.includes('<h3>')||card.includes('<h3>'+markup));
    assert.ok(art && title,card.slice(0,125));
    assert.equal(art[1],title[1]);
    assert.doesNotMatch(card,/<a [^>]*>(?:(?!<\/a>)[\s\S])*<a /);
  }
});
