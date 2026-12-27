// Each practice is a title, an invitation before the timer and one question afterwards.
// Keep course IDs and lesson order stable: progress is local and keyed by course and day.
window.BreathJourneys = (() => {
 const lesson = (minutes, track, copy) => ({minutes, track, copy});
 const shore = lesson(1, 1, {
  en: ['At the water’s edge', 'Settle your feet. Feel the ground beneath them for three breaths.', 'What holds me up today?'],
  ru: ['У кромки воды', 'Поставь стопы на пол. Сделай три спокойных вдоха, ощущая опору.', 'Что поддерживает меня сегодня?'],
  be: ['На беразе', 'Пастаў ступні на падлогу. Зрабі тры ўдыхі, адчуваючы апору.', 'Што падтрымлівае мяне сёння?'],
  uk: ['Край води', 'Постав стопи на підлогу. Зроби три вдихи, відчуваючи опору.', 'Що підтримує мене сьогодні?'],
  it: ['Sulla riva', 'Appoggia i piedi a terra. Per tre respiri senti il suolo che ti sostiene.', 'Cosa mi sostiene oggi?'],
  tr: ['Su kıyısında', 'Ayaklarını yere koy. Üç nefes boyunca altındaki zemini hisset.', 'Bugün bana ne destek oluyor?'],
  es: ['A la orilla', 'Apoya los pies en el suelo. Siente ese apoyo durante tres respiraciones.', '¿Qué me sostiene hoy?'],
  pl: ['Nad samą wodą', 'Oprzyj stopy o ziemię. Przez trzy oddechy poczuj, jak ziemia cię podtrzymuje.', 'Co daje mi dziś oparcie?'],
  ro: ['La marginea apei', 'Așază tălpile pe pământ. Respiră de trei ori, simțind pământul sub tălpi.', 'Ce îmi dă sprijin astăzi?'],
  lt: ['Prie pat vandens', 'Atremk pėdas į žemę. Tris kartus ramiai įkvėpk ir pajusk atramą po kojomis.', 'Kas mane šiandien palaiko?'],
  lv: ['Pašā ūdens malā', 'Atbalsti pēdas pret grīdu. Trīs reizes mierīgi ieelpo un sajūti pamatu zem kājām.', 'Kas man šodien ir par balstu?'],
  et: ['Vee ääres', 'Toeta jalad maha. Hinga kolm korda rahulikult ja tunneta maad jalge all.', 'Mis mind täna toetab?']
 });
 const air = lesson(3, 2, {
  en: ['The first breath', 'Notice where the air feels cool as it enters and warm as it leaves.', 'Where do I feel my breath most clearly?'],
  ru: ['Первый вдох', 'Заметь, где чувствуется прохлада на вдохе и тепло на выдохе.', 'Где я яснее всего ощущаю дыхание?'],
  be: ['Першы ўдых', 'Адчуй, дзе на ўдыху прахалодна, а на выдыху цёпла.', 'Дзе я найлепш адчуваю дыханне?'],
  uk: ['Перший вдих', 'Відчуй, де на вдиху прохолодно, а на видиху тепло.', 'Де я найвиразніше відчуваю дихання?'],
  it: ['Il primo respiro', 'Senti dove l’aria è fresca quando entra e calda quando esce.', 'Dove sento meglio il respiro?'],
  tr: ['İlk nefes', 'Havanın girerken serinliğini, çıkarken sıcaklığını nerede hissettiğine dikkat et.', 'Nefesimi en net nerede hissediyorum?'],
  es: ['El primer aliento', 'Nota dónde sientes el aire fresco al entrar y tibio al salir.', '¿Dónde siento con más claridad la respiración?'],
  pl: ['Pierwszy oddech', 'Zauważ, gdzie czujesz chłód powietrza przy wdechu i jego ciepło przy wydechu.', 'Gdzie najwyraźniej czuję swój oddech?'],
  ro: ['Prima respirație', 'Observă unde simți răcoarea aerului când inspiri și căldura lui când expiri.', 'Unde îmi simt cel mai bine respirația?'],
  lt: ['Pirmas įkvėpimas', 'Pastebėk, kur jauti įkvepiamo oro vėsą ir iškvepiamo oro šilumą.', 'Kur aiškiausiai jaučiu savo kvėpavimą?'],
  lv: ['Pirmā ieelpa', 'Ievēro, kur jūti gaisa vēsumu ieelpā un siltumu izelpā.', 'Kur es visskaidrāk jūtu savu elpu?'],
  et: ['Esimene hingetõmme', 'Märka, kus tunned sisse hingates õhu jahedust ja välja hingates selle soojust.', 'Kus tunnen oma hingamist kõige selgemini?']
 });
 const birds = lesson(3, 4, {
  en: ['Near and far', 'Listen for the farthest sound you can hear. Come back to the nearest.', 'What do I usually miss?'],
  ru: ['Близко и далеко', 'Прислушайся к самому далёкому звуку. Вернись к самому близкому.', 'Что я обычно не замечаю?'],
  be: ['Блізка і далёка', 'Прыслухайся да самага далёкага гуку. Вярніся да найбліжэйшага.', 'Чаго я звычайна не заўважаю?'],
  uk: ['Близько й далеко', 'Прислухайся до найдальшого звуку. Повернися до найближчого.', 'Чого я зазвичай не помічаю?'],
  it: ['Vicino e lontano', 'Ascolta il suono più lontano che riesci a sentire. Torna al più vicino.', 'Cosa mi sfugge di solito?'],
  tr: ['Yakın ve uzak', 'Duyabildiğin en uzak sese kulak ver. Sonra en yakındaki sese dön.', 'Genelde neyi gözden kaçırıyorum?'],
  es: ['Cerca y lejos', 'Escucha el sonido más lejano que alcances a oír. Vuelve al más cercano.', '¿Qué suelo pasar por alto?'],
  pl: ['Blisko i daleko', 'Wsłuchaj się w najdalszy dźwięk, jaki do ciebie dociera. Potem wróć do tego najbliższego.', 'Co zwykle umyka mojej uwadze?'],
  ro: ['Aproape și departe', 'Ascultă cel mai îndepărtat sunet pe care îl poți auzi. Întoarce-te apoi la cel mai apropiat.', 'Ce îmi scapă de obicei?'],
  lt: ['Arti ir toli', 'Įsiklausyk į tolimiausią garsą, kurį gali išgirsti. Tada grįžk prie artimiausio.', 'Ko paprastai nepastebiu?'],
  lv: ['Tuvu un tālu', 'Ieklausies tālākajā skaņā, ko vari sadzirdēt. Tad atgriezies pie tuvākās.', 'Ko es parasti nepamanu?'],
  et: ['Lähedal ja kaugel', 'Kuulata kõige kaugemat heli, mida kuuled. Siis pöördu tagasi kõige lähema juurde.', 'Mis jääb mul tavaliselt märkamata?']
 });
 const dome = lesson(5, 6, {
  en: ['Inside the dome', 'Picture the warm light under the dome. Find a place to sit in it.', 'Where can I be myself?'],
  ru: ['Под куполом', 'Представь тёплый свет под куполом. Найди в этом свете место для себя.', 'Где я могу быть собой?'],
  be: ['Пад купалам', 'Уяві цёплае святло пад купалам. Знайдзі ў гэтым святле месца для сябе.', 'Дзе я магу быць сабой?'],
  uk: ['Під куполом', 'Уяви тепле світло під куполом. Знайди в цьому світлі місце для себе.', 'Де я можу бути собою?'],
  it: ['Sotto la cupola', 'Immagina la luce calda sotto la cupola. Scegli un angolo in cui sederti.', 'Dove mi sento a mio agio?'],
  tr: ['Kubbenin altında', 'Kubbenin altındaki sıcak ışığı hayal et. Kendine orada oturacak bir yer bul.', 'Nerede kendim olabiliyorum?'],
  es: ['Bajo la cúpula', 'Imagina la luz cálida bajo la cúpula. Elige un rincón para sentarte.', '¿Dónde puedo ser yo?'],
  pl: ['Pod kopułą', 'Wyobraź sobie ciepłe światło pod kopułą. Znajdź w tym świetle miejsce, gdzie możesz usiąść.', 'Gdzie mogę być sobą?'],
  ro: ['Sub cupolă', 'Imaginează-ți lumina caldă de sub cupolă. Găsește un loc în lumină unde să te așezi.', 'Unde pot fi eu, așa cum sunt?'],
  lt: ['Po kupolu', 'Įsivaizduok šiltą šviesą po kupolu. Rask toje šviesoje vietą atsisėsti.', 'Kur galiu būti savimi?'],
  lv: ['Zem kupola', 'Iztēlojies silto gaismu zem kupola. Atrodi šajā gaismā vietu, kur apsēsties.', 'Kur es varu būt es?'],
  et: ['Kupli all', 'Kujutle sooja valgust kupli all. Leia selles valguses endale istekoht.', 'Kus saan olla mina ise?']
 });
 const snow = lesson(5, 0, {
  en: ['Snow on the lake', 'Let each thought land like a snowflake on water. Watch what happens next.', 'Which thought keeps coming back?'],
  ru: ['Снег над озером', 'Представь, как каждая мысль падает снежинкой на воду. Понаблюдай, что будет дальше.', 'Какая мысль возвращается?'],
  be: ['Снег над возерам', 'Уяві, як кожная думка падае сняжынкай на ваду. Паназірай, што будзе далей.', 'Якая думка вяртаецца?'],
  uk: ['Сніг над озером', 'Уяви, як кожна думка падає сніжинкою на воду. Поспостерігай, що буде далі.', 'Яка думка повертається?'],
  it: ['Neve sul lago', 'Lascia che ogni pensiero si posi come un fiocco di neve sull’acqua. Osserva cosa accade.', 'Quale pensiero continua a tornare?'],
  tr: ['Gölde kar', 'Her düşünce bir kar tanesi gibi suya konsun. Sonra ne olduğunu izle.', 'Hangi düşünce tekrar tekrar geliyor?'],
  es: ['Nieve en el lago', 'Deja que cada pensamiento caiga como un copo de nieve sobre el agua. Observa qué pasa.', '¿Qué pensamiento vuelve una y otra vez?'],
  pl: ['Śnieg nad jeziorem', 'Pozwól każdej myśli opaść na wodę jak płatek śniegu. Obserwuj, co się dzieje dalej.', 'Która myśl wciąż powraca?'],
  ro: ['Ninsoare peste lac', 'Lasă fiecare gând să cadă pe apă ca un fulg de nea. Privește ce se întâmplă mai departe.', 'Ce gând revine mereu?'],
  lt: ['Sniegas virš ežero', 'Tegul kiekviena mintis lyg snaigė nusileidžia ant vandens. Stebėk, kas bus toliau.', 'Kuri mintis vis sugrįžta?'],
  lv: ['Sniegs pār ezeru', 'Ļauj katrai domai kā sniegpārslai nolaisties uz ūdens. Pavēro, kas notiek tālāk.', 'Kura doma atkal un atkal atgriežas?'],
  et: ['Lumi järve kohal', 'Lase igal mõttel lumehelbena vette langeda. Vaata, mis edasi saab.', 'Milline mõte tuleb ikka ja jälle tagasi?']
 });
 const word = lesson(3, 3, {
  en: ['One word', 'Choose a word for how you want to feel. Whisper it once, then listen.', 'What word will I carry today?'],
  ru: ['Одно слово', 'Назови одним словом то, что хочется почувствовать. Прошепчи его и прислушайся.', 'Какое слово я возьму с собой сегодня?'],
  be: ['Адно слова', 'Назаві адным словам тое, што хочацца адчуць. Прашапчы яго і прыслухайся.', 'Якое слова я вазьму з сабой сёння?'],
  uk: ['Одне слово', 'Назви одним словом те, що хочеться відчути. Прошепочи його й прислухайся.', 'Яке слово я візьму із собою сьогодні?'],
  it: ['Una parola', 'Scegli una parola che esprima come vuoi sentirti. Sussurrala una volta, poi ascolta.', 'Quale parola porterò con me oggi?'],
  tr: ['Tek kelime', 'Nasıl hissetmek istediğini anlatan bir kelime seç. Bir kez fısılda ve dinle.', 'Bugün hangi kelime bana eşlik edecek?'],
  es: ['Una palabra', 'Elige una palabra que exprese cómo quieres sentirte. Susúrrala una vez y escucha.', '¿Qué palabra me acompañará hoy?'],
  pl: ['Jedno słowo', 'Wybierz jedno słowo na to, co chcesz poczuć. Wyszeptaj je raz i nasłuchuj.', 'Jakie słowo zabiorę dziś ze sobą?'],
  ro: ['Un singur cuvânt', 'Alege un cuvânt pentru felul în care vrei să te simți. Șoptește-l o dată, apoi ascultă.', 'Ce cuvânt iau cu mine astăzi?'],
  lt: ['Vienas žodis', 'Vienu žodžiu nusakyk, kaip norėtum jaustis. Pašnibždėk jį ir įsiklausyk.', 'Kokį žodį šiandien pasiimsiu su savimi?'],
  lv: ['Viens vārds', 'Izvēlies vienu vārdu, kas izsaka, kā gribi justies. Pačuksti to un ieklausies.', 'Kurš vārds šodien būs man līdzās?'],
  et: ['Üks sõna', 'Vali üks sõna, mis väljendab seda, kuidas tahaksid end tunda. Sosista seda korra ja jää kuulatama.', 'Millise sõna täna endaga kaasa võtan?']
 });
 const paper = lesson(5, 1, {
  en: ['A blank page', 'Imagine a notebook on your knees. Slowly trace one wish on the page with a finger.', 'What do I really want?'],
  ru: ['Чистый лист', 'Представь тетрадь на коленях. Медленно выведи пальцем на бумаге одно желание.', 'Чего я на самом деле хочу?'],
  be: ['Чысты аркуш', 'Уяві сшытак на каленях. Павольна выведзі пальцам на паперы адно жаданне.', 'Чаго я насамрэч хачу?'],
  uk: ['Чистий аркуш', 'Уяви зошит на колінах. Повільно виведи пальцем на папері одне бажання.', 'Чого я насправді хочу?'],
  it: ['Una pagina bianca', 'Immagina un quaderno sulle ginocchia. Scrivi piano un desiderio con un dito.', 'Che cosa desidero davvero?'],
  tr: ['Boş bir sayfa', 'Dizlerinde bir defter hayal et. Parmağınla sayfaya yavaşça bir dilek yaz.', 'Gerçekten ne istiyorum?'],
  es: ['Una página en blanco', 'Imagina un cuaderno en el regazo. Escribe despacio un deseo con el dedo.', '¿Qué deseo de verdad?'],
  pl: ['Czysta kartka', 'Wyobraź sobie zeszyt na kolanach. Powoli wypisz palcem na kartce jedno życzenie.', 'Czego tak naprawdę pragnę?'],
  ro: ['O pagină albă', 'Imaginează-ți un caiet pe genunchi. Scrie încet cu degetul pe pagină o singură dorință.', 'Ce îmi doresc cu adevărat?'],
  lt: ['Tuščias lapas', 'Įsivaizduok, kad ant kelių guli atverstas sąsiuvinis. Pirštu lėtai užrašyk lape vieną norą.', 'Ko iš tiesų noriu?'],
  lv: ['Balta lapa', 'Iztēlojies, ka tev klēpī ir atvērta burtnīca. Ar pirkstu lēnām uzraksti uz lapas vienu vēlēšanos.', 'Ko es patiesībā vēlos?'],
  et: ['Tühi lehekülg', 'Kujutle, et sul on süles avatud märkmik. Kirjuta sõrmega aeglaselt lehele üks soov.', 'Mida ma tegelikult tahan?']
 });
 const bag = lesson(5, 2, {
  en: ['The heavy bag', 'Picture setting a heavy bag down on the shore. Let your shoulders follow.', 'What can I put down for now?'],
  ru: ['Тяжёлая сумка', 'Представь, как ставишь тяжёлую сумку на берег. Позволь плечам опуститься.', 'Что я могу пока отложить?'],
  be: ['Цяжкая торба', 'Уяві, як ставіш цяжкую торбу на бераг. Дазволь плячам апусціцца.', 'Што я магу пакуль адкласці?'],
  uk: ['Важка сумка', 'Уяви, як ставиш важку сумку на берег. Дозволь плечам опуститися.', 'Що я можу поки що відкласти?'],
  it: ['La borsa pesante', 'Immagina di posare una borsa pesante sulla riva. Lascia scendere le spalle.', 'Quale peso posso lasciare qui per ora?'],
  tr: ['Ağır çanta', 'Ağır bir çantayı kıyıya bıraktığını hayal et. Omuzlarını serbest bırak.', 'Şimdilik neyi bırakabilirim?'],
  es: ['La maleta', 'Imagina que dejas una maleta pesada en la orilla. Deja que bajen los hombros.', '¿Qué peso puedo dejar aquí por ahora?'],
  pl: ['Ciężka torba', 'Wyobraź sobie, że stawiasz na brzegu ciężką torbę. Pozwól ramionom opaść.', 'Co mogę na razie odłożyć?'],
  ro: ['Geanta grea', 'Imaginează-ți că lași o geantă grea jos, pe mal. Lasă și umerii să coboare.', 'Ce pot lăsa deoparte pentru moment?'],
  lt: ['Sunkus krepšys', 'Įsivaizduok, kad ant kranto padedi sunkų krepšį. Leisk pečiams nusileisti.', 'Kokią naštą kol kas galiu palikti čia?'],
  lv: ['Smagā soma', 'Iztēlojies, ka ezera krastā noliec zemē smagu somu. Ļauj pleciem noslīdēt lejup.', 'Ko es pagaidām varu nolikt malā?'],
  et: ['Raske kott', 'Kujutle, et paned kaldal raske koti maha. Lase ka õlgadel vajuda.', 'Millise koorma võin praegu maha panna?']
 });
 const hands = lesson(1, 0, {
  en: ['Open hands', 'Uncurl your fingers one by one. Rest your palms facing up.', 'What am I ready to receive?'],
  ru: ['Открытые ладони', 'Разожми пальцы один за другим. Положи руки ладонями вверх.', 'Что мне хочется принять?'],
  be: ['Адкрытыя далоні', 'Разагні пальцы адзін за адным. Пакладзі рукі далонямі ўверх.', 'Што мне хочацца прыняць?'],
  uk: ['Відкриті долоні', 'Розігни пальці один за одним. Поклади руки долонями догори.', 'Що мені хочеться прийняти?'],
  it: ['Mani aperte', 'Distendi le dita una alla volta. Appoggia le mani con i palmi verso l’alto.', 'Cosa posso accogliere?'],
  tr: ['Açık avuçlar', 'Parmaklarını tek tek aç. Ellerini avuçların yukarı bakacak şekilde dinlendir.', 'Neyi kabul etmeye hazırım?'],
  es: ['Manos abiertas', 'Estira los dedos uno a uno. Descansa con las palmas hacia arriba.', '¿Qué puedo recibir?'],
  pl: ['Otwarte dłonie', 'Rozprostuj palce, jeden po drugim. Ułóż dłonie wnętrzem do góry.', 'Co chcę teraz przyjąć?'],
  ro: ['Palmele deschise', 'Îndreaptă degetele unul câte unul. Lasă mâinile să se odihnească cu palmele în sus.', 'Ce pot primi acum cu brațele deschise?'],
  lt: ['Atviri delnai', 'Po vieną ištiesk pirštus. Padėk rankas delnais į viršų.', 'Ką norėčiau priimti?'],
  lv: ['Atvērtas plaukstas', 'Pa vienam iztaisno pirkstus. Noliec rokas ar plaukstām uz augšu.', 'Ko es gribētu pieņemt?'],
  et: ['Avatud peopesad', 'Siruta sõrmed ükshaaval välja. Lase kätel puhata, peopesad ülespoole.', 'Mida olen valmis vastu võtma?']
 });
 const boat = lesson(5, 1, {
  en: ['A white sail', 'Place one “I should” on the little boat. Watch the sail drift away.', 'Whose expectation was that?'],
  ru: ['Белый парус', 'Положи одно своё «надо» в лодку. Проследи, как удаляется парус.', 'Кто этого от меня ждал?'],
  be: ['Белы ветразь', 'Пакладзі адно сваё «трэба» ў лодку. Паназірай, як аддаляецца ветразь.', 'Хто гэтага ад мяне чакаў?'],
  uk: ['Біле вітрило', 'Поклади одне своє «треба» в човен. Простеж, як віддаляється вітрило.', 'Хто цього від мене чекав?'],
  it: ['Una vela bianca', 'Metti un «dovrei» sulla barca. Guarda la vela allontanarsi.', 'Chi se lo aspettava da me?'],
  tr: ['Beyaz yelken', 'Bir “yapmalıyım” düşüncesini tekneye bırak. Yelkenin uzaklaşmasını izle.', 'Bu kimin beklentisiydi?'],
  es: ['Una vela blanca', 'Deja un «debería» en la barca. Mira cómo se aleja la vela.', '¿Quién esperaba eso de mí?'],
  pl: ['Biały żagiel', 'Włóż do łódki jedno swoje „muszę”. Patrz, jak żagiel powoli się oddala.', 'Kto tego ode mnie oczekiwał?'],
  ro: ['O pânză albă', 'Pune în bărcuță un „trebuie” de-al tău. Privește cum se îndepărtează pânza albă.', 'Cine aștepta asta de la mine?'],
  lt: ['Balta burė', 'Įkelk į valtelę vieną savo „reikia“. Stebėk, kaip tolsta burė.', 'Kas to iš manęs tikėjosi?'],
  lv: ['Balta bura', 'Ieliec laiviņā vienu savu „man vajadzētu”. Vēro, kā bura attālinās.', 'Kurš to no manis gaidīja?'],
  et: ['Valge puri', 'Pane üks oma „ma peaksin“ väikesesse paati. Vaata, kuidas puri kaugeneb.', 'Kes seda minult ootas?']
 });
 const voice = lesson(5, 6, {
  en: ['A kinder voice', 'Think of a small mistake. Speak to yourself as you would to a dear friend.', 'Which words felt kind?'],
  ru: ['Голос друга', 'Вспомни небольшую оплошность. Поговори с собой, как с близким другом.', 'Какие слова меня согрели?'],
  be: ['Голас сябра', 'Успомні невялікую памылку. Пагавары з сабой, як з блізкім сябрам.', 'Якія словы мяне сагрэлі?'],
  uk: ['Голос друга', 'Згадай невелику помилку. Поговори із собою, як із близьким другом.', 'Які слова мене зігріли?'],
  it: ['Una voce gentile', 'Ricorda un piccolo errore. Parlati come parleresti a una persona cara.', 'Quali parole mi hanno fatto bene?'],
  tr: ['Bir dostun sesi', 'Küçük bir hatanı hatırla. Kendinle yakın bir dostunla konuşur gibi konuş.', 'Hangi sözler içimi ısıttı?'],
  es: ['Una voz amable', 'Recuerda un pequeño error. Háblate como le hablarías a alguien que quieres.', '¿Qué palabras me hicieron bien?'],
  pl: ['Życzliwy głos', 'Przypomnij sobie drobną pomyłkę. Powiedz do siebie to, co w takiej chwili mówisz bliskiej osobie.', 'Które słowa dodały mi otuchy?'],
  ro: ['O voce mai blândă', 'Adu-ți aminte de o mică greșeală. Vorbește-ți așa cum i-ai vorbi unui prieten drag.', 'Ce cuvinte mi-au adus alinare?'],
  lt: ['Švelnesnis balsas', 'Prisimink nedidelę klaidą. Pasikalbėk su savimi taip, kaip kalbėtum su artimu draugu.', 'Kurie žodžiai mane sušildė?'],
  lv: ['Maigāka balss', 'Atceries kādu nelielu kļūdu. Parunā ar sevi tā, kā tu runātu ar tuvu draugu.', 'Kuri vārdi mani sasildīja?'],
  et: ['Leebem hääl', 'Meenuta mõnd väikest eksimust. Räägi endaga nii, nagu räägiksid hea sõbraga.', 'Millised sõnad tegid südame soojaks?']
 });
 const door = lesson(5, 4, {
  en: ['The open door', 'Imagine opening the door of the dome. Take in the air before you step outside.', 'What would freedom look like today?'],
  ru: ['Открытая дверь', 'Представь, как открываешь дверь купола. Вдохни свежий воздух, прежде чем выйти.', 'В чём сегодня моя свобода?'],
  be: ['Адчыненыя дзверы', 'Уяві, як адчыняеш дзверы купала. Удыхні свежае паветра, перш чым выйсці.', 'У чым сёння мая свабода?'],
  uk: ['Відчинені двері', 'Уяви, як відчиняєш двері купола. Вдихни свіже повітря, перш ніж вийти.', 'У чому сьогодні моя свобода?'],
  it: ['La porta aperta', 'Immagina di aprire la porta della cupola. Respira l’aria fresca prima di uscire.', 'Che forma ha la libertà oggi?'],
  tr: ['Açık kapı', 'Kubbenin kapısını açtığını hayal et. Dışarı adım atmadan önce temiz havayı içine çek.', 'Bugün özgürlük benim için ne demek?'],
  es: ['La puerta abierta', 'Imagina que abres la puerta de la cúpula. Respira el aire fresco antes de salir.', '¿Cómo sería sentirme libre hoy?'],
  pl: ['Otwarte drzwi', 'Wyobraź sobie, że otwierasz drzwi kopuły. Zanim wyjdziesz, zaczerpnij świeżego powietrza.', 'Jak mogłaby dziś wyglądać moja wolność?'],
  ro: ['Ușa deschisă', 'Imaginează-ți că deschizi ușa cupolei. Inspiră aerul proaspăt înainte să ieși.', 'Cum ar arăta libertatea pentru mine astăzi?'],
  lt: ['Atviros durys', 'Įsivaizduok, kad atveri kupolo duris. Dar pabūk ant slenksčio ir įkvėpk gryno oro.', 'Kaip šiandien atrodytų laisvė?'],
  lv: ['Atvērtas durvis', 'Iztēlojies, ka atver kupola durvis. Pirms sper soli ārā, ieelpo svaigu gaisu.', 'Kā šodien izskatītos brīvība?'],
  et: ['Avatud uks', 'Kujutle, et avad kupli ukse. Enne kui välja astud, hinga sisse värsket õhku.', 'Milline võiks vabadus täna välja näha?']
 });
 const path = lesson(5, 5, {
  en: ['The path home', 'Picture the way home from the lake. Notice one thing you want to take with you.', 'What feels like home to me?'],
  ru: ['Дорога домой', 'Представь дорогу от озера домой. Заметь что-нибудь, что хочется взять с собой.', 'Что даёт мне ощущение дома?'],
  be: ['Дарога дадому', 'Уяві дарогу ад возера дадому. Заўваж нешта, што хочацца ўзяць з сабой.', 'Што дае мне адчуванне дому?'],
  uk: ['Дорога додому', 'Уяви дорогу від озера додому. Поміть щось, що хочеться взяти із собою.', 'Що дає мені відчуття дому?'],
  it: ['Verso casa', 'Immagina il sentiero dal lago a casa. Nota qualcosa che vorresti portare con te.', 'Cosa mi fa sentire a casa?'],
  tr: ['Eve giden yol', 'Gölden eve uzanan yolu hayal et. Yanına almak istediğin bir şeyi fark et.', 'Ne zaman kendimi evimde hissediyorum?'],
  es: ['Camino a casa', 'Imagina el camino del lago a casa. Fíjate en algo que quieras llevarte.', '¿Qué me hace sentir en casa?'],
  pl: ['Droga do domu', 'Wyobraź sobie drogę znad jeziora do domu. Zauważ jedną rzecz, którą chcesz zabrać ze sobą.', 'Co sprawia, że czuję się jak w domu?'],
  ro: ['Drumul spre casă', 'Imaginează-ți drumul de la lac până acasă. Zărești ceva ce ai vrea să iei cu tine?', 'Ce mă face să mă simt acasă?'],
  lt: ['Kelias namo', 'Įsivaizduok kelią nuo ežero namo. Pastebėk vieną dalyką, kurį norisi pasiimti su savimi.', 'Kas man suteikia namų jaukumą?'],
  lv: ['Mājupceļš', 'Iztēlojies ceļu no ezera uz mājām. Ievēro vienu lietu, ko vēlies paņemt līdzi.', 'Kas man rada māju sajūtu?'],
  et: ['Kodutee', 'Kujutle teed järve äärest koju. Märka üht asja, mida tahaksid kaasa võtta.', 'Mis tekitab minus kodutunde?']
 });
 const tide = lesson(10, 1, {
  en: ['Out to sea', 'Imagine the lake widening into the ocean. Soften your gaze at the horizon.', 'What seems possible now?'],
  ru: ['К океану', 'Представь, как озеро становится океаном. Позволь взгляду отдохнуть на горизонте.', 'Что теперь кажется возможным?'],
  be: ['Да акіяна', 'Уяві, як возера робіцца акіянам. Дай позірку адпачыць на даляглядзе.', 'Што цяпер здаецца магчымым?'],
  uk: ['До океану', 'Уяви, як озеро стає океаном. Дай погляду відпочити на обрії.', 'Що тепер здається можливим?'],
  it: ['Verso il mare', 'Immagina che il lago si allarghi fino a diventare oceano. Riposa lo sguardo sull’orizzonte.', 'Cosa mi sembra possibile ora?'],
  tr: ['Okyanusa doğru', 'Gölün genişleyip okyanusa dönüştüğünü hayal et. Bakışlarını ufukta dinlendir.', 'Şimdi neler mümkün görünüyor?'],
  es: ['Hacia el mar', 'Imagina que el lago se ensancha hasta ser océano. Descansa la mirada en el horizonte.', '¿Qué parece posible ahora?'],
  pl: ['Ku oceanowi', 'Wyobraź sobie, że jezioro rozlewa się szeroko i staje się oceanem. Pozwól spojrzeniu odpocząć na linii horyzontu.', 'Co teraz wydaje się możliwe?'],
  ro: ['Spre larg', 'Imaginează-ți că lacul se tot lărgește până devine ocean. Lasă-ți privirea să se odihnească la orizont.', 'Ce mi se pare posibil acum?'],
  lt: ['Vandenyno link', 'Įsivaizduok, kaip ežeras platėja ir virsta vandenynu. Leisk žvilgsniui pailsėti ties horizontu.', 'Kas dabar atrodo įmanoma?'],
  lv: ['Pretī okeānam', 'Iztēlojies, kā ezers plešas plašumā un kļūst par okeānu. Ļauj skatienam atpūsties pie apvāršņa.', 'Kas tagad šķiet iespējams?'],
  et: ['Ookeani poole', 'Kujutle, kuidas järv avardub ookeaniks. Lase pilgul silmapiiril puhata.', 'Mis tundub nüüd võimalik?']
 });
 const morning = lesson(3, 4, {
  en: ['Before breakfast', 'Rehearse the first minute of tomorrow. Give one breath to a small new ritual.', 'What can I do before breakfast?'],
  ru: ['До завтрака', 'Представь первую минуту завтрашнего дня. Посвяти один вдох новому маленькому ритуалу.', 'Что я могу сделать до завтрака?'],
  be: ['Да сняданку', 'Уяві першую хвіліну заўтрашняга дня. Прысвяці адзін удых новаму маленькаму рытуалу.', 'Што я магу зрабіць да сняданку?'],
  uk: ['До сніданку', 'Уяви першу хвилину завтрашнього дня. Присвяти один вдих новому маленькому ритуалу.', 'Що я можу зробити до сніданку?'],
  it: ['Prima di colazione', 'Immagina il primo minuto di domani. Dedica un respiro a un piccolo rito nuovo.', 'Cosa posso fare prima di colazione?'],
  tr: ['Kahvaltıdan önce', 'Yarının ilk dakikasını hayal et. Yeni, küçük bir alışkanlığa bir nefes ayır.', 'Kahvaltıdan önce ne yapabilirim?'],
  es: ['Antes de desayunar', 'Imagina el primer minuto de mañana. Dedica un respiro a un pequeño ritual nuevo.', '¿Qué puedo hacer antes de desayunar?'],
  pl: ['Przed śniadaniem', 'Wyobraź sobie pierwszą minutę jutrzejszego poranka. Poświęć jeden oddech na mały, nowy rytuał.', 'Co mogę zrobić przed śniadaniem?'],
  ro: ['Înainte de micul dejun', 'Imaginează-ți primul minut al zilei de mâine. Dedică o respirație unui mic ritual nou.', 'Ce pot face înainte de micul dejun?'],
  lt: ['Prieš pusryčius', 'Mintyse išgyvenk pirmą rytojaus minutę. Vieną įkvėpimą skirk mažam naujam ritualui.', 'Ką galiu nuveikti prieš pusryčius?'],
  lv: ['Pirms brokastīm', 'Iztēlojies rītdienas pirmo minūti. Velti vienu ieelpu nelielam jaunam rituālam.', 'Ko es varu paveikt pirms brokastīm?'],
  et: ['Enne hommikusööki', 'Mängi mõttes läbi homse päeva esimene minut. Pühenda üks hingetõmme uuele väikesele rituaalile.', 'Mida saan teha enne hommikusööki?']
 });
 const step = lesson(5, 1, {
  en: ['One small promise', 'Recall a wish. Picture the smallest step toward it, right down to the first movement.', 'What promise can I keep even on a hard day?'],
  ru: ['Одно обещание', 'Вспомни своё желание. Представь крошечный шаг к нему, вплоть до первого движения.', 'Какое обещание я сдержу даже в трудный день?'],
  be: ['Адно абяцанне', 'Успомні сваё жаданне. Уяві маленькі крок да яго, аж да першага руху.', 'Якое абяцанне я стрымаю нават у цяжкі дзень?'],
  uk: ['Одна обіцянка', 'Згадай своє бажання. Уяви крихітний крок до нього, аж до першого руху.', 'Якої обіцянки я дотримаюся навіть у важкий день?'],
  it: ['Una promessa', 'Ripensa a un desiderio. Immagina il passo più piccolo per avvicinarti, fino al primo gesto.', 'Quale promessa posso mantenere anche nei giorni difficili?'],
  tr: ['Küçük bir söz', 'Bir dileğini hatırla. Ona doğru atabileceğin en küçük adımı, ilk hareketine kadar hayal et.', 'Zor bir günde bile hangi sözü tutabilirim?'],
  es: ['Una promesa', 'Recuerda un deseo. Imagina el paso más pequeño para acercarte a él, hasta el primer gesto.', '¿Qué promesa puedo cumplir incluso en un día difícil?'],
  pl: ['Mała obietnica', 'Przypomnij sobie jedno marzenie. Wyobraź sobie najmniejszy krok w jego stronę, aż po pierwszy ruch.', 'Jakiej obietnicy mogę dotrzymać nawet w trudny dzień?'],
  ro: ['O mică promisiune', 'Adu-ți aminte de o dorință. Imaginează-ți cel mai mic pas spre ea, până la primul gest.', 'Ce promisiune îmi pot ține chiar și într-o zi grea?'],
  lt: ['Mažas pažadas', 'Prisimink vieną savo norą. Įsivaizduok mažiausią žingsnelį jo link, nuo pat pirmo judesio.', 'Kokį pažadą galiu ištesėti net ir sunkią dieną?'],
  lv: ['Mazs solījums', 'Atceries kādu savu vēlēšanos. Iztēlojies vismazāko soli tai pretī, sākot ar pašu pirmo kustību.', 'Kādu solījumu es varu turēt pat grūtā dienā?'],
  et: ['Üks väike lubadus', 'Meenuta üht oma soovi. Kujutle kõige väiksemat sammu selle poole, alates esimesest liigutusest.', 'Millist lubadust suudan pidada ka raskel päeval?']
 });
 const thanks = lesson(5, 6, {
  en: ['A hand to hold', 'Remember a small kindness. Silently thank the person who offered it.', 'Whose kindness can I pass on?'],
  ru: ['Рука помощи', 'Вспомни маленькое доброе дело. Мысленно поблагодари того, кто его сделал.', 'Чью доброту я могу передать дальше?'],
  be: ['Рука дапамогі', 'Успомні маленькую добрую справу. У думках падзякуй за яе чалавеку.', 'Чыю дабрыню я магу перадаць далей?'],
  uk: ['Рука допомоги', 'Згадай маленький добрий вчинок. Подумки подякуй людині за нього.', 'Чию доброту я можу передати далі?'],
  it: ['Una mano tesa', 'Ricorda un piccolo gesto gentile. Ringrazia in silenzio chi l’ha fatto.', 'Quale gentilezza posso offrire a mia volta?'],
  tr: ['Uzanan bir el', 'Küçük bir iyiliği hatırla. Bunu yapan kişiye içinden teşekkür et.', 'Hangi iyiliği bir başkasına yapabilirim?'],
  es: ['Una mano amiga', 'Recuerda un gesto amable. Dale las gracias en silencio a quien lo tuvo contigo.', '¿Qué gesto puedo tener ahora con otra persona?'],
  pl: ['Pomocna dłoń', 'Przypomnij sobie drobny gest życzliwości. Podziękuj w myślach osobie, która ci go okazała.', 'Czyją życzliwość mogę przekazać dalej?'],
  ro: ['O mână întinsă', 'Adu-ți aminte de un mic gest de bunătate. Mulțumește-i în gând celui care l-a făcut.', 'De la cine am primit un strop de bunătate pe care îl pot da mai departe?'],
  lt: ['Pagalbos ranka', 'Prisimink, kaip kas nors tau padarė gera. Mintyse padėkok tam žmogui.', 'Kieno gerumu galiu pasidalyti su kitais?'],
  lv: ['Palīdzīga roka', 'Atceries, kā kāds tev izdarīja ko labu. Domās pasaki šim cilvēkam paldies.', 'Kura cilvēka labestību es varu nodot tālāk?'],
  et: ['Abikäsi', 'Meenuta üht väikest heategu. Täna mõttes inimest, kes sulle head tegi.', 'Kelle headust saan edasi anda?']
 });
 const anotherLanguage = lesson(5, 3, {
  en: ['Finding my voice', 'Imagine saying something true in a language you are still learning. Let it sound imperfect.', 'What do I want someone to hear?'],
  ru: ['Мой голос', 'Представь, как говоришь о важном на языке, который ещё учишь. Пусть звучит несовершенно.', 'Что мне хочется сказать вслух?'],
  be: ['Мой голас', 'Уяві, як кажаш пра важнае на мове, якую яшчэ вучыш. Няхай гучыць недасканала.', 'Што мне хочацца сказаць уголас?'],
  uk: ['Мій голос', 'Уяви, як говориш про важливе мовою, яку ще вивчаєш. Нехай звучить недосконало.', 'Що мені хочеться сказати вголос?'],
  it: ['La mia voce', 'Immagina di dire qualcosa che senti in una lingua che stai imparando. Lascia spazio agli errori.', 'Cosa vorrei dire ad alta voce?'],
  tr: ['Kendi sesim', 'Öğrendiğin bir dilde içinden gelen bir şeyi söylediğini hayal et. Kusursuz olması gerekmiyor.', 'Neyi yüksek sesle söylemek istiyorum?'],
  es: ['Mi propia voz', 'Imagina decir algo sincero en un idioma que todavía aprendes. Deja sitio para los errores.', '¿Qué quiero decir en voz alta?'],
  pl: ['Odnajduję swój głos', 'Wyobraź sobie, że mówisz coś od serca w języku, którego wciąż się uczysz. Nie musi to brzmieć idealnie.', 'Co chcę, żeby ktoś usłyszał?'],
  ro: ['Îmi găsesc vocea', 'Imaginează-ți că spui ceva din suflet într-o limbă pe care încă o înveți. Nu trebuie să sune perfect.', 'Ce aș vrea să audă cineva de la mine?'],
  lt: ['Atrasti savo balsą', 'Įsivaizduok, kad pasakai kai ką nuoširdaus kalba, kurios dar mokaisi. Nebūtina kalbėti tobulai.', 'Ką norėčiau pasakyti garsiai?'],
  lv: ['Sava balss', 'Iztēlojies, ka valodā, ko vēl tikai mācies, pasaki kaut ko no sirds. Tam nav jāskan nevainojami.', 'Ko es gribu pateikt skaļi?'],
  et: ['Oma hääle leidmine', 'Kujutle, et ütled südamest mõne sõna keeles, mida alles õpid. See ei pea kõlama täiuslikult.', 'Mida tahaksin valjusti välja öelda?']
 });
 const returnToLake = lesson(5, 2, {
  en: ['Begin again', 'Whenever your attention wanders, greet its return like a friend at the door.', 'Where can I begin again?'],
  ru: ['Начать снова', 'Когда внимание возвращается, встречай его как друга на пороге.', 'Что я могу начать заново?'],
  be: ['Пачаць нанова', 'Кожны раз, калі ўвага вяртаецца, сустракай яе як сябра на парозе.', 'Што я магу пачаць нанова?'],
  uk: ['Почати знову', 'Щоразу, коли увага повертається, зустрічай її як друга на порозі.', 'Що я можу почати заново?'],
  it: ['Ricominciare', 'Ogni volta che la mente vaga, accogli il suo ritorno come un amico sulla soglia.', 'Da dove posso ricominciare?'],
  tr: ['Yeniden başlamak', 'Dikkatin her geri geldiğinde onu kapındaki bir dost gibi karşıla.', 'Nereden yeniden başlayabilirim?'],
  es: ['Volver a empezar', 'Cada vez que regrese tu atención, recíbela como a un amigo en la puerta.', '¿Por dónde puedo volver a empezar?'],
  pl: ['Zacząć od nowa', 'Gdy uwaga gdzieś powędruje, przywitaj ją po powrocie jak przyjaciela w progu.', 'Co mogę zacząć od nowa?'],
  ro: ['Un nou început', 'Când atenția îți rătăcește, întâmpin-o la întoarcere ca pe un prieten în pragul ușii.', 'Unde pot începe din nou?'],
  lt: ['Pradėti iš naujo', 'Kaskart, kai dėmesys nuklysta ir vėl sugrįžta, pasitik jį lyg draugą ant slenksčio.', 'Ką galiu pradėti iš naujo?'],
  lv: ['Sākt no jauna', 'Ikreiz, kad uzmanība aizklīst un atkal atgriežas, sagaidi to kā draugu uz sliekšņa.', 'Ko es varu sākt no jauna?'],
  et: ['Alusta uuesti', 'Iga kord, kui su tähelepanu uitama läheb ja tagasi tuleb, tervita seda nagu sõpra ukselävel.', 'Millega saan uuesti alustada?']
 });
 const lights = lesson(10, 5, {
  en: ['Lights on the shore', 'Choose three small moments from this journey. Picture a light on the shore for each one.', 'What has changed since my first visit?'],
  ru: ['Огни на берегу', 'Выбери три мгновения этого пути. Зажги в воображении по огоньку на берегу за каждое.', 'Что изменилось с моей первой встречи с озером?'],
  be: ['Агеньчыкі на беразе', 'Выберы тры імгненні гэтага шляху. У думках запалі на беразе па агеньчыку за кожнае.', 'Што змянілася з маёй першай сустрэчы з возерам?'],
  uk: ['Вогники на березі', 'Вибери три миті цієї подорожі. Подумки запали на березі по вогнику за кожну.', 'Що змінилося від моєї першої зустрічі з озером?'],
  it: ['Luci sulla riva', 'Scegli tre momenti di questo cammino. Immagina di accendere una luce sulla riva per ognuno.', 'Cosa è cambiato dalla mia prima visita al lago?'],
  tr: ['Kıyıdaki ışıklar', 'Bu yolculuktan üç an seç. Her biri için kıyıda bir ışık yaktığını hayal et.', 'Göle ilk gelişimden beri ne değişti?'],
  es: ['Luces en la orilla', 'Elige tres momentos de este viaje. Imagina que enciendes una luz en la orilla por cada uno.', '¿Qué cambió desde mi primera visita al lago?'],
  pl: ['Światła na brzegu', 'Wybierz trzy drobne chwile z tej wędrówki. W myślach zapal na brzegu po jednym światełku dla każdej z nich.', 'Co się zmieniło od mojej pierwszej wizyty nad jeziorem?'],
  ro: ['Lumini pe mal', 'Alege trei clipe din această călătorie. Aprinde în gând câte o luminiță pe mal pentru fiecare dintre ele.', 'Ce s-a schimbat de când am venit prima dată la lac?'],
  lt: ['Žiburiai ant kranto', 'Išsirink tris šios kelionės akimirkas. Mintyse kiekvienai jų uždek po žiburėlį ant kranto.', 'Kas pasikeitė nuo pirmo apsilankymo prie ežero?'],
  lv: ['Gaismiņas krastā', 'Izvēlies trīs mirkļus no šī ceļojuma. Par katru no tiem domās iededz pa gaismiņai ezera krastā.', 'Kas ir mainījies kopš pirmās reizes pie ezera?'],
  et: ['Tuled kaldal', 'Vali sellelt teekonnalt kolm hetke. Süüta mõttes kaldal iga hetke jaoks üks tuluke.', 'Mis on muutunud sellest ajast, kui esimest korda järve äärde tulin?']
 });
 const letter = lesson(10, 1, {
  en: ['A year from here', 'Imagine opening a letter from yourself a year from now. Listen for its first line, then write it.', 'A year from now, what will I want to remember about today?'],
  ru: ['Через год', 'Представь, как через год открываешь письмо от себя. Прислушайся к первой строке и запиши её.', 'Что я хочу помнить об этом дне через год?'],
  be: ['Праз год', 'Уяві, як праз год адкрываеш ліст ад сябе. Прыслухайся да першага радка і запішы яго.', 'Што я хачу памятаць пра гэты дзень праз год?'],
  uk: ['За рік', 'Уяви, як за рік відкриваєш лист від себе. Прислухайся до першого рядка й запиши його.', 'Що я хочу пам’ятати про цей день за рік?'],
  it: ['Fra un anno', 'Immagina di aprire fra un anno una lettera che scrivi oggi. Ascolta la prima frase, poi scrivila.', 'Cosa voglio ricordare di oggi fra un anno?'],
  tr: ['Bir yıl sonra', 'Bir yıl sonra kendinden gelen bir mektubu açtığını hayal et. İlk cümlesine kulak ver, sonra yaz.', 'Bir yıl sonra bugüne dair neyi hatırlamak istiyorum?'],
  es: ['Dentro de un año', 'Imagínate abriendo dentro de un año una carta que escribes hoy. Escucha la primera frase y escríbela.', '¿Qué quiero recordar de hoy dentro de un año?'],
  pl: ['Za rok', 'Wyobraź sobie, że za rok otwierasz list od siebie. Wsłuchaj się w pierwsze zdanie, a potem je zapisz.', 'Co z dzisiejszego dnia chcę pamiętać za rok?'],
  ro: ['Peste un an', 'Imaginează-ți că peste un an deschizi o scrisoare de la tine. Ascultă cum sună primul rând, apoi scrie-l.', 'Ce vreau să-mi amintesc peste un an despre ziua de azi?'],
  lt: ['Po metų', 'Įsivaizduok, kad po metų atplėši laišką, kurį šiandien rašai sau. Įsiklausyk, kaip skamba pirma eilutė, ir užrašyk ją.', 'Ką iš šios dienos norėsiu prisiminti po metų?'],
  lv: ['Pēc gada', 'Iztēlojies, ka pēc gada atver vēstuli, ko šodien raksti sev. Ieklausies, kā skan pirmā rindiņa, un pieraksti to.', 'Ko no šīs dienas es vēlēšos atcerēties pēc gada?'],
  et: ['Aasta pärast', 'Kujutle, et avad aasta pärast kirja, mille täna endale kirjutad. Kuulata, kuidas kõlab esimene rida, ja pane see kirja.', 'Mida tahan aasta pärast tänasest päevast mäletada?']
 });
 const seat = lesson(1, 1, {
  en: ['A place to sit', 'Shift a little until you can sit comfortably. Let the chair take your weight.', 'What makes it easier to settle?'],
  ru: ['Устроиться поудобнее', 'Найди удобное положение. Позволь стулу принять на себя вес тела.', 'Что помогает мне освоиться?'],
  be: ['Зручнае месца', 'Сядзь так, каб табе было зручна. Адчуй, як крэсла трымае цябе.', 'Што дапамагае мне асвоіцца?'],
  uk: ['Зручне місце', 'Сядь так, щоб було зручно. Відчуй, як стілець тримає вагу твого тіла.', 'Що допомагає мені освоїтися?'],
  it: ['Un posto comodo', 'Cerca una posizione comoda. Lascia che la sedia sostenga il tuo peso.', 'Cosa mi aiuta a trovare un po’ di quiete?'],
  tr: ['Rahat bir yer', 'Rahat bir oturuş bul. Ağırlığını sandalyeye bırak.', 'Yerleşmemi ne kolaylaştırıyor?'],
  es: ['Un sitio cómodo', 'Busca una postura cómoda. Deja que la silla sostenga tu peso.', '¿Qué me ayuda a acomodarme?'],
  pl: ['Wygodne miejsce', 'Porusz się trochę, aż usiądziesz wygodnie. Poczuj, jak krzesło podtrzymuje ciężar twojego ciała.', 'Co pomaga mi się wyciszyć?'],
  ro: ['Un loc în care să mă așez', 'Mișcă-te puțin până găsești o poziție comodă. Lasă scaunul să preia greutatea corpului.', 'Ce mă ajută să mă simt în largul meu?'],
  lt: ['Patogi vieta', 'Patogiai įsitaisyk. Pajusk, kaip kėdė laiko tavo kūno svorį.', 'Kas man padeda patogiai įsitaisyti?'],
  lv: ['Ērta vieta', 'Mazliet pakusties, līdz jūties ērti. Ļauj krēslam balstīt tava ķermeņa svaru.', 'Kas man palīdz ērti iekārtoties?'],
  et: ['Mugav istekoht', 'Kohenda veidi asendit, kuni sul on mugav istuda. Lase toolil oma keharaskust kanda.', 'Mis aitab mul end mugavalt sisse seada?']
 });
 const palm = lesson(3, 0, {
  en: ['Under my palm', 'Rest a hand on your belly if you like. Feel it move at its own pace.', 'How does my breath move me?'],
  ru: ['Под ладонью', 'Если хочется, положи ладонь на живот. Почувствуй его естественное движение.', 'Как движется тело, когда я дышу?'],
  be: ['Пад далонню', 'Калі хочаш, пакладзі далонь на жывот. Адчуй яго натуральны рух.', 'Як цела рухаецца ў такт дыханню?'],
  uk: ['Під долонею', 'Якщо хочеш, поклади долоню на живіт. Відчуй його природний рух.', 'Як тіло рухається в такт диханню?'],
  it: ['Sotto il palmo', 'Se vuoi, posa una mano sulla pancia. Senti come si muove al suo ritmo.', 'Come si muove il corpo quando respiro?'],
  tr: ['Avucumun altında', 'İstersen elini karnına koy. Kendi ritminde hareket edişini hisset.', 'Nefes alırken bedenim nasıl hareket ediyor?'],
  es: ['Bajo la palma', 'Si quieres, apoya la mano en el vientre. Siente cómo se mueve a su ritmo.', '¿Cómo se mueve el cuerpo al respirar?'],
  pl: ['Pod dłonią', 'Jeśli chcesz, połóż dłoń na brzuchu. Poczuj, jak brzuch porusza się we własnym rytmie.', 'Jak porusza się moje ciało, gdy oddycham?'],
  ro: ['Sub palmă', 'Dacă vrei, așază o palmă pe burtă. Simte cum burta se mișcă în ritmul ei.', 'Cum mi se mișcă trupul când respir?'],
  lt: ['Po delnu', 'Jei nori, uždėk delną ant pilvo. Pajusk, kaip pilvas savaime kyla ir leidžiasi.', 'Kaip juda mano kūnas, kai kvėpuoju?'],
  lv: ['Zem plaukstas', 'Ja vēlies, uzliec plaukstu uz vēdera. Sajūti, kā tas savā ritmā ceļas un nolaižas.', 'Kā kustas mans ķermenis, kad elpoju?'],
  et: ['Peopesa all', 'Kui soovid, aseta peopesa kõhule. Tunneta, kuidas kõht omas rütmis tõuseb ja vajub.', 'Kuidas mu keha hingates liigub?']
 });
 const count = lesson(3, 2, {
  en: ['Counting to five', 'Count five easy breaths. If you lose count, gently start at one.', 'How do I treat myself when I lose count?'],
  ru: ['Счёт до пяти', 'Отсчитай пять обычных вдохов. Если собьёшься, спокойно начни с одного.', 'Как я отношусь к себе, когда сбиваюсь?'],
  be: ['Лічым да пяці', 'Адлічы пяць звычайных удыхаў. Калі саб’ешся, спакойна пачні з аднаго.', 'Як я стаўлюся да сябе, калі збіваюся?'],
  uk: ['Лічимо до п’яти', 'Відлічи п’ять звичайних вдихів. Якщо зіб’єшся, спокійно почни з одного.', 'Як я ставлюся до себе, коли збиваюся?'],
  it: ['Fino a cinque', 'Conta cinque respiri naturali. Se perdi il conto, riparti con calma da uno.', 'Come mi tratto quando perdo il conto?'],
  tr: ['Beşe kadar', 'Beş doğal nefes say. Sayıyı şaşırırsan sakince birden başla.', 'Sayıyı şaşırınca kendime nasıl davranıyorum?'],
  es: ['Hasta cinco', 'Cuenta cinco respiraciones naturales. Si pierdes la cuenta, vuelve con calma al uno.', '¿Cómo me trato cuando pierdo la cuenta?'],
  pl: ['Liczenie do pięciu', 'Policz pięć swobodnych oddechów. Jeśli się pomylisz, spokojnie zacznij od jednego.', 'Jak traktuję siebie, kiedy gubię rachubę?'],
  ro: ['Număr până la cinci', 'Numără cinci respirații firești. Dacă pierzi șirul, începe din nou de la unu, fără grabă.', 'Cum mă port cu mine când pierd șirul?'],
  lt: ['Iki penkių', 'Ramiai suskaičiuok penkis įkvėpimus. Jei susipainiosi, tiesiog pradėk vėl nuo vieno.', 'Kaip elgiuosi su savimi, kai susipainioju?'],
  lv: ['Piecas ieelpas', 'Elpo savā ritmā un saskaiti piecas ieelpas. Ja sajūk skaits, mierīgi sāc atkal no viena.', 'Kā es izturos pret sevi, kad man sajūk skaits?'],
  et: ['Viieni lugemine', 'Loe viis rahulikku hingetõmmet. Kui järg läheb käest, alusta rahulikult uuesti ühest.', 'Kuidas endasse suhtun, kui mul järg käest läheb?']
 });
 const gaze = lesson(3, 4, {
  en: ['A softer gaze', 'Rest your eyes on one still point. Notice the colors at the edges of your vision.', 'What else is here?'],
  ru: ['Мягкий взгляд', 'Останови взгляд на одной точке. Заметь цвета на краю поля зрения.', 'Что ещё есть вокруг?'],
  be: ['Мяккі позірк', 'Спыні позірк на адной кропцы. Заўваж колеры на краі поля зроку.', 'Што яшчэ ёсць навокал?'],
  uk: ['М’який погляд', 'Зупини погляд на одній точці. Поміть кольори на краю поля зору.', 'Що ще є довкола?'],
  it: ['Lo sguardo', 'Posa lo sguardo su un punto fermo. Nota i colori ai margini del campo visivo.', 'Cos’altro c’è qui?'],
  tr: ['Yumuşak bakış', 'Gözlerini sabit bir noktada dinlendir. Görüş alanının kenarındaki renkleri fark et.', 'Burada başka ne var?'],
  es: ['La mirada', 'Descansa la mirada en un punto fijo. Nota los colores que ves por el rabillo del ojo.', '¿Qué más hay aquí?'],
  pl: ['Łagodne spojrzenie', 'Zatrzymaj wzrok na jednym nieruchomym punkcie. Zauważ kolory na skraju pola widzenia.', 'Co jeszcze jest wokół mnie?'],
  ro: ['O privire blândă', 'Lasă-ți privirea să se odihnească într-un punct fix. Observă culorile pe care le vezi cu coada ochiului.', 'Ce mai e în jurul meu?'],
  lt: ['Švelnus žvilgsnis', 'Sutelk žvilgsnį į vieną nejudantį tašką. Pastebėk spalvas regėjimo lauko pakraščiuose.', 'Kas dar yra aplinkui?'],
  lv: ['Maigs skatiens', 'Apturi skatienu vienā nekustīgā punktā. Ievēro krāsas, ko redzi ar acu kaktiņiem.', 'Kas vēl ir man apkārt?'],
  et: ['Pehme pilk', 'Lase pilgul ühel liikumatul punktil puhata. Märka värve oma vaatevälja servades.', 'Mis siin veel on?']
 });
 const label = lesson(5, 3, {
  en: ['A thought', 'When a thought arrives, quietly say “thinking” and return to the sounds around you.', 'What draws my attention away?'],
  ru: ['Просто мысль', 'Когда придёт мысль, скажи про себя «думаю» и вернись к звукам вокруг.', 'Что отвлекает моё внимание?'],
  be: ['Проста думка', 'Калі прыйдзе думка, скажы сабе «думаю» і вярніся да гукаў навокал.', 'Што адцягвае маю ўвагу?'],
  uk: ['Просто думка', 'Коли з’явиться думка, скажи подумки «думаю» й повернися до звуків навколо.', 'Що відвертає мою увагу?'],
  it: ['Un pensiero', 'Quando arriva un pensiero, dì dentro di te «sto pensando» e torna ai suoni intorno a te.', 'Cosa cattura la mia attenzione?'],
  tr: ['Bir düşünce', 'Aklına bir düşünce gelince içinden “düşünüyorum” de ve çevrendeki seslere dön.', 'Dikkatimi ne dağıtıyor?'],
  es: ['Un pensamiento', 'Cuando llegue un pensamiento, di por dentro «estoy pensando» y vuelve a los sonidos del entorno.', '¿Qué distrae mi atención?'],
  pl: ['Tylko myśl', 'Kiedy pojawi się myśl, powiedz sobie w duchu „myślę” i znów wsłuchaj się w otaczające cię dźwięki.', 'Co odciąga moją uwagę?'],
  ro: ['Un gând', 'Când apare un gând, spune-ți în sinea ta „gândesc” și întoarce-te la sunetele din jur.', 'Ce îmi distrage atenția?'],
  lt: ['Tiesiog mintis', 'Kai kils mintis, tyliai sau tark „galvoju“ ir vėl įsiklausyk į aplinkos garsus.', 'Kas atitraukia mano dėmesį?'],
  lv: ['Tikai doma', 'Kad prātā ienāk doma, klusi pasaki sev „domāju” un atkal ieklausies apkārtnes skaņās.', 'Kas novērš manu uzmanību?'],
  et: ['Lihtsalt mõte', 'Kui pähe tuleb mõni mõte, ütle endamisi „mõtlen“ ja kuulata jälle helisid enda ümber.', 'Mis mu tähelepanu kõrvale viib?']
 });
 const senses = lesson(5, 1, {
  en: ['Three anchors', 'Notice one color, one sound and one point of contact. Return to whichever feels easiest.', 'Which anchor works for me?'],
  ru: ['Три опоры', 'Заметь один цвет, один звук и одно прикосновение. Вернись к тому, что даётся легче.', 'Какая опора мне ближе?'],
  be: ['Тры апоры', 'Заўваж адзін колер, адзін гук і адзін дотык. Вярніся да таго, што даецца лягчэй.', 'Якая апора мне бліжэй?'],
  uk: ['Три опори', 'Поміть один колір, один звук і один дотик. Повернися до того, що дається легше.', 'Яка опора мені ближча?'],
  it: ['Tre appigli', 'Nota un colore, un suono e un punto di contatto. Torna a quello più facile da percepire.', 'Quale appiglio fa per me?'],
  tr: ['Üç dayanak', 'Bir renk, bir ses ve bir temas noktası fark et. En kolay hissettiğine dön.', 'Hangi dayanak bana uygun?'],
  es: ['Tres anclas', 'Nota un color, un sonido y un punto de contacto. Vuelve a lo que te resulte más fácil percibir.', '¿Qué ancla me sirve más?'],
  pl: ['Trzy punkty oparcia', 'Zauważ jeden kolor, jeden dźwięk i jedno miejsce, w którym czujesz dotyk. Wróć do tego, co przychodzi ci najłatwiej.', 'Co najlepiej pomaga mi się skupić?'],
  ro: ['Trei ancore', 'Observă o culoare, un sunet și un punct de contact. Revino la ce îți e cel mai ușor să observi.', 'Care dintre cele trei ancore mă ajută cel mai mult?'],
  lt: ['Trys atramos', 'Pastebėk vieną spalvą, vieną garsą ir vieną prisilietimą. Grįžk prie to, ką pajusti lengviausia.', 'Kuri atrama man labiausiai tinka?'],
  lv: ['Trīs atbalsta punkti', 'Pamēģini pamanīt vienu krāsu, vienu skaņu un vienu pieskārienu. Atgriezies pie tā, ko uztvert ir visvieglāk.', 'Kurš atbalsta punkts man palīdz visvairāk?'],
  et: ['Kolm pidepunkti', 'Märka üht värvi, üht heli ja üht puudutust. Pöördu tagasi selle juurde, mida sul on kõige lihtsam tajuda.', 'Milline pidepunkt mind kõige rohkem aitab?']
 });
 const ritual = lesson(5, 6, {
  en: ['My own rhythm', 'Practice in the way you liked most this week. Choose a familiar moment to try it again.', 'When would I like to come back?'],
  ru: ['Свой ритм', 'Повтори любимую практику этой недели. Выбери время, чтобы повторить её завтра.', 'Когда мне хочется вернуться?'],
  be: ['Свой рытм', 'Паўтары любімую практыку гэтага тыдня. Выберы час, каб вярнуцца да яе заўтра.', 'Калі мне хочацца вярнуцца?'],
  uk: ['Свій ритм', 'Повтори улюблену практику цього тижня. Знайди час, щоб повернутися до неї завтра.', 'Коли мені хочеться повернутися?'],
  it: ['Il mio ritmo', 'Ripeti la pratica che hai preferito questa settimana. Trovale un posto nella tua giornata.', 'Quando vorrei tornare?'],
  tr: ['Kendi ritmim', 'Bu hafta en sevdiğin pratiği tekrarla. Günlük hayatında ona bir yer aç.', 'Ne zaman geri dönmek isterim?'],
  es: ['Mi ritmo', 'Repite la práctica que más te gustó esta semana. Búscale un lugar en tu rutina.', '¿Cuándo quiero volver?'],
  pl: ['Mój własny rytm', 'Powtórz ćwiczenie, które najbardziej ci się spodobało w tym tygodniu. Wybierz stały moment dnia, żeby do niego wrócić.', 'Kiedy mam ochotę tu wrócić?'],
  ro: ['Ritmul meu', 'Repetă exercițiul care ți-a plăcut cel mai mult săptămâna asta. Alege un moment din rutina ta în care să-l încerci din nou.', 'Când mi-ar plăcea să revin?'],
  lt: ['Savas ritmas', 'Pakartok pratimą, kuris šią savaitę tau labiausiai patiko. Išsirink įprastą dienos metą, kada vėl jį išbandysi.', 'Kada norėčiau sugrįžti?'],
  lv: ['Savā ritmā', 'Atkārto vingrinājumu, kas tev šonedēļ patika visvairāk. Izvēlies kādu brīdi savā ikdienā, kad to izmēģināt vēlreiz.', 'Kad man gribētos atgriezties?'],
  et: ['Minu oma rütm', 'Korda harjutust, mis sulle sel nädalal kõige rohkem meeldis. Vali oma päevast mõni tuttav hetk, mil seda uuesti proovida.', 'Millal tahaksin tagasi tulla?']
 });
 const pillow = lesson(5, 5, {
  en: ['The pillow', 'Let the pillow carry your head. Notice where your body meets the bed.', 'Where can I let a little more weight go?'],
  ru: ['Подушка', 'Доверь подушке тяжесть головы. Почувствуй, где тело касается постели.', 'Где я могу ещё немного расслабиться?'],
  be: ['Падушка', 'Давер падушцы цяжар галавы. Адчуй, дзе цела дакранаецца да ложка.', 'Дзе я магу яшчэ крыху расслабіцца?'],
  uk: ['Подушка', 'Довір подушці вагу голови. Відчуй, де тіло торкається ліжка.', 'Де я можу ще трохи розслабитися?'],
  it: ['Il cuscino', 'Lascia che il cuscino sorregga la testa. Senti dove il corpo tocca il letto.', 'Dove posso cedere ancora un po’ di peso?'],
  tr: ['Yastık', 'Başının ağırlığını yastığa bırak. Bedeninin yatağa değdiği yerleri hisset.', 'Neremi biraz daha gevşetebilirim?'],
  es: ['La almohada', 'Deja que la almohada sostenga tu cabeza. Siente dónde toca la cama tu cuerpo.', '¿Dónde puedo soltar un poco más el peso?'],
  pl: ['Poduszka', 'Pozwól głowie spocząć na poduszce. Poczuj, w których miejscach ciało dotyka łóżka.', 'Gdzie mogę się jeszcze trochę rozluźnić?'],
  ro: ['Perna', 'Lasă perna să-ți susțină capul. Observă în ce locuri corpul tău atinge patul.', 'Unde mă pot relaxa încă puțin?'],
  lt: ['Pagalvė', 'Leisk galvai visu svoriu atsiremti į pagalvę. Pajusk, kur kūnas liečiasi prie patalo.', 'Kur dar galėčiau šiek tiek atsipalaiduoti?'],
  lv: ['Spilvens', 'Ļauj galvai ar visu svaru ieslīgt spilvenā. Sajūti, kur tavs ķermenis pieskaras gultai.', 'Kur es varētu vēl mazliet atslābt?'],
  et: ['Padi', 'Lase peal kogu raskusega padjale vajuda. Märka, kust su keha voodit puudutab.', 'Kust saan veel pisut pinget vabaks lasta?']
 });
 const face = lesson(5, 2, {
  en: ['A face at rest', 'Soften your forehead, the corners of your eyes and the space between your teeth.', 'Where did the day leave its mark?'],
  ru: ['Лицо отдыхает', 'Расслабь лоб и уголки глаз. Слегка разомкни зубы.', 'Где этот день оставил след?'],
  be: ['Твар адпачывае', 'Дай адпачыць мышцам ілба і вакол вачэй. Крыху разнямі зубы.', 'Дзе гэты дзень пакінуў след?'],
  uk: ['Обличчя відпочиває', 'Розслаб чоло й куточки очей. Ледь розімкни зуби.', 'Де цей день залишив слід?'],
  it: ['Il viso riposa', 'Distendi la fronte e gli angoli degli occhi. Lascia un po’ di spazio tra i denti.', 'Dove ha lasciato il segno la giornata?'],
  tr: ['Dinlenen yüz', 'Alnını ve göz çevreni gevşet. Dişlerinin arasında biraz boşluk bırak.', 'Bugün neremde iz bıraktı?'],
  es: ['El rostro descansa', 'Relaja la frente y las comisuras de los ojos. Separa un poco los dientes.', '¿Dónde dejó huella el día?'],
  pl: ['Twarz odpoczywa', 'Rozluźnij czoło i kąciki oczu. Lekko rozchyl zęby.', 'Gdzie dzisiejszy dzień zostawił swój ślad?'],
  ro: ['Chipul se odihnește', 'Relaxează-ți fruntea și colțurile ochilor. Lasă puțin spațiu între dinți.', 'Unde și-a lăsat ziua de azi amprenta?'],
  lt: ['Veidas ilsisi', 'Atpalaiduok kaktą ir akių kampučius. Palik tarp dantų mažą tarpelį.', 'Kur ši diena paliko pėdsaką?'],
  lv: ['Seja atpūšas', 'Atslābini pieri un acu kaktiņus. Atstāj mazu spraudziņu starp zobiem.', 'Kur šī diena ir atstājusi pēdas?'],
  et: ['Puhkav nägu', 'Lõdvesta otsmik ja silmanurgad. Jäta ülemiste ja alumiste hammaste vahele veidi ruumi.', 'Kuhu on tänane päev oma jälje jätnud?']
 });
 const quilt = lesson(10, 1, {
  en: ['A blanket of dusk', 'Imagine dusk covering your toes like a blanket. Let it rise slowly to your shoulders.', 'Where do I feel warmth?'],
  ru: ['Одеяло сумерек', 'Представь, как сумерки укрывают пальцы ног. Медленно подтяни это одеяло до плеч.', 'Где я чувствую тепло?'],
  be: ['Коўдра змяркання', 'Уяві, як змярканне ахінае пальцы ног. Павольна падцягні гэтую коўдру да плячэй.', 'Дзе я адчуваю цяпло?'],
  uk: ['Ковдра сутінків', 'Уяви, як сутінки вкривають пальці ніг. Повільно підтягни цю ковдру до плечей.', 'Де я відчуваю тепло?'],
  it: ['La coperta della sera', 'Immagina che la sera copra i piedi come una coperta. Tirala piano fino alle spalle.', 'Dove sento calore?'],
  tr: ['Akşam örtüsü', 'Alacakaranlığın ayak parmaklarını örttüğünü hayal et. Örtüyü yavaşça omuzlarına çek.', 'Sıcaklığı nerede hissediyorum?'],
  es: ['Manta de atardecer', 'Imagina que el atardecer te cubre los pies como una manta. Súbela despacio hasta los hombros.', '¿Dónde siento calor?'],
  pl: ['Pod kocem zmierzchu', 'Wyobraź sobie, że zmierzch otula palce twoich stóp jak koc. Powoli podciągnij go aż po ramiona.', 'Gdzie czuję ciepło?'],
  ro: ['Pătura înserării', 'Imaginează-ți că înserarea îți acoperă degetele de la picioare ca o pătură. Trage-o încet până la umeri.', 'Unde simt căldură?'],
  lt: ['Sutemų antklodė', 'Įsivaizduok, kaip sutemos lyg antklodė užkloja kojų pirštus. Tegul ji pamažu kyla iki pat pečių.', 'Kur jaučiu šilumą?'],
  lv: ['Krēslas sega', 'Iztēlojies, kā vakara krēsla gluži kā sega apsedz kāju pirkstus. Ļauj tai lēnām pacelties līdz pleciem.', 'Kur es jūtu siltumu?'],
  et: ['Hämaruse tekk', 'Kujutle, kuidas hämarus katab su varbad nagu tekk. Lase sel aeglaselt õlgadeni kerkida.', 'Kus tunnen soojust?']
 });
 const shelf = lesson(10, 2, {
  en: ['Until morning', 'Place tomorrow’s tasks on an imaginary shelf. Let them wait there until morning.', 'What can wait?'],
  ru: ['До утра', 'Разложи завтрашние дела на воображаемой полке. Пусть побудут там до утра.', 'Что может подождать?'],
  be: ['Да раніцы', 'Раскладзі заўтрашнія справы на ўяўнай паліцы. Няхай пабудуць там да раніцы.', 'Што можа пачакаць?'],
  uk: ['До ранку', 'Розклади завтрашні справи на уявній полиці. Нехай побудуть там до ранку.', 'Що може зачекати?'],
  it: ['Fino a domani', 'Appoggia gli impegni di domani su una mensola immaginaria. Lasciali lì fino al mattino.', 'Cosa può aspettare?'],
  tr: ['Sabaha kadar', 'Yarının işlerini hayalindeki rafa koy. Sabaha kadar orada beklesinler.', 'Ne bekleyebilir?'],
  es: ['Hasta mañana', 'Coloca las tareas de mañana en una repisa imaginaria. Déjalas ahí hasta el amanecer.', '¿Qué puede esperar?'],
  pl: ['Do rana', 'Połóż jutrzejsze sprawy na wyobrażonej półce. Niech tam poczekają do rana.', 'Co może poczekać?'],
  ro: ['Până dimineață', 'Așază pe un raft imaginar tot ce ai de făcut mâine. Lasă lucrurile acolo până dimineață.', 'Ce poate aștepta?'],
  lt: ['Iki ryto', 'Mintyse sudėk rytojaus darbus ant lentynos. Tegul jie ten palaukia iki ryto.', 'Kas gali palaukti?'],
  lv: ['Līdz rītam', 'Domās saliec rītdienas darbus plauktā. Lai tie tur pagaida līdz rītam.', 'Kas var pagaidīt?'],
  et: ['Hommikuni', 'Aseta homsed tegemised mõttes riiulile. Las need ootavad seal hommikuni.', 'Mis võib oodata?']
 });
 const crickets = lesson(10, 5, {
  en: ['Crickets at dusk', 'Listen for one cricket, then the whole chorus. Let the sounds blur together.', 'What is the last sound I notice?'],
  ru: ['Сверчки в сумерках', 'Услышь одного сверчка, потом весь хор. Позволь звукам слиться.', 'Какой звук я замечаю последним?'],
  be: ['Цвыркуны ў прыцемках', 'Паслухай аднаго цвыркуна, потым увесь хор. Дазволь гукам зліцца.', 'Які гук я заўважаю апошнім?'],
  uk: ['Цвіркуни в сутінках', 'Почуй одного цвіркуна, потім увесь хор. Дозволь звукам злитися.', 'Який звук я помічаю останнім?'],
  it: ['Grilli al crepuscolo', 'Ascolta un solo grillo, poi tutto il coro. Lascia che i suoni si fondano.', 'Qual è l’ultimo suono che noto?'],
  tr: ['Cırcır böcekleri', 'Önce tek bir cırcır böceğini, sonra tüm koroyu dinle. Sesler birbirine karışsın.', 'Fark ettiğim son ses hangisi?'],
  es: ['Grillos al anochecer', 'Escucha primero a un grillo y después al coro entero. Deja que se mezclen los sonidos.', '¿Cuál es el último sonido que noto?'],
  pl: ['Świerszcze o zmierzchu', 'Wsłuchaj się w głos jednego świerszcza, potem w cały chór. Pozwól dźwiękom zlać się w jedno.', 'Który dźwięk słyszę jako ostatni?'],
  ro: ['Greierele la asfințit', 'Ascultă mai întâi un greiere, apoi întregul cor. Lasă sunetele să se contopească.', 'Care e ultimul sunet pe care îl aud?'],
  lt: ['Svirpliai temstant', 'Įsiklausyk į vieno svirplio čirškimą, paskui į visą chorą. Leisk garsams susilieti.', 'Kurį garsą išgirstu paskiausiai?'],
  lv: ['Circeņi krēslā', 'Ieklausies viena circeņa dziesmā, tad visā korī. Ļauj skaņām saplūst.', 'Kuru skaņu es sadzirdu pēdējo?'],
  et: ['Kilgid videvikus', 'Kuulata kõigepealt ühe kilgi laulu, siis kogu koori. Lase helidel kokku sulada.', 'Millist heli märkan viimasena?']
 });
 const lamp = lesson(15, 6, {
  en: ['A bedside light', 'Recall a gentle moment from today. Let the image dim like a bedside lamp.', 'What little moment is worth keeping?'],
  ru: ['Ночник', 'Вспомни тёплый момент дня. Пусть этот образ медленно гаснет, как ночник.', 'Какое мгновение хочется сохранить?'],
  be: ['Начнік', 'Успомні цёплы момант дня. Няхай гэты вобраз паволі згасае, як начнік.', 'Якое імгненне хочацца захаваць?'],
  uk: ['Нічник', 'Згадай теплу мить дня. Нехай цей образ поволі згасає, як нічник.', 'Яку мить хочеться зберегти?'],
  it: ['La lampada', 'Ricorda un momento dolce di oggi. Lascia che si affievolisca come la luce sul comodino.', 'Quale piccolo momento vorrei custodire?'],
  tr: ['Gece lambası', 'Bugünden güzel bir anı hatırla. Bir gece lambası gibi yavaşça sönmesine izin ver.', 'Hangi küçük anı saklamak isterim?'],
  es: ['La lámpara', 'Recuerda un instante agradable de hoy. Deja que se apague como la luz de la mesita de noche.', '¿Qué pequeño momento quiero conservar?'],
  pl: ['Nocna lampka', 'Przywołaj jedną ciepłą chwilę z dzisiejszego dnia. Pozwól temu obrazowi powoli zgasnąć jak nocnej lampce.', 'Którą drobną chwilę warto zachować w pamięci?'],
  ro: ['Lumina de la căpătâi', 'Adu-ți aminte de o clipă de tandrețe din ziua de azi. Lasă imaginea să se stingă încet, ca lumina veiozei.', 'Ce clipă merită să păstrez în amintire?'],
  lt: ['Naktinė lemputė', 'Prisimink vieną šiltą šios dienos akimirką. Tegul šis vaizdas pamažu gęsta lyg naktinė lemputė.', 'Kurią akimirką norėčiau išsaugoti?'],
  lv: ['Naktslampiņa', 'Atceries kādu sirsnīgu šīs dienas mirkli. Ļauj šai ainai pamazām izdzist kā naktslampiņai.', 'Kuru mirkli es gribētu paturēt atmiņā?'],
  et: ['Öölamp', 'Meenuta üht tänast südantsoojendavat hetke. Lase sel pildil aegamisi tuhmuda nagu öölambi valgusel.', 'Millist väikest hetke tahaksin meeles hoida?']
 });
 const moon = lesson(20, 1, {
  en: ['Under the moon', 'Picture moonlight moving on water. Let the waves keep time while you rest.', 'What helps me welcome the night?'],
  ru: ['Под луной', 'Представь лунную дорожку на воде. Пусть волны отмеряют время, пока ты отдыхаешь.', 'Что помогает мне встретить ночь?'],
  be: ['Пад месяцам', 'Уяві месяцовую сцежку на вадзе. Няхай хвалі адмяраюць час, пакуль ты адпачываеш.', 'Што дапамагае мне сустрэць ноч?'],
  uk: ['Під місяцем', 'Уяви місячну доріжку на воді. Нехай хвилі відміряють час, поки ти відпочиваєш.', 'Що допомагає мені зустріти ніч?'],
  it: ['Sotto la luna', 'Immagina il riflesso della luna sull’acqua. Lascia che le onde segnino il tempo mentre riposi.', 'Cosa mi aiuta ad accogliere la notte?'],
  tr: ['Ay ışığında', 'Ay ışığının sudaki dansını hayal et. Sen dinlenirken zamanı dalgalar saysın.', 'Geceyi nasıl daha huzurlu karşılayabilirim?'],
  es: ['Bajo la luna', 'Imagina el reflejo de la luna en el agua. Deja que las olas marquen el tiempo mientras descansas.', '¿Qué me ayuda a recibir la noche?'],
  pl: ['W blasku księżyca', 'Wyobraź sobie, jak blask księżyca tańczy na wodzie. Odpocznij, niech fale odmierzają czas.', 'Co pomaga mi przywitać noc?'],
  ro: ['Sub clar de lună', 'Imaginează-ți cum se mișcă lumina lunii pe apă. Lasă valurile să măsoare timpul cât te odihnești.', 'Ce mă ajută să întâmpin noaptea?'],
  lt: ['Mėnesienoje', 'Įsivaizduok, kaip vandens paviršiumi raibuliuoja mėnulio šviesa. Kol ilsiesi, tegul bangos skaičiuoja laiką.', 'Kas man padeda pasitikti naktį?'],
  lv: ['Mēness gaismā', 'Iztēlojies, kā uz ūdens virmo mēness gaisma. Kamēr tu atpūties, lai viļņi skaita laiku.', 'Kas man palīdz sagaidīt nakti?'],
  et: ['Kuuvalgel', 'Kujutle kuuvalgust veepinnal liikumas. Las lained mõõdavad aega, kuni sina puhkad.', 'Mis aitab mul ööd vastu võtta?']
 });
 const stone = lesson(3, 1, {
  en: ['A pebble', 'Imagine holding a pebble for one small worry. Feel its shape without solving anything.', 'What am I carrying?'],
  ru: ['Камешек', 'Представь маленькую заботу в виде камешка в руке. Ощути его форму. Решение подождёт.', 'Что я ношу с собой?'],
  be: ['Каменьчык', 'Уяві дробны клопат каменьчыкам у руцэ. Адчуй яго форму. Рашэнне пачакае.', 'Што я нашу з сабой?'],
  uk: ['Камінчик', 'Уяви дрібну турботу камінчиком у руці. Відчуй його форму. Рішення зачекає.', 'Що я ношу із собою?'],
  it: ['Un sassolino', 'Immagina che un piccolo pensiero sia un sasso nella mano. Sentine la forma senza cercare soluzioni.', 'Cosa porto con me?'],
  tr: ['Çakıl taşı', 'Ufak bir kaygını elinde bir çakıl taşı gibi hayal et. Çözüm aramadan şeklini hisset.', 'Yanımda ne taşıyorum?'],
  es: ['Una piedrita', 'Imagina una pequeña preocupación como una piedra en la mano. Siente su forma sin buscar soluciones.', '¿Qué llevo conmigo?'],
  pl: ['Kamyk', 'Wyobraź sobie drobną troskę jako kamyk w dłoni. Poczuj jego kształt. Na razie niczego nie musisz rozwiązywać.', 'Co ze sobą noszę?'],
  ro: ['O pietricică', 'Imaginează-ți că ții în palmă o mică grijă sub forma unei pietricele. Simte-i forma. Nu ai nimic de rezolvat acum.', 'Ce port cu mine?'],
  lt: ['Akmenėlis', 'Įsivaizduok, kad vienas nedidelis rūpestis virto akmenėliu tavo delne. Pajusk jo formą. Dabar nieko nereikia spręsti.', 'Ką nešiojuosi su savimi?'],
  lv: ['Akmentiņš', 'Iztēlojies, ka neliela rūpe pārtapusi par akmentiņu tavā plaukstā. Sajūti tā formu. Šobrīd nekas nav jārisina.', 'Ko es nesu sev līdzi?'],
  et: ['Kivike', 'Kujutle, et üks väike mure on su peopesal kivikeseks muutunud. Tunneta selle kuju. Praegu ei pea sa midagi lahendama.', 'Mida ma endaga kaasas kannan?']
 });
 const knots = lesson(3, 2, {
  en: ['Loosening a knot', 'Find a tight spot in your body. On each exhale, offer it a little space.', 'What feels different now?'],
  ru: ['Ослабить узел', 'Найди в теле напряжённое место. С каждым выдохом давай ему чуть больше пространства.', 'Что ощущается иначе?'],
  be: ['Аслабіць вузел', 'Знайдзі ў целе напружанае месца. З кожным выдыхам давай яму крыху больш прасторы.', 'Што адчуваецца інакш?'],
  uk: ['Послабити вузол', 'Знайди в тілі напружене місце. З кожним видихом давай йому трохи більше простору.', 'Що відчувається інакше?'],
  it: ['Allentare il nodo', 'Trova un punto teso nel corpo. A ogni espirazione dagli un po’ di spazio.', 'Cosa sento di diverso?'],
  tr: ['Düğümü gevşetmek', 'Bedeninde gergin bir yer bul. Her nefes verişinde ona biraz alan aç.', 'Şimdi ne farklı geliyor?'],
  es: ['Aflojar el nudo', 'Busca una zona tensa del cuerpo. Dale un poco de espacio al soltar el aire.', '¿Qué siento diferente?'],
  pl: ['Rozluźnić węzeł', 'Znajdź w ciele miejsce, w którym czujesz napięcie. Z każdym wydechem daj mu odrobinę więcej przestrzeni.', 'Co teraz odczuwam inaczej?'],
  ro: ['Un nod se desface', 'Găsește un loc din corp în care simți tensiune. Cu fiecare expirație, fă-i puțin mai mult loc.', 'Ce simt altfel acum?'],
  lt: ['Atlaisvinti mazgą', 'Rask kūne vietą, kur jauti įtampą. Su kiekvienu iškvėpimu suteik jai truputį daugiau erdvės.', 'Ką dabar jaučiu kitaip?'],
  lv: ['Mezgls atraisās', 'Atrodi ķermenī vietu, kur jūti saspringumu. Ar katru izelpu dod tai mazliet vairāk telpas.', 'Ko es tagad jūtu citādi?'],
  et: ['Sõlm lõdveneb', 'Leia kehas koht, kus tunned pinget. Anna sellele iga väljahingamisega pisut rohkem ruumi.', 'Mis tundub nüüd teistmoodi?']
 });
 const leaf = lesson(5, 4, {
  en: ['A turning leaf', 'Give a recurring thought the shape of a leaf. Let the wind turn it over.', 'What is on the other side?'],
  ru: ['Лист на ветру', 'Придай навязчивой мысли форму листа. Позволь ветру перевернуть его.', 'Что на другой стороне?'],
  be: ['Ліст на ветры', 'Надай назойлівай думцы форму ліста. Дазволь ветру перавярнуць яго.', 'Што на адваротным баку?'],
  uk: ['Листок на вітрі', 'Надай настирливій думці форми листка. Дозволь вітру перевернути його.', 'Що по той бік?'],
  it: ['Una foglia al vento', 'Dai a un pensiero ricorrente la forma di una foglia. Lascia che il vento la giri.', 'Cosa c’è dall’altra parte?'],
  tr: ['Rüzgârda yaprak', 'Tekrarlayan bir düşünceye yaprak şekli ver. Rüzgârın onu çevirmesine izin ver.', 'Diğer yüzünde ne var?'],
  es: ['Una hoja al viento', 'Dale a un pensamiento recurrente la forma de una hoja. Deja que el viento le dé la vuelta.', '¿Qué hay al otro lado?'],
  pl: ['Liść na wietrze', 'Nadaj powracającej myśli kształt liścia. Pozwól, żeby wiatr obrócił go na drugą stronę.', 'Co jest po drugiej stronie?'],
  ro: ['O frunză în vânt', 'Dă-i unui gând care tot revine forma unei frunze. Lasă vântul să o întoarcă.', 'Ce e pe partea cealaltă?'],
  lt: ['Lapas vėjyje', 'Įsivaizduok, kad vis grįžtanti mintis įgauna medžio lapo formą. Leisk vėjui jį apversti.', 'Kas kitoje pusėje?'],
  lv: ['Lapa vējā', 'Iztēlojies, ka doma, kas atkal un atkal atgriežas, iegūst koka lapas veidolu. Ļauj vējam to apgriezt otrādi.', 'Kas ir otrā pusē?'],
  et: ['Leht tuules', 'Anna ühele ikka ja jälle naasvale mõttele puulehe kuju. Lase tuulel leht ümber pöörata.', 'Mis on teisel pool?']
 });
 const weather = lesson(5, 2, {
  en: ['Inner weather', 'Name your mood as weather. Watch for the smallest change in the sky.', 'What is the weather like inside me?'],
  ru: ['Внутренняя погода', 'Опиши настроение как погоду. Замечай малейшие перемены на небе.', 'Какая погода у меня внутри?'],
  be: ['Унутранае надвор’е', 'Апішы настрой як надвор’е. Заўважай найменшыя змены на небе.', 'Якое надвор’е ў мяне ўнутры?'],
  uk: ['Внутрішня погода', 'Опиши настрій як погоду. Помічай найменші зміни на небі.', 'Яка погода в мене всередині?'],
  it: ['Il tempo dentro', 'Descrivi il tuo umore come se fosse il tempo. Osserva i minimi cambiamenti nel cielo.', 'Che tempo fa dentro di me?'],
  tr: ['İçimdeki hava', 'Ruh halini hava durumu gibi tarif et. Gökyüzündeki en ufak değişimi izle.', 'İçimde hava nasıl?'],
  es: ['Tiempo interior', 'Describe tu ánimo como si fuera el clima. Observa los cambios más pequeños en el cielo.', '¿Qué tiempo hace dentro de mí?'],
  pl: ['Pogoda we mnie', 'Opisz swój nastrój tak, jak opisujesz pogodę. Obserwuj najdrobniejsze zmiany na niebie.', 'Jaka pogoda jest teraz we mnie?'],
  ro: ['Vremea din mine', 'Descrie-ți starea de spirit ca și cum ai vorbi despre vreme. Urmărește și cele mai mici schimbări de pe cer.', 'Cum e vremea în mine?'],
  lt: ['Oras manyje', 'Apibūdink savo nuotaiką taip, lyg pasakotum apie orą. Stebėk net mažiausius pokyčius danguje.', 'Koks dabar oras manyje?'],
  lv: ['Laikapstākļi manī', 'Apraksti savu noskaņojumu tā, it kā tu stāstītu par laikapstākļiem. Pamani pat sīkākās pārmaiņas debesīs.', 'Kāds laiks šobrīd ir manī?'],
  et: ['Sisemine ilm', 'Kirjelda oma meeleolu nii, nagu räägiksid ilmast. Märka taevas ka kõige väiksemaid muutusi.', 'Milline ilm on praegu minu sees?']
 });
 const margins = lesson(5, 0, {
  en: ['In the margin', 'Picture an unfinished page. Leave a blank line where the answer would go.', 'Which question can stay open?'],
  ru: ['На полях', 'Представь недописанную страницу. Оставь пустую строку там, где мог бы быть ответ.', 'Какой вопрос можно оставить открытым?'],
  be: ['На палях', 'Уяві недапісаную старонку. Пакінь пусты радок там, дзе мог бы быць адказ.', 'Якое пытанне можна пакінуць адкрытым?'],
  uk: ['На полях', 'Уяви недописану сторінку. Залиш порожній рядок там, де могла б бути відповідь.', 'Яке питання можна залишити відкритим?'],
  it: ['Sul margine', 'Immagina una pagina incompiuta. Lascia una riga vuota al posto della risposta.', 'Quale domanda può restare aperta?'],
  tr: ['Sayfa kenarında', 'Yarım kalmış bir sayfa hayal et. Cevabın geleceği satırı boş bırak.', 'Hangi soru açık kalabilir?'],
  es: ['Al margen', 'Imagina una página a medio escribir. Deja un renglón en blanco en lugar de la respuesta.', '¿Qué pregunta puede quedar abierta?'],
  pl: ['Na marginesie', 'Wyobraź sobie niedokończoną stronę. Zostaw pustą linijkę w miejscu na odpowiedź.', 'Które pytanie może pozostać otwarte?'],
  ro: ['Pe marginea paginii', 'Imaginează-ți o pagină neterminată. Lasă un rând liber acolo unde ar veni răspunsul.', 'Ce întrebare poate rămâne deschisă?'],
  lt: ['Paraštėje', 'Įsivaizduok nebaigtą rašyti puslapį. Ten, kur būtų atsakymas, palik tuščią eilutę.', 'Kurį klausimą kol kas galiu palikti be atsakymo?'],
  lv: ['Lapas malā', 'Iztēlojies līdz galam nepierakstītu lapu. Vietā, kur būtu atbilde, atstāj tukšu rindiņu.', 'Kuru jautājumu es pagaidām varu atstāt atklātu?'],
  et: ['Lehekülje serval', 'Kujutle pooleli jäänud lehekülge. Jäta vastuse kohale üks tühi rida.', 'Milline küsimus võib praegu vastuseta jääda?']
 });
 const pace = lesson(5, 1, {
  en: ['At my pace', 'Listen to a wave from beginning to end. Let your breath keep its own rhythm.', 'Where am I trying to keep up?'],
  ru: ['В своём темпе', 'Послушай одну волну от начала до конца. Позволь дыханию идти в своём ритме.', 'За чем я пытаюсь угнаться?'],
  be: ['У сваім тэмпе', 'Паслухай адну хвалю ад пачатку да канца. Дыхай у сваім рытме.', 'За чым я спрабую ўгнацца?'],
  uk: ['У своєму темпі', 'Послухай одну хвилю від початку до кінця. Дихай у своєму ритмі.', 'За чим я намагаюся встигнути?'],
  it: ['Con i miei tempi', 'Ascolta un’onda dall’inizio alla fine. Lascia al respiro il suo ritmo.', 'Con chi cerco di tenere il passo?'],
  tr: ['Kendi hızımda', 'Bir dalgayı başından sonuna kadar dinle. Nefesin kendi ritminde aksın.', 'Neye yetişmeye çalışıyorum?'],
  es: ['A mi paso', 'Escucha una ola de principio a fin. Deja que tu respiración siga su propio ritmo.', '¿A quién intento seguirle el ritmo?'],
  pl: ['W swoim tempie', 'Wsłuchaj się w jedną falę od początku do końca. Pozwól oddechowi płynąć we własnym rytmie.', 'Za czym próbuję nadążyć?'],
  ro: ['În ritmul meu', 'Ascultă un val de la început până la sfârșit. Lasă respirația să-și păstreze ritmul ei.', 'Cu ce încerc să țin pasul?'],
  lt: ['Savo tempu', 'Įsiklausyk į vienos bangos ošimą nuo pradžios iki galo. Leisk kvėpavimui tekėti savu ritmu.', 'Ką vis bandau pasivyti?'],
  lv: ['Savā tempā', 'Ieklausies viena viļņa šalkās no sākuma līdz beigām. Ļauj elpai plūst savā ritmā.', 'Kam es cenšos tikt līdzi?'],
  et: ['Omas tempos', 'Kuulata ühe laine häält algusest lõpuni. Lase hingamisel kulgeda omas rütmis.', 'Millega püüan sammu pidada?']
 });
 const distance = lesson(5, 3, {
  en: ['Across the lake', 'Place a small frustration on the far shore. Feel the space between you and it.', 'What becomes clearer from here?'],
  ru: ['На другом берегу', 'Оставь мелкую неприятность на дальнем берегу. Ощути расстояние до неё.', 'Что отсюда видно яснее?'],
  be: ['На тым беразе', 'Пакінь дробную непрыемнасць на далёкім беразе. Адчуй адлегласць да яе.', 'Што адсюль бачна лепш?'],
  uk: ['На тому березі', 'Залиш дрібну прикрість на далекому березі. Відчуй відстань до неї.', 'Що звідси видно чіткіше?'],
  it: ['Sull’altra riva', 'Lascia un piccolo fastidio sulla riva opposta. Senti la distanza che vi separa.', 'Cosa vedo meglio da qui?'],
  tr: ['Karşı kıyıda', 'Canını sıkan küçük bir şeyi karşı kıyıya bırak. Aranızdaki mesafeyi hisset.', 'Buradan neyi daha net görüyorum?'],
  es: ['En la otra orilla', 'Deja una pequeña molestia en la otra orilla. Siente la distancia que te separa de ella.', '¿Qué veo mejor desde aquí?'],
  pl: ['Na drugim brzegu', 'Zostaw drobną przykrość na drugim brzegu jeziora. Poczuj, ile przestrzeni cię od niej dzieli.', 'Co stąd widać wyraźniej?'],
  ro: ['Pe celălalt mal', 'Lasă o mică supărare pe malul celălalt al lacului. Simte cât loc e între tine și ea.', 'Ce văd mai limpede de aici?'],
  lt: ['Kitame krante', 'Palik nedidelį nemalonumą kitame ežero krante. Pajusk, koks atstumas tave nuo jo skiria.', 'Ką iš čia matau aiškiau?'],
  lv: ['Otrā krastā', 'Atstāj kādu mazu nepatikšanu ezera otrā krastā. Sajūti attālumu starp sevi un to.', 'Ko es no šejienes redzu skaidrāk?'],
  et: ['Teisel kaldal', 'Jäta üks väike mure järve teisele kaldale. Tunneta, kui palju ruumi jääb sinu ja selle mure vahele.', 'Mida näen siit selgemini?']
 });
 const footprints = lesson(5, 5, {
  en: ['Footprints', 'Imagine old footprints in the snow. Notice where you can choose a different path.', 'Which old habit can I leave behind?'],
  ru: ['Следы', 'Представь старые следы на снегу. Заметь, где можно свернуть на другую тропу.', 'Какую привычку я могу оставить в прошлом?'],
  be: ['Сляды', 'Уяві старыя сляды на снезе. Заўваж, дзе можна збочыць на іншую сцежку.', 'Якую звычку я магу пакінуць у мінулым?'],
  uk: ['Сліди', 'Уяви давні сліди на снігу. Поміть, де можна звернути на іншу стежку.', 'Яку звичку я можу залишити в минулому?'],
  it: ['Impronte', 'Immagina vecchie impronte nella neve. Nota dove puoi imboccare un altro sentiero.', 'Quale abitudine posso lasciarmi alle spalle?'],
  tr: ['Ayak izleri', 'Karda eski ayak izleri hayal et. Nerede başka bir yola sapabileceğini fark et.', 'Hangi alışkanlığı geride bırakabilirim?'],
  es: ['Huellas', 'Imagina unas huellas antiguas en la nieve. Observa dónde puedes tomar otro camino.', '¿Qué hábito puedo dejar atrás?'],
  pl: ['Ślady stóp', 'Wyobraź sobie stare ślady stóp na śniegu. Zauważ, gdzie możesz skręcić na inną ścieżkę.', 'Który dawny nawyk mogę zostawić za sobą?'],
  ro: ['Urme de pași', 'Imaginează-ți niște urme vechi de pași în zăpadă. Observă unde poți alege o altă potecă.', 'Ce obicei vechi pot lăsa în urmă?'],
  lt: ['Pėdsakai', 'Įsivaizduok senus pėdsakus sniege. Pastebėk, kur gali pasukti kitu taku.', 'Kurį seną įprotį galiu palikti praeityje?'],
  lv: ['Pēdas sniegā', 'Iztēlojies sen iemītas pēdas sniegā. Pamani, kur vari nogriezties uz citas takas.', 'Kuru veco ieradumu es varu atstāt pagātnē?'],
  et: ['Jäljed lumes', 'Kujutle vanu jalajälgi lumel. Märka, kus saad teisele rajale pöörata.', 'Millise vana harjumuse võin seljataha jätta?']
 });
 const enough = lesson(5, 4, {
  en: ['Enough for now', 'Name one thing you have already done today. Let it be enough for these few minutes.', 'What effort deserves a little credit?'],
  ru: ['Пока достаточно', 'Назови одно дело, уже сделанное сегодня. Пусть на эти несколько минут его будет достаточно.', 'За что я могу себя похвалить?'],
  be: ['Пакуль хопіць', 'Назаві адну ўжо зробленую сёння справу. Няхай на гэтыя некалькі хвілін яе будзе дастаткова.', 'За што я магу сябе пахваліць?'],
  uk: ['Наразі досить', 'Назви одну вже зроблену сьогодні справу. Нехай на ці кілька хвилин її буде досить.', 'За що я можу себе похвалити?'],
  it: ['Per ora basta', 'Nomina una cosa che hai già fatto oggi. Per questi pochi minuti lascia che basti.', 'Quale mio sforzo merita un riconoscimento?'],
  tr: ['Şimdilik yeter', 'Bugün yaptığın bir şeyi hatırla. Bu birkaç dakika için bu kadarı yeterli olsun.', 'Hangi çabam takdiri hak ediyor?'],
  es: ['Por ahora basta', 'Nombra algo que ya hayas hecho hoy. Deja que eso sea suficiente por unos minutos.', '¿Qué esfuerzo mío merece reconocimiento?'],
  pl: ['Na razie wystarczy', 'Nazwij jedną rzecz, którą już dziś udało ci się zrobić. Niech przez te kilka minut to wystarczy.', 'Za co mogę się dziś pochwalić?'],
  ro: ['Deocamdată e de ajuns', 'Numește un lucru pe care l-ai făcut deja azi. Pentru aceste câteva minute, lasă-l să fie de ajuns.', 'Ce efort al meu merită puțină apreciere?'],
  lt: ['Kol kas gana', 'Įvardyk vieną darbą, kurį šiandien jau atlikai. Tegul šioms kelioms minutėms to pakanka.', 'Už kokias pastangas galiu save pagirti?'],
  lv: ['Pagaidām pietiek', 'Nosauc vienu lietu, ko šodien jau paveici. Lai šajās pāris minūtēs ar to pietiek.', 'Par ko es varu sevi uzslavēt?'],
  et: ['Praeguseks piisab', 'Nimeta üks asi, mille täna juba ära tegid. Las sellest nendeks mõneks minutiks piisab.', 'Millise pingutuse eest võin end tunnustada?']
 });
 const line = lesson(5, 1, {
  en: ['A line in the sand', 'Trace a line in imaginary sand. Keep your own tasks on this side of it.', 'What belongs to someone else?'],
  ru: ['Черта на песке', 'Мысленно проведи черту на песке. Оставь по эту сторону только свои дела.', 'Что мне не обязательно брать на себя?'],
  be: ['Рыса на пяску', 'У думках правядзі рысу на пяску. Пакінь з гэтага боку толькі свае справы.', 'Што мне не абавязкова браць на сябе?'],
  uk: ['Межа на піску', 'Подумки проведи лінію на піску. Залиш по цей бік тільки свої справи.', 'Що мені не обов’язково брати на себе?'],
  it: ['Sulla sabbia', 'Traccia una linea immaginaria sulla sabbia. Da questa parte tieni solo i tuoi compiti.', 'Cosa spetta a qualcun altro?'],
  tr: ['Kumda bir çizgi', 'Kumda hayali bir çizgi çiz. Bu tarafta yalnızca kendi işlerin kalsın.', 'Hangi sorumluluk başkasına ait?'],
  es: ['Una raya en la arena', 'Traza una línea imaginaria en la arena. Deja de este lado solo tus propias tareas.', '¿Qué le corresponde a otra persona?'],
  pl: ['Linia na piasku', 'Narysuj w myślach linię na piasku. Po tej stronie zostaw tylko własne sprawy.', 'Co należy do kogoś innego?'],
  ro: ['O linie în nisip', 'Trasează în gând o linie în nisip. Păstrează de partea ta doar ce ai tu de făcut.', 'Ce îi revine altcuiva?'],
  lt: ['Brūkšnys smėlyje', 'Mintyse nubrėžk smėlyje brūkšnį. Šiapus jo palik tik savo darbus.', 'Kas yra ne mano, o kito žmogaus rūpestis?'],
  lv: ['Svītra smiltīs', 'Domās ievelc svītru smiltīs. Šajā pusē atstāj tikai savus darbus.', 'Kas ir kāda cita ziņā?'],
  et: ['Joon liival', 'Tõmba mõttes liivale joon. Jäta siiapoole joont ainult enda ülesanded.', 'Mis on kellegi teise teha?']
 });
 const room = lesson(10, 6, {
  en: ['Room for two', 'Notice one difficult feeling and one pleasant sensation. Let both be here.', 'What happens when I make room for both?'],
  ru: ['Место для двоих', 'Заметь одно непростое чувство и одно приятное ощущение. Дай место обоим.', 'Каково мне с ними обоими?'],
  be: ['Месца для дваіх', 'Заўваж адно няпростае пачуццё і адно прыемнае адчуванне. Дай месца абодвум.', 'Як мне з імі абодвума?'],
  uk: ['Місце для двох', 'Поміть одне непросте почуття й одне приємне відчуття. Дай місце обом.', 'Як мені з ними обома?'],
  it: ['Spazio per due', 'Nota un’emozione difficile e una sensazione piacevole. Fai spazio a entrambe.', 'Cosa succede quando accolgo entrambe?'],
  tr: ['İkisine de yer', 'Zor bir duyguyu ve hoş bir hissi fark et. İkisine de yer aç.', 'İkisine de yer açınca ne oluyor?'],
  es: ['Sitio para dos', 'Nota una emoción difícil y una sensación agradable. Hazles sitio a las dos.', '¿Qué pasa cuando acojo ambas?'],
  pl: ['Miejsce na jedno i drugie', 'Zauważ jedno trudne uczucie i jedno przyjemne doznanie. Daj miejsce jednemu i drugiemu.', 'Co się dzieje, gdy robię miejsce na oba?'],
  ro: ['Loc pentru amândouă', 'Observă o emoție greu de trăit și o senzație plăcută. Lasă-le pe amândouă să fie aici.', 'Ce se întâmplă când le fac loc amândurora?'],
  lt: ['Vietos abiem', 'Pastebėk vieną sunkų jausmą ir vieną malonų pojūtį. Leisk abiem čia būti.', 'Kas nutinka, kai skiriu vietos abiem?'],
  lv: ['Vieta abām sajūtām', 'Pamani vienu nepatīkamu emociju un vienu patīkamu sajūtu. Ļauj abām būt šeit.', 'Kas notiek, kad es atvēlu vietu abām?'],
  et: ['Ruumi mõlemale', 'Märka üht rasket tunnet ja üht meeldivat aistingut. Lase neil mõlemal siin olla.', 'Mis juhtub, kui teen mõlemale ruumi?']
 });
 const rain = lesson(10, 2, {
  en: ['Rain on glass', 'Picture a raindrop sliding down a window. Let a lingering sentence slide away with it.', 'What can I stop rehearsing?'],
  ru: ['Дождь на стекле', 'Представь, как капля скользит по стеклу. Пусть вместе с ней стечёт застрявшая в голове фраза.', 'Что можно больше не прокручивать в уме?'],
  be: ['Дождж на шкле', 'Уяві, як кропля слізгае па шкле. Няхай разам з ёй сцячэ фраза, якая засела ў галаве.', 'Што можна больш не паўтараць у думках?'],
  uk: ['Дощ на склі', 'Уяви, як крапля ковзає склом. Нехай разом з нею стече фраза, що засіла в голові.', 'Що можна більше не прокручувати в думках?'],
  it: ['Pioggia sul vetro', 'Immagina una goccia che scivola sul vetro. Lascia scorrere con lei una frase che hai in testa.', 'Cosa posso smettere di ripetermi?'],
  tr: ['Camdaki yağmur', 'Camdan süzülen bir damla hayal et. Aklında kalan bir cümle de onunla aksın.', 'Neyi zihnimde tekrarlamayı bırakabilirim?'],
  es: ['Lluvia en el cristal', 'Imagina una gota que resbala por el cristal. Deja que arrastre una frase que te ronda.', '¿Qué puedo dejar de repetirme?'],
  pl: ['Deszcz na szybie', 'Wyobraź sobie kroplę deszczu spływającą po szybie. Niech wraz z nią spłynie zdanie, które wciąż chodzi ci po głowie.', 'Czego nie muszę już powtarzać w myślach?'],
  ro: ['Ploaie pe geam', 'Imaginează-ți o picătură de ploaie alunecând pe geam. Lasă să alunece odată cu ea și fraza care îți tot răsună în minte.', 'Ce pot înceta să tot repet în gând?'],
  lt: ['Lietus ant stiklo', 'Įsivaizduok, kaip lango stiklu žemyn slysta lietaus lašas. Tegul kartu su juo nuslysta ir galvoje įstrigęs sakinys.', 'Ko nebereikia vis kartoti mintyse?'],
  lv: ['Lietus uz rūts', 'Iztēlojies, kā pa loga rūti lejup slīd lietus lāse. Ļauj tai aiznest līdzi teikumu, kas iestrēdzis prātā.', 'Ko es varu beigt atkārtot domās?'],
  et: ['Vihm aknaklaasil', 'Kujutle, kuidas vihmapiisk mööda aknaklaasi alla libiseb. Lase koos sellega minna ka ühel kummitama jäänud lausel.', 'Mida ei pea ma enam mõttes läbi mängima?']
 });
 const empty = lesson(5, 0, {
  en: ['An empty minute', 'Leave the next minute unplanned. Notice the urge to fill it, then wait a moment.', 'What did the quiet make room for?'],
  ru: ['Свободная минута', 'Оставь ближайшую минуту без планов. Заметь желание её заполнить и немного подожди.', 'Для чего в тишине нашлось место?'],
  be: ['Вольная хвіліна', 'Пакінь наступную хвіліну без планаў. Заўваж жаданне яе запоўніць і крыху пачакай.', 'Для чаго ў цішыні знайшлося месца?'],
  uk: ['Вільна хвилина', 'Залиш наступну хвилину без планів. Поміть бажання її заповнити й трохи зачекай.', 'Для чого в тиші знайшлося місце?'],
  it: ['Un minuto libero', 'Lascia il prossimo minuto senza programmi. Nota la voglia di riempirlo e aspetta un po’.', 'A cosa ha fatto spazio il silenzio?'],
  tr: ['Boş bir dakika', 'Önündeki dakikayı plansız bırak. Onu doldurma isteğini fark et ve biraz bekle.', 'Sessizlik neye yer açtı?'],
  es: ['Un minuto libre', 'Deja el próximo minuto sin planes. Nota las ganas de llenarlo y espera un poco.', '¿A qué le hizo sitio el silencio?'],
  pl: ['Wolna minuta', 'Nie planuj nic na najbliższą minutę. Zauważ chęć, żeby ją czymś wypełnić, i poczekaj chwilę.', 'Na co znalazło się miejsce w ciszy?'],
  ro: ['Un minut liber', 'Lasă minutul următor fără planuri. Observă impulsul de a-l umple, apoi mai așteaptă puțin.', 'La ce a făcut loc liniștea?'],
  lt: ['Laisva minutė', 'Kitai minutei nieko neplanuok. Pastebėk norą ją kuo nors užpildyti ir truputį luktelėk.', 'Kam tyloje atsirado vietos?'],
  lv: ['Brīva minūte', 'Nākamajai minūtei neko neplāno. Pamani vēlmi to aizpildīt un mazliet nogaidi.', 'Kam klusumā atradās vieta?'],
  et: ['Vaba minut', 'Jäta järgmine minut plaanideta. Märka soovi seda millegagi täita ja oota veidi.', 'Millele tekkis vaikuses ruumi?']
 });
 const ripples = lesson(10, 1, {
  en: ['Ripples', 'Return to that pebble. If you like, let it fall into the lake and follow the ripples.', 'What feels lighter now?'],
  ru: ['Круги на воде', 'Вернись к тому камешку. Если хочется, опусти его в озеро и проводи взглядом круги на воде.', 'Что теперь стало легче?'],
  be: ['Кругі на вадзе', 'Вярніся да таго каменьчыка. Калі хочаш, апусці яго ў возера і правядзі позіркам кругі на вадзе.', 'Што цяпер стала лягчэй?'],
  uk: ['Кола на воді', 'Повернися до того камінчика. Якщо хочеш, опусти його в озеро й проведи поглядом кола на воді.', 'Що тепер стало легшим?'],
  it: ['Cerchi nell’acqua', 'Ritrova il sassolino. Se vuoi, lascialo cadere nel lago e segui i cerchi nell’acqua.', 'Cosa sento più leggero ora?'],
  tr: ['Sudaki halkalar', 'O çakıl taşına dön. İstersen onu göle bırak ve sudaki halkaları izle.', 'Şimdi ne daha hafif geliyor?'],
  es: ['Círculos en el agua', 'Vuelve a aquella piedrita. Si quieres, déjala caer en el lago y sigue los círculos en el agua.', '¿Qué pesa menos ahora?'],
  pl: ['Kręgi na wodzie', 'Wróć myślami do kamyka. Jeśli chcesz, upuść go do jeziora i śledź wzrokiem kręgi na wodzie.', 'Co jest teraz lżejsze?'],
  ro: ['Cercuri pe apă', 'Întoarce-te cu gândul la pietricică. Dacă vrei, las-o să cadă în lac și urmărește cercurile de pe apă.', 'Ce mi se pare mai ușor acum?'],
  lt: ['Ratilai vandenyje', 'Prisimink tą akmenėlį. Jei nori, paleisk jį į ežerą ir akimis palydėk vandeniu sklindančius ratilus.', 'Kas dabar atrodo lengviau?'],
  lv: ['Apļi uz ūdens', 'Atceries to akmentiņu. Ja vēlies, ļauj tam iekrist ezerā un ar skatienu seko apļiem uz ūdens.', 'Kas tagad šķiet vieglāk?'],
  et: ['Ringid vee peal', 'Meenuta seda kivikest. Kui soovid, lase sel järve kukkuda ja jälgi pilguga veepinnal laienevaid ringe.', 'Mis tundub nüüd kergem?']
 });
 const bowl = lesson(10, 6, {
  en: ['Singing bowls', 'At a comfortable volume, follow one note as it blends into the next.', 'Where did the tones seem to meet?'],
  ru: ['Поющие чаши', 'Выбери комфортную громкость. Проследи, как одна нота переливается в другую.', 'Где встретились эти звуки?'],
  be: ['Чашы, якія спяваюць', 'Выберы зручную гучнасць. Паслухай, як адна нота пераліваецца ў другую.', 'Дзе сустрэліся гэтыя гукі?'],
  uk: ['Співочі чаші', 'Вибери комфортну гучність. Простеж, як одна нота переливається в іншу.', 'Де зустрілися ці звуки?'],
  it: ['Campane tibetane', 'Scegli un volume gradevole. Segui una nota mentre si fonde con quella successiva.', 'Dove si sono incontrati i suoni?'],
  tr: ['Ses çanakları', 'Rahat bir ses düzeyi seç. Bir notanın diğerine karışmasını dinle.', 'Sesler nerede buluştu?'],
  es: ['Cuencos sonoros', 'Elige un volumen agradable. Sigue una nota mientras se funde con la siguiente.', '¿Dónde se encontraron los sonidos?'],
  pl: ['Śpiewające misy', 'Ustaw głośność tak, by było ci przyjemnie. Wsłuchaj się w to, jak jeden ton przechodzi w drugi.', 'Gdzie spotkały się te dźwięki?'],
  ro: ['Boluri cântătoare', 'Reglează volumul după plac. Urmărește cum o notă se împletește cu următoarea.', 'Unde mi s-a părut că se întâlnesc sunetele?'],
  lt: ['Dainuojantys dubenys', 'Pasirink malonų garsumą. Įsiklausyk, kaip viena nata susilieja su kita.', 'Kur šie garsai susitiko?'],
  lv: ['Dziedošās bļodas', 'Izvēlies sev patīkamu skaļumu. Ieklausies, kā viena nots saplūst ar nākamo.', 'Kur šīs skaņas sastapās?'],
  et: ['Helikausid', 'Vali endale sobiv helitugevus. Kuulata, kuidas üks noot sulab kokku järgmisega.', 'Kus need helid kokku said?']
 });
 const gong = lesson(5, 3, {
  en: ['After the gong', 'Listen for the last trace of each tone. Stay with the quiet until the next one arrives.', 'When does sound become silence?'],
  ru: ['После гонга', 'Проследи за каждым звуком до конца. Побудь в тишине до следующего удара.', 'Когда звук становится тишиной?'],
  be: ['Пасля гонга', 'Услухайся ў кожны гук да канца. Пабудзь у цішыні да наступнага ўдару.', 'Калі гук робіцца цішынёй?'],
  uk: ['Після гонга', 'Дослухайся до кожного звуку до кінця. Побудь у тиші до наступного удару.', 'Коли звук стає тишею?'],
  it: ['Dopo il gong', 'Ascolta l’ultima traccia di ogni suono. Resta nel silenzio fino al prossimo rintocco.', 'Quando il suono diventa silenzio?'],
  tr: ['Gongun ardından', 'Her sesin son izini dinle. Bir sonraki vuruşa kadar sessizlikte kal.', 'Ses ne zaman sessizliğe dönüşüyor?'],
  es: ['Tras el gong', 'Escucha el último rastro de cada sonido. Descansa en el silencio hasta el siguiente golpe.', '¿Cuándo se vuelve silencio el sonido?'],
  pl: ['Po uderzeniu gongu', 'Wsłuchaj się w każdy dźwięk, aż całkiem wybrzmi. Pobądź w ciszy do następnego uderzenia.', 'Kiedy dźwięk staje się ciszą?'],
  ro: ['După bătaia gongului', 'Ascultă fiecare sunet până se stinge de tot. Rămâi în liniște până la următoarea bătaie.', 'Când se preschimbă sunetul în liniște?'],
  lt: ['Nuaidėjus gongui', 'Įsiklausyk į kiekvieną garsą, kol jis visai išnyks. Pabūk tyloje iki kito dūžio.', 'Kada garsas virsta tyla?'],
  lv: ['Pēc gonga sitiena', 'Ieklausies katrā skaņā, līdz tā pavisam izgaist. Paliec klusumā līdz nākamajam sitienam.', 'Kad skaņa kļūst par klusumu?'],
  et: ['Pärast gongilööki', 'Kuulata iga heli, kuni selle viimane kaja vaibub. Ole vaikuses järgmise löögini.', 'Millal saab helist vaikus?']
 });
 const surf = lesson(15, 1, {
  en: ['Layers of water', 'Listen beneath the brighter hiss of the waves for the low, steady sound of water.', 'Which sound invites me to stay?'],
  ru: ['Глубина воды', 'За тихим шелестом волн попробуй услышать низкий, ровный гул воды.', 'С каким звуком хочется побыть подольше?'],
  be: ['Глыбіня вады', 'За лёгкім шолахам хваляў пачуй нізкі, роўны гул вады.', 'З якім гукам хочацца пабыць даўжэй?'],
  uk: ['Глибина води', 'За легким шелестом хвиль почуй низький, рівний гул води.', 'З яким звуком хочеться побути довше?'],
  it: ['Suoni d’acqua', 'Sotto il fruscio più acuto delle onde cerca il suono basso e costante dell’acqua.', 'Quale suono mi invita a restare?'],
  tr: ['Suyun katmanları', 'Dalgaların ince hışırtısının altında suyun alçak, sürekli uğultusunu dinle.', 'Hangi ses beni kalmaya çağırıyor?'],
  es: ['Capas de agua', 'Bajo el roce agudo de las olas, busca el rumor grave y constante del agua.', '¿Qué sonido me invita a quedarme?'],
  pl: ['Głosy wody', 'Wsłuchaj się w niski, jednostajny pomruk wody ukryty pod wyższym szumem fal.', 'Przy którym dźwięku mam ochotę zostać dłużej?'],
  ro: ['Glasurile apei', 'Dincolo de freamătul ascuțit al valurilor, ascultă vuietul grav și constant al apei.', 'Ce sunet mă îndeamnă să mai rămân?'],
  lt: ['Vandens balsai', 'Už skardesnio bangų šniokštimo pabandyk išgirsti žemą, tolygų vandens ūžesį.', 'Kurio garso norėtųsi klausytis ilgiau?'],
  lv: ['Ūdens balsis', 'Aiz viļņu gaišajām šalkām mēģini sadzirdēt zemu, vienmērīgu ūdens dūkoņu.', 'Kurā skaņā man gribas ieklausīties ilgāk?'],
  et: ['Vee hääled', 'Püüa lainete heledama kahina all kuulda vee madalat ühtlast müha.', 'Millist heli tahaksin kauem kuulata?']
 });
 const message = lesson(1, 0, {
  en: ['Before I reply', 'Let your hands rest. Take three ordinary breaths before choosing your words.', 'What do I actually want to say?'],
  ru: ['Перед ответом', 'Дай рукам отдохнуть. Сделай три обычных вдоха, прежде чем подбирать слова.', 'Что я на самом деле хочу сказать?'],
  be: ['Перад адказам', 'Дай рукам адпачыць. Зрабі тры спакойныя ўдыхі, перш чым падбіраць словы.', 'Што я насамрэч хачу сказаць?'],
  uk: ['Перед відповіддю', 'Дай рукам відпочити. Зроби три звичайні вдихи, перш ніж добирати слова.', 'Що я насправді хочу сказати?'],
  it: ['Prima di rispondere', 'Riposa le mani. Fai tre respiri naturali prima di scegliere le parole.', 'Che cosa voglio dire davvero?'],
  tr: ['Yanıt vermeden önce', 'Ellerini dinlendir. Sözcüklerini seçmeden önce üç doğal nefes al.', 'Aslında ne söylemek istiyorum?'],
  es: ['Antes de responder', 'Deja descansar las manos. Respira tres veces a tu ritmo antes de elegir las palabras.', '¿Qué quiero decir de verdad?'],
  pl: ['Zanim odpowiem', 'Daj dłoniom odpocząć. Zanim zaczniesz dobierać słowa, weź trzy zwyczajne oddechy.', 'Co tak naprawdę chcę powiedzieć?'],
  ro: ['Înainte să răspund', 'Lasă-ți mâinile să se odihnească. Respiră de trei ori în ritmul tău înainte să-ți alegi cuvintele.', 'Ce vreau să spun de fapt?'],
  lt: ['Prieš atsakant', 'Leisk rankoms pailsėti. Tris kartus ramiai įkvėpk ir tik tada rinkis žodžius.', 'Ką iš tiesų noriu pasakyti?'],
  lv: ['Pirms atbildu', 'Ļauj rokām atpūsties. Pirms izvēlies vārdus, trīs reizes ieelpo kā parasti.', 'Ko es patiesībā gribu pateikt?'],
  et: ['Enne kui vastan', 'Lase kätel puhata. Enne kui sõnu valima hakkad, tee kolm tavalist hingetõmmet.', 'Mida ma tegelikult öelda tahan?']
 });
 const eyes = lesson(1, 4, {
  en: ['Beyond the screen', 'Look away from the screen. Find the farthest patch of light and let your eyes rest there.', 'What color did I find?'],
  ru: ['За экраном', 'Отведи взгляд от экрана. Найди самое далёкое светлое пятно и дай глазам отдохнуть.', 'Какого оно цвета?'],
  be: ['За экранам', 'Адвядзі позірк ад экрана. Знайдзі самую далёкую светлую пляму і дай вачам адпачыць.', 'Якога яна колеру?'],
  uk: ['За екраном', 'Відведи погляд від екрана. Знайди найдальшу світлу пляму й дай очам відпочити.', 'Якого вона кольору?'],
  it: ['Oltre lo schermo', 'Distogli lo sguardo dallo schermo. Cerca la chiazza di luce più lontana e riposa lì gli occhi.', 'Di che colore è?'],
  tr: ['Ekranın ötesi', 'Bakışlarını ekrandan uzaklaştır. En uzaktaki aydınlık alanı bul ve gözlerini orada dinlendir.', 'Hangi rengi buldum?'],
  es: ['Más allá de la pantalla', 'Aparta la vista de la pantalla. Busca la zona de luz más lejana y descansa allí los ojos.', '¿De qué color es?'],
  pl: ['Poza ekranem', 'Oderwij wzrok od ekranu. Znajdź najdalszą plamę światła i pozwól oczom na niej odpocząć.', 'Jakiego jest koloru?'],
  ro: ['Dincolo de ecran', 'Ridică privirea de la ecran. Găsește cea mai îndepărtată pată de lumină și lasă-ți ochii să se odihnească acolo.', 'Ce culoare are?'],
  lt: ['Anapus ekrano', 'Nukreipk žvilgsnį nuo ekrano. Surask tolimiausią šviesos lopinėlį ir leisk akims ties juo pailsėti.', 'Kokios jis spalvos?'],
  lv: ['Prom no ekrāna', 'Novērs skatienu no ekrāna. Sameklē vistālāko gaismas plankumu un ļauj skatienam tur atpūsties.', 'Kādā krāsā tas ir?'],
  et: ['Ekraanist kaugemal', 'Tõsta pilk ekraanilt. Leia kõige kaugem valguslaik ja lase silmadel sellel puhata.', 'Mis värvi see on?']
 });
 const between = lesson(3, 2, {
  en: ['Between tasks', 'Name what you just finished. Listen to the rain before you begin the next thing.', 'What deserves my attention next?'],
  ru: ['Между делами', 'Вспомни последнее завершённое дело. Послушай дождь, прежде чем браться за следующее дело.', 'Чему теперь стоит уделить внимание?'],
  be: ['Паміж справамі', 'Успомні апошнюю зробленую справу. Паслухай дождж, перш чым брацца за наступную справу.', 'Чаму цяпер варта надаць увагу?'],
  uk: ['Між справами', 'Згадай останню завершену справу. Послухай дощ, перш ніж братися за наступну справу.', 'Чому тепер варто приділити увагу?'],
  it: ['Tra due impegni', 'Dai un nome a quello che hai appena finito. Ascolta la pioggia prima di ricominciare.', 'Cosa merita ora la mia attenzione?'],
  tr: ['İki iş arasında', 'Az önce bitirdiğin işin adını söyle. Sonrakine başlamadan önce yağmuru dinle.', 'Şimdi neye dikkat vermeliyim?'],
  es: ['Entre tareas', 'Nombra lo que acabas de terminar. Escucha la lluvia antes de empezar la siguiente tarea.', '¿Qué merece ahora mi atención?'],
  pl: ['Między zajęciami', 'Nazwij to, co właśnie udało ci się skończyć. Zanim zabierzesz się za coś nowego, posłuchaj deszczu.', 'Czemu warto teraz poświęcić uwagę?'],
  ro: ['Între două treburi', 'Numește lucrul pe care tocmai l-ai terminat. Ascultă ploaia înainte să te apuci de următorul.', 'Ce merită acum atenția mea?'],
  lt: ['Tarp darbų', 'Įvardyk ką tik užbaigtą darbą. Pasiklausyk lietaus ir tik tada imkis kito.', 'Kam dabar verta skirti dėmesio?'],
  lv: ['Starp darbiem', 'Nosauc darbu, ko tikko pabeidzi. Pirms ķeries pie nākamā, paklausies, kā līst lietus.', 'Kam tagad vērts pievērst uzmanību?'],
  et: ['Toimetuste vahel', 'Ütle endale, millise töö sa just lõpetasid. Enne kui võtad ette järgmise, kuula vihma.', 'Millele tasub nüüd tähelepanu pöörata?']
 });

 return [
  {
   id: 'beginning',
   titles: {en:'21 Days to a New Breath', ru:'21 день до нового вдоха', be:'21 дзень да новага дыхання', uk:'21 день до нового подиху', it:'21 giorni per un nuovo respiro', tr:'Yeni Bir Nefese 21 Gün', es:'21 días para un nuevo aliento', pl:'21 dni do nowego oddechu', ro:'21 de zile pentru un nou suflu', lt:'21 diena iki naujo įkvėpimo', lv:'21 diena līdz jaunai ieelpai', et:'21 päeva uue hingamiseni'},
   lessons: [
    shore, air, birds, dome, snow, word, paper,
    bag, hands, boat, voice, door, path, tide,
    morning, step, thanks, anotherLanguage, returnToLake, lights, letter
   ]
  },
  {
   id: 'first',
   titles: {en:'The First Breath', ru:'Первый вдох', be:'Першы ўдых', uk:'Перший вдих', it:'Il primo respiro', tr:'İlk Nefes', es:'El primer aliento', pl:'Pierwszy oddech', ro:'Prima respirație', lt:'Pirmas įkvėpimas', lv:'Pirmā ieelpa', et:'Esimene hingetõmme'},
   lessons: [seat, palm, count, gaze, label, senses, ritual]
  },
  {
   id: 'night',
   titles: {en:'Seven Nights by the Lake', ru:'Семь ночей у озера', be:'Сем начэй ля возера', uk:'Сім ночей біля озера', it:'Sette notti sul lago', tr:'Göl Kıyısında Yedi Gece', es:'Siete noches junto al lago', pl:'Siedem nocy nad jeziorem', ro:'Șapte nopți pe malul lacului', lt:'Septynios naktys prie ežero', lv:'Septiņas naktis pie ezera', et:'Seitse ööd järve ääres'},
   lessons: [pillow, face, quilt, shelf, crickets, lamp, moon]
  },
  {
   id: 'release',
   titles: {en:'Letting Go', ru:'Учимся отпускать', be:'Вучымся адпускаць', uk:'Вчимося відпускати', it:'Lasciare andare', tr:'Bırakabilmek', es:'Aprender a soltar', pl:'Sztuka odpuszczania', ro:'Învăț să dau drumul', lt:'Mokomės paleisti', lv:'Mācāmies atlaist', et:'Lahtilaskmine'},
   lessons: [stone, knots, leaf, weather, margins, pace, distance, footprints, enough, line, room, rain, empty, ripples]
  },
  {
   id: 'sound',
   titles: {en:'Sound Healing', ru:'Звуковые практики', be:'Гукавыя практыкі', uk:'Звукові практики', it:'Bagni sonori', tr:'Ses Banyoları', es:'Baños de sonido', pl:'Kąpiele w dźwiękach', ro:'Băi de sunet', lt:'Garsų vonios', lv:'Skaņu peldes', et:'Helirännakud'},
   lessons: [bowl, gong, surf]
  },
  {
   id: 'pause',
   titles: {en:'One Minute for Myself', ru:'Минута для себя', be:'Хвіліна для сябе', uk:'Хвилина для себе', it:'Un minuto per me', tr:'Kendime Bir Dakika', es:'Un minuto para mí', pl:'Minuta dla siebie', ro:'Un minut pentru mine', lt:'Minutė sau', lv:'Minūte sev', et:'Minut iseendale'},
   lessons: [message, eyes, between]
  }
 ];
})();
