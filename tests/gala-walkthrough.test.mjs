import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const asset = path => new URL('../guest-list/gala/' + path, import.meta.url);
const read = path => readFileSync(asset(path), 'utf8');
const html = read('index.html');

test('The walkthrough is in the shared intro and the movie loads only on request', () => {
  const intro = html.match(/<section class="intro"[\s\S]*?<\/section>/)[0];
  assert.match(intro, /<\/div>\s*<button [^>]*id="watch-rehearsal"[^>]*aria-controls="film"/);
  assert.match(intro, /<img src="doors.jpg"/);
  assert.match(intro, /0:52/);
  const film = html.match(/<dialog id="film"[\s\S]*?<\/dialog>/)[0];
  assert.match(film, /<video [^>]*preload="none"[^>]*data-src="doors.mp4"/);
  assert.match(film, /<track kind="captions" data-src="doors.en.vtt" srclang="en"/);
  assert.ok(statSync(asset('doors.jpg')).size > 0 && statSync(asset('doors.mp4')).size > 0);
  assert.match(read('doors.en.vtt'), /^WEBVTT[\s\S]*Zero conflicts\./);
});

// Run the app with local controls and a mock media element. No network or browser.
function open(hash) {
  const nodes = {};
  const tables = [2, 3, 4].map(table => ({ dataset: { table }, focus() {} }));
  for (const [, tag, id] of html.matchAll(/(<[^>]+ id="([^"]+)"[^>]*>)/g)) {
    nodes[id] = {
      hidden: tag.includes(' hidden'), textContent: '',
      getAttribute: key => tag.match(new RegExp(key + '="([^"]+)"'))?.[1],
      querySelectorAll: selector => selector === '[data-table]' ? tables : [],
      querySelector: selector => tables.find(t => selector === '[data-table="' + t.dataset.table + '"]'),
      showModal() { this.open = true; },
      close() { this.open = false; this.onclose(); },
      focus() {}
    };
  }
  const track = { dataset: { src: 'doors.en.vtt' } };
  const video = {
    dataset: { src: 'doors.mp4', poster: 'doors.jpg' },
    hasAttribute(key) { return key in this; },
    querySelector: () => track,
    async play() { this.playing = true; },
    pause() { this.playing = false; }
  };
  nodes.film.querySelector = () => video;
  nodes.task = { focus() {} };
  nodes.move = {};
  const document = {
    getElementById: id => nodes[id], querySelectorAll: () => [],
    querySelector: () => ({ scrollIntoView() {} })
  };
  const window = { location: { hash }, addEventListener() {} };
  runInNewContext(read('../review.js') + '\n' + read('gala.js'), { document, window });
  return { nodes, video, track, tables };
}

for (const hash of ['', '#overview', '#for=Taylor']) {
  test('Watch, try and resume without losing seat selection on ' + (hash || 'direct entry'), () => {
    const { nodes, video, track, tables } = open(hash);
    assert.equal(nodes.rehearsal.hidden, !!hash);
    assert.equal(nodes['watch-rehearsal'].hidden, false);
    assert.equal(video.src, undefined);
    nodes['watch-rehearsal'].onclick();
    assert.ok(nodes.film.open && video.playing);
    assert.equal(video.src, 'doors.mp4');
    assert.equal(track.src, 'doors.en.vtt');
    nodes['film-try'].onclick();
    assert.ok(!nodes.film.open && !video.playing && !nodes.rehearsal.hidden);
    tables[1].onclick();
    nodes['watch-rehearsal'].onclick();
    assert.match(nodes['film-try'].textContent, /Resume/);
    nodes['film-try'].onclick();
    assert.match(nodes.work.innerHTML, /data-table="3" aria-pressed="true"/);
    if (hash.startsWith('#for=')) assert.match(nodes.scenario.textContent, /^Taylor,/);
  });
}
