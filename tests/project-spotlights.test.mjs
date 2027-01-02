import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const source = JSON.parse(read('scripts/site-content.json'));
const cases = new Map(source.case_plans.map(item => [item.id, item]));
const additions = ['long_beach', 'new_breath', 'art_estel', 'frandesa'];
const pageFor = id => read(cases.get(id).route.slice(1) + 'index.html');

test('eight projects on About include both live experiences, and Web Design remains discoverable', () => {
  const about = read('about/index.html').split('class="experience-marks"')[1].split('</div>')[0];
  const work = read('work/index.html');
  const featured = Array.from(about.matchAll(/href="(\/case-studies\/[^"]+)"/g), m => m[1]);
  assert.equal(new Set(featured).size, 8);
  assert.deepEqual(featured, source.home_case_priority.map(id => cases.get(id).route));
  for (const id of ['long_beach','new_breath']) assert.ok(featured.includes(cases.get(id).route), id);
  for (const id of [...additions, 'web_design', 'video_editing'])
    assert.ok(work.includes('href="' + cases.get(id).route + '"'), id);
});

const home = read('index.html');
const strips = [...home.matchAll(/<section class="brand-section"[^>]*>([\s\S]*?)<\/section>/g)];

test('both logo strips can be paused, one after the introduction and one before contact', () => {
  assert.equal(strips.length, 2);
  assert.ok(home.indexOf('id="top"') < strips[0].index);
  assert.ok(strips[0].index < home.indexOf('id="directions"'));
  assert.ok(home.indexOf('Explore all work ↗') < strips[1].index);
  assert.ok(strips[1].index < home.indexOf('id="contact"'));
  for (const [, body] of strips) assert.match(body, /<button [^>]*aria-label="Pause [^"]+"/);
});

test('each original logo links to the matching case, including partners and community projects', () => {
  const expected = new Map([
    ['McDonald’s','mchappy-day'],['Volkswagen','volkswagen'],['Leo Burnett','volkswagen'],
    ['Coca-Cola','fanta'],['Fanta','fanta'],['Paramount Pictures','scream-7-complex'],
    ['Complex','scream-7-complex'],['Sony Music','artist-releases'],['AWS','ai-compliance-platform'],
    ['Cal Poly','ai-compliance-platform'],['BASF','battle-for-the-harvest'],['Frandesa','frandesa'],
    ['Unilever','together-apart'],['Cornetto','together-apart'],['Société Générale','societe-generale'],
    ['The X Factor','x-factor'],['UNICEF','youth-media'],['The Global Fund','health-outreach'],
    ['Human Rights First','refugee-storytelling'],['MageWorx','mageworx']
  ]);
  const seen = new Set();
  for (const [, body] of strips) {
    const links = [...body.matchAll(/<a href="([^"]+)"[^>]*>\s*<img [^>]*src="([^"]+)"[^>]*alt="([^"]+)"[^>]*>\s*<\/a>/g)];
    assert.ok(links.length >= 10, 'Each strip needs a complete set of linked marks');
    for (const [, href, src, name] of links) {
      assert.equal(href, '/case-studies/' + expected.get(name) + '/', name);
      assert.ok(!seen.has(src), 'Already featured ' + src);
      assert.ok(statSync(new URL('..' + src, import.meta.url)).size > 0, src);
      assert.ok(read(href.slice(1) + 'index.html').includes('<main'), href);
      expected.delete(name);
      seen.add(src);
    }
  }
  assert.deepEqual([...expected.keys()], []);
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
