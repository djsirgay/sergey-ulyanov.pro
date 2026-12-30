import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../about/' + path, import.meta.url), 'utf8');
const html = read('index.html').split('id="awards"')[1].split('</section>')[0];
const keys = [...html.matchAll(/class="milestone" href="([^"]+)"[^>]+data-year="([^"]+)"/g)].map(m => m[2]);

test('the award index exposes the newest covers first and all twenty sources without paging', () => {
  const years = [...html.matchAll(/class="moment-year">(\d{4})</g)].map(m => +m[1]);
  assert.equal(years.length, 20);
  assert.deepEqual(years, [...years].sort((a,b) => b-a));
  assert.deepEqual(keys.slice(0,5), ['complex', 'collodi', 'cci', 'authentic-voice', 'aws']);
  assert.equal(keys.at(-1), 'motor');
  assert.equal(html.match(/class="moment-thumb"/g).length, 4);
  assert.deepEqual([...html.matchAll(/<option value="([^"]+)"/g)].map(m => m[1]), keys);
  assert.deepEqual([...html.matchAll(/class="moment" id="moment-([^"]+)"/g)].map(m => m[1]), keys);
});

test('award details open directly, jump by year, and respect native select keys and modified links', () => {
  const node = (fields = {}) => ({
    ...fields,
    setAttribute(k, v) { this[k] = v; },
    addEventListener(k, handler) { this[k] = handler; }
  });
  const choices = keys.map(year => node({dataset:{year}}));
  const panels = keys.map(k => ({
    hidden:true, querySelector: () => ({id:'title-'+k, textContent:k})
  }));
  const arrows = [-1,1].map(delta => node({dataset:{delta}}));
  const picker = node();
  const close = node();
  const dialog = node({
    showModal(){ this.open = true; }, close(){ this.open = false; }, contains:() => true,
    querySelector: s => ({select:picker, '.award-close':close}[s] || {}),
    querySelectorAll: () => arrows
  });
  const grid = {querySelectorAll: () => choices, parentElement:{querySelector: () => dialog}};
  const ids = Object.fromEntries(keys.map((k,i) => ['moment-'+k,panels[i]]));
  const document = { getElementById: id => id === 'award-timeline' ? grid : ids[id] };
  runInNewContext(read('profile.js'), {document});
  const visible = () => keys.filter((_,i) => !panels[i].hidden);
  choices[0].click({ctrlKey:true,preventDefault:assert.fail});
  assert.ok(!dialog.open);
  choices.at(-1).click({preventDefault(){}});
  assert.ok(dialog.open);
  assert.deepEqual(visible(), ['motor']);
  assert.equal(arrows[1].disabled, true);
  picker.selectedIndex = 4;
  picker.change();
  assert.deepEqual(visible(), ['aws']);
  dialog.keydown({target:picker, key:'Home', preventDefault:assert.fail});
  assert.deepEqual(visible(), ['aws']);
  dialog.keydown({key:'Home', preventDefault(){}});
  assert.equal(arrows[0].disabled, true);
  assert.equal(picker.value, 'complex');
  arrows[1].click();
  assert.deepEqual(visible(), ['collodi']);
  close.click();
  assert.equal(dialog.open, false);
});
