import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const script = read('work/player.js');

test('Each case with a film includes the full-frame player once and keeps native playback', () => {
  let count = 0;
  for (const name of readdirSync(new URL('case-studies/', root), { withFileTypes:true })) {
    if (!name.isDirectory()) continue;
    const page = read('case-studies/' + name.name + '/index.html');
    const videos = [...page.matchAll(/<video\b([^>]*)>/g)];
    if (!videos.length) continue;
    assert.equal((page.match(/src="\/work\/player\.js/g) || []).length, 1, name.name);
    assert.equal((page.match(/href="\/work\/player\.css/g) || []).length, 1, name.name);
    for (const [, attributes] of videos) {
      count++;
      assert.match(attributes, /\bcontrols\b/);
      assert.match(attributes, /\bplaysinline\b/);
      assert.match(attributes, /\baria-label="[^"]+"/);
    }
  }
  assert.ok(count >= 8);
});

test('The play button follows native playback, pause, replay and errors across two films', () => {
  const node = () => Object.assign(new EventTarget(), {
    classList: { toggle() {} },
    setAttribute(k,v) { this[k] = v; },
    getAttribute(k) { return this[k]; },
    append(button, video) { video.button = button; }
  });
  function film(name) {
    return Object.assign(node(), {
      'aria-label': name, paused: true, currentTime: 0, ended: false,
      closest() { return null; }, before() {},
      focus() { document.activeElement = this; },
      async play() { this.ended = this.paused = false; this.dispatchEvent(new Event('play')); },
      pause() { this.paused = true; this.dispatchEvent(new Event('pause')); }
    });
  }
  const a = film('English'), b = film('Español');
  const document = { querySelectorAll: () => [a,b], createElement: node };
  runInNewContext(script, { document });
  assert.equal(a.button.type, 'button');
  assert.equal(a.button['aria-label'], 'Play English');
  document.activeElement = a.button;
  a.button.dispatchEvent(new Event('click'));
  assert.equal(document.activeElement, a);
  assert.ok(a.button.hidden && !a.paused);
  a.currentTime = 12;
  b.play();
  assert.ok(a.paused && !a.button.hidden);
  assert.equal(a.button['aria-label'], 'Resume English');
  b.pause();
  b.ended = true;
  b.dispatchEvent(new Event('ended'));
  assert.equal(b.button['aria-label'], 'Replay Español');
  b.button.dispatchEvent(new Event('click'));
  assert.ok(!b.paused && b.button.hidden);
  a.error = {};
  a.dispatchEvent(new Event('error'));
  assert.ok(a.button.hidden);
});
