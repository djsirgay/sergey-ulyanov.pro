// Only the address goes to the send-only service before the visitor submits a code.
const letterWords={
 pl:{
  brand:'Nowy oddech',title:'List do siebie',cancelTitle:'Twój list',cancel:'Anuluj wysyłkę i usuń list',
  intro:'Data wysyłki: DATE. Najpierw potwierdź swój adres e-mail.',
  privacyLabel:'Prywatność.',privacyNote:'Twój adres e-mail i list są przechowywane w prywatnym projekcie Google do wysyłki lub anulowania. Siergiej ma do nich dostęp. Kopia wysłanego listu może pozostać w Gmailu. Nie zapisujemy cię na newsletter.',
  request:'Wyślij mi kod',code:'6-cyfrowy kod',change:'Zmień adres lub poproś o nowy kod',
  sent:'Sprawdź skrzynkę odbiorczą i folder ze spamem. Wpisz kod w ciągu 15 minut. Zachowaj wiadomość z kodem. Znajdziesz w niej link do anulowania wysyłki.',
  scheduled:'Planowana wysyłka: DATE. Aby ją anulować, użyj linku z wiadomości z kodem.',
  busy:'Chwileczkę…',incorrect:'Kod się nie zgadza. Sprawdź wszystkie sześć cyfr.',
  invalid:'Sprawdź adres e-mail i treść listu.',limited:'Odczekaj co najmniej 90 sekund i spróbuj ponownie. Jeśli dzienny limit został wyczerpany, spróbuj jutro.',
  expired:'Kod stracił ważność. Poproś o nowy.',retry:'Brak potwierdzenia. Sprawdź połączenie i spróbuj ponownie.',
  calendarHelp:'Zaimportuj pobrany plik .ics do kalendarza. Zawiera treść twojego listu.',
  question:'Anulować wysyłkę i usunąć list? Tej operacji nie da się cofnąć.',cancelled:'Wysyłka anulowana. List został usunięty.',gone:'Ten link już nie działa.'
 },
 lt:{
  brand:'Naujas įkvėpimas',title:'Laiškas sau',cancelTitle:'Tavo laiškas',cancel:'Atšaukti siuntimą ir ištrinti laišką',
  intro:'Siuntimo data: DATE. Pirmiausia patvirtink savo el. pašto adresą.',
  privacyLabel:'Privatumas.',privacyNote:'Tavo el. pašto adresas ir laiškas saugomi privačiame „Google“ projekte, kol laiškas išsiunčiamas arba atšaukiamas. Sergejus turi prieigą prie jų. Išsiųsto laiško kopija gali likti „Gmail“. Naujienlaiškio neprenumeruosi.',
  request:'Gauti kodą',code:'6 skaitmenų kodas',change:'Keisti adresą arba prašyti naujo kodo',
  sent:'Patikrink gautus laiškus ir šlamšto aplanką. Įvesk kodą per 15 minučių. Išsaugok laišką su kodu: jame rasi nuorodą siuntimui atšaukti.',
  scheduled:'Numatyta siuntimo data: DATE. Jei norėsi atšaukti siuntimą, pasinaudok nuoroda laiške su kodu.',
  busy:'Akimirką…',incorrect:'Kodas netinka. Patikrink visus šešis skaitmenis.',
  invalid:'Patikrink el. pašto adresą ir laiško tekstą.',limited:'Palauk bent 90 sekundžių ir bandyk dar kartą. Jei pasiektas dienos limitas, bandyk rytoj.',
  expired:'Kodas nebegalioja. Paprašyk naujo.',retry:'Patvirtinimo negavome. Patikrink ryšį ir bandyk dar kartą.',
  calendarHelp:'Importuok atsisiųstą .ics failą į kalendorių. Jame yra tavo laiško tekstas.',
  question:'Atšaukti siuntimą ir ištrinti laišką? Laiško atkurti nepavyks.',cancelled:'Siuntimas atšauktas. Laiškas ištrintas.',gone:'Ši nuoroda nebegalioja.'
 },
 lv:{
  brand:'Jauna elpa',title:'Vēstule sev',cancelTitle:'Tava vēstule',cancel:'Atcelt sūtīšanu un dzēst vēstuli',
  intro:'Nosūtīšanas datums: DATE. Vispirms apstiprini savu e-pasta adresi.',
  privacyLabel:'Privātums.',privacyNote:'Tava e-pasta adrese un vēstule glabājas privātā Google projektā līdz nosūtīšanai vai atcelšanai. Sergejam ir piekļuve abiem. Nosūtītās vēstules kopija var palikt Gmail. Tevi nepierakstīsim jaunumiem.',
  request:'Saņemt kodu',code:'6 ciparu kods',change:'Mainīt adresi vai pieprasīt jaunu kodu',
  sent:'Pārbaudi iesūtni un surogātpasta mapi. Ievadi kodu 15 minūšu laikā. Saglabā e-pasta ziņojumu ar kodu. Tajā ir saite, lai vēlāk varētu atcelt sūtīšanu.',
  scheduled:'Plānotais nosūtīšanas datums: DATE. Lai atceltu sūtīšanu, izmanto saiti e-pasta ziņojumā ar kodu.',
  busy:'Mirkli…',incorrect:'Kods nesakrīt. Pārbaudi visus sešus ciparus.',
  invalid:'Pārbaudi e-pasta adresi un vēstules tekstu.',limited:'Pagaidi vismaz 90 sekundes un mēģini vēlreiz. Ja sasniegts dienas limits, mēģini rīt.',
  expired:'Koda derīguma termiņš ir beidzies. Pieprasi jaunu kodu.',retry:'Apstiprinājums nav saņemts. Pārbaudi savienojumu un mēģini vēlreiz.',
  calendarHelp:'Importē lejupielādēto .ics failu savā kalendārā. Tajā ir tavas vēstules teksts.',
  question:'Atcelt sūtīšanu un dzēst vēstuli? To vairs nevarēs atjaunot.',cancelled:'Sūtīšana atcelta. Vēstule izdzēsta.',gone:'Šī saite vairs nedarbojas.'
 },
 et:{
  brand:'Uus hingamine',title:'Kiri iseendale',cancelTitle:'Sinu kiri',cancel:'Tühista saatmine ja kustuta kiri',
  intro:'Saatmiskuupäev: DATE. Esmalt kinnita oma e-posti aadress.',
  privacyLabel:'Privaatsus.',privacyNote:'Sinu e-posti aadress ja kiri on kuni saatmise või tühistamiseni privaatses Google’i projektis. Sergeil on neile juurdepääs. Saadetud kirja koopia võib jääda Gmaili. Me ei lisa sind uudiskirja saajate hulka.',
  request:'Saada mulle kood',code:'6-kohaline kood',change:'Muuda aadressi või küsi uut koodi',
  sent:'Vaata oma postkasti ja rämpsposti kausta. Sisesta kood 15 minuti jooksul. Hoia koodiga e-kiri alles. Seal on link, mille kaudu saad saatmise hiljem tühistada.',
  scheduled:'Kiri läheb teele kuupäeval DATE. Saatmise tühistamiseks kasuta koodiga e-kirjas olevat linki.',
  busy:'Üks hetk…',incorrect:'Kood ei klapi. Kontrolli kõiki kuut numbrit.',
  invalid:'Kontrolli oma e-posti aadressi ja kirja teksti.',limited:'Oota vähemalt 90 sekundit ja proovi uuesti. Kui päevane piir on täis, proovi homme.',
  expired:'Kood on aegunud. Küsi uut koodi.',retry:'Kinnitust ei tulnud. Kontrolli ühendust ja proovi uuesti.',
  calendarHelp:'Impordi allalaaditud .ics-fail oma kalendrisse. Fail sisaldab su kirja teksti.',
  question:'Kas tühistada saatmine ja kustutada kiri? Seda ei saa tagasi võtta.',cancelled:'Saatmine on tühistatud ja kiri kustutatud.',gone:'See link ei kehti enam.'
 },
 ro:{
  brand:'Un nou suflu',title:'O scrisoare pentru tine',cancelTitle:'Scrisoarea ta',cancel:'Anulează trimiterea și șterge scrisoarea',
  intro:'Data trimiterii: DATE. Mai întâi, confirmă adresa de e-mail.',
  privacyLabel:'Confidențialitate.',privacyNote:'Adresa ta de e-mail și scrisoarea sunt păstrate într-un proiect Google privat până la trimitere sau anulare. Sergey are acces la ele. În Gmail poate rămâne o copie a scrisorii trimise. Nu te abonăm la noutăți.',
  request:'Trimite-mi un cod',code:'Cod din 6 cifre',change:'Schimbă adresa sau cere un cod nou',
  sent:'Verifică mesajele primite și dosarul Spam. Introdu codul în 15 minute. Păstrează e-mailul cu codul. Conține linkul de care ai nevoie dacă vrei să anulezi trimiterea.',
  scheduled:'Trimiterea e programată pentru DATE. Ca să o anulezi, folosește linkul din e-mailul cu codul.',
  busy:'O clipă…',incorrect:'Codul nu se potrivește. Verifică toate cele șase cifre.',
  invalid:'Verifică adresa de e-mail și textul scrisorii.',limited:'Așteaptă cel puțin 90 de secunde și încearcă din nou. Dacă ai atins limita zilnică, încearcă mâine.',
  expired:'Codul a expirat. Cere unul nou.',retry:'Nu am primit confirmarea. Verifică-ți conexiunea și încearcă din nou.',
  calendarHelp:'Importă în calendar fișierul .ics descărcat. Acesta conține textul scrisorii tale.',
  question:'Anulezi trimiterea și ștergi scrisoarea? Nu o vei mai putea recupera.',cancelled:'Trimiterea a fost anulată. Scrisoarea a fost ștearsă.',gone:'Acest link nu mai este activ.'
 },
 uk:{
  brand:'Новий подих',title:'Лист собі',cancelTitle:'Твій лист',cancel:'Скасувати надсилання й видалити лист',
  intro:'Дата надсилання — DATE. Спершу підтвердь свою електронну адресу.',
  privacyLabel:'Приватність.',privacyNote:'До надсилання або скасування твоя електронна адреса й лист зберігаються в закритому проєкті Google. Сергій має до них доступ. Копія надісланого листа може залишитися в Gmail. Підписки на розсилку не буде.',
  request:'Отримати код',code:'Код із 6 цифр',change:'Змінити адресу або отримати новий код',
  sent:'Перевір пошту й папку «Спам». Введи код протягом 15 хвилин. Збережи лист із кодом: у ньому є посилання для скасування надсилання.',
  scheduled:'Лист буде надіслано DATE. Щоб скасувати надсилання, перейди за посиланням у листі з кодом.',
  busy:'Секундочку…',incorrect:'Код не збігається. Перевір усі шість цифр.',
  invalid:'Перевір електронну адресу й текст листа.',limited:'Зачекай щонайменше 90 секунд і спробуй ще раз. Якщо денний ліміт вичерпано, спробуй завтра.',
  expired:'Термін дії коду минув. Отримай новий код.',retry:'Підтвердження не надійшло. Перевір з’єднання й спробуй ще раз.',
  calendarHelp:'Додай завантажений файл .ics до календаря. У файлі є текст твого листа.',
  question:'Скасувати надсилання й видалити лист? Відновити його буде неможливо.',cancelled:'Надсилання скасовано. Лист видалено.',gone:'Це посилання більше не діє.'
 },
 tr:{
  title:'Kendine bir mektup',cancelTitle:'Mektubun',cancel:'Gönderimi iptal et ve mektubu sil',
  intro:'Gönderim tarihi: DATE. Önce e-posta adresini doğrula.',
  privacyLabel:'Gizlilik.',privacyNote:'E-posta adresin ve mektubun, mektup gönderilene veya gönderimi iptal edene kadar özel bir Google projesinde saklanır. Sergey ikisini de görebilir. Gönderilen mektubun bir kopyası Gmail’de kalabilir. Bültene kaydolmazsın.',
  request:'Bana kod gönder',code:'6 haneli kod',change:'Adresi değiştir veya yeni kod iste',
  sent:'Gelen kutuna ve spam klasörüne bak. Kodu 15 dakika içinde gir. Gönderimi daha sonra iptal edebilmek için bu e-postayı sakla.',
  scheduled:'Mektubunun gönderileceği tarih: DATE. İptal etmek için kodun gönderildiği e-postadaki bağlantıyı kullan.',
  busy:'Bir saniye…',incorrect:'Kod eşleşmedi. Altı haneyi de kontrol et.',
  invalid:'E-posta adresini ve mektubunu kontrol et.',limited:'Tekrar denemeden önce en az 90 saniye bekle. Günlük sınıra ulaştıysan yarın tekrar dene.',
  expired:'Kodun süresi doldu. Yeni bir kod iste.',retry:'Onay alınamadı. Bağlantını kontrol edip tekrar dene.',
  calendarHelp:'İndirdiğin .ics dosyasını takvimine aktar. Dosyada mektubun da var.',
  question:'Gönderimi iptal edip mektubunu silmek istiyor musun? Bu işlemi geri alamazsın.',cancelled:'Gönderim iptal edildi. Mektubun silindi.',gone:'Bu bağlantı artık geçerli değil.'
 },
 it:{
  title:'Una lettera per te', cancelTitle:'La tua lettera', cancel:'Annulla l’invio ed elimina la lettera',
  intro:'Data di invio: DATE. Prima verifica il tuo indirizzo email.',
  privacyLabel:'Privacy.',privacyNote:'Il tuo indirizzo email e la lettera restano in un progetto Google privato fino all’invio o all’annullamento. Sergey può leggere entrambi. Una copia della lettera inviata può restare in Gmail. Non ti iscriviamo alla newsletter.',
  request:'Ricevi un codice', code:'Codice a 6 cifre', change:'Cambia indirizzo o richiedi un altro codice',
  sent:'Controlla la posta, anche la cartella spam. Inserisci il codice entro 15 minuti. Conserva l’email per poter annullare l’invio.',
  scheduled:'Invio programmato: DATE. Per annullarlo, usa il link nell’email con il codice.',
  busy:'Un momento…', incorrect:'Il codice non corrisponde. Controlla le sei cifre.',
  invalid:'Controlla l’indirizzo email e il testo della lettera.', limited:'Attendi almeno 90 secondi prima di riprovare. Se hai raggiunto il limite giornaliero, riprova domani.',
  expired:'Il codice è scaduto. Richiedine un altro.', retry:'Non abbiamo ricevuto conferma. Controlla la connessione e riprova.',
  calendarHelp:'Importa nel calendario il file .ics che hai scaricato. Contiene il testo della tua lettera.',
  question:'Vuoi annullare l’invio ed eliminare la lettera? Non potrai recuperarla.',cancelled:'Invio annullato. La lettera è stata eliminata.',gone:'Questo link non è più attivo.'
 },
 es:{
  title:'Una carta para ti', cancelTitle:'Tu carta', cancel:'Cancelar el envío y eliminar la carta',
  intro:'Fecha de envío: DATE. Primero verifica tu correo.',
  privacyLabel:'Privacidad.',privacyNote:'Tu correo y tu carta se guardan en un proyecto privado de Google hasta el envío o la cancelación. Sergey tiene acceso a ambos. Puede quedar una copia de la carta enviada en Gmail. No te suscribimos al boletín.',
  request:'Recibir un código', code:'Código de 6 dígitos', change:'Cambiar el correo o pedir otro código',
  sent:'Revisa tu bandeja de entrada y la carpeta de spam. Introduce el código en los próximos 15 minutos. Guarda el correo por si quieres cancelar el envío.',
  scheduled:'Envío programado para el DATE. Puedes cancelarlo con el enlace del correo que contiene el código.',
  busy:'Un momento…', incorrect:'El código no coincide. Revisa los seis dígitos.',
  invalid:'Revisa tu dirección de correo y el texto de la carta.', limited:'Espera al menos 90 segundos antes de volver a intentarlo. Si se alcanzó el límite diario, inténtalo mañana.',
  expired:'El código ha caducado. Pide otro.', retry:'No recibimos la confirmación. Comprueba tu conexión y vuelve a intentarlo.',
  calendarHelp:'Importa el archivo .ics que descargaste a tu calendario. Incluye el texto de tu carta.',
  question:'¿Quieres cancelar el envío y eliminar la carta? No podrás recuperarla.',cancelled:'Se canceló el envío y se eliminó la carta.',gone:'Este enlace ya no está activo.'
 },
 en:{
  title:'A letter to yourself', cancelTitle:'Your letter', cancel:'Cancel delivery and delete',
  intro:'Delivery: DATE. Verify your address first.',
  privacyLabel:'Privacy.',privacyNote:'Your email and letter are stored in a private Google project until delivery or cancellation. Sergey can read both. A sent copy may remain in Gmail. This won’t subscribe you to updates.',
  request:'Email me a code', code:'6-digit code', change:'Change email or resend',
  sent:'Check your email, including spam. Enter the code within 15 minutes. Keep the email to cancel later.',
  scheduled:'Scheduled for DATE. To cancel, use the link in your confirmation email.',
  busy:'One moment…', incorrect:'That code didn’t match. Check the six digits.',
  invalid:'Check your email address and message.', limited:'Please wait at least 90 seconds before trying again. If the daily limit is reached, try tomorrow.',
  expired:'The code has expired. Request another one.', retry:'No confirmation received. Check your connection and try again.',
  calendarHelp:'Import the downloaded .ics file into your calendar. It contains your note.',
  question:'Delete this letter and stop delivery? This cannot be undone.',cancelled:'Cancelled. Your letter has been deleted.',gone:'This link is no longer active.'
 },
 ru:{
  title:'Письмо себе', cancelTitle:'Твоё письмо', cancel:'Отменить отправку и удалить',
  intro:'Дата отправки — DATE. Сначала подтверди адрес.',
  privacyLabel:'Приватность.',privacyNote:'До отправки или отмены твой email и письмо хранятся в закрытом проекте Google. У Сергея есть доступ к ним. В Gmail может остаться копия отправленного письма. Подписки на рассылку не будет.',
  request:'Получить код', code:'Код из 6 цифр', change:'Сменить адрес или повторить',
  sent:'Проверь почту и папку «Спам». Введи код в течение 15 минут. Сохрани письмо со ссылкой для отмены.',
  scheduled:'Отправка запланирована на DATE. Отменить её можно по ссылке в письме с кодом.',
  busy:'Секунду…', incorrect:'Код не подошёл. Проверь все шесть цифр.',
  invalid:'Проверь адрес и текст письма.',limited:'Подожди хотя бы 90 секунд перед повторным запросом. Если дневной лимит исчерпан, попробуй завтра.',
  expired:'Код больше не действует. Запроси новый.',retry:'Подтверждение не получено. Проверь подключение и повтори попытку.',
  calendarHelp:'Добавь скачанный файл .ics в календарь. Внутри — твой текст.',
  question:'Удалить письмо и отменить отправку? Восстановить письмо не получится.',cancelled:'Отправка отменена, письмо удалено.',gone:'Эта ссылка больше не действует.'
 },
 be:{
  title:'Ліст сабе', cancelTitle:'Твой ліст', cancel:'Скасаваць адпраўку і выдаліць',
  intro:'Дата адпраўкі — DATE. Спачатку пацвердзі адрас.',
  privacyLabel:'Прыватнасць.',privacyNote:'Да адпраўкі або скасавання твой адрас і ліст захоўваюцца ў закрытым праекце Google. Сяргей мае да іх доступ. Копія дасланага ліста можа застацца ў Gmail. Падпіскі на рассылку не будзе.',
  request:'Атрымаць код', code:'Код з 6 лічбаў', change:'Змяніць адрас ці паўтарыць',
  sent:'Правер пошту і папку «Спам». Увядзі код цягам 15 хвілін. Захавай ліст са спасылкай для скасавання.',
  scheduled:'Адпраўка запланаваная на DATE. Скасаваць яе можна па спасылцы ў лісце з кодам.',
  busy:'Хвілінку…', incorrect:'Код не падышоў. Правер усе шэсць лічбаў.',
  invalid:'Правер адрас і тэкст ліста.',limited:'Пачакай хаця б 90 секунд перад паўторным запытам. Калі дзённы ліміт вычарпаны, паспрабуй заўтра.',
  expired:'Код больш не дзейнічае. Запытай новы.',retry:'Пацвярджэнне не атрымана. Правер злучэнне і паспрабуй яшчэ раз.',
  calendarHelp:'Дадай спампаваны файл .ics у каляндар. У ім ёсць твой тэкст.',
  question:'Выдаліць ліст і скасаваць адпраўку? Аднавіць ліст не атрымаецца.',cancelled:'Адпраўка скасаваная, ліст выдалены.',gone:'Гэтая спасылка больш не дзейнічае.'
 }
};
const letterService='https://script.google.com/macros/s/AKfycbxvHe8mHk2ZGREox37vH_A_VesOGiQpzEtoDJ71EwodlhD_ncJlLmEERBJwhQSkXtiH/exec';
async function postLetter(fields){
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),25000);
 try{
  const response=await fetch(letterService,{
   method:'POST',body:new URLSearchParams(fields),credentials:'omit',
   referrerPolicy:'no-referrer',signal:abort.signal
  });
  if(response.ok)return await response.json();
 }catch{/* Never show, log or persist a request body on failure. */}
 finally{clearTimeout(timer)}
 return {status:'retry'};
}
function setupLetters(){
 const form=$('letter'), address=$('address'), code=$('verify'), note=$('message');
 // No cancellation secrets in query parameters, requests to the site or subsequent links.
 const fragment=location.hash;
 const cancelLink=fragment.startsWith('#cancel=');
 const match=/^#cancel=([a-f0-9]{32})\.([a-f0-9]{32})$/.exec(fragment);
 const direct=cancelLink||fragment==='#letter';
 if(cancelLink)history.replaceState(null,'',location.pathname+location.search);
 let mode=cancelLink?'cancel':'request',result=cancelLink?(match?'question':'gone'):'';
 let busy=false,id='',due=0,entry=direct,years=1,submitted='',letterLang='';
 const intervals=[1,5,10],fields=[$('intent'),$('promise'),note];
 // A trip to webmail can freeze the page in the back/forward cache. Browsers
 // may clear autocomplete=off fields. Keep only a temporary, in-memory copy
 // with the existing challenge, never the verification code or a disk draft.
 let frozen=null;
 window.addEventListener('pagehide',event=>{
  frozen=event.persisted&&mode!=='cancel'?{values:fields.map(f=>f.value),email:address.value}:null;
  form.reset();
 });
 window.addEventListener('pageshow',event=>{
  const draft=frozen;
  frozen=null;
  if(!event.persisted||!draft)return;
  fields.forEach((field,i)=>field.value=draft.values[i]);
  address.value=submitted?'':draft.email;
  code.value='';
  render();
 });
 const target=()=>due?new Date(due):future(years);
 function compose(){
  if(submitted)return submitted;
  // Keep the headings and character budget in the language of the code
  // request, even if the visitor switches the interface while checking mail.
  const f=window.BreathFutureWords[letterLang||lang];
  const [intent,promise,body]=fields.map(field=>field.value.trim());
  return [intent&&f.intent+': '+intent,promise&&f.promise+': '+promise,body].filter(Boolean).join('\n\n');
 }
 function unsent(){return ['request','confirm'].includes(mode)&&!!compose().trim()}
 function warnBeforeLeaving(event){
  if(!unsent())return;
  event.preventDefault();
  event.returnValue=true;
 }
 function updateCount(){
  const size=compose().length,f=window.BreathFutureWords[lang];
  // Protect a draft on browser Back, reload or close without storing it.
  if(size&&['request','confirm'].includes(mode))window.addEventListener('beforeunload',warnBeforeLeaving);
  else window.removeEventListener?.('beforeunload',warnBeforeLeaving);
  text('letterCount',size+' / 650');
  text('letterHint',size>650?f.tooLong:f.missing);
  $('letterCount').setAttribute('data-over',String(size>650));
  for(const field of fields)field.setCustomValidity('');
 }
 function read(){
  const body=compose(),f=window.BreathFutureWords[lang];
  if(body&&body.length<=650)return body;
  const field=fields.find(field=>field.value.trim())||fields[0];
  field.setCustomValidity(body?f.tooLong:f.missing);
  field.reportValidity();
  return '';
 }
 for(const field of fields)field.oninput=()=>{
  updateCount();$('mailHelp').hidden=true;
 };
 intervals.forEach(n=>$('years'+n).onclick=()=>{
  if(busy||mode!=='request'||years===n)return;
  years=n;due=0;result='';$('mailHelp').hidden=true;render();
 });
 function render(){
  const w=letterWords[lang], checking=mode==='confirm', done=mode==='scheduled', cancelling=mode==='cancel';
  const f=window.BreathFutureWords[lang],locked=done||mode==='mismatch';
  const day=target();
  const date=lang==='be'?day.toLocaleDateString('en-GB').replaceAll('/','.'):
   day.toLocaleDateString(lang,{year:'numeric',month:'long',day:'numeric'});
  const info=key=>(w[key]||w.retry).replace('DATE',date.replace(/\.$/,''));
  text('futureLabel',f.open);
  $('futureLink').title=f.open;
  if(entry){
   text('total',w.brand||'A New Breath');
   text('closing',cancelling?w.cancelTitle:f.open);
   text('again',f.back);
  }
  $('farewell').hidden=entry;
  $('again').disabled=busy;
  $('withdraw').hidden=!cancelling;
  form.hidden=cancelling;
  if(cancelling){
   text('cancelInfo',info(busy?'busy':result));
   text('cancelLetter',busy?w.busy:w.cancel);
   $('cancelLetter').hidden=['cancelled','gone'].includes(result);
   $('cancelLetter').disabled=busy;
   return;
  }
  text('intentLabel',f.intent);text('promiseLabel',f.promise);text('prompt',f.letter);
  fields[0].placeholder=f.intentHint;fields[1].placeholder=f.promiseHint;note.placeholder=f.hint;
  fields.forEach(field=>field.readOnly=busy||locked);
  updateCount();
  text('when',f.when);
  intervals.forEach((n,i)=>{
   const button=$('years'+n);
   text('years'+n,f.periods[i]);
   button.setAttribute('aria-pressed',String(years===n));
   button.disabled=busy||checking||locked;
  });
  text('readDate',f.due+' · '+date);
  text('calendarPrivacy',f.privacy);text('reminder',f.remind);
  $('routing').hidden=locked;
  address.readOnly=busy||checking;
  address.disabled=locked;
  code.hidden=code.disabled=!checking;
  code.readOnly=busy;
  code.placeholder=w.code;
  code.setAttribute('aria-label',w.code);
  $('schedule').disabled=busy||locked;
  $('schedule').hidden=locked;
  $('changeAddress').hidden=!checking;
  $('changeAddress').disabled=busy;
  text('changeAddress',w.change);
  text('explain',info(checking?'sent':'intro'));
  text('privacyLabel',w.privacyLabel);text('privacyNote',w.privacyNote);
  text('schedule',busy?w.busy:checking?f.send.replace('DATE',date):w.request);
  text('letterResult',result==='mismatch'?f.mismatch:result?info(result):'');
  $('letterResult').hidden=!result;
 }
 function reset(){
  id='';due=0;submitted='';letterLang='';mode='request';result='';code.value='';
 }
 $('changeAddress').onclick=()=>{
  if(busy)return;
  reset();render();address.focus();
 };
 $('cancelLetter').onclick=async()=>{
  if(!match||busy||mode!=='cancel'||['cancelled','gone'].includes(result))return;
  busy=true;render();
  const reply=await postLetter({action:'cancel',id:match[1],token:match[2]});
  result=['cancelled','gone'].includes(reply?.status)?reply.status:'retry';
  busy=false;render();
 };

 form.onsubmit=async event=>{
  event.preventDefault();
  if(busy||!['request','confirm'].includes(mode))return;
  const body=read();
  if(!body||!form.reportValidity())return;
  const checking=mode==='confirm';
  if(!checking){
   id=crypto.randomUUID().replaceAll('-','');
   address.value=address.value.trim();
   letterLang=lang;
   due=future(years).getTime();
  }
  const payload=checking?{action:mode,id,years,due,note:body,code:code.value}:
   {action:mode,id,years,email:address.value,lang};
  busy=true;result='';render();
  const reply=await postLetter(payload);
  busy=false;
  if(!checking&&reply?.status==='code'){
   mode='confirm';
  }else if(checking&&reply?.status==='scheduled'){
   mode=result=reply.due===due?'scheduled':'mismatch';
   submitted=body;code.value='';address.value='';id='';
  }else if(checking&&reply?.status==='expired'){
   reset();result='expired';
  }else{
   result=['limited','invalid','incorrect'].includes(reply?.status)?reply.status:'retry';
   // A lost response can still mean the code was sent. Keep this id usable.
   if(!checking&&result==='retry')mode='confirm';
   if(result==='incorrect')code.value='';
  }
  if(mode==='request')letterLang='';
  render();
  if(mode==='confirm')code.focus();
  else if(mode==='scheduled'||mode==='mismatch')$('letterResult').scrollIntoView({block:'nearest'});
 };
 function clear(){
  if(location.hash==='#letter')history.replaceState(null,'',location.pathname+location.search);
  entry=false;years=1;reset();form.reset();updateCount();
  $('mailHelp').hidden=true;
 }
 return {direct,render,clear,compose,read,target,
  get standalone(){return entry&&mode!=='cancel'},
  unsent,
  open(){entry=true}};
}
