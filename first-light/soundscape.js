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
 const buses = [null, gain(0, destination), gain(0, destination), gain(0, destination)];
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

 function select(track) {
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
 function report() {
  onState(unavailable ? 'error' : !playing ? 'off' :
   ctx?.state === 'running' ? 'playing' : 'waiting');
 }
 function resume() {
  if (!playing || !ctx || ctx.state === 'running') return;
  const active = ctx;
  active.resume().then(report, () => { if (ctx === active) report(); });
 }
 function play(track) {
  if (!track) return stop();
  clearTimeout(timer);
  try {
   if (!ctx || ctx.state === 'closed') {
    const Audio = window.AudioContext || window.webkitAudioContext;
    ctx = new Audio({latencyHint:'playback'});
    ctx.onstatechange = report;
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    atmosphere = makeAtmosphere(ctx, master);
    selected = 0;
   }
   unavailable = false;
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
  playing = false;
  if (ctx) {
   ctx.onstatechange = null;
   if (ctx.state !== 'closed') ctx.close().catch(()=>{});
  }
  ctx = master = atmosphere = null;
  selected = 0;
 }
 return {play,stop,resume,finish,dispose};
}
