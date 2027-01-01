import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { attr } from './work-cards.mjs';

const root = new URL('../', import.meta.url);
const read = route => readFileSync(new URL(route + '/index.html', root), 'utf8');
function card(route) {
  const html = read(route);
  return Object.fromEntries([...html.matchAll(/<meta\b[^>]+>/g)].map(([tag]) =>
    [attr(tag, 'property') || attr(tag, 'name'), attr(tag, 'content')]));
}

test('Direct Kilar visits start in English, with both credit routes still localized', () => {
  for (const [route, lang, section] of [['ik','en','home'], ['ik/credits','en','credits'], ['ik/ru/credits','ru','ru/credits']]) {
    const html = read(route).match(/<html\b[^>]+>/)[0];
    assert.equal(attr(html,'lang'), lang);
    assert.ok((attr(html, 'data-entry') || 'home').split('/').slice(0,section.split('/').length).join('/') === section);
  }
});

for (const [route, person, subject] of [
  ['ik','Vanya Kilar',/t\.a\.t\.u\./i],
  ['demo/av','Aleksei Volkov',/research|study/i],
]) {
  test(route + ' identifies the person and their work before JavaScript runs', () => {
    const m = card(route);
    assert.ok(m['og:title'].includes(person));
    assert.match(m['og:description'], subject);
    assert.equal(m['twitter:title'],m['og:title']);
    assert.equal(m['twitter:description'], m['og:description']);
    assert.equal(m.description, m['og:description']);
    assert.equal(m['og:url'], 'https://sergey-ulyanov.pro/'+route+'/');
    assert.equal(m['og:image'], m['twitter:image']);
    assert.ok(existsSync(new URL(new URL(m['og:image']).pathname.slice(1),root)));
    assert.match(m.robots,/noindex/);
  });
}
for (const suffix of ['', '/credits', '/ru/credits']) {
  test('Old VK link shares the same profile as IK' + suffix, () => {
    for(const key of ['og:title','og:description','og:url','og:image']) {
      const active = card('ik'+suffix)[key];
      assert.ok(active);
      assert.equal(card('vk'+suffix)[key],active);
    }
  });
}
