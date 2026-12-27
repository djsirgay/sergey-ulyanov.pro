// A reply to the video is separate from the private letter to your future self.
window.BreathContact=(()=>{
 const copy={
  en:{
   prompt:'Your message to Sergey',name:'Your name',choice:'Send without my name',reply:'Your email',send:'Send message',
   updates:'I’d like occasional emails with news from A New Breath.',
   anonymous:'FormSubmit sends your message and email address to Sergey even without your name. He keeps these for correspondence. Newsletters are opt-in only.',
   signed:'FormSubmit sends your message, name and email address to Sergey. He keeps these for correspondence. Newsletters are opt-in only.',
   missing:'Write a few words first (up to 4,000 characters).',noName:'Please enter your name or choose “Send without my name”.',invalid:'Enter a valid email address.',
   sending:'Sending…',sent:'Thank you. FormSubmit accepted your message.',
   failed:'No confirmation from FormSubmit. Your draft is still here. Check your connection and try again.'
  },
  es:{
   prompt:'Tu mensaje para Sergey',name:'Tu nombre',choice:'Enviar sin mi nombre',reply:'Tu correo electrónico',send:'Enviar mensaje',
   updates:'Quiero recibir de vez en cuando noticias de A New Breath por correo.',
   anonymous:'FormSubmit le envía a Sergey tu mensaje y tu correo electrónico aunque no pongas tu nombre. Él los guarda para mantener el contacto. Solo recibirás noticias si te suscribes.',
   signed:'FormSubmit le envía a Sergey tu mensaje, tu nombre y tu correo electrónico. Él los guarda para mantener el contacto. Solo recibirás noticias si te suscribes.',
   missing:'Escribe unas palabras (hasta 4000 caracteres).',noName:'Escribe tu nombre o elige «Enviar sin mi nombre».',invalid:'Introduce una dirección de correo válida.',
   sending:'Enviando…',sent:'Gracias. FormSubmit ha aceptado tu mensaje.',
   failed:'FormSubmit no confirmó el envío. Tu borrador sigue aquí. Revisa la conexión y vuelve a intentarlo.'
  },
  it:{
   prompt:'Il tuo messaggio per Sergey',name:'Il tuo nome',choice:'Invia senza il mio nome',reply:'La tua email',send:'Invia il messaggio',
   updates:'Vorrei ricevere ogni tanto le novità di A New Breath via email.',
   anonymous:'FormSubmit inoltra a Sergey il messaggio e l’indirizzo email anche senza il tuo nome. Sergey li conserva per la corrispondenza. Riceverai le novità solo se lo desideri.',
   signed:'FormSubmit inoltra a Sergey il messaggio, il nome e l’indirizzo email. Sergey li conserva per la corrispondenza. Riceverai le novità solo se lo desideri.',
   missing:'Scrivi qualche parola (fino a 4000 caratteri).',noName:'Inserisci il nome o scegli «Invia senza il mio nome».',invalid:'Inserisci un indirizzo email valido.',
   sending:'Invio in corso…',sent:'Grazie. FormSubmit ha accettato il tuo messaggio.',
   failed:'FormSubmit non ha confermato l’invio. La tua bozza è ancora qui. Controlla la connessione e riprova.'
  },
  tr:{
   prompt:'Sergey’e mesajın',name:'Adın',choice:'Adımı belirtmeden gönder',reply:'E-posta adresin',send:'Mesajı gönder',
   updates:'A New Breath’ten ara sıra e-postayla haber almak istiyorum.',
   anonymous:'Adını yazmasan da FormSubmit mesajını ve e-posta adresini Sergey’e iletir. Sergey bunları yazışmak için saklar. Yalnızca abone olursan bülten alırsın.',
   signed:'FormSubmit mesajını, adını ve e-posta adresini Sergey’e iletir. Sergey bunları yazışmak için saklar. Yalnızca abone olursan bülten alırsın.',
   missing:'Önce birkaç kelime yaz (en fazla 4000 karakter).',noName:'Adını yaz veya “Adımı belirtmeden gönder” seçeneğini işaretle.',invalid:'Geçerli bir e-posta adresi gir.',
   sending:'Gönderiliyor…',sent:'Teşekkürler. FormSubmit mesajını kabul etti.',
   failed:'FormSubmit gönderimi onaylamadı. Taslağın hâlâ burada. Bağlantını kontrol edip tekrar dene.'
  },
  be:{
   prompt:'Твой ліст Сяргею',name:'Тваё імя',choice:'Даслаць без імя',reply:'Твая электронная пошта',send:'Даслаць ліст',
   updates:'Хачу час ад часу атрымліваць навіны A New Breath на электронную пошту.',
   anonymous:'FormSubmit перадасць Сяргею ліст і адрас электроннай пошты, нават калі ты не пазначыш імя. Сяргей захавае іх для ліставання. Навіны — толькі па падпісцы.',
   signed:'FormSubmit перадасць Сяргею ліст, тваё імя і адрас электроннай пошты. Сяргей захавае іх для ліставання. Навіны — толькі па падпісцы.',
   missing:'Напішы некалькі слоў (да 4000 знакаў).',noName:'Увядзі імя або выберы «Даслаць без імя».',invalid:'Увядзі правільны адрас электроннай пошты.',
   sending:'Дасылаю…',sent:'Дзякуй. FormSubmit прыняў твой ліст.',
   failed:'FormSubmit не пацвердзіў адпраўку. Чарнавік застаўся тут. Правер злучэнне і паспрабуй яшчэ раз.'
  },
  uk:{
   prompt:'Твій лист Сергію',name:'Твоє ім’я',choice:'Надіслати без імені',reply:'Твоя електронна пошта',send:'Надіслати лист',
   updates:'Хочу час від часу отримувати новини A New Breath електронною поштою.',
   anonymous:'FormSubmit передасть Сергію лист і адресу електронної пошти, навіть якщо ти не вкажеш ім’я. Сергій збереже їх для листування. Новини — лише за згодою.',
   signed:'FormSubmit передасть Сергію лист, твоє ім’я та адресу електронної пошти. Сергій збереже їх для листування. Новини — лише за згодою.',
   missing:'Напиши кілька слів (до 4000 знаків).',noName:'Вкажи ім’я або вибери «Надіслати без імені».',invalid:'Введи дійсну адресу електронної пошти.',
   sending:'Надсилаю…',sent:'Дякую. FormSubmit прийняв твій лист.',
   failed:'FormSubmit не підтвердив надсилання. Чернетка залишилася тут. Перевір з’єднання та спробуй ще раз.'
  },
  ru:{
   prompt:'Твоё письмо Сергею',name:'Твоё имя',choice:'Отправить без имени',reply:'Твой email',send:'Отправить письмо',
   updates:'Хочу иногда получать новости A New Breath по электронной почте.',
   anonymous:'FormSubmit передаст Сергею письмо и email, даже если ты не укажешь имя. Сергей сохранит их для переписки. Новости — только с твоего согласия.',
   signed:'FormSubmit передаст Сергею письмо, твоё имя и email. Сергей сохранит их для переписки. Новости — только с твоего согласия.',
   missing:'Напиши несколько слов (до 4000 знаков).',noName:'Укажи имя или выбери «Отправить без имени».',invalid:'Введи действующий адрес электронной почты.',
   sending:'Отправляю…',sent:'Спасибо. FormSubmit принял твоё письмо.',
   failed:'FormSubmit не подтвердил отправку. Черновик остался здесь. Проверь подключение и попробуй ещё раз.'
  },
  pl:{
   prompt:'Twój list do Siergieja',name:'Twoje imię',choice:'Wyślij bez imienia',reply:'Twój adres e-mail',send:'Wyślij list',
   updates:'Chcę od czasu do czasu dostawać e-maile z nowościami A New Breath.',
   anonymous:'FormSubmit przekaże Siergiejowi list i adres e-mail, nawet jeśli nie podasz imienia. Siergiej zachowa je do korespondencji. Newsletter wysyłamy tylko za twoją zgodą.',
   signed:'FormSubmit przekaże Siergiejowi list, twoje imię i adres e-mail. Siergiej zachowa je do korespondencji. Newsletter wysyłamy tylko za twoją zgodą.',
   missing:'Napisz kilka słów (do 4000 znaków).',noName:'Podaj imię lub wybierz „Wyślij bez imienia”.',invalid:'Podaj poprawny adres e-mail.',
   sending:'Wysyłanie…',sent:'Dziękuję. FormSubmit przyjął twój list.',
   failed:'FormSubmit nie potwierdził wysyłki. Szkic jest nadal tutaj. Sprawdź połączenie i spróbuj ponownie.'
  },
  lt:{
   prompt:'Tavo laiškas Sergejui',name:'Tavo vardas',choice:'Siųsti be vardo',reply:'Tavo el. pašto adresas',send:'Siųsti laišką',
   updates:'Norėčiau retkarčiais el. paštu gauti „A New Breath“ naujienų.',
   anonymous:'Net jei nenurodysi vardo, „FormSubmit“ perduos Sergejui laišką ir el. pašto adresą. Sergejus juos saugos susirašinėjimui. Naujienas gausi tik užsiprenumeravęs.',
   signed:'„FormSubmit“ perduos Sergejui laišką, tavo vardą ir el. pašto adresą. Sergejus juos saugos susirašinėjimui. Naujienas gausi tik užsiprenumeravęs.',
   missing:'Parašyk kelis žodžius (iki 4000 ženklų).',noName:'Įrašyk vardą arba pasirink „Siųsti be vardo“.',invalid:'Įvesk galiojantį el. pašto adresą.',
   sending:'Siunčiama…',sent:'Ačiū. FormSubmit priėmė tavo laišką.',
   failed:'FormSubmit nepatvirtino išsiuntimo. Juodraštis vis dar čia. Patikrink ryšį ir bandyk dar kartą.'
  },
  lv:{
   prompt:'Tava vēstule Sergejam',name:'Tavs vārds',choice:'Sūtīt bez vārda',reply:'Tava e-pasta adrese',send:'Sūtīt vēstuli',
   updates:'Vēlos ik pa laikam saņemt A New Breath jaunumus e-pastā.',
   anonymous:'FormSubmit nosūtīs Sergejam vēstuli un e-pasta adresi, pat ja nenorādīsi vārdu. Sergejs tos saglabās sarakstei. Jaunumus saņemsi tikai tad, ja pieteiksies.',
   signed:'FormSubmit nosūtīs Sergejam vēstuli, tavu vārdu un e-pasta adresi. Sergejs tos saglabās sarakstei. Jaunumus saņemsi tikai tad, ja pieteiksies.',
   missing:'Uzraksti dažus vārdus (līdz 4000 rakstzīmēm).',noName:'Ieraksti vārdu vai izvēlies “Sūtīt bez vārda”.',invalid:'Ievadi derīgu e-pasta adresi.',
   sending:'Nosūta…',sent:'Paldies. FormSubmit pieņēma tavu vēstuli.',
   failed:'FormSubmit neapstiprināja nosūtīšanu. Melnraksts joprojām ir te. Pārbaudi savienojumu un mēģini vēlreiz.'
  },
  et:{
   prompt:'Sinu kiri Sergeile',name:'Sinu nimi',choice:'Saada ilma nimeta',reply:'Sinu e-posti aadress',send:'Saada kiri',
   updates:'Soovin aeg-ajalt saada e-postiga A New Breathi uudiseid.',
   anonymous:'FormSubmit edastab Sergeile kirja ja e-posti aadressi ka siis, kui jätad nime lisamata. Sergei hoiab need kirjavahetuseks alles. Uudiskirju saad ainult oma nõusolekul.',
   signed:'FormSubmit edastab Sergeile kirja, sinu nime ja e-posti aadressi. Sergei hoiab need kirjavahetuseks alles. Uudiskirju saad ainult oma nõusolekul.',
   missing:'Kirjuta mõni sõna (kuni 4000 tähemärki).',noName:'Sisesta oma nimi või vali „Saada ilma nimeta“.',invalid:'Sisesta kehtiv e-posti aadress.',
   sending:'Saadan…',sent:'Aitäh. FormSubmit võttis sinu kirja vastu.',
   failed:'FormSubmit ei kinnitanud saatmist. Mustand on endiselt siin. Kontrolli ühendust ja proovi uuesti.'
  },
  ro:{
   prompt:'Mesajul tău pentru Sergey',name:'Numele tău',choice:'Trimite fără nume',reply:'Adresa ta de e-mail',send:'Trimite mesajul',
   updates:'Vreau să primesc din când în când noutăți de la A New Breath prin e-mail.',
   anonymous:'FormSubmit îi trimite lui Sergey mesajul și adresa de e-mail chiar dacă nu îți scrii numele. Sergey le păstrează pentru corespondență. Primești noutăți doar dacă te abonezi.',
   signed:'FormSubmit îi trimite lui Sergey mesajul, numele și adresa ta de e-mail. Sergey le păstrează pentru corespondență. Primești noutăți doar dacă te abonezi.',
   missing:'Scrie câteva cuvinte (până la 4000 de caractere).',noName:'Scrie-ți numele sau alege „Trimite fără nume”.',invalid:'Introdu o adresă de e-mail validă.',
   sending:'Se trimite…',sent:'Mulțumesc. FormSubmit a acceptat mesajul tău.',
   failed:'FormSubmit nu a confirmat trimiterea. Ciorna e încă aici. Verifică-ți conexiunea și încearcă din nou.'
  }
 };
 const $=id=>document.getElementById(id);
 const film=$('film'),form=$('postcard'),open=$('writeMe');
 const message=$('postcardMessage'),omitName=$('postcardAnonymous'),email=$('postcardEmail');
 const writer=$('postcardName'),updates=$('postcardUpdates');
 const send=$('postcardSend'),result=$('postcardResult');
 let words=copy.en,state='';
 function render(){
  const busy=state==='sending';
  message.readOnly=busy;
  omitName.disabled=updates.disabled=busy;
  $('postcardByline').hidden=omitName.checked;
  writer.required=!omitName.checked;
  writer.disabled=omitName.checked||busy;
  email.readOnly=busy;
  $('postcardPrivacy').textContent=omitName.checked?words.anonymous:words.signed;
  send.disabled=busy;
  result.textContent=state?words[state]:'';
 }
 function paint(lang){
  words=copy[lang]||copy.en;
  $('postcardPrompt').textContent=words.prompt;
  $('postcardChoice').textContent=words.choice;
  $('postcardNameLabel').textContent=words.name;
  $('postcardUpdatesLabel').textContent=words.updates;
  $('postcardReplyLabel').textContent=words.reply;
  send.textContent=words.send;
  render();
 }
 function show(writing){
  $('filmTitle').textContent=$(writing?'writeMeLabel':'filmLabel').textContent;
  $('player').hidden=$('filmActions').hidden=writing;
  form.hidden=!writing;
  open.setAttribute('aria-expanded',String(writing));
  film.scrollTop=0;
 }
 open.addEventListener('click',()=>{
  $('player').replaceChildren(); // Removing the iframe stops playback.
  show(true);
  message.focus();
 });
 film.addEventListener('close',()=>{
  show(false);
  if(state==='sent'){state='';render()}
 });
 omitName.addEventListener('change',()=>{
  if(omitName.checked)writer.value='';
  if(state==='noName')state='';
  render();
 });
 // A decision to receive updates applies only to the address the visitor chose.
 email.addEventListener('input',()=>{updates.checked=false});
 form.addEventListener('input',()=>{
  if(state&&state!=='sending'){state='';render()}
 });
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!film.open||form.hidden||state==='sending'||$('postcardHoney').value)return;
  const text=message.value.trim();
  if(!text||text.length>message.maxLength){state='missing';render();message.focus();return}
  const byline=omitName.checked?'':writer.value.trim();
  if(!omitName.checked&&(!byline||byline.length>writer.maxLength)){
   state='noName';render();writer.focus();return;
  }
  const reply=email.value.trim();
  if(!reply||!email.validity.valid||reply.length>email.maxLength){
   state='invalid';render();email.focus();return;
  }
  // Build a fresh allowlist: no other fields, URL parameters or saved notes.
  const body=new FormData();
  body.append('message',text);
  if(byline)body.append('name',byline);
  body.append('email',reply);
  // Filter incoming letters separately from requests to join the mailing list.
  // The text and address of a scheduled letter never enter this form.
  body.append('Updates',updates.checked?'Yes':'No');
  if(updates.checked)body.append('Consent',words.updates);
  body.append('_subject',updates.checked?'A New Breath | Postcard | News signup':'A New Breath | Postcard');
  state='sending';render();
  if(await deliver(body)){
   form.reset();state='sent';
  }else state='failed';
  render();
 });
 async function deliver(body){
  body.append('_url','https://sergey-ulyanov.pro/first-light/');
  body.append('_template','table');
  body.append('_captcha','false');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch('https://formsubmit.co/ajax/5fbc3aa60c7f89f0edb8afa14702e228',{
    method:'POST',body,headers:{Accept:'application/json'},credentials:'omit',
    referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal
   });
   if(!response.ok)throw Error('Request failed');
   const data=await response.json();
   return data.success===true||data.success==='true';
  }catch{
   return false;
  }finally{
   clearTimeout(timer);
  }
 }
 function start(){
  show(true);
  film.showModal();
  message.focus();
 }
 return {paint,start,deliver};
})();
