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
const filmCopy={
 en:['A special message','Close','Watch on YouTube'],
 be:['Асаблівае пасланне','Закрыць','Глядзець на YouTube'],
 ru:['Особое послание','Закрыть','Смотреть на YouTube']
};
copy.be={
 eyebrow:'Медытацыя ля возера',title:'Новае <i>дыханне</i>',
 intro:'Пабудзь крыху ля вады. Дыхай у такт святлу ці проста паслухай цішыню.',
 length:'Хвіліны',start:'Пачаць',mode:'Рытм дыхання',guided:'У такт святлу',free:'У сваім рытме',
 about:'Ад Сяргея',heading:'Адкуль тут купал?',
 memory:'Напрыканцы 2021-га я правёў тры дні ў такім купале сярод лясоў Віцебшчыны. Калі зямля сыходзіла з-пад ног, медытацыя дапамагла зноў адчуць апору. Хачу падарыць табе крыху той цішыні.',
 how:'Выберы час. Святло падказвае рытм: чатыры секунды на ўдых і чатыры на выдых. Дыхай так, як табе зручна. Унізе можна выбраць гук.',
 close:'Назад',unavailable:'Гук недаступны',pause:'Паўза',resume:'Працягнуць',end:'Завяршыць',hold:'Паўза',holdNote:'Не спяшайся. Возера пачакае.',
 in:'Удых',out:'Выдых',rest:'Цішыня',again:'Яшчэ раз',
 guidedNotes:['Расслаб плечы. Дыхай так, як табе зручна.','Адчуй, як паветра праходзіць праз нос.','Калі думкі адцягнулі ўвагу, вярніся да святла.','Адчуй апору пад нагамі.'],
 freeNote:'Няхай дыханне ідзе сваім ходам. Прыслухайся да гукаў вакол.',
 complete:'Час ля вады',closing:'З вяртаннем.',farewell:'Прыслухайся да аднаго гуку побач. Вазьмі з сабой крыху гэтай цішыні.'
};
const extra={
 en:{sounds:['Silence','Waves','Rain','Gong'],sound:'Soundscape',intention:'Set an intention',why:'What brought you here today? Hold one word in mind.',prompt:'What do you want to remember about this moment a year from now?',note:'Right now I feel…',mail:'Your email',draft:'Open email',reminder:'Calendar reminder',instructions:'In your mail app, choose “Schedule send” for DATE. Nothing is sent automatically. Or import a calendar reminder with your note.',subject:'A year ago, by the water'},
 be:{sounds:['Цішыня','Хвалі','Дождж','Гонг'],sound:'Гук',intention:'Твой намер',why:'Дзеля чаго ты тут сёння? Назаві гэта адным словам сам сабе.',prompt:'Што з гэтага моманту табе хочацца запомніць праз год?',note:'Зараз я адчуваю…',mail:'Твая электронная пошта',draft:'Адкрыць пошту',reminder:'У каляндар',instructions:'У пошце выберы адкладзеную адпраўку на DATE. Ліст не адпраўляецца аўтаматычна. Або дадай напамін з тэкстам у каляндар.',subject:'Год таму ля вады'},
 ru:{sounds:['Тишина','Волны','Дождь','Гонг'],sound:'Звук',intention:'Твоё намерение',why:'Для чего ты здесь сейчас? Подумай об этом. Хватит одного слова.',prompt:'Что из этого момента ты хочешь вспомнить через год?',note:'Прямо сейчас я чувствую…',mail:'Твоя почта',draft:'Открыть почту',reminder:'В календарь',instructions:'В почте выбери отложенную отправку на DATE. Само письмо не отправится. Или добавь напоминание с текстом в календарь.',subject:'Год назад у воды'}
};
copy.en.title='A New <i>Breath</i>';copy.ru.title='Новый <i>вдох</i>';
copy.en.how='Choose your time and sound. Follow four seconds in, four out, or turn the guide off and breathe at your own pace.';
copy.ru.how='Выбери время и звук. Можешь дышать в такт свету или выключить подсказки и дышать в своём ритме.';
const future=()=>{const d=new Date();const m=d.getMonth();d.setFullYear(d.getFullYear()+1);if(m!==d.getMonth())d.setDate(0);return d};
const dateLabel=()=>lang==='be'?future().toLocaleDateString('en-GB').replaceAll('/','.'):future().toLocaleDateString(lang,{year:'numeric',month:'long',day:'numeric'});
const preparation=8000;
let track=0,lastBell=0;
const requested=new URL(location.href).searchParams.get('lang');
let lang=['en','ru','be'].includes(requested)?requested:'en';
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
    const white=Math.random()*2-1;
    last=track===2 ? .4*last+.14*white:.958*last+.042*white;
    data[i]=last*Math.min(1,i/2048,(frames-i)/2048);
   }
  }
  noise=audio.createBufferSource();noise.buffer=buffer;noise.loop=true;
  if(track!==3){noise.connect(bed);noise.start()}
  for(const [rate,amount] of (track===1?[[.094,.25],[.138,.12]]:[])){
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
 for(const [tone,level] of (track===3?[[146.83,.28],[220,.11],[294,.14],[296,.07],[478,.06],[835,.018]]:[[293.66,.19],[587.6,.04],[882,.018]])){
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
 track=0;$('track').value='0';$('track').options[0].textContent=copy[lang].unavailable;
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
 const raw=elapsed()-preparation;
 if(raw<0&&state==='playing'){
  text('phase',extra[lang].intention);text('guide',extra[lang].why);
  text('clock',String(Math.ceil(-raw/1000)));$('progress').value=0;
  $('pulse').style.setProperty('--breath','1');return;
 }
 if(track===3&&elapsed()-lastBell>=24000&&state==='playing'&&duration()-raw>6500){chime();lastBell=elapsed()}
 const n=Math.min(Math.max(raw,0),duration());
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
 const ex=extra[lang];
 document.title=['A New Breath',c.eyebrow].join(' · ');
 document.body.classList.toggle('writing',state==='done');
 for(const id of ['draft','prompt','reminder'])text(id,ex[id]);
 $('address').placeholder=ex.mail;$('address').setAttribute('aria-label',ex.mail);
 $('message').placeholder=ex.note;
 text('instructions',ex.instructions.replace('DATE',dateLabel()));
 $('setup').hidden=state!=='setup';
 $('practice').hidden=!active;
 $('done').hidden=state!=='done';
 $('about').hidden=active;
 $('special').hidden=active;
 const [label,close,external]=filmCopy[lang];
 text('filmLabel',label);text('filmTitle',label);text('filmLink',external);
 $('filmClose').setAttribute('aria-label',close);
 document.querySelector('footer').classList.toggle('solo',active);
 document.body.classList.toggle('paced',pace&&active);
 for(const id of ['eyebrow','intro','length','mode','about','heading','memory','how','close','end','again','closing','farewell'])text(id,c[id]);
 $('title').innerHTML=c.title;
 $('start').innerHTML=c.start+' <span aria-hidden="true">▷</span>';
 text('pause',state==='paused'?c.resume:c.pause);
 text('kind',pace?c.guided:c.free);
 $('track').setAttribute('aria-label',ex.sound);
 ex.sounds.forEach((label,i)=>$('track').options[i].textContent=label);
 text('total',c.complete+' · '+minutes+(lang==='ru'?' мин':lang==='be'?' хв':' min'));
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
 if(fresh){held=0;lastBell=0}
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
 paint();window.scrollTo(0,0);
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
$('special').onclick=()=>{
 quiet();
 const frame=document.createElement('iframe');
 frame.title=filmCopy[lang][0];
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.src='https://www.youtube-nocookie.com/embed/80HU_Bt5gn8?autoplay=1&playsinline=1&rel=0&hl='+lang;
 $('player').replaceChildren(frame);
 $('film').showModal();
};
$('film').onclose=()=>$('player').replaceChildren();
$('film').onclick=e=>{
 if(e.target!==$('film'))return;
 const r=$('film').getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('film').close();
};
$('letter').onsubmit=e=>{
 e.preventDefault();
 const enc=encodeURIComponent;
 if(!$('message').value.trim())return;
 location.href='mailto:'+enc($('address').value.trim()).replace('%40','@')+'?subject='+enc(extra[lang].subject)+'&body='+enc($('message').value.trim());
};
$('reminder').onclick=()=>{
 const note=$('message').value.trim();
 if(!note){$('message').focus();return}
 const target=future();target.setSeconds(0,0);
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const esc=v=>v.replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n');
 const title=esc(extra[lang].subject);
 const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//First Light//One Year//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@sergey-ulyanov.pro','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(target),'DURATION:PT10M','CLASS:PRIVATE','SUMMARY:'+title,'DESCRIPTION:'+esc(note),'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:'+title,'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));
 link.download='a-new-breath.ics';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
};
$('track').onchange=()=>{
 track=Number($('track').value);sound=track!==0;
 quiet();lastBell=elapsed();
 if(sound&&state==='playing')playSound(track===3);
 paint();
};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)pause();
 else if(state==='playing')wake();
});
window.addEventListener('pagehide',()=>{pause();quiet();release();$('letter').reset()});
paint();
