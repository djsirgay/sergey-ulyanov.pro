import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext, Script} from 'node:vm';

const read = (file, encoding = 'utf8') => readFileSync(new URL('../first-light/year/' + file, import.meta.url), encoding);
const html = read('index.html');
const matches = pattern => [...html.matchAll(pattern)].map(m => m[1]);
const languages = ['be', 'en', 'es', 'it', 'ru', 'tr', 'uk'];
const sizes = matches(/data-size=["']([^"']+)["']/g);
const yearBook = runInNewContext(read('content.js') + '\nyearBook');
const yearUI = runInNewContext(read('strings.js') + '\nyearUI');
const filled = value => typeof value === 'string' && value.trim().length > 0;

test('Two Shores: the language picker, all ten question pairs and UI translations agree', () => {
  assert.deepEqual(matches(/<option\b[^>]*\bvalue=["']([^"']+)["']/g).sort(), languages);
  assert.deepEqual(Object.keys(yearBook).sort(), languages);
  assert.deepEqual(Object.keys(yearUI).sort(), languages);
  const keys = new Set([...Object.values(yearUI).flatMap(Object.keys), ...matches(/data-word=["']([^"']+)["']/g)]);
  for (const lang of languages) {
    for (const key of keys) assert.ok(filled(yearUI[lang][key]), lang + ': missing ' + key);
    const {title, subtitle, intro, close, phases, chapters} = yearBook[lang];
    assert.equal(phases.length, 3, lang);
    assert.ok([title, subtitle, intro, close, ...phases].every(filled), lang);
    assert.equal(chapters.length, 10, lang);
    for (const [i, chapter] of chapters.entries()) {
      assert.ok(chapter.length === 4 && chapter.every(filled), lang + ': chapter ' + (i + 1));
      assert.notEqual(chapter[2], chapter[3], lang + ': duplicate prompt');
    }
  }
});

test('Two Shores: offline format selection links each language to its cover and four printable files', () => {
  assert.deepEqual([...sizes].sort(), ['a4', 'a5', 'half', 'letter']);
  assert.equal(read('two-shores.jpg', null).readUInt16BE(), 0xffd8, 'share cover');
  const app = new Script(read('journal.js'), {filename: 'journal.js'});
  const element = () => ({setAttribute() {}, append() {}, prepend() {}, replaceChildren() {}});
  for (const lang of languages) {
    const fields = Object.fromEntries(matches(/\bid=["']([^"']+)["']/g).map(id => [id, element()]));
    fields.lang.selectedOptions = [{textContent: lang}];
    fields.desk.hidden = true;
    const buttons = sizes.map(size => ({...element(), dataset: {size}}));
    const document = {
      documentElement: {}, createElement: element,
      getElementById: id => fields[id],
      querySelectorAll: selector => selector === '[data-size]' ? buttons : []
    };
    const location = {href: 'https://example.org/first-light/year/?lang=' + lang};
    app.runInNewContext({yearBook, yearUI, document, location, URL, window: {addEventListener() {}}});
    assert.equal(document.documentElement.lang, lang);
    assert.equal(fields.cover.src, lang + '.jpg');
    assert.equal(read(fields.cover.src, null).readUInt16BE(), 0xffd8, fields.cover.src);
    for (const button of buttons) {
      button.onclick();
      const file = 'pdf/' + lang + '-' + button.dataset.size + '.pdf';
      assert.equal(fields.download.href, file);
      const data = read(file, null);
      assert.equal(data.toString('ascii', 0, 5), '%PDF-', file);
      assert.match(data.subarray(-1024).toString('ascii'), /%%EOF\s*$/, file);
    }
  }
});
