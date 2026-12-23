const copy={
 en:{
  eyebrow:'A lakeside meditation',title:'First <i>Light</i>',
  intro:'Take a moment by the water. Follow the light with your breath, or simply sit and listen.',
  length:'Minutes',start:'Begin',mode:'Breathing guide',guided:'Follow the light',free:'Quiet meditation',
  about:'A note from Sergéy',heading:'Why the little dome?',
  memory:'At the end of 2021, I spent three days in a dome in the forests of Belarus. Meditation gave me a way to find my footing when the ground felt anything but steady. I wanted to give you a little of that quiet.',
  how:'Pick your time. The guide offers four seconds in, four out. Follow your own rhythm whenever you prefer. Turn on the sound for gentle waves and a bell at the beginning and end.',
  close:'Back',on:'Waves on',off:'Sound off',unavailable:'Audio unavailable',
  pause:'Pause',resume:'Resume',end:'End session',hold:'Paused',holdNote:'Take your time. The lake will wait.',
  in:'Breathe in',out:'Breathe out',rest:'Just be',again:'Another moment',
  guidedNotes:['Let your shoulders soften. Breathe at your own pace.','Notice where you feel the breath most clearly.','If your mind wanders, gently come back to the light.','Feel the ground beneath you.'],
  freeNote:'Let your breath find its own rhythm. Return to the sounds around you.',
  complete:'Your time by the water',closing:'Welcome back.',farewell:'Notice one sound nearby. Take a little of this quiet with you.'
 },
 ru:{
  eyebrow:'Медитация у воды',title:'Первый <i>свет</i>',
  intro:'Побудь немного у воды. Дыши в такт свету или просто посиди в тишине.',
  length:'Минуты',start:'Начать',mode:'Ритм дыхания',guided:'В такт свету',free:'В своём ритме',
  about:'От Сергея',heading:'Откуда здесь купол?',
  memory:'В конце 2021-го я провёл три дня в таком куполе среди витебских лесов. В то время у меня из-под ног уходила земля. Медитация помогла снова почувствовать опору. Хочу подарить тебе немного той тишины.',
  how:'Выбери время. Свет предлагает ритм: четыре секунды на вдох, четыре на выдох. Дыши так, как тебе удобно. Если включить звук, услышишь тихий плеск волн и звон чаши в начале и конце.',
  close:'Назад',on:'Шум волн',off:'Без звука',unavailable:'Звук недоступен',
  pause:'Пауза',resume:'Продолжить',end:'Завершить',hold:'Пауза',holdNote:'Не спеши. Озеро подождёт.',
  in:'Вдох',out:'Выдох',rest:'Тишина',again:'Ещё немного',
  guidedNotes:['Расслабь плечи. Дыши так, как тебе удобно.','Заметь, где ты яснее всего чувствуешь дыхание.','Если мысли отвлекли тебя, мягко верни внимание к свету.','Почувствуй опору под ногами.'],
  freeNote:'Позволь дыханию идти своим чередом. Прислушайся к звукам вокруг.',
  complete:'Время у воды',closing:'С возвращением.',farewell:'Заметь один звук рядом с собой. Возьми немного этой тишины с собой.'
 }
};
const $=id=>document.getElementById(id);
const requested=new URL(location.href).searchParams.get('lang');
let lang=['en','ru'].includes(requested)?requested:navigator.language.startsWith('ru')?'ru':'en';
let state='setup',minutes=5,pace=true,sound=false,started=0,held=0,raf=0,lock=null;
let audio,bed,noise,master;
const duration=()=>minutes*60000;
const elapsed=()=>held+(state==='playing'?Math.max(0,performance.now()-started):0);
function text(id,value){
 if($(id).textContent!==value)$(id).textContent=value;
}
// Generate a low, rolling shoreline locally. No remote tracks or autoplay.
function enableAudio(){
 if(!audio){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)throw Error('No audio');
  audio=new Audio();
  master=audio.createGain();
  master.gain.value=.35;
  master.connect(audio.destination);
  bed=audio.createGain();bed.gain.value=0;bed.connect(master);
  const frames=audio.sampleRate*12;
  const buffer=audio.createBuffer(2,frames,audio.sampleRate);
  for(let channel=0;channel<2;channel++){
   const data=buffer.getChannelData(channel);
   let last=0;
   for(let i=0;i<frames;i++){
    last=.958*last+.042*(Math.random()*2-1);
    data[i]=last*Math.min(1,i/2048,(frames-i)/2048);
   }
  }
  noise=audio.createBufferSource();noise.buffer=buffer;noise.loop=true;
  noise.connect(bed);noise.start();
  for(const [rate,amount] of [[.094,.25],[.138,.12]]){
   const osc=audio.createOscillator(),depth=audio.createGain();
   osc.frequency.value=rate;depth.gain.value=amount;
   osc.connect(depth).connect(bed.gain);osc.start();
  }
 }
 audio.resume().catch(audioError);
}
function waves(active){
 if(!audio)return;
 const now=audio.currentTime;
 master.gain.cancelScheduledValues(now);
 master.gain.setTargetAtTime(active ? .35:0,now,.08);
 bed.gain.setTargetAtTime(active ? .56:0,now,.4);
}
function chime(){
 if(!sound||!audio)return;
 const now=audio.currentTime;
 for(const [tone,level] of [[293.66,.27],[587.6,.07],[882,.025]]){
  const osc=audio.createOscillator(),gain=audio.createGain();
  osc.frequency.value=tone;
  gain.gain.setValueAtTime(.0001,now);
  gain.gain.exponentialRampToValueAtTime(level,now+.09);
  gain.gain.exponentialRampToValueAtTime(.0001,now+5);
  osc.connect(gain).connect(master);osc.start(now);osc.stop(now+5.1);
 }
}
function quiet(){
 if(!audio)return;
 const a=audio;audio=null;
 a.close().catch(()=>{});
}
function audioError(){
 quiet();sound=false;paint();
 text('soundName',copy[lang].unavailable);
}
function playSound(bell){
 if(!sound)return;
 try{enableAudio();waves(true);if(bell)chime()}catch{audioError()}
}
let releaseTimer;
function mute(delay=260){
 clearTimeout(releaseTimer);
 if(!audio)return;
 if(delay===260)waves(false);
 const context=audio;
 releaseTimer=setTimeout(()=>{if(context===audio&&(!sound||state!=='playing'))quiet()},delay);
}
async function wake(){
 if(lock||!navigator.wakeLock||document.hidden||state!=='playing')return;
 try{
  const result=await navigator.wakeLock.request('screen');
  if(state!=='playing'||lock){await result.release();return}
  lock=result;
  result.addEventListener('release',()=>{if(lock===result)lock=null});
 }catch{/* Screen locks are optional. */}
}
function release(){
 if(lock){lock.release().catch(()=>{});lock=null}
}
function frame(){
 const n=Math.min(elapsed(),duration());
 if(n>=duration()){finish();return}
 const c=copy[lang],left=Math.ceil((duration()-n)/1000),phase=n%8000/8000;
 // Leave the final partial cycle quiet instead of ending on an inhale.
 const paused=state==='paused',rest=!pace||n>=duration()-duration()%8000;
 text('phase',paused?c.hold:rest?c.rest:phase<.5?c.in:c.out);
 text('guide',paused?c.holdNote:rest?c.freeNote:c.guidedNotes[Math.floor(n/16000)%4]);
 text('clock',[Math.floor(left/60),left%60].map(v=>String(v).padStart(2,'0')).join(':'));
 $('progress').value=n/duration();
 $('pulse').style.setProperty('--breath',rest?'1':String(1+.38*(1-Math.cos(phase*Math.PI*2))));
}
function loop(){
 if(state!=='playing')return;
 frame();
 if(state==='playing')raf=requestAnimationFrame(loop);
}
function paint(){
 const c=copy[lang],active=state==='playing'||state==='paused';
 document.documentElement.lang=lang;
 document.title=lang==='ru'?'Первый свет · Медитация у воды':'First Light · A lakeside meditation';
 $('setup').hidden=state!=='setup';
 $('practice').hidden=!active;
 $('done').hidden=state!=='done';
 $('about').hidden=active;
 document.querySelector('footer').classList.toggle('solo',active);
 document.body.classList.toggle('paced',pace&&active);
 for(const id of ['eyebrow','intro','length','mode','about','heading','memory','how','close','end','again','closing','farewell'])text(id,c[id]);
 $('title').innerHTML=c.title;
 $('start').innerHTML=c.start+' <span aria-hidden="true">▷</span>';
 text('pause',state==='paused'?c.resume:c.pause);
 text('kind',pace?c.guided:c.free);
 text('soundName',sound?c.on:c.off);
 text('total',c.complete+' · '+minutes+(lang==='ru'?' мин':' min'));
 $('progress').setAttribute('aria-label',c.complete);
 $('mode').setAttribute('aria-pressed',String(pace));
 $('sound').setAttribute('aria-pressed',String(sound));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(lang===b.dataset.lang)));
 for(const b of $('times').children)b.setAttribute('aria-pressed',String(Number(b.value)===minutes));
 if(active)frame();
}
function start(){
 clearTimeout(releaseTimer);
 const fresh=state==='setup';
 if(fresh)held=0;
 state='playing';started=performance.now();
 playSound(fresh);wake();paint();loop();
 $('pause').focus({preventScroll:true});
}
function pause(){
 if(state!=='playing')return;
 held=elapsed();state='paused';cancelAnimationFrame(raf);
 mute();release();paint();
}
function finish(){
 state='done';cancelAnimationFrame(raf);release();
 if(audio&&sound){
  bed.gain.setTargetAtTime(0,audio.currentTime,.5);
  chime();master.gain.setTargetAtTime(0,audio.currentTime+1.2,.8);mute(5400);
 }
 paint();$('again').focus({preventScroll:true});
}
function home(){
 cancelAnimationFrame(raf);state='setup';held=0;
 mute();release();paint();$('start').focus({preventScroll:true});
}
for(const t of [1,3,5,10,15,20,30]){
 const b=document.createElement('button');b.value=t;b.textContent=t;
 b.onclick=()=>{minutes=t;paint()};
 $('times').append(b);
}
document.querySelectorAll('[data-lang]').forEach(btn=>btn.onclick=()=>{
 lang=btn.dataset.lang;const url=new URL(location.href);
 url.searchParams.set('lang',lang);history.replaceState(null,'',url);paint();
});
$('start').onclick=start;
$('pause').onclick=()=>state==='paused'?start():pause();
$('end').onclick=$('again').onclick=home;
$('mode').onclick=()=>{pace=!pace;paint()};
$('about').onclick=()=>$('story').showModal();
$('sound').onclick=()=>{
 sound=!sound;
 if(sound&&state==='playing')playSound(false);
 else if(!sound)mute();
 paint();
};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)pause();
 else if(state==='playing')wake();
});
window.addEventListener('pagehide',()=>{pause();quiet();release()});
paint();
