(() => {
 const key='sergey-portfolio-analytics-consent';
 const words={
  en:['Allow Google Analytics to count visits and practices? Your letters are not shared with analytics.','No thanks','Allow'],
  pl:['Czy Google Analytics może zliczać wizyty i praktyki? Nie przekazujemy treści listów.','Nie, dziękuję','Zezwól'],
  lt:['Leisti „Google Analytics“ skaičiuoti apsilankymus ir praktikas? Laiškų turinio neperduodame.','Ne, ačiū','Leisti'],
  lv:['Vai ļaut Google Analytics skaitīt apmeklējumus un prakses? Vēstuļu saturs netiek nodots analīzei.','Nē, paldies','Atļaut'],
  et:['Kas lubad Google Analyticsil loendada külastusi ja harjutusi? Kirjade sisu me analüüsiks ei edasta.','Ei, aitäh','Luban'],
  ro:['Permiți Google Analytics să numere vizitele și sesiunile? Nu transmitem conținutul scrisorilor.','Nu, mulțumesc','Permit'],
  ru:['Разрешить Google Analytics считать посещения и практики? Содержание писем в аналитику не передаётся.','Нет, спасибо','Разрешить'],
  be:['Дазволіць Google Analytics падлічваць наведванні і практыкі? Змест лістоў у аналітыку не перадаецца.','Не, дзякуй','Дазволіць'],
  uk:['Дозволити Google Analytics рахувати відвідування й практики? Зміст листів в аналітику не передається.','Ні, дякую','Дозволити'],
  es:['¿Permites que Google Analytics cuente las visitas y las prácticas? No compartimos tus cartas con el servicio.','No, gracias','Permitir'],
  it:['Consenti a Google Analytics di contare visite e pratiche? Non inviamo il contenuto delle lettere.','No, grazie','Consenti'],
  tr:['Google Analytics ziyaretleri ve pratikleri saysın mı? Mektupların içeriği analiz için paylaşılmaz.','Hayır, teşekkürler','İzin ver']
 };
 const paper=!!document.getElementById('download');
 const language=()=>Object.hasOwn(words,document.documentElement.lang)?document.documentElement.lang:'en';
 let frame,notice,observer,ready=false,queue=[];
 function report(name){
  if(!frame)return;
  const data={name,language:language(),page:paper?'paper':'lake'};
  if(ready)frame.contentWindow.postMessage(data,location.origin);
  else if(queue.length<12)queue.push(data);
 }
 function accept(){
  if(frame)return;
  frame=document.createElement('iframe');
  frame.hidden=true;
  frame.title='Analytics';
  frame.referrerPolicy='no-referrer';
  frame.addEventListener('load',()=>{
   ready=true;
   for(const event of queue)frame.contentWindow.postMessage(event,location.origin);
   queue=[];
  },{once:true});
  frame.src=paper?'../metrics.html':'metrics.html';
  document.body.append(frame);
  report('page_view');
 }
 function apply(choice){
  notice?.remove();observer?.disconnect();
  if(choice==='accepted'){accept();return}
  frame?.remove();frame=null;ready=false;queue=[];
  if(choice==='declined')return;
  notice=document.createElement('aside');
  notice.className='lakeConsent';
  const text=document.createElement('p'),no=document.createElement('button'),yes=document.createElement('button');
  const paint=()=>{[text.textContent,no.textContent,yes.textContent]=words[language()]};
  observer=new MutationObserver(paint);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  paint();
  for(const [button,value] of [[no,'declined'],[yes,'accepted']]){
   button.type='button';
   button.addEventListener('click',()=>{
    try{localStorage.setItem(key,value)}catch{}
    apply(value);
   });
  }
  notice.append(text,no,yes);
  (document.querySelector('.wrap')||document.body).append(notice);
 }
 let consent;
 try{consent=localStorage.getItem(key)}catch{}
 apply(consent);
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.newValue)});
 for(const [id,event] of [['explore','library_open'],['start','meditation_start'],['download','yearcompass_download'],['original','yearcompass_download']]){
  document.getElementById(id)?.addEventListener('click',()=>report(event));
 }
 document.addEventListener('play',e=>{if(e.target.matches?.('#library audio'))report('practice_play')},true);
})();
