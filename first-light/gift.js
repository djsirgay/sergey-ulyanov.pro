const copy={
 en:{
  eyebrow:'A lakeside meditation',title:'A New <i>Breath</i>',
  intro:'Take a moment by the water. Follow the light with your breath, or simply sit and listen.',
  length:'Minutes',start:'Begin',mode:'Breathing guide',guided:'Follow the light',free:'Quiet meditation',
  on:'Waves on',off:'Sound off',unavailable:'Audio unavailable',
  pause:'Pause',resume:'Resume',end:'End session',hold:'Paused',holdNote:'Take your time. The lake will wait.',
  in:'Breathe in',out:'Breathe out',rest:'Just be',again:'Another moment',
  guidedNotes:['Let your shoulders soften. Breathe at your own pace.','Notice where you feel the breath most clearly.','If your mind wanders, gently come back to the light.','Feel the ground beneath you.'],
  freeNote:'Let your breath find its own rhythm. Return to the sounds around you.',
  complete:'Your time by the water',closing:'Welcome back.',farewell:'Notice one sound nearby. Take a little of this quiet with you.'
 },
 ru:{
  eyebrow:'Медитация у воды',title:'Новый <i>вдох</i>',
  intro:'Побудь немного у воды. Дыши в такт свету или просто посиди в тишине.',
  length:'Минуты',start:'Начать',mode:'Ритм дыхания',guided:'В такт свету',free:'В своём ритме',
  on:'Шум волн',off:'Без звука',unavailable:'Звук недоступен',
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
 unavailable:'Гук недаступны',pause:'Паўза',resume:'Працягнуць',end:'Завяршыць',hold:'Паўза',holdNote:'Не спяшайся. Возера пачакае.',
 in:'Удых',out:'Выдых',rest:'Цішыня',again:'Яшчэ раз',
 guidedNotes:['Расслаб плечы. Дыхай так, як табе зручна.','Адчуй, як паветра праходзіць праз нос.','Калі думкі адцягнулі ўвагу, вярніся да святла.','Адчуй апору пад нагамі.'],
 freeNote:'Няхай дыханне ідзе сваім ходам. Прыслухайся да гукаў вакол.',
 complete:'Час ля вады',closing:'З вяртаннем.',farewell:'Прыслухайся да аднаго гуку побач. Вазьмі з сабой крыху гэтай цішыні.'
};
const extra={
 en:{sounds:['Silence','Waves','Rain','Gong'],sound:'Soundscape',intention:'Set an intention',why:'What brought you here today? Hold one word in mind.',prompt:'What do you want to remember about this moment a year from now?',note:'Right now I feel…',mail:'Your email',reminder:'Calendar reminder',subject:'A year ago, by the water'},
 be:{sounds:['Цішыня','Хвалі','Дождж','Гонг'],sound:'Гук',intention:'Твой намер',why:'Дзеля чаго ты тут сёння? Назаві гэта адным словам сам сабе.',prompt:'Што з гэтага моманту табе хочацца запомніць праз год?',note:'Зараз я адчуваю…',mail:'Твая электронная пошта',reminder:'У каляндар',subject:'Год таму ля вады'},
 ru:{sounds:['Тишина','Волны','Дождь','Гонг'],sound:'Звук',intention:'Твоё намерение',why:'Для чего ты здесь сейчас? Подумай об этом. Хватит одного слова.',prompt:'Что из этого момента ты хочешь вспомнить через год?',note:'Прямо сейчас я чувствую…',mail:'Твоя почта',reminder:'В календарь',subject:'Год назад у воды'}
};
const future=()=>{const d=new Date();const m=d.getMonth();d.setFullYear(d.getFullYear()+1);if(m!==d.getMonth())d.setDate(0);return d};
const dateLabel=()=>lang==='be'?future().toLocaleDateString('en-GB').replaceAll('/','.'):future().toLocaleDateString(lang,{year:'numeric',month:'long',day:'numeric'});
const preparation=8000;
const deliveryCopy={
 en:{
  autoNote:'Send from the inbox you want to hear back at. FollowUpThen stores your letter and emails it back in one year. First time? Confirm your address by email.',
  privacy:'Privacy',draft:'Open email to FollowUpThen',manualLabel:'Use my own mail scheduler instead',
  calendarHelp:'Import the downloaded .ics file into your calendar. It contains your note.',
  instructions:'Enter your own address. In your mail app, choose “Schedule send” for DATE instead of sending now.',
  self:'Open a draft to myself',mailHelp:'Press Send in your mail app. If it didn’t open, email your note to 1year@followupthen.com.',
  missing:'Write a few words first.'
 },
 be:{
  autoNote:'Дашлі ліст з той пошты, на якую хочаш яго атрымаць. FollowUpThen захавае яго і дашле табе праз год. Упершыню? Пацвердзі адрас у лісце ад сэрвісу.',
  privacy:'Прыватнасць',draft:'Адкрыць ліст да FollowUpThen',manualLabel:'Запланаваць у сваёй пошце',
  calendarHelp:'Дадай спампаваны файл .ics у каляндар. У ім ёсць твой тэкст.',
  instructions:'Увядзі свой адрас. У пошце замест звычайнай адпраўкі заплануй яе на DATE.',
  self:'Адкрыць ліст сабе',mailHelp:'У пошце націсні «Адправіць». Калі пошта не адкрылася, дашлі свой тэкст на 1year@followupthen.com.',
  missing:'Спачатку напішы пару слоў.'
 },
 ru:{
  autoNote:'Отправь письмо с той почты, на которую хочешь его получить. FollowUpThen сохранит его и пришлёт тебе через год. В первый раз подтверди адрес в письме от сервиса.',
  privacy:'Конфиденциальность',draft:'Написать через FollowUpThen',manualLabel:'Запланировать в своей почте',
  calendarHelp:'Добавь скачанный файл .ics в календарь. Внутри — твой текст.',
  instructions:'Введи свой адрес. В почте выбери «Отложить отправку» и укажи дату: DATE',
  self:'Открыть письмо себе',mailHelp:'В почте нажми «Отправить». Если она не открылась, отправь свой текст на 1year@followupthen.com.',
  missing:'Сначала напиши пару слов.'
 }
};
let track=1;
const requested=new URL(location.href).searchParams.get('lang');
let lang=['en','ru','be'].includes(requested)?requested:'en';
let state='setup',minutes=5,pace=true,started=0,held=0,raf=0,lock=null;
const duration=()=>minutes*60000;
const elapsed=()=>held+(state==='playing'?Math.max(0,performance.now()-started):0);
function text(id,value){
 if($(id).textContent!==value)$(id).textContent=value;
}
let soundState='waiting', previousTrack=1, preview=true;
const controls={
 en:['Play','Mute','Save a postcard','Couldn’t save. Copy your note before leaving.'],
 ru:['Включить','Выключить звук','Сохранить открытку','Не удалось сохранить. Скопируй текст перед выходом.'],
 be:['Уключыць','Выключыць гук','Захаваць паштоўку','Не атрымалася захаваць. Скапіруй тэкст перад выхадам.']
};
const lake=makeLakeAudio(value=>{soundState=value;paintSound()});
function paintSound(){
 const live=soundState==='playing';
 const control=$('listen'), labels=controls[lang];
 $('sound').dataset.state=soundState;
 $('sound').hidden=state==='done';
 control.hidden=state==='paused'||state==='done';
 control.title=soundState==='error'?copy[lang].unavailable:
  live?labels[1]:labels[0]+' · '+extra[lang].sounds[track||previousTrack];
 control.setAttribute('aria-label',control.title);
}
function syncSound(){
 if(state==='paused'||state==='done'||(state==='setup'&&!preview)||document.hidden||$('film').open||!track)lake.stop();
 else lake.play(track);
}
function changeTrack(value){
 preview=true;
 if(value)previousTrack=value;
 track=value;
 $('track').value=String(track);
 syncSound();
 paintSound();
}
$('listen').onclick=()=>{
 if(soundState==='playing')changeTrack(0);
 else changeTrack(track||previousTrack);
};
// A suspended context may not start on load. Any ordinary activation will
// unlock it, without overriding an explicit mute or restarting a running bed.
function unlockSound(event){
 if(event.target.closest('#special,#listen,#track')||document.hidden||$('film').open)return;
 if(track&&(state==='setup'||state==='playing'))lake.resume();
}
for(const type of ['click','keydown','touchend'])document.addEventListener(type,unlockSound,{passive:true});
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
 for(const id of ['prompt','reminder'])text(id,ex[id]);
 const delivery=deliveryCopy[lang];
 text('card',controls[lang][2]);
 text('emailLabel',{en:'Send through my email app',ru:'Отправить через свою почту',be:'Адправіць праз сваю пошту'}[lang]);
 for(const id of ['autoNote','privacy','draft','manualLabel','self'])text(id,delivery[id]);
 text('mailHelp',$('mailHelp').dataset.hint==='cardError'?controls[lang][3]:delivery[$('mailHelp').dataset.hint || 'mailHelp']);
 $('address').placeholder=ex.mail;$('address').setAttribute('aria-label',ex.mail);
 $('message').placeholder=ex.note;
 text('instructions',delivery.instructions.replace('DATE',dateLabel()));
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
 for(const id of ['eyebrow','intro','length','mode','end','again','closing','farewell'])text(id,c[id]);
 if(typeof renderStory==='function')renderStory(lang,close);
 else $('about').hidden=true;
 $('title').innerHTML=c.title;
 $('start').innerHTML=c.start+' <span aria-hidden="true">▷</span>';
 text('pause',state==='paused'?c.resume:c.pause);
 text('kind',pace?c.guided:c.free);
 $('track').setAttribute('aria-label',ex.sound);
 ex.sounds.forEach((label,i)=>$('track').options[i].textContent=label);
 text('total',c.complete+' · '+minutes+(lang==='ru'?' мин':lang==='be'?' хв':' min'));
 $('progress').setAttribute('aria-label',c.complete);
 $('mode').setAttribute('aria-pressed',String(pace));
 paintSound();
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(lang===b.dataset.lang)));
 for(const b of $('times').children)b.setAttribute('aria-pressed',String(Number(b.value)===minutes));
 if(active)frame();
}
function start(){
 if(state==='setup')held=0;
 state='playing';started=performance.now();
 syncSound();wake();paint();loop();
 $('pause').focus({preventScroll:true});
}
function pause(){
 if(state!=='playing')return;
 held=elapsed();state='paused';cancelAnimationFrame(raf);
 lake.stop();release();paint();
}
function finish(){
 state='done';cancelAnimationFrame(raf);release();
 lake.finish();
 paint();window.scrollTo(0,0);
}
function home(){
 // End session stops the ambience too. Keep the selection for the next Begin.
 preview=false;
 cancelAnimationFrame(raf);state='setup';held=0;
 release();syncSound();paint();$('start').focus({preventScroll:true});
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
$('about').onclick=()=>{
 $('story').showModal();
 $('pages').scrollTop=0;
};
$('special').onclick=()=>{
 lake.stop();
 const frame=document.createElement('iframe');
 frame.title=filmCopy[lang][0];
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
 frame.allowFullscreen=true;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.src='https://www.youtube-nocookie.com/embed/80HU_Bt5gn8?autoplay=1&playsinline=1&rel=0&hl='+lang;
 $('player').replaceChildren(frame);
 $('film').showModal();
};
$('film').onclose=()=>{$('player').replaceChildren();syncSound()};
for(const modal of [$('film'),$('story')])modal.onclick=e=>{
 if(e.target!==modal)return;
 const r=modal.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
};
function readNote(){
 const input=$('message'),note=input.value.trim();
 input.setCustomValidity(note?'':deliveryCopy[lang].missing);
 if(!note)input.reportValidity();
 return note;
}
$('message').oninput=()=>{
 $('message').setCustomValidity('');
 $('mailHelp').hidden=true;
};
$('card').onclick=async()=>{
 const note=readNote();
 if(!note)return;
 $('mailHelp').hidden=true;
 $('card').disabled=true;
 try{await saveBreathCard(note,lang)}
 catch{
  $('mailHelp').dataset.hint='cardError';
  text('mailHelp',controls[lang][3]);
  $('mailHelp').hidden=false;
 }finally{$('card').disabled=false}
};
function composeNote(recipient,note){
 const enc=encodeURIComponent;
 const body=note.replace(/\r?\n/g,'\r\n');
 return 'mailto:'+enc(recipient).replace('%40','@')+'?subject='+enc(extra[lang].subject)+'&body='+enc(body);
}
$('draft').onclick=()=>{
 const note=readNote();
 if(!note)return;
 $('mailHelp').dataset.hint='mailHelp';
 text('mailHelp',deliveryCopy[lang].mailHelp);
 $('mailHelp').hidden=false;
 location.href=composeNote('1year@followupthen.com',note);
};
$('manual').ontoggle=()=>{
 if($('manual').open)$('mailHelp').hidden=true;
};
$('letter').onsubmit=e=>{
 e.preventDefault();
 const note=readNote();
 if(note&&$('manual').open)location.href=composeNote($('address').value.trim(),note);
};
$('reminder').onclick=()=>{
 const note=readNote();
 if(!note)return;
 const target=future();target.setSeconds(0,0);
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const esc=v=>v.replace(/([\\;,])/g,'\\$1').replace(/\r?\n/g,'\\n');
 const title=esc(extra[lang].subject);
 const content=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//First Light//One Year//EN','BEGIN:VEVENT','UID:'+crypto.randomUUID()+'@sergey-ulyanov.pro','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(target),'DURATION:PT10M','CLASS:PRIVATE','SUMMARY:'+title,'DESCRIPTION:'+esc(note),'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S','DESCRIPTION:'+title,'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([content],{type:'text/calendar;charset=utf-8'}));
 link.download='a-new-breath.ics';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 $('mailHelp').dataset.hint='calendarHelp';
 text('mailHelp',deliveryCopy[lang].calendarHelp);
 $('mailHelp').hidden=false;
};
$('track').value=String(track);
$('track').onchange=()=>changeTrack(Number($('track').value));
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(state==='playing')pause();
  else lake.stop();
 }else if(state==='setup')syncSound();
});
window.addEventListener('pagehide',()=>{pause();lake.dispose();release();$('letter').reset()});
window.addEventListener('pageshow',()=>{if(state==='setup')syncSound()});
paint();
