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
 const form=$('monthlyForm'),email=$('monthlyEmail'),amount=$('monthlyAmount'),send=$('monthlySubmit');
 const result=$('monthlyResult');
 let words,lang,state='';

 function render(){
  const busy=state==='sending';
  amount.readOnly=email.readOnly=busy;
  send.disabled=busy||state==='sent';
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
  monthly.textContent=words.monthly;
  $('monthlySummary').textContent=words.summary;
  $('amountLabel').textContent=words.amount;
  $('monthlyEmailLabel').textContent=words.email;
  $('monthlyBack').textContent='← '+words.close;
  toggle.hidden=$('thanksText').hidden=false;
  render();
 }
 function monthlyOpen(show){
  form.hidden=!show;
  monthly.setAttribute('aria-expanded',String(show));
  if(show){
   amount.focus({preventScroll:true});
   form.scrollIntoView({block:'nearest'});
  }
 }
 function showOptions(show){
  panel.hidden=!show;
  toggle.setAttribute('aria-expanded',String(show));
  monthlyOpen(false);
  if(show)panel.scrollIntoView({block:'nearest'});
 }
 toggle.addEventListener('click',()=>showOptions(panel.hidden));
 monthly.addEventListener('click',()=>monthlyOpen(form.hidden));
 $('monthlyBack').addEventListener('click',()=>{monthlyOpen(false);monthly.focus()});
 $('writeMe').addEventListener('click',()=>showOptions(false));
 film.addEventListener('close',()=>{
  showOptions(false);
  if(state!=='sending'){form.reset();state='';render()}
 });
 form.addEventListener('input',()=>{
  if(state&&state!=='sending'){state='';render()}
 });
 // Requests are not subscriptions. No card collection, implied consent or mailing lists.
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!film.open||$('filmActions').hidden||panel.hidden||form.hidden||send.disabled||$('monthlyHoney').value)return;
  const value=amount.value.trim().replace(',','.');
  if(!/^(?:\d+|\d*\.\d{1,2})$/.test(value)||value.length>amount.maxLength||!/[1-9]/.test(value)){
   state='missing';render();amount.focus();return;
  }
  const address=email.value.trim();
  if(!address||!email.validity.valid||address.length>email.maxLength){
   state='invalid';render();email.focus();return;
  }
  const [whole,cents='']=value.split('.');
  const body=new FormData();
  body.append('_subject','A New Breath | Monthly support request');
  body.append('message','Please send me a Stripe link for monthly support of Sergey’s video. This is a request only, not an authorization to charge.');
  body.append('Monthly USD',(whole.replace(/^0+/,'')||'0')+'.'+cents.padEnd(2,'0'));
  body.append('email',address);
  body.append('Language',lang);
  state='sending';render();
  const ok=await window.BreathContact.deliver(body);
  if(ok||!film.open)form.reset();
  state=!film.open?'':ok?'sent':'failed';
  render();
  if(!form.hidden)result.scrollIntoView({block:'nearest'});
 });
 return {paint};
})();
