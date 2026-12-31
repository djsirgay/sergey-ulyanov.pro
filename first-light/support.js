const thankYouCopy={
 en:['A New Breath is my gift to you. If this video made you smile, that’s enough for me. And if your heart wants to give something back… who am I to argue with your heart? 🙃','Send a heartfelt thank-you'],
 pl:['A New Breath to mój prezent dla ciebie. Jeśli ten film wywołał u ciebie uśmiech, już mi ciepło na sercu. A jeśli twoje serce chce mi coś dać w zamian… kim ja jestem, żeby się z nim spierać? 🙃','Podziękuj z całego serca'],
 lt:['A New Breath – mano dovana tau. Jei šis vaizdo įrašas privertė tave nusišypsoti, man jau šilta širdyje. O jei tavo širdis nori ką nors padovanoti ir man… kas aš toks, kad su ja ginčyčiausi? 🙃','Padėkoti iš širdies'],
 lv:['A New Breath ir mana dāvana tev. Ja šis video lika tev pasmaidīt, man jau silti ap sirdi. Un, ja tava sirds vēlas kaut ko uzdāvināt arī man… kas gan es esmu, lai ar to strīdētos? 🙃','Pateikt paldies no sirds'],
 et:['A New Breath on minu kingitus sulle. Kui see video sind naeratama pani, on mul juba süda soe. Ja kui su süda tahab ka mulle midagi kinkida… kes olen mina, et talle vastu vaielda? 🙃','Ütle aitäh südamest'],
 ro:['A New Breath e darul meu pentru tine. Dacă acest video te-a făcut să zâmbești, deja mi-ai încălzit inima. Iar dacă inima ta vrea să-mi dăruiască și mie ceva… cine sunt eu să o contrazic? 🙃','Spune mulțumesc din inimă'],
 it:['A New Breath è il mio regalo per te. Se con questo video ti ho strappato un sorriso, sono già felice. E se il cuore ti dice di ricambiare… chi sono io per dargli torto? 🙃','Di’ grazie di cuore'],
 ru:['A New Breath — мой подарок тебе. Если это видео вызвало улыбку, мне уже тепло. А если душа просит сделать ответный подарок… ну кто я такой, чтобы спорить с душой? 🙃','Сказать спасибо от души'],
 tr:['A New Breath sana hediyem. Bu video seni gülümsettiyse benim de içim ısındı. Bir de gönlünden bana bir şeyler hediye etmek geçerse… ben kimim ki gönlüne karşı çıkayım? 🙃','Gönülden teşekkür et'],
 be:['A New Breath — мой падарунак табе. Калі гэтае відэа выклікала ў цябе ўсмешку, мне ўжо цёпла на душы. А калі душа просіць і мне што-небудзь падарыць… ну хто я такі, каб спрачацца з душой? 🙃','Падзякаваць ад душы'],
 uk:['A New Breath — мій подарунок тобі. Якщо це відео викликало в тебе усмішку, мені вже тепло на душі. А якщо душа просить і мені щось подарувати… ну хто я такий, щоб сперечатися з душею? 🙃','Подякувати від душі'],
 es:['A New Breath es mi regalo para ti. Si con este vídeo te saqué una sonrisa, ya soy feliz. Y si tu corazón quiere regalarme algo a mí también… ¿quién soy yo para llevarle la contraria? 🙃','Dar las gracias de corazón']
};

window.BreathSupport=(()=>{
 const $=id=>document.getElementById(id);
 const film=$('film'),toggle=$('thanksToggle'),panel=$('support'),monthly=$('giveMonthly');
 const form=$('monthlyForm'),amount=$('monthlyAmount'),send=$('monthlySubmit'),result=$('monthlyResult');
 // Release switch in versioned markup only. Never accept an endpoint from a
 // URL parameter, local storage or a third-party script configuration.
 const endpoint=form.dataset.checkout;
 const available=endpoint==='https://www.nostalgairecordz.com/api/breath/checkout';
 let words,lang,state='',attempt=null,pending=null;

 function render(){
  const busy=state==='sending';
  amount.readOnly=busy;
  amount.setAttribute('aria-invalid',String(state==='missing'||state==='limit'));
  send.disabled=busy;
  send.textContent=busy?words.sending:words.send;
  result.textContent=!busy&&state?words[state]:'';
 }
 function paint(code){
  lang=code;
  words=window.BreathSupportWords[code];
  const [message,label]=thankYouCopy[code];
  $('thanksText').textContent=message;
  $('thanksLabel').textContent=label;
  $('giveOnce').textContent=words.once;
  $('walletNote').textContent=words.wallet;
  monthly.hidden=!available;
  monthly.textContent=words.monthly;
  $('monthlySummary').textContent=words.summary;
  $('monthlyCancel').textContent=words.cancel+': careteam@nostalgairecordz.com';
  $('amountLabel').textContent=words.amount;
  $('monthlyBack').textContent='← '+words.close;
  toggle.hidden=$('thanksText').hidden=false;
  render();
 }
 function stop(){
  pending?.abort();
  pending=null;
  state='';
  render();
 }
 function monthlyOpen(show){
  show=show&&available;
  form.hidden=!show;
  monthly.setAttribute('aria-expanded',String(show));
  if(!show){stop();return}
  amount.focus({preventScroll:true});
  form.scrollIntoView({block:'nearest'});
 }
 function showOptions(show){
  panel.hidden=!show;
  toggle.setAttribute('aria-expanded',String(show));
  monthlyOpen(false);
  if(show)panel.scrollIntoView({block:'nearest'});
 }
 toggle.addEventListener('click',()=>showOptions(panel.hidden));
 monthly.addEventListener('click',()=>monthlyOpen(form.hidden));
 $('giveOnce').addEventListener('click',()=>monthlyOpen(false));
 $('monthlyBack').addEventListener('click',()=>{monthlyOpen(false);monthly.focus()});
 $('writeMe').addEventListener('click',()=>showOptions(false));
 film.addEventListener('close',()=>{showOptions(false);form.reset()});
 form.addEventListener('input',()=>{
  if(!pending){state='';render()}
 });
 window.addEventListener('pagehide',()=>{stop();attempt=null});
 // Returning from Checkout should not automatically start the video or a new payment.
 window.addEventListener('DOMContentLoaded',()=>{
  if(!available||!['#support','#monthly'].includes(location.hash))return;
  const direct=location.hash==='#monthly';
  history.replaceState(null,'',location.pathname+location.search);
  $('player').hidden=true;
  film.showModal();
  showOptions(true);
  if(direct)monthlyOpen(true);
  else monthly.focus();
 });

 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!available||!film.open||$('filmActions').hidden||panel.hidden||form.hidden||pending)return;
  const value=amount.value.trim().replace(',','.');
  const valid=/^(?:\d+|\d*\.\d{1,2})$/.test(value)&&value.length<=amount.maxLength;
  const [whole,fraction='']=value.split('.');
  const cents=Number(whole+fraction.padEnd(2,'0'));
  if(!valid||cents<50||cents>99999999){
   state=valid?'limit':'missing';render();amount.focus();return;
  }
  const controller=pending=new AbortController();
  state='sending';render();
  const timer=setTimeout(()=>controller.abort(),15000);
  try{
   // Reuse the same id on an ambiguous network failure, not after an edit.
   if(attempt?.cents!==cents||attempt.lang!==lang)attempt={cents,lang,id:crypto.randomUUID()};
   const response=await fetch(endpoint,{
    method:'POST',body:new URLSearchParams(attempt),signal:controller.signal,
    credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'
   });
   if(!response.ok)throw Error();
   const {url}=await response.json();
   if(pending!==controller||!film.open||form.hidden)return;
   if(typeof url!=='string'||!url.startsWith('https://checkout.stripe.com/'))throw Error();
   const target=new URL(url);
   if(target.origin!=='https://checkout.stripe.com'||target.username||target.password||
      target.pathname==='/'||target.pathname.includes('//')||target.pathname.includes('cs_test_'))throw Error();
   // Navigate in this tab so that mobile browsers do not block a popup.
   location.assign(url);
  }catch{
   if(pending!==controller)return;
   pending=null;state='failed';render();
   result.scrollIntoView({block:'nearest'});
  }finally{clearTimeout(timer)}
 });
 return {paint};
})();
