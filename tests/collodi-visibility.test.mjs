import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { workCards } from './work-cards.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const registry = JSON.parse(read('scripts/site-content.json'));
const route = id => registry.case_plans.find(item => item.id === id).route;
const scream = route('scream7_complex'), collodi = route('collodi_poster');
const award = registry.recognition.find(item => item.id === 'collodi');

function gallery(page, id) {
  if (page === 'work/index.html') {
    return workCards(read(page)).filter(card => card.categories.includes(id)).map(card => card.markup).join('');
  }
  const html = read(page).split('id="rail-' + id + '"')[1];
  assert.ok(html, page + ' ' + id);
  return html.split('<div class="rail-footer">')[0];
}

test('the featured cases distinguish the Complex LA exhibition from the Museo MAGMA jury selection', () => {
  const work = workCards(read('work/index.html'));
  const card = url => work.find(item => item.href === url).markup;
  assert.match(card(scream), /Complex LA exhibited “IN PROGRESS”/);
  assert.match(card(collodi), /Museo MAGMA selected my poster for its exhibition and catalogue/);
  assert.doesNotMatch(card(collodi) + card(scream), /commissioned|won|winner|prize/i);
  assert.ok(read(collodi.slice(1) + 'index.html').includes('src="' + award.proof_image + '"'));
});

test('the homepage leads to both poster cases through campaigns, print and About', () => {
  const home = read('index.html');
  for (const path of ['/work/#campaigns', '/work/#print', '/about/']) {
    assert.ok(home.includes('href="' + path + '"'), path);
  }
  for (const [file, section] of [
    ['work/index.html', 'campaigns'], ['work/index.html', 'print'],
    ['about/index.html', 'about']
  ]) {
    const rail = gallery(file, section);
    const links = [...rail.matchAll(/href="(\/case-studies\/[^"]+)"/g)].map(hit => hit[1]);
    assert.ok(links.includes(scream), section);
    assert.equal(links[links.indexOf(scream) + 1], collodi, section);
    const card = rail.split('href="' + collodi + '"')[1].split('</a>')[0];
    assert.match(card, /VERIFY YOU ARE HUMAN/);
    assert.match(card, /Museo MAGMA/);
    assert.match(card, /selected for the exhibition and catalogue|selected my poster for its exhibition and catalogue/);
    assert.doesNotMatch(card, /commissioned|winner|first prize/i);
    assert.match(card, /<img [^>]*src="\/assets\//);
  }
});

test('the two recognition cards remain separate and link back to the poster and its catalogue spread', () => {
  const awards = read('evidence/index.html').split('id="awards"')[1].split('</section>')[0];
  const records = [...awards.matchAll(/<article\b[^>]*id="award-([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.deepEqual(records.slice(0,2).map(([, id]) => id), ['complex', 'collodi']);
  assert.ok(records[0][2].includes('href="/recognition/complex/"'));
  assert.ok(records[1][2].includes('href="' + award.href + '"'));
  assert.ok(records[1][2].includes('src="' + award.image + '"'));
  const record = read(award.href.slice(1) + 'index.html');
  assert.ok(record.includes('href="' + collodi + '"'));
  assert.ok(record.includes('.pdf#page=49"'));
  assert.ok(read(scream.slice(1) + 'index.html').includes('href="' + collodi + '">Next: VERIFY YOU ARE HUMAN'));
});
