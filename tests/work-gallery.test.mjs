import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { attr, tokens, workCards } from './work-cards.mjs';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const html = read('work/index.html');
const registry = JSON.parse(read('scripts/site-content.json'));
const cards = workCards(html);
const routes = cards.map(card => card.href);
const published = readdirSync(new URL('case-studies/', root), { withFileTypes: true })
  .filter(entry => entry.isDirectory() && existsSync(new URL('case-studies/' + entry.name + '/index.html', root)))
  .map(entry => '/case-studies/' + entry.name + '/');
const additions = [
  'spiketon-m1', '20-minutes-to-doors', 'guest-list-review', 'joy-of-phonetics', 'rentprimeroom',
  'music-without-makeup', 'field-tour', 'motor-show', 'exodus-triada', 'music-premieres',
  'label-operations', 'frandesa-identity', 'palacio', 'guchna', 'unmute-belarus'
];
const community = [
  'belarusian-language-systems', 'health-outreach', 'youth-media', 'refugee-storytelling', 'charity-concerts'
];

test('Work lists every published case once, including past, new and community work', () => {
  assert.equal(routes.length, new Set(routes).size, 'A project must have just one card across all categories');
  assert.deepEqual([...routes].sort(), [...published].sort());
  assert.ok(registry.case_plans.length >= 21);
  for (const { route } of registry.case_plans) assert.ok(routes.includes(route), route);
  for (const slug of [...additions, ...community]) assert.ok(routes.includes('/case-studies/' + slug + '/'), slug);
  for (const { markup, href } of cards) {
    assert.equal((markup.match(/<a\b/g) || []).length, 1, href);
    assert.ok(/<h3\b[^>]*>\s*[^<\s]/.test(markup), href);
  }
});

test('Work preserves the relative order of the featured homepage projects', () => {
  const priority = registry.home_case_priority.map(id => registry.case_plans.find(item => item.id === id).route);
  assert.deepEqual(routes.filter(route => priority.includes(route)), priority);
  const vw = routes.indexOf('/case-studies/volkswagen/');
  assert.ok(vw >= 0 && vw < routes.indexOf('/case-studies/scream-7-complex/'));
});

test('Work filters have distinct links, show relevant cards and cover every category', () => {
  const filters = [...html.matchAll(/<a\b([^>]*)>/g)].map(match => match[1])
    .filter(attributes => attr(attributes, 'data-filter') !== undefined);
  const names = filters.map(attributes => attr(attributes, 'data-filter'));
  assert.equal(new Set(names).size, names.length);
  for (const name of ['all', 'campaigns', 'film', 'print', 'products', 'community', 'research', 'events', 'tools']) {
    assert.ok(names.includes(name), 'Missing filter ' + name);
  }
  for (const attributes of filters) {
    const name = attr(attributes, 'data-filter');
    if (name === 'all') continue;
    assert.equal(attr(attributes, 'href'), '#' + name);
    assert.ok(cards.some(card => card.categories.includes(name)), 'Empty category ' + name);
  }
  for (const { href, categories } of cards) {
    assert.ok(categories.length, href);
    assert.equal(new Set(categories).size, categories.length, href);
    for (const category of categories) assert.ok(names.includes(category), href + ' ' + category);
  }
  for (const slug of community) {
    assert.ok(cards.find(card => card.href === '/case-studies/' + slug + '/')?.categories.includes('community'), slug);
  }
});

// Stop at the matching closing tag. A page banner or footer thumbnail is not a visual inside the story.
function storyContent(page) {
  const start = [...page.matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)]
    .find(match => tokens(match[2], 'class').includes('folio-story'));
  if (!start) return;
  const offset = start.index + start[0].length;
  const tags = new RegExp('<(/?)' + start[1] + '\\b[^>]*>', 'gi');
  tags.lastIndex = offset;
  let depth = 1;
  for (const tag of page.matchAll(tags)) {
    depth += tag[1] ? -1 : 1;
    if (depth === 0) return page.slice(offset, tag.index);
  }
}

test('every case, including community work, has its own visual presentation on the page', () => {
  assert.ok(published.length);
  for (const route of published) {
    const story = storyContent(read(route.slice(1) + 'index.html'));
    assert.ok(story, 'Missing or unclosed story on ' + route);
    assert.ok(/<(?:img|video)\b/.test(story), 'No visual inside the story on ' + route);
    for (const [, attributes] of story.matchAll(/<(?:img|video|source)\b([^>]*)>/g)) {
      for (const key of ['src', 'poster']) {
        const source = attr(attributes, key);
        if (!source) continue;
        const url = new URL(source, 'https://sergey-ulyanov.pro' + route);
        if (url.origin === 'https://sergey-ulyanov.pro') {
          assert.ok(existsSync(new URL(url.pathname.slice(1), root)), route + ' missing ' + source);
        }
      }
    }
  }
});

test('A New Breath opens with the captioned film and keeps the presentation and live practice', () => {
  const page = read('case-studies/a-new-breath/index.html');
  assert.match(page, /href="\/first-light\/"/);
  const story = storyContent(page);
  const films = [...story.matchAll(/<video\b([^>]*)>([\s\S]*?)<\/video>/g)];
  assert.equal(films.length, 1);
  const [film, attributes, body] = films[0];
  assert.ok(story.indexOf(film) < story.indexOf('62.webp'));
  assert.equal(attr(attributes, 'src'), '/assets/work-stories/lake/a-new-breath.mp4');
  assert.equal(attr(attributes, 'preload'), 'none');
  assert.ok(attr(attributes, 'poster'));
  const [, track] = body.match(/<track\b([^>]*)>/);
  assert.equal(attr(track, 'kind'), 'captions');
  assert.equal(attr(track, 'srclang'), 'en');
  const captions = read(attr(track, 'src').slice(1));
  assert.match(captions, /^WEBVTT/);
  assert.match(captions, /the lake is still here/);
});

for (const [slug,english,feature] of [
  ['vanya-kilar','/ik/#home','/ik/credits/'],
  ['aleksei-volkov','/demo/av/?lang=en','/demo/av/?lang=en#research']
]) test(slug+' opens in English and includes accessible film and three visual plates',()=>{
  const url='/case-studies/'+slug+'/';
  assert.ok(routes.includes(url));
  const page=read(url.slice(1)+'index.html'),story=storyContent(page);
  for (const link of [english,feature]) assert.ok(page.includes('href="'+link+'"'),link);
  assert.equal((story.match(/data-enlarge/g)||[]).length,3);
  assert.equal((story.match(/<video /g)||[]).length,1);
  assert.match(story,/kind="captions" [^>]*srclang="en"/);
  const vtt=read(story.match(/<track [^>]*src="([^"]+)"/)[1].slice(1));
  assert.match(vtt,/^WEBVTT/);
  assert.ok(vtt.includes(slug==='vanya-kilar'?'Dangerous and Moving':'283 patients'));
  assert.ok(read('sitemap.xml').includes(url+'</loc>'));
});

test('physician demo and contact files use the same address and retire the old route', () => {
  const path = 'demo/av/';
  const url = 'https://sergey-ulyanov.pro/' + path;
  const page = read(path + 'index.html');
  assert.ok(!existsSync(new URL('md/', root)));
  assert.ok(page.includes('name="robots" content="noindex,nofollow,noarchive"'));
  for (const id of ['research', 'card']) assert.ok(page.includes('id="' + id + '"'));
  assert.ok(page.includes('property="og:url" content="' + url + '"'));
  assert.ok(read(path + 'settings.js').includes(JSON.stringify(url)));
  assert.ok(read(path + 'Aleksei-Volkov.vcf').includes('URL;TYPE=WORK:' + url));
});

test('Work directory offers three paths to one collection with accurate counts and return links',()=>{
  const groups=[...html.matchAll(/<section class="folio-group"[^>]*>([\s\S]*?)<\/section>/g)];
  assert.equal(groups.length,3);
  const js=read('work/gallery.js');
  const assets = page => page.match(/\/work\/gallery\.(?:css|js)\?v=\d+/g);
  assert.equal(assets(html).length,2);
  for(const route of routes) assert.deepEqual(assets(read(route.slice(1)+'index.html')),assets(html),route);
  for(const [,group] of groups) {
    const entries=[...group.matchAll(/data-filter="([\w-]+)"[^>]*>([^<>]+)<sup>(\d+)<\/sup>/g)];
    assert.equal(entries.length,8);
    for(const [,key,name,count] of entries){
      const hits=cards.filter(card=>card.categories.includes(key));
      assert.equal(hits.length,Number(count),name);
      assert.ok(hits.length>=2,key);
      assert.ok(js.includes(key+":'"+name.replaceAll('&amp;','&')+"'"),name);
    }
  }
  assert.ok(html.includes('All work<sup>'+cards.length+'</sup>'));
  for(const [slug,category] of [['spiketon-m1','spatial'],['vanya-kilar','websites'],['aleksei-volkov','health'],['a-new-breath','apps'],['mchappy-day','food'],['volkswagen','outdoor']]) {
    assert.ok(cards.find(c=>c.href==='/case-studies/'+slug+'/').categories.includes(category));
  }
});
