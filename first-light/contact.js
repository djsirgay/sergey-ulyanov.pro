// A reply to the video is separate from the private letter to your future self.
window.BreathContact=(()=>{
 const copy={
  en:{
   prompt:'Your message to Sergey',choice:'Send anonymously',reply:'Email for a reply (optional)',send:'Send message',
   anonymous:'FormSubmit forwards your message to Sergey. In anonymous mode, only the text is shared with him. Leave out identifying details.',
   signed:'FormSubmit forwards your message to Sergey, along with your email address if you add one.',
   missing:'Write a few words first (up to 4,000 characters).',invalid:'Check your email address or leave it blank.',
   sending:'Sending…',sent:'Thank you. FormSubmit accepted your message.',
   failed:'No confirmation from FormSubmit. Your draft is still here. Check your connection and try again.'
  },
  es:{
   prompt:'Tu mensaje para Sergey',choice:'Enviar de forma anónima',reply:'Correo para recibir una respuesta (opcional)',send:'Enviar mensaje',
   anonymous:'FormSubmit le envía a Sergey solo el texto de tu mensaje. Evita incluir datos que puedan identificarte.',
   signed:'FormSubmit le envía a Sergey tu mensaje y, si lo indicas, tu correo electrónico.',
   missing:'Escribe unas palabras (hasta 4000 caracteres).',invalid:'Revisa tu correo electrónico o deja el campo en blanco.',
   sending:'Enviando…',sent:'Gracias. FormSubmit ha aceptado tu mensaje.',
   failed:'FormSubmit no confirmó el envío. Tu borrador sigue aquí. Revisa la conexión y vuelve a intentarlo.'
  },
  it:{
   prompt:'Il tuo messaggio per Sergey',choice:'Invia in forma anonima',reply:'Email per ricevere una risposta (facoltativa)',send:'Invia il messaggio',
   anonymous:'FormSubmit inoltra a Sergey solo il testo del messaggio. Evita i dettagli che potrebbero identificarti.',
   signed:'FormSubmit inoltra a Sergey il messaggio e, se lo aggiungi, il tuo indirizzo email.',
   missing:'Scrivi qualche parola (fino a 4000 caratteri).',invalid:'Controlla il tuo indirizzo email o lascia il campo vuoto.',
   sending:'Invio in corso…',sent:'Grazie. FormSubmit ha accettato il tuo messaggio.',
   failed:'FormSubmit non ha confermato l’invio. La tua bozza è ancora qui. Controlla la connessione e riprova.'
  },
  tr:{
   prompt:'Sergey’e mesajın',choice:'Anonim olarak gönder',reply:'Yanıt için e-posta adresin (isteğe bağlı)',send:'Mesajı gönder',
   anonymous:'FormSubmit, Sergey’e yalnızca mesajın metnini iletir. Kimliğini belli edebilecek ayrıntılar yazma.',
   signed:'FormSubmit, mesajını ve eklersen e-posta adresini Sergey’e iletir.',
   missing:'Önce birkaç kelime yaz (en fazla 4000 karakter).',invalid:'E-posta adresini kontrol et veya alanı boş bırak.',
   sending:'Gönderiliyor…',sent:'Teşekkürler. FormSubmit mesajını kabul etti.',
   failed:'FormSubmit gönderimi onaylamadı. Taslağın hâlâ burada. Bağlantını kontrol edip tekrar dene.'
  },
  be:{
   prompt:'Твой ліст Сяргею',choice:'Даслаць ананімна',reply:'Электронная пошта для адказу (неабавязкова)',send:'Даслаць ліст',
   anonymous:'FormSubmit перадасць Сяргею толькі тэкст ліста. Не пішы падрабязнасцяў, па якіх цябе можна пазнаць.',
   signed:'FormSubmit перадасць Сяргею твой ліст і адрас электроннай пошты, калі ты яго пазначыш.',
   missing:'Напішы некалькі слоў (да 4000 знакаў).',invalid:'Правер адрас электроннай пошты або пакінь поле пустым.',
   sending:'Дасылаю…',sent:'Дзякуй. FormSubmit прыняў твой ліст.',
   failed:'FormSubmit не пацвердзіў адпраўку. Чарнавік застаўся тут. Правер злучэнне і паспрабуй яшчэ раз.'
  },
  uk:{
   prompt:'Твій лист Сергію',choice:'Надіслати анонімно',reply:'Електронна пошта для відповіді (необов’язково)',send:'Надіслати лист',
   anonymous:'FormSubmit передасть Сергію лише текст листа. Не вказуй подробиць, за якими тебе можна впізнати.',
   signed:'FormSubmit передасть Сергію твій лист і адресу електронної пошти, якщо ти її вкажеш.',
   missing:'Напиши кілька слів (до 4000 знаків).',invalid:'Перевір адресу електронної пошти або залиш поле порожнім.',
   sending:'Надсилаю…',sent:'Дякую. FormSubmit прийняв твій лист.',
   failed:'FormSubmit не підтвердив надсилання. Чернетка залишилася тут. Перевір з’єднання та спробуй ще раз.'
  },
  ru:{
   prompt:'Твоё письмо Сергею',choice:'Отправить анонимно',reply:'Электронная почта для ответа (необязательно)',send:'Отправить письмо',
   anonymous:'FormSubmit передаст Сергею только текст письма. Не указывай детали, по которым тебя можно узнать.',
   signed:'FormSubmit передаст Сергею твоё письмо и адрес электронной почты, если ты его укажешь.',
   missing:'Напиши несколько слов (до 4000 знаков).',invalid:'Проверь адрес электронной почты или оставь поле пустым.',
   sending:'Отправляю…',sent:'Спасибо. FormSubmit принял твоё письмо.',
   failed:'FormSubmit не подтвердил отправку. Черновик остался здесь. Проверь подключение и попробуй ещё раз.'
  },
  pl:{
   prompt:'Twój list do Siergieja',choice:'Wyślij anonimowo',reply:'Adres e-mail do odpowiedzi (opcjonalnie)',send:'Wyślij list',
   anonymous:'FormSubmit przekaże Siergiejowi tylko treść listu. Pomiń szczegóły, po których można cię rozpoznać.',
   signed:'FormSubmit przekaże Siergiejowi twój list i adres e-mail, jeśli go podasz.',
   missing:'Napisz kilka słów (do 4000 znaków).',invalid:'Sprawdź adres e-mail lub zostaw pole puste.',
   sending:'Wysyłanie…',sent:'Dziękuję. FormSubmit przyjął twój list.',
   failed:'FormSubmit nie potwierdził wysyłki. Szkic jest nadal tutaj. Sprawdź połączenie i spróbuj ponownie.'
  },
  lt:{
   prompt:'Tavo laiškas Sergejui',choice:'Siųsti anonimiškai',reply:'El. paštas atsakymui (nebūtina)',send:'Siųsti laišką',
   anonymous:'FormSubmit perduos Sergejui tik laiško tekstą. Neminėk detalių, iš kurių tave būtų galima atpažinti.',
   signed:'FormSubmit perduos Sergejui tavo laišką ir el. pašto adresą, jei jį nurodysi.',
   missing:'Parašyk kelis žodžius (iki 4000 ženklų).',invalid:'Patikrink el. pašto adresą arba palik laukelį tuščią.',
   sending:'Siunčiama…',sent:'Ačiū. FormSubmit priėmė tavo laišką.',
   failed:'FormSubmit nepatvirtino išsiuntimo. Juodraštis vis dar čia. Patikrink ryšį ir bandyk dar kartą.'
  },
  lv:{
   prompt:'Tava vēstule Sergejam',choice:'Sūtīt anonīmi',reply:'E-pasts atbildei (nav obligāts)',send:'Sūtīt vēstuli',
   anonymous:'FormSubmit nosūtīs Sergejam tikai vēstules tekstu. Nemini detaļas, pēc kurām tevi var atpazīt.',
   signed:'FormSubmit nosūtīs Sergejam tavu vēstuli un e-pasta adresi, ja to norādīsi.',
   missing:'Uzraksti dažus vārdus (līdz 4000 rakstzīmēm).',invalid:'Pārbaudi e-pasta adresi vai atstāj lauku tukšu.',
   sending:'Nosūta…',sent:'Paldies. FormSubmit pieņēma tavu vēstuli.',
   failed:'FormSubmit neapstiprināja nosūtīšanu. Melnraksts joprojām ir te. Pārbaudi savienojumu un mēģini vēlreiz.'
  },
  et:{
   prompt:'Sinu kiri Sergeile',choice:'Saada anonüümselt',reply:'E-posti aadress vastuse saamiseks (valikuline)',send:'Saada kiri',
   anonymous:'FormSubmit edastab Sergeile ainult kirja teksti. Jäta välja üksikasjad, mille järgi sind võiks ära tunda.',
   signed:'FormSubmit edastab Sergeile sinu kirja ja soovi korral ka sinu e-posti aadressi.',
   missing:'Kirjuta mõni sõna (kuni 4000 tähemärki).',invalid:'Kontrolli e-posti aadressi või jäta väli tühjaks.',
   sending:'Saadan…',sent:'Aitäh. FormSubmit võttis sinu kirja vastu.',
   failed:'FormSubmit ei kinnitanud saatmist. Mustand on endiselt siin. Kontrolli ühendust ja proovi uuesti.'
  },
  ro:{
   prompt:'Mesajul tău pentru Sergey',choice:'Trimite anonim',reply:'Adresa de e-mail pentru răspuns (opțional)',send:'Trimite mesajul',
   anonymous:'FormSubmit îi transmite lui Sergey doar textul mesajului. Evită detaliile care ar putea să te identifice.',
   signed:'FormSubmit îi transmite lui Sergey mesajul și adresa ta de e-mail, dacă o adaugi.',
   missing:'Scrie câteva cuvinte (până la 4000 de caractere).',invalid:'Verifică adresa de e-mail sau lasă câmpul gol.',
   sending:'Se trimite…',sent:'Mulțumesc. FormSubmit a acceptat mesajul tău.',
   failed:'FormSubmit nu a confirmat trimiterea. Ciorna e încă aici. Verifică-ți conexiunea și încearcă din nou.'
  }
 };
 const $=id=>document.getElementById(id);
 const film=$('film'),form=$('postcard'),open=$('writeMe');
 const message=$('postcardMessage'),anonymous=$('postcardAnonymous'),email=$('postcardEmail');
 const send=$('postcardSend'),result=$('postcardResult');
 let words=copy.en,state='';
 function render(){
  const busy=state==='sending';
  message.readOnly=busy;
  anonymous.disabled=busy;
  $('postcardReply').hidden=anonymous.checked;
  email.disabled=anonymous.checked||busy;
  $('postcardPrivacy').textContent=anonymous.checked?words.anonymous:words.signed;
  send.disabled=busy;
  result.textContent=state?words[state]:'';
 }
 function paint(lang){
  words=copy[lang]||copy.en;
  $('postcardPrompt').textContent=words.prompt;
  $('postcardChoice').textContent=words.choice;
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
 anonymous.addEventListener('change',()=>{
  if(anonymous.checked)email.value='';
  render();
 });
 form.addEventListener('input',()=>{
  if(state&&state!=='sending'){state='';render()}
 });
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!film.open||form.hidden||state==='sending'||$('postcardHoney').value)return;
  const text=message.value.trim();
  if(!text||text.length>message.maxLength){state='missing';render();message.focus();return}
  const reply=anonymous.checked?'':email.value.trim();
  if(reply&&(!email.validity.valid||reply.length>email.maxLength)){
   state='invalid';render();email.focus();return;
  }
  // Build a fresh allowlist: no other fields, URL parameters or saved notes.
  const body=new FormData();
  body.append('message',text);
  if(reply)body.append('email',reply);
  body.append('_subject','A New Breath');
  body.append('_url','https://sergey-ulyanov.pro/first-light/');
  body.append('_template','table');
  body.append('_captcha','false');
  state='sending';render();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch('https://formsubmit.co/ajax/5fbc3aa60c7f89f0edb8afa14702e228',{
    method:'POST',body,headers:{Accept:'application/json'},credentials:'omit',
    referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal
   });
   if(!response.ok)throw Error('Request failed');
   const data=await response.json();
   if(data.success!==true&&data.success!=='true')throw Error('Unconfirmed');
   form.reset();
   state='sent';
  }catch{
   state='failed';
  }finally{
   clearTimeout(timer);
   render();
  }
 });
 function start(){
  show(true);
  film.showModal();
  message.focus();
 }
 return {paint,start};
})();
