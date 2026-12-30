import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const source = JSON.parse(read('scripts/site-content.json'));
const cases = new Map(source.case_plans.map(item => [item.id, item]));
const additions = ['long_beach', 'new_breath', 'art_estel', 'frandesa'];
const pageFor = id => read(cases.get(id).route.slice(1) + 'index.html');

test('eight projects on About include both live experiences, and Web Design remains discoverable', () => {
  const about = read('about/index.html').split('id="rail-about"')[1].split('<div class="rail-footer">')[0];
  const work = read('work/index.html');
  const featured = Array.from(about.matchAll(/href="(\/case-studies\/[^"]+)"/g), m => m[1]);
  assert.equal(new Set(featured).size, 8);
  assert.deepEqual(featured, source.home_case_priority.map(id => cases.get(id).route));
  for (const id of ['long_beach','new_breath']) assert.ok(featured.includes(cases.get(id).route), id);
  for (const id of [...additions, 'web_design', 'video_editing'])
    assert.ok(work.includes('href="' + cases.get(id).route + '"'), id);
});

test('the homepage logo strip links each brand directly to its matching case', () => {
  const strip = read('index.html').split('class="brand-grid"')[1].split('</div>')[0];
  const logos = [...strip.matchAll(/<a href="([^"]+)">([\s\S]*?)<\/a>/g)];
  const ids = ['mcdonalds_mchappy_day', 'volkswagen_tiguan', 'fanta_winter', 'scream7_complex',
    'sony_entertainment', 'calpoly_aws_ehs', 'basf_frandesa', 'community_campaigns'];
  assert.equal(logos.length, ids.length);
  for (const id of ids) {
    const { route, logo } = cases.get(id);
    const link = logos.find(([, href]) => href === route);
    assert.ok(link, id);
    assert.ok(link[2].includes('src="' + logo + '"'), id);
    assert.match(link[2], /alt="[^"]+"/);
    assert.ok(statSync(new URL('..' + logo, import.meta.url)).size > 0, logo);
  }
});

test('new project pages expose the original work before the brief and keep every gallery image actionable', () => {
  const sitemap = read('sitemap.xml');
  for (const id of additions) {
    const project = cases.get(id);
    const page = pageFor(id);
    const intro = page.split('class="case-heading"')[1].split('class="case-meta"')[0];
    const gallery = page.split('class="gallery-grid')[1].split('</section>')[0];
    assert.ok(project.actions.length >= 2, id);
    for (const { href } of project.actions) assert.ok(intro.includes('href="' + href + '"'), id + ' ' + href);
    assert.equal(project.images.length, 4);
    for (const image of project.images) {
      assert.ok(gallery.includes('src="' + image.src + '"'), image.src);
      assert.ok(gallery.includes('href="' + (image.href || image.full) + '"'), image.title);
    }
    for (const path of [project.hero, project.logo, project.preview, ...project.images.map(image => image.src)]) {
      assert.ok(statSync(new URL('..' + path, import.meta.url)).size > 0, path);
    }
    assert.ok(sitemap.includes('https://sergey-ulyanov.pro' + project.route + '</loc>'), id);
    assert.match(page, /"dateModified":\s*"2026-12-30"/);
  }
});

test('Long Beach points to real public film, field guide and interactive scenes', () => {
  const page = pageFor('long_beach');
  const walk = read('long-beach/walk/index.html');
  for (const scene of ['walk', 'crossing', 'note']) {
    assert.ok(page.includes('/long-beach/walk/#' + scene + '"'), scene);
    assert.ok(walk.includes("==='#" + scene + "'"), scene);
  }
  for (const href of ['/long-beach/', '/long-beach/#film', '/long-beach/field-guide.pdf'])
    assert.ok(page.includes('href="' + href + '"'), href);
  assert.match(page, /Downtown Shoreline Vision Plan draft/);
  assert.match(page, /OpenStreetMap contributors/);
  assert.doesNotMatch(page, /PlaceWorks/i);
});

test('A New Breath opens in Spanish and links to a real recording in both languages', () => {
  const page = pageFor('new_breath');
  assert.ok(page.includes('href="/first-light/?lang=es"'));
  assert.ok(read('first-light/gift.js').includes("preset.get('lang')"));
  for (const lang of ['en','es']) {
    const path = '/first-light/audio/lake-' + lang + '-1.mp3';
    assert.ok(page.includes('href="' + path + '"'));
    assert.ok(statSync(new URL('..' + path, import.meta.url)).size > 10000);
  }
});

test('Art Estel and Frandesa open the relevant design spreads and separate design concepts from finished work', () => {
  const art = pageFor('art_estel'), field = pageFor('frandesa');
  assert.ok(art.includes('href="/case-studies/video-editing/#artpeel"'));
  assert.ok(art.includes('href="/downloads/graphic-digital-design.pdf#page=2"'));
  for (const page of [8, 9, 10, 11])
    assert.ok(field.includes('href="/downloads/graphic-digital-design.pdf#page=' + page + '"'));
  assert.match(field, /BASF partner/);
  assert.match(field, /design concepts/);
});

test('the record sleeve gallery uses the label mark and sends visitors to the design credits', () => {
  const page = pageFor('nostalgai_music_releases');
  assert.ok(page.includes('nostalgai-label-mark.png'));
  assert.ok(!page.includes('nostalgai_music_releases-logo.png'));
  const credits = new Set(Array.from(page.matchAll(/href="(https:\/\/www\.nostalgairecordz\.com\/releases\/[^"]+#credits)"/g), m => m[1]));
  assert.ok(credits.size >= 5);
  assert.ok(page.includes('outside the ten Nostalgai Recordz designs'));
});

test('both Collodi references lead to the direct catalogue spread', () => {
  for (const page of [pageFor('collodi_poster'), read('recognition/collodi/index.html')]) {
    assert.match(page,/Catalogo-200-manifesti-e-artisti-coinvolti_compressed.pdf#page=49/);
    assert.match(page,/96–97/);
  }
});

test('complete original album art, separate Vera concept series and no mockup thumbnails', () => {
  const html=pageFor('nostalgai_music_releases');
  for(const anchor of ['ray','via-gra','vera-brezhneva','remixes']) assert.ok(html.includes('id="'+anchor+'"'));
  const items=cases.get('nostalgai_music_releases').sleeve_series.flatMap(group=>group.items);
  assert.equal(new Set(items.map(i=>i.src)).size, 13);
  assert.equal(new Set(items.map(i=>i.credit).filter(Boolean)).size, 10);
  for(const item of items) {
    assert.ok(html.includes('src="'+item.src+'"'));
    assert.ok(html.includes('href="'+item.src+'"'));
    assert.ok(html.includes('width="'+item.size+'" height="'+item.size+'"'));
    assert.ok(statSync(new URL('..'+item.src,import.meta.url)).size>100000);
  }
  assert.doesNotMatch(html+read('work/index.html'),/vinyl-ray-|vinyl-via-gra-|releases\/mockups/);
});
