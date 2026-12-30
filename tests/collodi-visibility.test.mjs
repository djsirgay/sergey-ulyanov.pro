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

test('opening distinguishes the Complex LA exhibition from the Museo MAGMA jury selection', () => {
  for (const file of ['index.html', 'site-fragments/01-hero.html']) {
    const copy = read(file).match(/class="hero-copy">([^<]+)<\/p>/)?.[1];
    assert.match(copy, /SCREAM 7 poster exhibited at Complex LA/);
    assert.match(copy, /Pinocchio poster selected for Museo MAGMA’s exhibition and catalogue/);
    assert.match(copy, /3D walk through Long Beach/);
    assert.doesNotMatch(copy, /commissioned|won|winner|prize/i);
  }
});

test('visitors can open both poster cases from the homepage, campaigns, print and About', () => {
  for (const [file, section] of [
    ['index.html', 'work'], ['site-fragments/03-work.html', 'work'],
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
    if (section === 'work') assert.ok(card.includes('src="' + award.proof_image + '"'));
  }
});

test('the two recognition cards remain separate and link back to the poster and its catalogue spread', () => {
  const rail = gallery('index.html', 'recognition');
  const records = [...rail.matchAll(/href="(\/recognition\/[^"]+)"/g)].map(hit => hit[1]);
  assert.deepEqual(records.slice(0,2), ['/recognition/complex/', award.href]);
  assert.ok(rail.includes('src="' + award.image + '"'));
  const record = read(award.href.slice(1) + 'index.html');
  assert.ok(record.includes('href="' + collodi + '"'));
  assert.ok(record.includes('.pdf#page=49"'));
  assert.ok(read(scream.slice(1) + 'index.html').includes('href="' + collodi + '">Next: VERIFY YOU ARE HUMAN'));
});
