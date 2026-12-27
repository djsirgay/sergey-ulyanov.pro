import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../first-light/soundscape.js', import.meta.url), 'utf8');
const makeAtmosphere = runInNewContext(source + '\nmakeAtmosphere');

test('A New Breath: sound bath is lazy, continuous and reusable across track changes', () => {
 const buses = [], voices = [], pans = [], output = {};
 const node = fields => ({
  connect(to) { if (to === output) buses.push(this.gain); return to; },
  ...fields
 });
 const ctx = {
  currentTime: 0, sampleRate: 8000,
  createBuffer: () => ({getChannelData: () => []}),
  createBufferSource: () => node({start() {}}),
  createBiquadFilter: () => node({frequency: {}, Q: {}}),
  createGain: () => node({gain: {setTargetAtTime(value) { this.value = value; }}}),
  createOscillator: () => node({frequency: {}, detune: {}, start() { voices.push(this); }}),
  createStereoPanner: () => {
   const pan = {};
   pans.push(pan);
   return node({pan});
  }
 };
 const audio = makeAtmosphere(ctx, output);
 audio.select(1);
 assert.equal(pans.length, 0);
 const baseline = voices.length;
 audio.select(6);
 assert.deepEqual(buses.map(b => b.value), [0,0,0,0,0,1]);
 assert.ok(pans.some(p => p.value < 0) && pans.some(p => p.value > 0));
 const bath = voices.slice(baseline);
 assert.ok(bath.some(v => v.frequency.value > 100));
 assert.ok(bath.some(v => v.frequency.value > 0 && v.frequency.value < .1));
 ctx.currentTime = 36000;
 audio.select(3);
 assert.deepEqual(buses.map(b => b.value), [0,0,1,0,0,0]);
 audio.select(6);
 assert.equal(voices.length, baseline + bath.length);
 audio.select(0);
 assert.ok(buses.every(b => b.value === 0));
});
