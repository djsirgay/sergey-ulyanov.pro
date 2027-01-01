'use strict';
const page = document.documentElement;
const bar = document.querySelector('.bar');
const card = document.getElementById('card');
function openCard(){
  card.showModal();
  page.classList.add('modal');
}
document.querySelectorAll('[data-open]').forEach(el=>el.addEventListener('click',e=>{
  if(!card.showModal)return;
  e.preventDefault();
  openCard();
}));
card.addEventListener('close',()=>{
  page.classList.remove('modal');
  if(location.hash==='#card' && /^https?:$/.test(location.protocol))history.replaceState(null,'',location.pathname+location.search);
});
window.addEventListener('hashchange',()=>{
  if(location.hash==='#card'&&!card.open)openCard();
  if(location.hash!=='#card'&&card.open)card.close();
});
card.addEventListener('click',e=>{
  if(e.target!==card)return;
  const box=card.getBoundingClientRect();
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)card.close();
});
if(document.body.hasAttribute('data-card')||location.hash==='#card')openCard();

const panels=[...document.querySelectorAll('.topics details')];
panels.forEach(panel=>panel.addEventListener('toggle',()=>{
  if(panel.open)panels.filter(other=>other!==panel).forEach(other=>other.open=false);
}));
const printDetails=['courses','citation'].map(id=>document.getElementById(id));
let expandedBeforePrint;
window.addEventListener('beforeprint',()=>{
  if(expandedBeforePrint)return;
  expandedBeforePrint=printDetails.map(item=>item.open);
  printDetails.forEach(item=>item.open=true);
});
window.addEventListener('afterprint',()=>{
  if(!expandedBeforePrint)return;
  printDetails.forEach((item,index)=>item.open=expandedBeforePrint[index]);
  expandedBeforePrint=null;
});
document.getElementById('print').addEventListener('click',()=>window.print());

const bio=document.getElementById('speaker-bio');
const copyBio=document.getElementById('copy-bio');
const copyStatus=document.getElementById('copy-status');
copyBio.hidden=false;
copyBio.addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(bio.textContent.trim());
    copyStatus.textContent=say('Bio copied.','Био скопировано.','Біяграфія скапіявана.','Kurzprofil kopiert.','Biografía copiada.');
  }catch{
    const selection=window.getSelection();
    const range=document.createRange();
    range.selectNodeContents(bio);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent=say('Bio selected. Choose Copy to save it.','Био выделено. Выберите «Скопировать».','Біяграфія вылучана. Выберыце «Скапіяваць».','Kurzprofil markiert. Wählen Sie „Kopieren“.','Biografía seleccionada. Elija «Copiar».');
  }
});

// Keep the active heading in sync when readers use a direct link or scroll.
const navItems=[...bar.querySelectorAll('nav a')].map(link=>[link,document.querySelector(link.hash)]);
function updateSection(){
  const limit=bar.getBoundingClientRect().bottom+window.innerHeight*0.2;
  for(const [link,section] of navItems){
    const rect=section.getBoundingClientRect();
    if(rect.top<=limit&&rect.bottom>limit)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
let scheduled=false;
function refreshSection(){
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(()=>{scheduled=false;updateSection()});
}
window.addEventListener('scroll',refreshSection,{passive:true});
window.addEventListener('resize',refreshSection);
window.addEventListener('load',refreshSection);
document.addEventListener('toggle',refreshSection,true);
refreshSection();

// Only an explicit form submission sends data to the contact service.
const form=document.querySelector('#compose');
const topic=form.querySelector('#topic');
const message=form.querySelector('#message');
const sender=form.querySelector('#sender');
const statusLine=form.querySelector('#mail-status');
const manual=form.querySelector('#manual-copy');
const locale=document.querySelector('#language');
const languages=['en','ru','be','de','es'];
const idx=()=>languages.indexOf(page.lang);
const say=(...s)=>s[idx()]||s[0];
const discussions={
 paper:[["Let’s discuss the study.", "Обсудим исследование.", "Абмяркуем даследаванне.", "Sprechen wir über die Studie.", "Comentemos el estudio."], ["What would you like to know about the study design or the data we collected?", "Что вам интересно в методике исследования или в собранных данных?", "Што вас цікавіць у методыцы даследавання ці ў сабраных даных?", "Was interessiert Sie am Studiendesign oder an den erhobenen Daten?", "¿Qué le gustaría saber sobre el diseño del estudio o los datos recopilados?"]],
 call:[["Let’s find a time to talk.", "Договоримся о звонке.", "Дамовімся пра званок.", "Vereinbaren wir ein Gespräch.", "Busquemos un momento para hablar."], ["Include a topic, your time zone and a couple of times that work for you.", "Предложите тему и пару вариантов времени с указанием часового пояса.", "Прапануйце тэму і некалькі варыянтаў часу з указаннем часавага пояса.", "Bitte nennen Sie das Thema, Ihre Zeitzone und zwei passende Termine.", "Indique el tema, su zona horaria y dos horarios que le vengan bien."]],
 collaborate:[["Research together.", "Совместное исследование.", "Сумеснае даследаванне.", "Gemeinsam forschen.", "Investiguemos juntos."], ["What question is your team investigating, and where could I contribute?", "Что изучает ваша команда и чем я могу помочь?", "Што вывучае ваша каманда і чым я магу дапамагчы?", "Welche Frage untersucht Ihr Team und wie könnte ich dazu beitragen?", "¿Qué pregunta estudia su equipo y cómo podría contribuir?"]],
 teaching:[["Invite me to speak.", "Пригласить выступить.", "Запрасіць выступіць.", "Einladung zu einem Vortrag.", "Invíteme a participar."], ["Tell me about your audience, the format and the dates you have in mind.", "Расскажите об аудитории, формате и датах мероприятия.", "Раскажыце пра аўдыторыю, фармат і даты мерапрыемства.", "Für wen ist die Veranstaltung gedacht und welches Format und Datum planen Sie?", "Cuénteme a quién va dirigida la actividad, el formato y las fechas previstas."]],
 conference:[["Let’s stay in touch.", "Останемся на связи.", "Будзем на сувязі.", "Bleiben wir in Kontakt.", "Sigamos en contacto."], ["Where did we meet, and what would you like to discuss next?", "Где мы познакомились и о чём вы хотели бы продолжить разговор?", "Дзе мы пазнаёміліся і пра што вы хацелі б працягнуць размову?", "Wo haben wir uns kennengelernt und worüber möchten Sie weiter sprechen?", "¿Dónde nos conocimos y qué tema le gustaría retomar?"]],
 anesthesia:[["Cardiac anesthesia.", "Кардиоанестезия.", "Кардыяанестэзія.", "Kardioanästhesie.", "Anestesia cardiovascular."], ["What part of perioperative care would you like to compare across our teams?", "Какой аспект периоперационной помощи вам было бы интересно сравнить?", "Які аспект перыяперацыйнай дапамогі вам было б цікава параўнаць?", "Welchen Aspekt der perioperativen Betreuung möchten Sie zwischen unseren Teams vergleichen?", "¿Qué aspecto de la atención perioperatoria le gustaría comparar entre nuestros equipos?"]],
 shock:[["Cardiogenic shock.", "Кардиогенный шок.", "Кардыягенны шок.", "Kardiogener Schock.", "Choque cardiogénico."], ["How does your team organize mechanical circulatory support?", "Как в вашем центре организована механическая поддержка кровообращения?", "Як у вашым цэнтры арганізавана механічная падтрымка кровазвароту?", "Wie organisieren Sie die mechanische Kreislaufunterstützung an Ihrem Zentrum?", "¿Cómo organizan la asistencia circulatoria mecánica en su centro?"]],
 transplant:[["Transplant care.", "Трансплантация.", "Трансплантацыя.", "Transplantationen.", "Trasplantes."], ["How do your operating room and ICU teams coordinate the handoff?", "Как у вас устроена передача пациента из операционной в реанимацию?", "Як у вас арганізавана перадача пацыента з аперацыйнай у рэанімацыю?", "Wie koordinieren Ihre Teams die Übergabe vom OP an die Intensivstation?", "¿Cómo coordinan sus equipos el traslado del quirófano a cuidados intensivos?"]],
};
const reply=document.getElementById('reply-email');
const submit=form.querySelector('button[type=submit]');
const copying=document.getElementById('copy-message');
const notices={
 busy:['Sending…','Отправляем…','Адпраўляем…','Wird gesendet…','Enviando…'],
 success:['Thanks. Your message was accepted for delivery.','Спасибо. Сообщение принято к отправке.','Дзякуй. Паведамленне прынята да адпраўкі.','Vielen Dank. Ihre Nachricht wurde zum Versand angenommen.','Gracias. Su mensaje se ha aceptado para su envío.'],
 error:['We couldn’t confirm delivery. Your message is still here. You can copy it and use the email address above.','Не удалось подтвердить отправку. Текст остался в форме. Его можно скопировать и отправить по адресу выше.','Не ўдалося пацвердзіць адпраўку. Тэкст застаўся ў форме. Яго можна скапіяваць і адправіць на адрас вышэй.','Der Versand konnte nicht bestätigt werden. Ihr Text bleibt im Formular. Sie können ihn kopieren und an die angegebene Adresse senden.','No se pudo confirmar el envío. El mensaje sigue aquí. Puede copiarlo y enviarlo a la dirección indicada.'],
 copied:['Message copied.','Текст скопирован.','Тэкст скапіяваны.','Nachricht kopiert.','Mensaje copiado.'],
 manual:['Text selected. Choose Copy.','Текст выделен. Выберите «Скопировать».','Тэкст вылучаны. Выберыце «Скапіяваць».','Text markiert. Wählen Sie „Kopieren“.','Texto seleccionado. Elija «Copiar».']
};
let sending=false;
function notice(key){
 statusLine.dataset.state=key;
 statusLine.textContent=key?say(...notices[key]):'';
}
function resetDraft(){
 if(!sending)notice('');
 manual.hidden=true;manual.value='';message.setCustomValidity('');
}
function choose(){
 const [title,prompt]=discussions[topic.value]||discussions.paper;
 document.getElementById('talk-title').textContent=say(...title);
 document.getElementById('topic-prompt').textContent=say(...prompt);
 resetDraft();
}
topic.addEventListener('change',choose);
form.addEventListener('input',resetDraft);
document.querySelectorAll('[data-topic]').forEach(a=>a.addEventListener('click',()=>{
 if(!sending){topic.value=a.dataset.topic;choose()}
}));
function draft(requireEmail){
 message.setCustomValidity(message.value.trim()?'':say('Enter a message.','Введите сообщение.','Увядзіце паведамленне.','Bitte geben Sie eine Nachricht ein.','Escriba un mensaje.'));
 if(!(requireEmail?form:message).reportValidity())return;
 const subject=topic.selectedOptions[0].textContent.trim()+(topic.value==='paper'?' · 10.34883/pi.2023.26.4.010':'');
 return {subject,body:message.value.trim(),name:sender.value.trim(),email:reply.value.trim()};
}
form.addEventListener('submit',async event=>{
 event.preventDefault();
 if(sending||form.querySelector('[name="_gotcha"]').value)return;
 const data=draft(true);
 if(!data)return;
 const body=new FormData();
 body.append('email',data.email);
 if(data.name)body.append('name',data.name);
 body.append('topic',data.subject);
 body.append('message',data.body);
 body.append('_subject','AV · '+data.subject);
 body.append('_gotcha','');
 sending=true;
 const controls=[submit,copying,topic,message,sender,reply];
 controls.forEach(el=>el.disabled=true);
 form.setAttribute('aria-busy','true');
 notice('busy');
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),15000);
 try{
  const response=await fetch(form.getAttribute('action'),{
   method:'POST',headers:{Accept:'application/json'},body,signal:controller.signal,
   credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'
  });
  if(!response.ok||(await response.json()).success!==true)throw Error('Unconfirmed');
  message.value='';sender.value='';reply.value='';
  manual.hidden=true;manual.value='';
  notice('success');
 }catch{
  notice('error');
 }finally{
  clearTimeout(timer);
  form.removeAttribute('aria-busy');
  sending=false;
  controls.forEach(el=>el.disabled=false);
 }
});
copying.addEventListener('click',async()=>{
 const data=draft(false);if(!data)return;
 const plain=[data.subject,'',data.body,...[data.name,data.email].filter(Boolean)].join('\n');
 try{
  await navigator.clipboard.writeText(plain);
  manual.hidden=true;notice('copied');
 }catch{
  manual.hidden=false;manual.value=plain;manual.select();notice('manual');
 }
});

if(profileURL){
 const siteLink=card.querySelector('.site-link');
 siteLink.textContent=new URL(profileURL).host+new URL(profileURL).pathname.replace(/\/$/,'');siteLink.href=profileURL;siteLink.hidden=false;
 card.querySelector('.scan').textContent='Scan to view the profile and save the contact';
}
const changes=[];
const translate=english=>translations[english]?.[idx()-1]||english;
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
for(let n=walker.nextNode();n;n=walker.nextNode()){
 const value=n.nodeValue,key=value.trim(),compact=n.parentElement.dataset.compact;
 if(n.parentElement.closest('script,style,#topic-prompt,#talk-title,[translate=no]')||!Object.hasOwn(translations,key))continue;
 changes.push(()=>{n.nodeValue=value.replace(key,translate(compact&&page.lang!=='en'?compact:key))});
}
for(const el of document.querySelectorAll('[aria-label],[alt],[title]')){
 for(const attribute of ['aria-label','alt','title']){
  const key=el.getAttribute(attribute);
  if(key&&Object.hasOwn(translations,key))changes.push(()=>el.setAttribute(attribute,translate(key)));
 }
}
const homeTitle='Aleksei Volkov, MD · Cardiac Anesthesiology & Intensive Care';
function localize(code,writeURL){
 page.lang=languages.includes(code)?code:'en';
 locale.value=page.lang;
 changes.forEach(fn=>fn());
 copyStatus.textContent='';
 document.title=translate(homeTitle);
 const prior=statusLine.dataset.state;choose();if(prior&&prior!=='manual')notice(prior);refreshSection();
 if(writeURL&&/^https?:$/.test(location.protocol)){
  const u=new URL(location.href);
  if(page.lang==='en')u.searchParams.delete('lang');else u.searchParams.set('lang',page.lang);
  history.replaceState(null,'',u);
 }
}
locale.addEventListener('change',()=>localize(locale.value,true));
localize(new URLSearchParams(location.search).get('lang'),false);

// Keep the full CV in the document for wide screens, printing and direct links.
function enhanceCV(){
 const cv=document.querySelector('#cv');
 const links=[...cv.querySelectorAll('#chapters a')];
 const rows=links.map(a=>document.getElementById(a.hash.slice(1)));
 const narrow=window.matchMedia('(max-width: 730px)');
 let current=0;
 const prev=document.getElementById('prev-row'),next=document.getElementById('next-row');
 function updatePager(){
  const number=i=>String(i).padStart(2,'0');
  document.getElementById('row-index').textContent=number(current+1)+' / '+number(rows.length);
  for(const [control,delta] of [[prev,-1],[next,1]]){
   const link=links[current+delta];
   control.querySelector('span').textContent=link?.textContent||'';
   if(link){
    control.setAttribute('href',link.hash);
    const label=delta<0?say('Previous','Назад','Назад','Zurück','Anterior'):say('Next','Далее','Далей','Weiter','Siguiente');
    control.setAttribute('aria-label',label+' · '+link.textContent);
   }else{
    control.removeAttribute('href');
    control.removeAttribute('aria-label');
   }
  }
 }
 document.getElementById('language').addEventListener('change',updatePager);
 for(const [button,delta] of [[prev,-1],[next,1]]){
  button.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
   e.preventDefault();
   links[current+delta]?.click();
  });
 }
 function select(hash){
  const target=document.getElementById(hash.slice(1));
  const row=target?.closest('#cv .row');
  if(!row && target!==cv)return;
  current=row?rows.indexOf(row):0;
  rows.forEach((el,i)=>{
   el.classList.toggle('selected',current===i);
   if(i===current)links[i].setAttribute('aria-current','location');
   else links[i].removeAttribute('aria-current');
  });
  updatePager();
  refreshSection();
 }
 select('#cv');
 select(location.hash);
 cv.classList.add('paged');
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)select(a.hash);
 });
 window.addEventListener('hashchange',()=>{
  select(location.hash);
  const dest=document.getElementById(location.hash.slice(1));
  if(narrow.matches&&dest?.closest('#cv .row'))dest.scrollIntoView({block:'start'});
 });
 narrow.addEventListener?.('change',()=>{
  if(!narrow.matches)return;
  const visible=rows.find((row)=>row.getBoundingClientRect().bottom>bar.getBoundingClientRect().bottom);
  if(visible&&cv.getBoundingClientRect().top<0&&!location.hash)select('#'+visible.id);
  else select(location.hash);
 });
 const chapters=document.getElementById('chapters');
 chapters.addEventListener('keydown',e=>{
  const i=links.indexOf(e.target);
  const next=i+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0);
  if(i>=0&&next!==i&&links[next]){
   e.preventDefault();
   links[next].focus({preventScroll:true});
   links[next].click();
  }
 });
 let start=null;
 cv.addEventListener('touchstart',e=>{
  const t=e.touches[0];
  start=narrow.matches&&e.touches.length===1&&t.clientX>24&&t.clientX<window.innerWidth-24&&
   !e.target.closest('button,select,input,textarea,a,summary')?{clientX:t.clientX,clientY:t.clientY}:null;
 },{passive:true});
 cv.addEventListener('touchcancel',()=>{start=null},{passive:true});
 cv.addEventListener('touchend',e=>{
  if(!start)return;
  const touch=e.changedTouches[0],dx=touch.clientX-start.clientX,dy=touch.clientY-start.clientY;
  start=null;
  if(e.touches.length||Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy)||window.getSelection()?.toString())return;
  links[current+(dx<0?1:-1)]?.click();
 },{passive:true});
}

function illustrationMotion(){
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 const cohort=document.querySelector('.cohort'),canvas=cohort.querySelector('canvas');
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const points=[];
 for(const [j,row] of cohort.dataset.rings.split(' ').entries()){
  const [r,n]=row.split(':').map(Number);
  for(let i=0;i<n;i++){
   const f=(i+.5)/n,angle=f*2*Math.PI;
   points.push([Math.sin(angle),-Math.cos(angle),r,f+j*.008]);
  }
 }
 canvas.width=canvas.height=1080;
 ctx.scale(3,3);
 let frame=null,visible=!window.IntersectionObserver,lastTime=0;
 function draw(now){
  frame=requestAnimationFrame(draw);
  if(now-lastTime<32)return;
  lastTime=now;
  const phase=(now%8400)/8400;
  ctx.clearRect(0,0,360,360);
  for(const [x,y,r,offset] of points){
   const distance=Math.abs(phase-offset-Math.round(phase-offset));
   const w=Math.max(0,1-distance/.092),pulse=w*w*(3-2*w);
   const d=r+7*pulse;
   ctx.fillStyle='rgb('+Math.round(211+44*pulse)+','+Math.round(218-90*pulse)+','+Math.round(219-123*pulse)+')';
   ctx.beginPath();ctx.arc(180+d*x,180+d*y,3.15+1.45*pulse,0,Math.PI*2);ctx.fill();
  }
  canvas.hidden=false;
 }
 function sync(){
  if(!reduce.matches&&visible&&!document.hidden){
   if(frame===null)frame=requestAnimationFrame(draw);
  }else{
   if(frame!==null)cancelAnimationFrame(frame);
   frame=null;canvas.hidden=true;
  }
 }
 reduce.addEventListener?.('change',sync);
 document.addEventListener('visibilitychange',sync);
 if(window.IntersectionObserver){
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(cohort);
 }
 sync();
}
if(typeof window.matchMedia==='function'){
 enhanceCV();
 illustrationMotion();
}
