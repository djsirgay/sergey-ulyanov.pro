'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const E=id=>document.getElementById(id);
const main=E('content'), bar=E('bar'), end=E('end'), detail=E('detail');
let mediaState={section:'live',group:''};
let lang=0, page='home', pedal=null, viewItems=[], nodeObserver,activeOrdinal=-1;
const tx=(e,r)=>lang?r:e;
const local=a=>lang?a[1]:latin(a[0]);
const displayRecord=r=>lang?r:latinRecord(r);
const base=document.documentElement.dataset.root||'';
const entry=document.documentElement.dataset.entry||'home';
const asset=path=>window.files?.[path]||base+path;
const href=(id,locale=lang)=>(id.startsWith('credits')?'':base)+'#'+(locale?'ru/':'')+(byId(id)?'bio/'+id:id);
const creditsURL=(locale=lang)=>window.files?href('credits',locale):base+(locale?'ru/':'')+'credits/';
function ico(key,cls=''){return `<svg class="icon ${cls}" aria-hidden="true"><use href="#${key}"/></svg>`}
const ext=(url,label,cls='bare')=>`<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${url}">${label}${ico('arrow','ne')}</a>`;
const link=(id,label,cls='bare')=>`<a href="${id==='credits'?creditsURL():href(id)}" class="${cls}">${label}${ico('arrow','ne')}</a>`;
const num=i=>String(i).padStart(2,'0');
const name=()=>tx('Vanya Kilar','Иван Килар');

const soloUrl='https://www.youtube.com/playlist?list=PL22AWU2EUFrgWeqbQY_YB8w_CMjunf0sc';
const socials=()=>`<div class="social"><a href="${insta}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">${ico('ig')}</a><a href="${youtube}" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube">${ico('yt')}</a><a href="${vk}" target="_blank" rel="noopener" aria-label="VK" title="VK">${ico('vk')}</a></div>`;
const pages=[
 {id:'teaching',l:['Educator','Преподаватель'],sub:['Recording & Cubase Pro','Запись и Cubase Pro'],focus:[.445,.060],photo:'class',body:['How do you fix the timing of a guitar take or tune a single vocal note? In his Cubase lessons, Vanya walks through each edit on screen.','Как выровнять ритм гитары или поправить одну ноту в вокальной партии? В своих уроках Иван показывает каждый шаг на экране в Cubase.'],note:['He taught sound engineering at Uteens and the Ostankino School of Film and Television. In a workshop with LOUNA singer Lusine Gevorkyan, he demonstrated how to record and process vocals.','Иван преподавал звукорежиссуру в Uteens и Высшей школе кино и телевидения «Останкино». Вместе с вокалисткой LOUNA Лусинэ Геворкян провёл мастер-класс по записи и обработке вокала.'],links:[[mk,'Vocal workshop','Мастер-класс по вокалу'],[school,'Uteens','Uteens'],['https://www.shkola-tv.ru/shkola-televideniya-ostankino/kursy-zvukorezhissura/','Ostankino','Останкино']],imgCredit:'StageOK · 2021',items:[]},
 {id:'musician',l:['Musician','Музыкант'],sub:['Guitar & keys','Гитара и клавиши'],focus:[.775,.211],photo:'arena',body:['Vanya sang and played guitar in Xudoznik. In 2013, he took the stage at 16 Tons with Romeo Must Die. Four years later, he was playing guitar with ASPEN. He has also worked with Yulia Savicheva, Sergey Lazarev and Pavel Volya.','В Xudoznik Иван пел и играл на гитаре. В 2013 году вышел на сцену «16 Тонн» с группой «Ромео должен умереть», а в 2017-м играл в ASPEN. Как музыкант он также работал с Юлией Савичевой, Сергеем Лазаревым и Павлом Волей.'],note:['Vanya first worked on electronic arrangements for LOUNA. In 2019, he joined their anniversary show as a guest with ASPEN. That September he joined LOUNA on guitar.','Сначала Иван делал для LOUNA электронные аранжировки. В 2019 году вместе с ASPEN выступил на юбилее группы как гость. В сентябре того же года стал гитаристом LOUNA.'],links:[['https://www.16tons.ru/concert/2024-cvetkova-26feb/','Acoustic set at 16 Tons','Акустика в «16 тоннах»']],imgCredit:'LOUNA · 2020',items:['alive','quiet','rock','vzryvai']},
 {id:'arranger',l:['Arranger','Аранжировщик'],sub:['Writing & arranging','Музыка и аранжировки'],focus:[.496,.465],photo:'studio',body:['Vanya arranged the first two tracks on t.A.T.u.’s Waste Management. He also wrote the music for “White Robe”. For “You and I” he worked with a song by Ed Buller and Andy Kubiszewski.','Иван аранжировал две песни, которые открывают альбом Waste Management группы t.A.T.u. Для White Robe он сам написал музыку, а для You and I работал с песней Эда Буллера и Энди Кубишевски.'],note:['Earlier, Vanya used the name Xudoznik for his work on “Loves Me Not” and the title track of the Russian album Ludi Invalidi.','Раньше Иван подписывал аранжировки псевдонимом Xudoznik. Так он указан на записях Loves Me Not и заглавной песни альбома «Люди Инвалиды».'],links:[[book,'Album booklet','Буклет альбома'],[yt('XqgDoMK-BnQ'),'Loves Me Not','Loves Me Not']],imgCredit:'Ostankino',items:['robe','you','loves','people','dangerous','remix']},
 {id:'kilar',l:['KILAR','KILAR'],sub:['Solo project','Сольный проект'],focus:[.49,.267],photo:'live',body:['Vanya releases his own songs as KILAR. Start with “Molchim”, a duet with Alyona Alekhina, or “Bumazhnyy samolyot” with Suponev Kirill.','Свои песни Иван выпускает под именем KILAR. Начать можно с дуэта «молчим» с Алёной Алёхиной или с «бумажного самолёта» с Кириллом Супоневым.'],note:['Vanya collects guitar picks. These three designs were inspired by his singles. Flip one over or select a song title to see the credits.','Иван коллекционирует медиаторы. Здесь три эскиза по мотивам его песен. Переверните медиатор или нажмите на название, чтобы открыть карточку песни.'],links:[[music,'YouTube Music','YouTube Music'],[soloUrl,'Artist playlist','Плейлист артиста']],imgCredit:'LOUNA · 2023',items:ordered.filter(r=>r.artist==='Kilar').map(r=>r.id)},
 {id:'sound',l:['Sound engineer','Звукорежиссёр'],sub:['Electronics & mixing','Электроника и сведение'],focus:[.394,.59],body:['For LOUNA’s tenth anniversary, the band returned to “Moy rok-n-roll”. Vanya handled the electronics, processing and vocal mix on the new version.','К десятилетию группы LOUNA заново записала «Мой рок-н-ролл». Иван работал над электроникой, обработкой и сведением вокала.'],note:['On The Best by t.A.T.u., his remix of “Ludi Invalidi” carries a separate credit under Vanya Kilar.','На сборнике The Best группы t.A.T.u. его ремикс «Люди Инвалиды» вышел под именем Vanya Kilar.'],links:[[yt('jrzIaKhje7k'),'LOUNA live','LOUNA вживую'],[school,'Studio work','Работа в студии']],items:['rock','remix']}
];
const byId=id=>pages.find(p=>p.id===id);
const inks=[
 '<path d="M3 6q6-2 11 2v15Q9 19 2 20L3 6M14 8q6-5 12-4l-1 15q-6-1-11 4M6 10l5 1m-5 3 4 1m7-4 5-2m-5 6 5-2"/>',
 '<path d="M5 3C-3 5 6 21 12 25c5 3 17-15 13-20Q18 0 5 3Z M16 6l-6 9 6-2-3 7"/>',
 '<path d="m9 19 1-13 14-4-2 14M10 10l13-4M9 18Q5 15 2 20q-1 6 5 3 3-2 2-5ZM22 15q-4-2-7 2-2 5 4 4 3-1 3-6Z"/>',
 '<path d="M13 24C-9 13 5-6 13 9 23-6 36 10 12 25M5 13q1-8 6-4"/>',
 '<path d="M4 5v5m0 6v9M14 2v12m0 6v5M24 4v2m0 6v11M1 10l7-1-.5 5-7 1zM10 15h8v4h-8zM20 7l7-1v5l-7 1Z"/>'
];
const doodle=i=>`<svg aria-hidden="true" viewBox="-1 -1 30 29" class="doodle">${inks[i]}</svg>`;
const sketchline=`<svg aria-hidden="true" class="underline" viewBox="0 0 120 11" preserveAspectRatio="none"><path d="M1 8Q60 -1 116 3Q56 4 23 10Q75 4 119 6"/></svg>`;
function bioNav(){
 const sections=[['bio',tx('Overview','Об Иване')],...pages.map(p=>[p.id,local(p.l)])];
 return `<nav class="bio-links" aria-label="${tx('Biography sections','Разделы биографии')}">${sections.map(([id,label])=>
  `<a href="${href(id)}" ${page===id?'aria-current="page"':''}>${label}${ico('arrow','ne')}</a>`).join('')}</nav>`
}
const currentInk=3;
let inFlight=false,motion=null,studyPromise;
const flightOrder=[null,pages[0],pages[1],pages[4],pages[3],pages[2]];
const flightTitles=()=>flightOrder.map(p=>p?local(p.l):tx('Intro','Интро'));
const flightBio=()=>[
  tx('Guitarist in LOUNA, composer for t.A.T.u. and the artist behind KILAR.','Гитарист LOUNA, автор музыки для t.A.T.u. и создатель сольного проекта KILAR.'),
  tx('Taught sound engineering at Uteens and the Ostankino School of Film and Television.','Преподавал звукорежиссуру в Uteens и Высшей школе кино и телевидения «Останкино».'),
  tx('He started out arranging electronics for LOUNA. In 2019 he joined the band on guitar.','Сначала писал электронные аранжировки для LOUNA. В 2019 году стал гитаристом группы.'),
  tx('He wrote the music for “White Robe” and arranged the first two tracks on t.A.T.u.’s Waste Management.','Написал музыку к White Robe и аранжировал первые два трека альбома Waste Management группы t.A.T.u.'),
  tx('For LOUNA’s anniversary version of “Moy rok-n-roll”, Vanya shaped the electronics and mixed the vocals.','В юбилейной версии песни «Мой рок-н-ролл» группы LOUNA Иван отвечал за электронику и сведение вокала.'),
  tx('Vanya’s solo project. Start with “Molchim”, a duet with Alyona Alekhina.','Сольный проект Ивана. Начните с песни «молчим» — дуэта с Алёной Алёхиной.')
].map((_,i,copy)=>copy[[0,1,2,4,5,3][i]]);
const glyph=d=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
const tool=(attr,en,ru,d)=>`<button type="button" ${attr} aria-label="${tx(en,ru)}" title="${tx(en,ru)}">${glyph(d)}</button>`;
function jumpActions(){

 return `<div class="filmstrip">
   <div class="playback">
     <button class="run" type="button" data-pause="${tx('Pause','Пауза')}" data-start="${tx('Play','Смотреть')}" aria-label="${tx('Play','Смотреть')}">${ico('play')}<i></i></button>
     ${tool('data-restart','Replay from the start','Повторить сначала','M4 4v6h6M4 10a8 8 0 1 1 1 6')}
     ${tool('data-next','Next angle','Следующий ракурс','M5 4v16l12-8L5 4Zm14 0v16')}
     <span class="time-now">00:00</span>
     <input type="range" value="0" aria-label="${tx('Jump timeline','Момент прыжка')}" min="0" max="10000" step="1">
     <span>00:20</span>
   </div>
   <nav class="stops" aria-label="${tx('Camera angles','Ракурсы')}">${flightTitles().map((label,i)=>`<button type="button" data-step="${i}" aria-pressed="${!i}"><small>${i?num(i):'360°'}</small>${label}</button>`).join('')}</nav>
 </div>`
}
function orbitHome(){
 main.innerHTML=`<section class="air" aria-label="${tx('Interactive portrait','Интерактивный портрет')}">
 <div class="caption">
   <div class="take"></div>
   <h1></h1>
   <p></p>
   <a class="open-story" href="${href('bio')}"><span></span>${ico('arrow','ne')}</a>
 </div>
 <div class="camera">
   <div class="plate">

     <canvas id="jump-figure" tabindex="0" role="button" aria-label="${tx('Vanya mid-jump. Drag to rotate. Shift and drag to pan. Space to pause.','Иван в прыжке. Вращайте перетаскиванием или стрелками. Shift для перемещения. Пробел для паузы.')}"></canvas>
   </div>
   <div class="lens"><span></span><span></span></div>
 </div>
 <div class="maneuver" role="group" aria-label="${tx('Camera controls','Управление камерой')}">
   ${tool('data-orbit','Rotate','Вращать','M7 6C-1 8 2 16 13 16c11 0 13-10-1-10m0 0 3-3m-3 3 3 3M12 21a9 9 0 0 0 8-5M4 16a9 9 0 0 0 8 5')}
   ${tool('data-pan','Pan','Перемещать','M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3')}
   ${tool('data-zoom="1.25"','Zoom in','Приблизить','M4 12h16M12 4v16')}
   ${tool('data-zoom="0.8"','Zoom out','Отдалить','M4 12h16')}
   ${tool('data-reset','Recenter shot','Вернуть ракурс','M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}
 </div>
 </section>`;
 const steps=$$('.stops button'),jumpLink=$('.open-story'),run=$('.run'),slider=$('.playback input');
 const ui={steps,jumpLink,run,slider,
   style(){return currentInk},
   pan:$('[data-pan]'),orbit:$('[data-orbit]'),restart:$('[data-restart]'),next:$('[data-next]'),zoom:$$('[data-zoom]'),reset:$('[data-reset]'),
   select(i){
     const p=flightOrder[i],title=p?local(p.l):name();
     const screen=$('.air');
     if(screen.dataset.take!==String(i)&&screen.classList.contains('ready')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
       $('.caption').animate([{opacity:.78,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
     }
     screen.dataset.take=i;
     $('.take').innerHTML=p?doodle(pages.indexOf(p))+num(i)+' &nbsp;/&nbsp; '+local(p.sub):'360° &nbsp; / &nbsp; '+tx('Live in motion','В прыжке');
     const h=$('.caption h1');h.textContent=title;
     h.className=title.length>11?'long':title.length>8?'medium':'';
     $('.caption p').textContent=flightBio()[i];
     jumpLink.href=href(p?p.id:'bio');
     $('.open-story span').textContent=p?tx('Explore','Подробнее'):tx('Biography','Биография');
     for(let n=0;n<steps.length;n++)steps[n].setAttribute('aria-pressed',n===i);
   },
   progress(t,d,angle,scale){
     const stamp='00:'+num(Math.floor(t*d));
     $('.time-now').textContent=stamp;slider.setAttribute('aria-valuetext',stamp);
     slider.style.setProperty('--at',t*100+'%');
     const degrees=angle*180/Math.PI,turn=degrees>=0&&degrees<=360.00001?degrees:(degrees%360+360)%360;
     $('.lens span').textContent=String(Math.round(turn)).padStart(3,'0')+'°';
     $('.lens span:last-child').textContent=scale.toFixed(1)+'×';
   },
   playing(b){run.classList.toggle('playing',b);run.title=b?run.dataset.pause:run.dataset.start;run.setAttribute('aria-label',run.title)},
   mode(p){this.orbit.setAttribute('aria-pressed',!p);this.pan.setAttribute('aria-pressed',p)},
   ready(){$('.air').classList.add('ready')}
 };
 document.body.dataset.ink=String(currentInk);ui.select(0);mountJump(E('jump-figure'),ui);
}
const loadScript=src=>new Promise((yes,no)=>{const s=document.createElement('script');s.src=src;s.onload=yes;s.onerror=no;document.head.appendChild(s)});
function three(){
 if(window.THREE)return Promise.resolve();
 return pedalPromise||=loadScript(asset('assets/three.min.js')).catch(err=>{pedalPromise=null;throw err})
}
async function mountJump(canvas,ui){
 try{
   const portrait=new Image();
   portrait.src=asset('assets/ivan-ink.png');
   await Promise.all([portrait.decode(),three(),window.jumpStudy?null:(studyPromise||=loadScript(asset('jump.js')+(window.files?'':'?v=air2')))]);
   if(canvas!==E('jump-figure'))return;
   motion=window.jumpStudy.mount(window.THREE,canvas,portrait,ui)
 }catch(error){
   studyPromise=null;
   if(canvas!==E('jump-figure'))return;
   console.warn('Interactive portrait unavailable',error);
   $('.air').classList.add('ready','still');
   $('.plate').innerHTML=`<img src="${asset('assets/images/arena.jpg')}" alt="${name()}">`;
   $('.maneuver').remove();$('.playback').remove();
   ui.steps.forEach((b,i)=>b.onclick=()=>{location.href=href(flightOrder[i]?.id||'bio')})
 }
}
function header(){
 const pickMark='<svg data-brand="k-pick" viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M32 2C48 2 62 6 62 19C62 33 44 62 32 62C20 62 2 33 2 19C2 6 16 2 32 2ZM23 13H31L28.6 26.5L41 13H51L35 30L43 43H33.5L26.9 32L25 43H17.6Z"/></svg>';
 const icon=document.querySelector('link[rel="icon"]');
 if(icon)icon.href=asset('assets/icon.svg')+(window.files?'':'?v=live3');
 const current=byId(page)?'bio':page;
 const activePath=inFlight?'home/jump':page==='media'?['media',mediaState.section,mediaState.group].filter(Boolean).join('/'):page;
 bar.innerHTML=`<a class="logo" href="${href('home')}" aria-label="${name()}">${pickMark}<span>${name()}</span></a>
 <nav aria-label="${tx('Pages','Страницы')}">${[['home','Home','Главная'],['bio','Bio','Био'],['media','Media','Медиа'],['credits','Credits','Титры']].map(([id,en,ru])=>`<a href="${id==='credits'?creditsURL():href(id)}" ${id===current?'aria-current="page"':''}>${tx(en,ru)}</a>`).join('')}</nav>
 <div class="languages" aria-label="Language"><a lang="en" href="${page==='credits'?creditsURL(0):href(activePath,0)}" ${lang?'':'aria-current="true"'}>EN</a><i>/</i><a lang="ru" href="${page==='credits'?creditsURL(1):href(activePath,1)}" ${lang?'aria-current="true"':''}>RU</a></div>`;
 if(inFlight){end.innerHTML=jumpActions();return}
 end.innerHTML=`${socials()}<nav class="credit-links" aria-label="${tx('External credits','Титры на других сайтах')}">
   ${ext(nameEvidence.vanya,'Discogs')}${ext(nameEvidence.recordings,'MusicBrainz')}
 </nav>${link('home',tx('Home','На главную'))}`

}

const roles=r=>r.roles.map(m=>local(roleNames[m])).join(' · ');
const art=(r,cls='')=>`<img class="${cls}" width="300" height="300" loading="lazy" src="${asset(r.pic)}${!window.files&&r.pic==='assets/lyudi.jpg'?'?v=ru2005':''}" alt="">`;
const cover=source=>{const r=displayRecord(source);return `<button class="cover" data-id="${r.id}"><span>${art(r)}<i>${ico('arrow','ne')}</i>${filmMark(r)}</span><b>${r.title}</b><small>${r.artist} · ${r.year}</small></button>`};
const back=()=>`<a class="back bare" href="${href('home')}">${ico('arrow','prev')} ${tx('Home','На главную')}</a>`;
function nextRole(p){
 const next=pages[(pages.indexOf(p)+1)%pages.length];
 return `<a href="${href(next.id)}" class="next"><small class="tiny">${tx('Next','Дальше')}</small><b>${local(next.l)}</b>${ico('arrow')}</a>`
}
function modelSpec(title){
 const play=tx('Start automatic rotation','Включить автовращение');
 const pause=tx('Pause automatic rotation','Остановить автовращение');
 return `<div class="spec tiny"><span>${title}</span>
   <button type="button" data-model-auto aria-label="${play}" data-play="${play}" data-pause="${pause}" aria-pressed="false">
    360° <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 3v14l12-7Z"/><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>
   </button></div>`
}
const modelZoom=()=>`<div class="model-zoom">
 ${tool('data-model-zoom="out"','Zoom out','Уменьшить модель','M5 12h14')}
 <span data-model-value>100%</span>
 ${tool('data-model-zoom="in"','Zoom in','Увеличить модель','M5 12h14M12 5v14')}
</div>`;
const equipment=()=>`<div class="instrument" data-instrument="sound">${modelSpec(tx('Guitar pedal','Гитарная педаль'))}<canvas id="pedal" tabindex="0" aria-label="${tx('Interactive guitar pedal. Rotate with arrows, zoom with + or −. Enter toggles the light.','Гитарная педаль. Стрелки вращают, + и − меняют масштаб, Enter переключает индикатор.')}"></canvas><div class="pedal-tools"><button id="restore" aria-label="${tx('Reset angle and zoom','Сбросить ракурс и масштаб')}">${ico('reset')}</button>${modelZoom()}<button id="light" aria-label="${tx('Tap footswitch','Нажать переключатель')}"><svg class="icon" viewBox="0 0 24 24"><path d="M12 1v10M6 5a9 9 0 1 0 12 0"/></svg></button></div></div>`;
let pedalPromise;
async function loadPedal(){
 let canvas=E('pedal');if(!canvas)return;
 try{
  await three();
  if(!window.makePedal)await loadScript(asset('pedal.js')+'?v=live3');
  if(canvas!==E('pedal'))return;
  pedal=window.makePedal(canvas);if(!pedal)throw Error('No WebGL');
  pedal.setActive(true);
  E('light').onclick=()=>pedal.toggle();E('restore').onclick=()=>pedal.reset()
 }catch{
  if(canvas===E('pedal'))$('.instrument').outerHTML=`<figure><img src="${asset('assets/images/live.jpg')}" alt="LOUNA"><figcaption>LOUNA · 2023</figcaption></figure>`
 }
}
const rigSpec={
 teaching:[['Cubase Pro','Cubase Pro'],['Run timeline','Запустить'],['Pause','Пауза']],
 musician:[['Seven-string guitar','Семиструнная гитара'],['Light up strings','Подсветить струны'],['Lights off','Убрать подсветку']],
 arranger:[['Eight-channel console','Восемь каналов'],['Run meters','Включить индикаторы'],['Stop meters','Остановить индикаторы']],
 kilar:[['Pick designs','Эскизы медиаторов'],['Flip','Перевернуть'],['Flip','Перевернуть']]
};
const pickSeries=[0,2,3];
let objectsPromise;
function exhibit(p){
 const [title,start]=rigSpec[p.id],solo=p.id==='kilar';
 const hint=tx('Drag or use arrows to rotate. Pinch or press + or − to zoom. Enter activates the model.','Вращайте мышью или стрелками. Меняйте масштаб двумя пальцами или клавишами + и −. Enter для действия.');
 return `<div class="instrument exhibit" data-instrument="${p.id}">
   ${modelSpec(local(title))}
   <canvas id="model" tabindex="0" role="button" aria-label="${local(title)}. ${hint}"></canvas>
   ${solo?`<div class="pick-choice">
      <button type="button" id="prior-pick" aria-label="${tx('Previous pick','Предыдущий медиатор')}">${ico('arrow','prev')}</button>
      <span aria-live="polite" id="pick-name"></span>
      <button type="button" id="next-pick" aria-label="${tx('Next pick','Следующий медиатор')}">${ico('arrow')}</button></div>`:''}
   <div class="object-tools">
    <button id="restore" type="button" aria-label="${tx('Reset angle and zoom','Сбросить ракурс и масштаб')}">${ico('reset')}</button>
    ${modelZoom()}
    <button id="switch-gear" type="button">${local(start)}</button>
   </div>
 </div>`
}
async function loadExhibit(p){
 const canvas=E('model');
 if(!canvas||!canvas.getContext)return;
 const button=E('switch-gear'),collection=p.id==='kilar';
 function sync(on,index){
   button.textContent=local(rigSpec[p.id][on?2:1]);
   button.dataset.on=on;
   if(collection){
     const song=pickSeries[index];
     E('pick-name').innerHTML=`<a class="bare" href="${href('credits/solo'+(song+1))}"><small>${num(index+1)} / 03</small>${displayRecord(pick('solo'+(song+1))).title}${ico('arrow','ne')}</a>`;
   }
 }
 try{
   await Promise.all([three(),window.makeInstrument?null:(objectsPromise||=loadScript(asset('objects.js')+'?v=live3'))]);
   if(canvas!==E('model'))return;
   const mounted=window.makeInstrument(canvas,p.id,sync);
   if(!mounted)throw Error('WebGL unavailable');
   pedal=mounted;
   E('restore').onclick=mounted.reset;button.onclick=mounted.toggle;
   if(collection){
     E('prior-pick').onclick=()=>mounted.change(-1);
     E('next-pick').onclick=()=>mounted.change(1);
   }
 }catch(err){
   objectsPromise=null;
   if(canvas!==E('model'))return;
   console.warn('Instrument unavailable',err);
   const pic=collection?'assets/solo1.jpg':'assets/images/'+p.photo+'.jpg';
   $('.exhibit').outerHTML=`<figure><img src="${asset(pic)}" alt="${collection?'KILAR':name()}"><figcaption>${collection?'KILAR':p.imgCredit}</figcaption></figure>`;
 }
}

const cubaseLessons=[
 ['bmM3nlEwuR4','7:31','Voice FX',['Processing a vocal','Обработка голоса']],
 ['Wx4rXRg0KRY','6:46','Tune Vocal',['Tuning a vocal take','Коррекция нот вокала']],
 ['5sMj2pasvYg','7:11','AudioWarp',['Tightening guitar timing','Ритм гитарной партии']],
 ['GVFIA-lOlNM','3:41','Control Room',['Comparing a mix to a reference','Сравнение микса с референсом']]
].map(([id,duration,topic,title])=>({id,duration,topic,title,pic:'assets/lessons/'+id+'.jpg'}));
function lessons(){
 const cards=cubaseLessons.map(f=>`<article class="film">
   <a class="film-open" data-tutorial="${f.id}" href="${watch(f)}" target="_blank" rel="noopener noreferrer">
    ${still(f)}<span class="film-meta tiny">${f.topic}</span>
    <span class="film-name">${local(f.title)}</span>
   </a></article>`).join('');
 return `<section class="lessons" aria-labelledby="cubase-title">
  <div class="releaseTitle"><h2 id="cubase-title">${tx('Cubase lessons','Уроки Cubase')}</h2>
   ${ext('https://www.youtube.com/@ivankilar/videos',tx('All videos on YouTube','Все видео на YouTube'))}</div>
  <div class="stagegrid">${cards}</div>
  <div class="refs">${ext('https://www.youtube.com/playlist?list=PL22AWU2EUFrha5Aqlc6mPfNTm14OoBWDo',tx('Cubase 15 preferences','Настройки Cubase 15'))}
    ${ext('https://www.youtube.com/playlist?list=PL22AWU2EUFrhvFgG5k7vI55MBRVtriAzH','Cubase 14')}
    <span class="tiny">${tx('In Russian','На русском языке')}</span></div>
 </section>`
}
// Only connect to the player on request. Local file previews use the direct links.
function openLesson(e){
 const a=e.target.closest('a[data-tutorial]');
 if(!a||e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||location.protocol!=='https:'||!detail.showModal)return;
 const f=cubaseLessons.find(f=>f.id===a.dataset.tutorial);if(!f)return;
 e.preventDefault();
 detail.innerHTML=`<section class="lesson-player">
  <header><h2 id="lesson-title">${local(f.title)}</h2><button class="x" aria-label="${tx('Close','Закрыть')}">${ico('close')}</button></header>
  <iframe title="${local(f.title)}" src="https://www.youtube-nocookie.com/embed/${f.id}?autoplay=1&amp;playsinline=1" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
  ${ext(watch(f),tx('Watch on YouTube','Смотреть на YouTube'))}</section>`;
 detail.setAttribute('aria-labelledby','lesson-title');
 detail.querySelector('.x').onclick=()=>detail.close();
 const current=detail.firstElementChild;
 detail.addEventListener('close',()=>current.remove(),{once:true});
 detail.showModal();
}

function role(p){
 const sound=p.id==='sound',solo=p.id==='kilar';
 viewItems=p.items.map(pick);
 main.innerHTML=`<article class="page project ${p.id}">${bioNav()}
 <div class="layout role-layout">
 <div class="copy"><div class="over">${doodle(pages.indexOf(p))}<span class="tiny">${local(p.sub)}</span></div>
 <h1>${local(p.l)}${solo?sketchline:''}</h1></div>
 ${sound?equipment():exhibit(p)}
 <div class="copy"><p class="introtext">${local(p.body)}</p>
 ${local(p.note)?'<p>'+local(p.note)+'</p>':''}
 <div class="refs">${p.id==='musician'?link('media/live',tx('Live archive','Концерты'))+link('media/broadcast',tx('TV & radio','ТВ и радио')):solo?link('media/videos/solo',tx('Solo videos','Видео KILAR')):''}${p.links.map(([url,en,ru])=>ext(url,tx(en,ru))).join('')}</div>
 ${listenChip(p.id)}</div>
 </div>
 ${p.id==='teaching'?lessons():p.id==='musician'?liveSection():''}
 ${viewItems.length?`<div class="releaseTitle"><h2>${solo?tx('Singles','Синглы'):tx('Selected recordings','Избранные записи')}</h2>${link('credits',tx('Credits','Титры'))}</div><div class="shelves">${viewItems.map(cover).join('')}</div>`:''}
 ${nextRole(p)}</article>`;
 if(p.id==='teaching')$('.lessons').addEventListener('click',openLesson);
 if(sound)loadPedal();else loadExhibit(p);
}
function bio(){
 main.innerHTML=`<article class="page project bio">${bioNav()}
 <div class="layout"><div class="copy"><div class="over tiny">${tx('Biography','Биография')}</div><h1>${name()}</h1>
 <p class="introtext">${tx('Vanya Kilar, also credited as Ivan Kilar, composed and arranged “White Robe” for t.A.T.u. He plays guitar in LOUNA and releases his own songs as KILAR.','Иван Килар написал музыку и сделал аранжировку White Robe для t.A.T.u. Он играет на гитаре в LOUNA и выпускает собственные песни под именем KILAR.')}</p>
 <p>${tx('On t.A.T.u.’s 2005 albums, he worked under the name Xudoznik. He co-produced “Dangerous and Moving” with Martin Kierszenbaum and arranged “Loves Me Not” for the Russian album Ludi Invalidi. His remix on The Best appeared under the name Vanya Kilar in 2006.','В 2005 году Иван работал с t.A.T.u. под псевдонимом Xudoznik. Вместе с Мартином Киршенбаумом он спродюсировал Dangerous and Moving, а для альбома «Люди Инвалиды» аранжировал Loves Me Not. В 2006 году его ремикс на сборнике The Best вышел под именем Vanya Kilar.')}</p>
 <p>${tx('Vanya also sang and played guitar in the band '+nameRef(nameEvidence.band,'Xudoznik')+'. In 2010 they opened for Babyshambles at Moscow’s B1 club. After playing with ASPEN and arranging electronics for LOUNA, he joined LOUNA as a guitarist in 2019.','В группе Xudoznik ('+nameRef(nameEvidence.band,'«Художник»')+') Иван пел и играл на гитаре. В 2010 году музыканты открывали концерт Babyshambles в московском «Б1». Позже Иван играл в ASPEN и делал электронные аранжировки для LOUNA, а в 2019 году стал гитаристом LOUNA.')}</p>

 <p>${tx('He has also taught recording and sound engineering at Uteens and the Ostankino School of Film and Television.','Иван также преподавал звукорежиссуру в Uteens и Высшей школе кино и телевидения «Останкино».')}</p>
 <div class="refs bio-refs">${link('credits/loves','Loves Me Not')}${link('credits/dangerous','Dangerous and Moving')}${link('media/live/xudo',tx('Live at B1','Концерт в «Б1»'))}${link('media/interviews/xudo',tx('2014 interview','Интервью 2014'))}${ext(gigStory,tx('Concert report','Репортаж'))}${link('media/press',tx('Articles in English','Статьи на английском'))}</div>
 </div><figure><img src="${asset('assets/images/portrait.jpg')}" alt="${name()}"><figcaption>Uteens</figcaption></figure></div>

 ${bioTalks()}</article>`
}
const featured=['robe','dangerous','remix'].map(pick);
let dialogItems=[];
const filters={query:'',artist:'',role:'',grid:false,newFirst:true};
// Keep a label's printed name separate from catalogue search terms.
const nameEvidence={
 recordings:'https://musicbrainz.org/artist/fa15b3f4-98a0-4fe0-bfa5-1f51ea6f3e12/recordings',
 vanya:'https://www.discogs.com/artist/1165405-%D0%92%D0%B0%D0%BD%D1%8F-%D0%9A%D0%B8%D0%BB%D0%B0%D1%80',
 ivan:'https://www.discogs.com/artist/6510020-%D0%98%D0%B2%D0%B0%D0%BD-%D0%9A%D0%B8%D0%BB%D0%B0%D1%80-2',
 ray:['https://www.nostalgairecordz.com/releases/ray-ocean-grey','https://www.nostalgairecordz.com/ru/releases/ray-ocean-grey'],
 band:'https://www.svoboda.org/a/24646298.html',
 remix:'https://musicbrainz.org/release/874e8eeb-bb36-30e0-a8e8-b3ac8a7a8da7'
};
const nameRef=(url,text)=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><u>${text}</u></a>`;
function creditsByName(){
 const vanya=nameRef(nameEvidence.vanya,tx('Vanya Kilar','Ваня Килар'));
 const ivan=nameRef(nameEvidence.ivan,tx('Ivan Kilar','Иван Килар'));
 const printed=nameRef(local(nameEvidence.ray),'Ivan ‘Xudoznik’ Kilar');
 return tx(
  `Discogs links ${vanya} (t.A.T.u.) and ${ivan} (LOUNA). His 2005 credits with t.A.T.u. appear under Xudoznik. Nostalgai Recordz lists him on Ray (10th Anniversary Edition) as ${printed}.`,
  `В Discogs связаны два профиля — ${vanya} (t.A.T.u.) и ${ivan} (LOUNA). В титрах t.A.T.u. за 2005 год Иван указан как Xudoznik, а на странице юбилейного издания Ray у Nostalgai Recordz — как ${printed}.`
 );
}
function nameKeywords(r){
 if(r.signature==='Xudoznik')return 'Ivan Xudoznik Kilar Иван Художник Килар Иван Xudoznik Килар Khudozhnik Xudozhnik';
 if(latin(r.signature)==='Vanya Kilar')return 'Ваня Килар Vanya Kilar Vania Kilar Vanya Kiilar';
 return '';
}

function sourcesPanel(){
 const list=[
  ['LOUNA','2019','https://louna.ru/3312-2/',tx('The band announces Ivan Kilar as its new guitarist.','Группа представляет своего нового гитариста Ивана Килара.')],
  ['Uteens',tx('Faculty','Преподаватели'),school,tx('Ivan’s teaching profile lists his work with t.A.T.u., Sergey Lazarev and Yulia Savicheva.','Профиль Ивана в школе и его работа с t.A.T.u., Сергеем Лазаревым и Юлией Савичевой.')],
  ['Musecube','2015','https://musecube.org/newskub/premera-debyutnogo-video-gruppy-aspen-n/',tx('A profile of ASPEN connects Ivan Kilar with XUDOZNIK and t.A.T.u.','В статье об ASPEN упомянута работа Ивана Килара с XUDOZNIK и t.A.T.u.')],
  ['Universal Music Group','2005',pick('loves').proof,tx('“Loves Me Not” on Ludi Invalidi credits Xudoznik for the arrangement.','В титрах Loves Me Not на альбоме «Люди Инвалиды» аранжировщик указан как Xudoznik.')],
  ['Waste Management','2009',book,tx('The booklet credits Vanya Kilar on “White Robe” and “You and I”. Copy hosted on Scribd.','В буклете Vanya Kilar указан в титрах White Robe и You and I. Копия на Scribd.')],
  ['LOUNA','2026',pick('alive').proof,tx('LOUNA names Ivan Kilar as a co-composer of “Poka my zhivy”.','В выходных данных сингла «Пока мы живы» Иван Килар указан среди авторов музыки.')]
 ];
 return `<section class="evidence" aria-labelledby="evidence-heading">
   <header><h2 class="tiny" id="evidence-heading">${tx('Independent sources','Независимые источники')}</h2>
     <p>${tx('Russian titles and names appear in Latin script. Search in either alphabet or by ISRC.','В карточках сохранены имена из титров каждого релиза. Искать можно по артисту, треку или ISRC.')}</p>
   </header>
   <div>${list.map(([who,year,url,what])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">
   <div><strong>${who}</strong><small>${year}</small>${ico('arrow','ne')}</div><p>${what}</p></a>`).join('')}</div>
 </section>`
}

function credits(){
 const opts=(a,v)=>a.map(([id,label])=>`<option value="${id}"${id===v?' selected':''}>${label}</option>`).join('');
 main.innerHTML=`<article class="page credits">
 <section class="spot" aria-labelledby="profile-name">
 <figure><img src="${asset('assets/images/arena.jpg')}" alt="${tx('Vanya playing guitar with LOUNA','Иван с гитарой на концерте LOUNA')}" fetchpriority="high"><figcaption>LOUNA &nbsp; / &nbsp; 2020</figcaption></figure>
 <div class="spot-copy"><div class="tiny">${tx('Recording credits','Титры')} &nbsp; / &nbsp; ${ordered.at(-1).year}–${ordered[0].year}</div>
 <h1 id="profile-name">${name()}</h1>
 <p>${tx('Vanya wrote the music for t.A.T.u.’s “White Robe” and co-produced the title track of Dangerous and Moving. His remix of “Ludi Invalidi” appears on The Best. He plays guitar in LOUNA and releases solo work as KILAR.','Иван написал музыку к White Robe группы t.A.T.u. и стал сопродюсером заглавной песни альбома Dangerous and Moving. В сборник The Best вошёл его ремикс «Люди Инвалиды». Гитарист LOUNA, автор сольного проекта KILAR.')}</p>
 <p class="aka">${creditsByName()}</p>
 <div class="refs">${link('bio',tx('Biography','Биография'))}${link('media/live/louna',tx('On stage','На сцене'))}${link('media/press',tx('Articles in English','Статьи на английском'))}</div></div></section>
 <section class="highlights" aria-labelledby="chosen"><h2 class="tiny" id="chosen">${tx('Selected recordings','Избранные записи')}</h2>
 <div class="picks">${featured.map(r=>`<button data-feature="${r.id}" aria-haspopup="dialog">${art(r)}
 <span><small class="tiny">${r.artist} &nbsp;/&nbsp; ${r.year}</small><strong>${r.id==='remix'?'Ludi Invalidi':r.title}</strong><span class="pick-album">${r.album}</span><span class="contribution">${roles(r)}</span></span>${ico('arrow','ne')}</button>`).join('')}</div></section>
 ${sourcesPanel()}
 <h2 class="disc-title">${tx('Discography','Каталог записей')}</h2>
 <div class="filter" aria-label="${tx('Filters','Фильтры')}"><label>${ico('search')}<input type="search" id="find" autocomplete="off" placeholder="${tx('Track, name or ISRC','Трек, имя или ISRC')}" aria-label="${tx('Search','Поиск')}"></label>
 <select id="artist" aria-label="${tx('Artist','Артист')}">${opts([['',tx('All artists','Все артисты')],...Array.from(new Set(catalog.map(r=>r.artist))).map(id=>[id,lang?id:latin(id)])],filters.artist)}</select>
 <select id="role" aria-label="${tx('Role','Роль')}">${opts([['',tx('All roles','Все роли')],...Object.keys(roleNames).map(k=>[k,local(roleNames[k])])],filters.role)}</select>
 <button id="sort"></button>
 <span class="views"><button id="rows" aria-label="${tx('Show list','Список')}">${ico('list')}</button><button id="tiles" aria-label="${tx('Show covers','Обложки')}">${ico('grid')}</button></span></div>
 <div class="found"><span class="tiny" role="status"></span><button id="clear">${tx('Clear filters','Сбросить фильтры')}</button></div>
 <div id="results"></div></article>`;
 E('find').value=filters.query;
 E('find').oninput=e=>{filters.query=e.target.value;results()};
 for(let id of ['artist','role'])E(id).onchange=e=>{filters[id]=e.target.value;results()};
 E('rows').onclick=()=>{filters.grid=false;results()};E('tiles').onclick=()=>{filters.grid=true;results()};
 E('sort').onclick=()=>{filters.newFirst=!filters.newFirst;results()};
 E('clear').onclick=()=>{filters.query=filters.role=filters.artist='';E('artist').value=E('role').value=E('find').value='';results()};results()
}
function results(){
 const clean=x=>x.toLowerCase().replace(/ё/g,'е').replace(/[.‘’'«»“”"(),\s–—-]/g,'');
 viewItems=(filters.newFirst?ordered:ordered.slice().reverse()).filter(r=>(!filters.artist||filters.artist===r.artist)&&(!filters.role||r.roles.includes(filters.role))&&clean([r.artist,r.title,r.album,r.year,r.signature,r.isrc||'',r.native,nameKeywords(r),...[r.title,r.artist,r.album,r.signature].map(latin),...r.roles.flatMap(m=>roleNames[m])].join(' ')).includes(clean(filters.query)));
 const match=viewItems.length;
 $('.found span').textContent=tx('Tracks','Записи')+'  '+num(match)+' / '+catalog.length;
 E('clear').hidden=!filters.query&&!filters.artist&&!filters.role;
 E('rows').setAttribute('aria-pressed',String(!filters.grid));E('tiles').setAttribute('aria-pressed',String(filters.grid));
 E('sort').innerHTML=`${tx('Year','Год')}${ico('arrow',filters.newFirst?'down':'up')}`;
 E('results').className=filters.grid?'shelves':'table';
 const head=`<div class="track heads tiny"><span>${tx('Recording','Запись')}</span><span>${tx('Role','Роль')}</span><span>${tx('Credited to','В титрах')}</span><span>${tx('Year','Год')}</span></div>`;
 E('results').innerHTML=!match?`<p class="empty">${tx('No matches. Try another name or clear the filters.','Совпадений нет. Попробуйте другое имя или сбросьте фильтры.')}</p>`:filters.grid?viewItems.map(cover).join(''):head+viewItems.map(displayRecord).map(r=>`<button class="track" data-id="${r.id}"><span class="song">${art(r)}<span><b>${r.title}${filmMark(r)}</b><small>${r.artist}${r.album?' · '+r.album:''}</small></span></span><span class="role">${roles(r)}</span><span class="sig">${r.signature}</span><span class="year">${r.year}</span>${ico('arrow','ne')}</button>`).join('')
}
function showItem(i,items=viewItems){
 if(!items.length)return;
 dialogItems=items;
 activeOrdinal=(i+items.length)%items.length;const r=displayRecord(items[activeOrdinal]);
 detail.innerHTML=`<div class="book"><div class="art">${filmOnSong(r)}</div><section>
 <div class="tiny">${r.artist} &nbsp; / &nbsp; ${r.year}</div><h2 id="tracktitle">${r.title}</h2>
 ${r.album?`<div class="album">${r.album}</div>`:''}
 <p>${local(r.note)}</p><dl><dt>${tx('Role','Роль')}</dt><dd>${roles(r)}</dd><dt>${tx('Credited to','В титрах')}</dt><dd>${r.signature}</dd>${r.isrc?`<dt>ISRC</dt><dd><a class="isrc" href="https://api.deezer.com/track/${r.deezer}" target="_blank" rel="noopener noreferrer" title="Deezer · ${tx("Track metadata","Метаданные трека")}">${r.isrc}${ico("arrow","ne")}</a></dd>`:""}</dl>
 <div class="refs">${recordingLinks(r)}</div>
 <div class="paging"><button data-step="-1" aria-label="${tx('Previous','Назад')}">${ico('arrow','prev')}</button><span class="tiny">${num(activeOrdinal+1)} / ${num(items.length)}</span><button data-step="1" aria-label="${tx('Next','Дальше')}">${ico('arrow')}</button></div>
 </section></div><button class="x" aria-label="${tx('Close','Закрыть')}">${ico('close')}</button>`;
 detail.setAttribute('aria-labelledby','tracktitle');
 if(page==='credits'&&location.hash!==href('credits/'+r.id))history.replaceState(null,'',href('credits/'+r.id));
 $('.x').onclick=()=>detail.close();if(!detail.open)detail.showModal();detail.scrollTop=0;$('.x').focus({preventScroll:true})
}
detail.addEventListener('close',()=>{
 if(!detail.open && page==='credits' && location.hash.startsWith(href('credits/')))history.replaceState(null,'',entry===(lang?'ru/credits':'credits')?location.pathname+location.search:href('credits'));
});
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-id]'),control=e.target.closest('[data-step]');
 const feature=e.target.closest('[data-feature]');
 if(feature)showItem(featured.findIndex(r=>r.id===feature.dataset.feature),featured);
 if(item)showItem(viewItems.findIndex(r=>r.id===item.dataset.id));
 if(control&&detail.open&&detail.contains(control)){const step=Number(control.dataset.step);showItem(activeOrdinal+step,dialogItems);detail.querySelector('[data-step="'+step+'"]').focus({preventScroll:true})}
 if(e.target===detail)detail.close()
});
document.addEventListener('keydown',e=>{
 if(detail.open&&page!=='teaching'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();showItem(activeOrdinal+(e.key==='ArrowRight'?1:-1),dialogItems)}
});
function go(){
 const path=(location.hash.slice(1)||entry).split('/'),start=path[0]==='ru'?1:0;
 const section=path[start]||'home',child=path[start+1];
 const target=section==='bio'&&byId(child)?child:section, song=target==='credits'?pick(path[start+1]):null;
 const old=page,oldLang=lang;
 lang=path[0]==='ru'?1:0;mediaState=mediaPath(path.slice(start+1));page=byId(target)||['bio','media','credits'].includes(target)?target:'home';
 const y=old===page&&oldLang!==lang?scrollY:0;
 inFlight=page==='home';
 motion?.dispose();motion=null;nodeObserver?.disconnect();pedal?.dispose();pedal=null;
 if(detail.open)detail.close();viewItems=[];
 document.documentElement.lang=lang?'ru':'en';
 const marine=['musician','kilar','media'].includes(page);
 const night=inFlight||marine||page==='credits';
 document.body.className=(night?'dark ':'')+(page==='home'?'home':'inside')+(inFlight?' flight':marine?' marine':'');
 $('meta[name="theme-color"]').content=inFlight||marine?'#081017':night?'#101010':'#fdfdfb';
 document.title=name()+' — '+(byId(page)?local(byId(page).l):page==='media'?local(areas[mediaState.section]):page==='credits'?tx('Recording credits','Титры'):page==='bio'?tx('Biography','Биография'):tx('Musician, composer & educator','Музыкант, композитор и преподаватель'));
 header();
 if(page==='home')orbitHome();else if(page==='bio')bio();else if(page==='media')mediaHome(mediaState);else if(page==='credits'){
  if(song){filters.role=filters.artist=filters.query=''}
  credits();if(song)showItem(viewItems.findIndex(r=>r.id===song.id))
 }else role(byId(page));
 if(page==='media'&&mediaState.group==='xudo'&&mediaState.section==='interviews')$('.paper-talk').scrollIntoView({block:'center'});else scrollTo(0,y)
}
window.addEventListener('hashchange',go);go();
