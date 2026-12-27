// Render only the calls, not the surrounding air. Each animal has its own
// clock, direction and range. Silent margins keep calls clear of wrap points.
function wildlifeVoice(ctx, seconds, hz, level, night, first) {
 const rate = 22050, buffer = ctx.createBuffer(1, Math.ceil(seconds * rate), rate);
 const samples = buffer.getChannelData(0);
 const pick = (a, b) => a + Math.random() * (b - a);
 const tau = 2 * Math.PI;
 function chirp(time, duration, pitch, bend, arc, volume, flutter) {
  const from = Math.round(time * rate), count = Math.round(duration * rate);
  const drift = pick(0, tau);
  let phase = 0;
  for (let i = 0; i < count; i++) {
   const t = i / count, shape = Math.sin(Math.PI * t);
   // A curved pitch sweep, with a slight tremor on the longer whistles.
   const vibrato = Math.sin(drift + tau * flutter * t);
   const frequency = pitch * (1 + bend * t + arc * shape + .012 * vibrato);
   phase += tau * frequency / rate;
   const voice = Math.sin(phase) + (night ? 0 : .055 * Math.sin(2 * phase));
   samples[from + i] += volume * shape * shape * (1.23 - .46 * t) * voice;
  }
 }
 let time = first;
 if (night) {
  // A cricket's wing closes several times in each chirrup. Nearby and
  // distant insects pause independently, rather than clicking in unison.
  const beat = pick(.32, .62), wing = pick(.027, .043);
  while (time < seconds - .5) {
   const pulses = Math.floor(pick(3, 6)), start = time;
   const loudness = level * pick(.65, 1) * (.8 + .2 * Math.sin(time * 1.3));
   for (let i = 0; i < pulses; i++) {
    chirp(time, wing * pick(.56, .77), hz * pick(.993, 1.007), -.025, .012,
     loudness * (i === 0 ? .63 : 1), .66);
    time += wing * pick(.94, 1.06);
   }
   time = start + beat * pick(.91, 1.09) + (Math.random() < .13 ? pick(.45, 1.9) : 0);
  }
 } else {
  while (time < seconds - 1.9) {
   const pitch = hz * pick(.87, 1.12), loudness = level * pick(.6, 1);
   // Short rising replies from farther back in the canopy.
   if (hz > 2200 && Math.random() < .8) {
    const replies = Math.floor(pick(1, 4));
    for (let i = 0; i < replies; i++) {
     chirp(time, pick(.084, .147), pitch * pick(.77, .91), .35, -.09,
      loudness * pick(.64, 1), 2);
     time += pick(.17, .32);
    }
    time += pick(1.6, 5.5);
    continue;
   }
   const glide = pick(.14, .27);
   if (Math.random() < .68) {
    chirp(time, glide, pitch, pick(-.17, .19), pick(.12, .36), loudness, pick(2, 5));
    time += glide + pick(.035, .14);
    chirp(time, glide * .8, pitch * 1.14, -.28, -.08, loudness * .85, 2);
    time += glide;
   }
   const trill = Math.floor(pick(2, 8)), spacing = pick(.072, .14);
   for (let i = 0; i < trill; i++) {
    const startHz = pitch * (1.08 + .17 * Math.cos(i * .72));
    chirp(time, spacing * pick(.5, .86), startHz, pick(-.25, .05),
     .21, loudness * (1 - .55 * i / trill), 1);
    time += spacing * pick(.88, 1.08);
   }
   time += pick(2.1, 7.8);
  }
 }
 return buffer;
}

// All modulation runs on the audio clock, independently of animation frames.
function makeAtmosphere(ctx, destination) {
 const sources = [];
 const gain = (value, out) => {
  const g = ctx.createGain();
  g.gain.value = value;
  g.connect(out);
  return g;
 };
 const oscillator = (hz, out, depth) => {
  const wave = ctx.createOscillator();
  wave.frequency.value = hz;
  wave.connect(gain(depth, out));
  wave.start();
  sources.push(wave);
  return wave;
 };
 const filter = (type, hz, out) => {
  const node = ctx.createBiquadFilter();
  node.type = type;
  node.frequency.value = hz;
  node.Q.value = -3;
  node.connect(out);
  return node;
 };
 // Only uncorrelated white samples wrap. The filter state, swells and other
 // layers run continuously across each wrap. Never fade a loop down to zero.
 function noise(seconds) {
  const src = ctx.createBufferSource();
  const buf = ctx.createBuffer(2, Math.round(seconds * ctx.sampleRate), ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
   const samples = buf.getChannelData(c);
   for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
  }
  src.buffer = buf;
  src.loop = true;
  src.start();
  sources.push(src);
  return src;
 }
 const blue = noise(7.131), white = noise(11.837);
 const buses = [null, ...Array.from({length:6}, () => gain(0, destination))];
 const [ , surf, rain, bowl ] = buses;
 // Water always audible below the independent, much slower swells of foam.
 const roll = gain(.265, surf);
 oscillator(.078, roll.gain, .050);
 oscillator(.121, roll.gain, .034);
 blue.connect(filter('highpass', 60, filter('lowpass', 440, roll)));
 const foam = gain(.07, surf);
 oscillator(.078, foam.gain, .035);
 oscillator(.057, foam.gain, .012);
 const color = filter('lowpass', 1770, foam);
 oscillator(.078, color.frequency, 670);
 oscillator(.032, color.frequency, 265);
 white.connect(filter('highpass', 300, color));

 // Rain has a steady distant bed and a lighter, changing patter on top.
 const patter = gain(.067, rain);
 oscillator(.039, patter.gain, .006);
 oscillator(.093, patter.gain, .004);
 blue.connect(filter('highpass', 510, filter('lowpass', 6350, patter)));
 white.connect(filter('lowpass', 1150, gain(.121, rain)));

 // A softly rubbed gong: sustained resonance with overlapping, uneven swells.
 const bronze = gain(.74, bowl);
 oscillator(.048, bronze.gain, .12);
 oscillator(.074, bronze.gain, .095);
 for (const [hz, level] of [[146.83,.039],[221.5,.018],[294.2,.011],[295.1,.004],[417.7,.004],[635.2,.0018]]) {
  const voice = oscillator(hz, bronze, level);
  oscillator(.027 + hz / 13500, voice.detune, 2);
 }

 // Lazy voices keep the initial waves light. Independent buffer lengths
 // and slow detuning keep the positions of the calls moving over time.
 const prepared = new Set();
 function woods(track) {
  if (prepared.has(track)) return;
  const out = buses[track], night = track === 5;
  const leaves = gain(night ? .085 : .104, out);
  oscillator(.067, leaves.gain, .013);
  oscillator(.109, leaves.gain, .011);
  blue.connect(filter('highpass', 95, filter('lowpass', night ? 750 : 1080, leaves)));
  white.connect(filter('lowpass', 2700, gain(night ? .021 : .03, out)));
  const voices = night ? [
   [13.79, 3450, .018, -.38, .13], [17.43, 4090, .012, .61, .32],
   [21.13, 4610, .008, -.76, .7], [23.87, 3130, .009, .27, 1.4]
  ] : [
   [37.39, 1840, .041, -.36, .41], [42.13, 2490, .026, .52, 1.65],
   [33.71, 3150, .015, -.68, 3.05]
  ];
  for (const [length, hz, level, pan, first] of voices) {
   const src = ctx.createBufferSource(), place = ctx.createStereoPanner();
   place.pan.value = pan;
   place.connect(out);
   src.buffer = wildlifeVoice(ctx, length, hz, level, night, first);
   src.loop = true;
   oscillator(.025 + length * .001, src.detune, night ? 6 : 39);
   src.connect(place);
   // A quiet reflection across the lake softens the close calls.
   const echo = ctx.createDelay(.3);
   echo.delayTime.value = .096 + Math.abs(pan) * .12;
   src.connect(echo).connect(gain(.14, out));
   src.start();
   sources.push(src);
  }
  prepared.add(track);
 }

 // Three singing bowls, each rubbed at its own slow pace. The lower bowl
 // keeps ringing as the higher two drift in and out on either side.
 function soundBath(track) {
  if (prepared.has(track)) return;
  const bath = buses[track];
  for (const [hz, level, pan, period, depth, beat] of [
   [164.8, .034, -.12, 31.7, .29, .17],
   [247.1, .026,  .45, 22.3, -.45, .31],
   [329.9, .018, -.51, 16.9, .47, .23]
  ]) {
   const place = ctx.createStereoPanner?.() || bath;
   if (place !== bath) {
    place.pan.value = pan;
    place.connect(bath);
   }
   const ring = gain(1 - Math.abs(depth), place);
   const swell = oscillator(1 / period, ring.gain, depth);
   oscillator(hz, ring, level);
   // Two close resonances make gentle beats. Higher, slightly inharmonic
   // partials bloom with the swell and die away before the fundamental.
   const twin = oscillator(hz + beat, ring, level * .29);
   swell.connect(gain(.08, twin.frequency));
   const shimmer = gain(1 - Math.abs(depth), ring);
   swell.connect(gain(depth, shimmer.gain));
   oscillator(hz * 2.673, shimmer, level * .14);
   oscillator(hz * 5.09, shimmer, level * .035);
  }
  prepared.add(track);
 }

 function select(track) {
  if (track === 4 || track === 5) woods(track);
  if (track === 6) soundBath(track);
  const now = ctx.currentTime;
  for (let i = 1; i < buses.length; i++) {
   const param = buses[i].gain;
   param.setTargetAtTime(i === track ? 1 : 0, now, .24);
  }
 }
 return {select};
}

// Keep a single graph when starting, pausing, switching tracks and resuming.
// Resuming a suspended context must happen synchronously inside a gesture.
function makeLakeAudio(onState) {
 let ctx, master, atmosphere, timer, selected = 0, playing = false, unavailable = false;
 let sleepGain, playbackSession;
 function sleepPlayback(enabled) {
  // Opt in only for an explicitly started night session, never for previews.
  try {
   if (enabled && navigator.audioSession?.type === 'auto') {
    navigator.audioSession.type = 'playback';
    playbackSession = navigator.audioSession;
   } else if (!enabled && playbackSession) {
    if (playbackSession.type === 'playback') playbackSession.type = 'auto';
    playbackSession = null;
   }
  } catch { /* Audio Session is optional. */ }
 }
 function scheduleFade(remaining) {
  // The audio thread can reach silence even when page timers are throttled.
  // Keep this independent from the short pause/resume ramp on the master.
  const now = ctx.currentTime, fade = 60;
  sleepGain.cancelScheduledValues(now);
  sleepGain.setValueAtTime(remaining === null ? 1 : Math.min(1, remaining / fade), now);
  if (remaining === null) return;
  if (remaining > fade) sleepGain.setValueAtTime(1, now + remaining - fade);
  sleepGain.linearRampToValueAtTime(0, now + remaining);
 }
 function report() {
  onState(unavailable ? 'error' : !playing ? 'off' :
   ctx?.state === 'running' ? 'playing' : 'waiting');
 }
 function resume() {
  if (!playing || !ctx || ctx.state === 'running') return;
  const active = ctx;
  active.resume().then(report, () => { if (ctx === active) report(); });
 }
 function play(track, remaining = null) {
  if (!track) return stop();
  clearTimeout(timer);
  sleepPlayback(remaining !== null);
  try {
   if (!ctx || ctx.state === 'closed') {
    const Audio = window.AudioContext || window.webkitAudioContext;
    ctx = new Audio({latencyHint:'playback'});
    ctx.onstatechange = report;
    master = ctx.createGain();
    master.gain.value = 0;
    const night = ctx.createGain();
    sleepGain = night.gain;
    master.connect(night).connect(ctx.destination);
    atmosphere = makeAtmosphere(ctx, master);
    selected = 0;
   }
   unavailable = false;
   scheduleFade(remaining);
   if (selected !== track) atmosphere.select(track);
   selected = track;
   if (!playing) {
    const level = master.gain;
    level.cancelScheduledValues(ctx.currentTime);
    level.setTargetAtTime(1, ctx.currentTime, .23);
   }
   playing = true;
   resume();
   report();
  } catch {
   dispose();
   unavailable = true;
   report();
  }
 }
 function stop() {
  clearTimeout(timer);
  sleepPlayback(false);
  playing = false;
  report();
  if (!ctx || ctx.state === 'closed') return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(0, ctx.currentTime, .035);
  const active = ctx;
  timer = setTimeout(() => {
   if (!playing && ctx === active && active.state === 'running') active.suspend().catch(()=>{});
  }, 240);
 }
 function finish() {
  if (!playing || !ctx || ctx.state !== 'running') return stop();
  const now = ctx.currentTime;
  atmosphere.select(0);
  selected = 0;
  // A single, softly decaying cue, never a timer that restarts the background.
  for (const [freq, level] of [[293.66,.046],[587.6,.011],[882,.004]]) {
   const tone = ctx.createOscillator(), envelope = ctx.createGain();
   tone.frequency.value = freq;
   envelope.gain.setValueAtTime(.00001,now);
   envelope.gain.exponentialRampToValueAtTime(level,now+.12);
   envelope.gain.exponentialRampToValueAtTime(.00001,now+5);
   tone.connect(envelope).connect(master);
   tone.start(now); tone.stop(now+5.05);
  }
  clearTimeout(timer);
  timer = setTimeout(stop, 5100);
 }
 function dispose() {
  clearTimeout(timer);
  sleepPlayback(false);
  playing = false;
  if (ctx) {
   ctx.onstatechange = null;
   if (ctx.state !== 'closed') ctx.close().catch(()=>{});
  }
  ctx = master = atmosphere = sleepGain = null;
  selected = 0;
 }
 return {play,stop,resume,finish,dispose};
}
