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
  es: ['A la orilla', 'Apoya los pies en el suelo. Siente ese apoyo durante tres respiraciones.', '¿Qué me sostiene hoy?']
 });
 const air = lesson(3, 2, {
  en: ['The first breath', 'Notice where the air feels cool as it enters and warm as it leaves.', 'Where do I feel my breath most clearly?'],
  ru: ['Первый вдох', 'Заметь, где чувствуется прохлада на вдохе и тепло на выдохе.', 'Где я яснее всего ощущаю дыхание?'],
  be: ['Першы ўдых', 'Адчуй, дзе на ўдыху прахалодна, а на выдыху цёпла.', 'Дзе я найлепш адчуваю дыханне?'],
  uk: ['Перший вдих', 'Відчуй, де на вдиху прохолодно, а на видиху тепло.', 'Де я найвиразніше відчуваю дихання?'],
  it: ['Il primo respiro', 'Senti dove l’aria è fresca quando entra e calda quando esce.', 'Dove sento meglio il respiro?'],
  tr: ['İlk nefes', 'Havanın girerken serinliğini, çıkarken sıcaklığını nerede hissettiğine dikkat et.', 'Nefesimi en net nerede hissediyorum?'],
  es: ['El primer aliento', 'Nota dónde sientes el aire fresco al entrar y tibio al salir.', '¿Dónde siento con más claridad la respiración?']
 });
 const birds = lesson(3, 4, {
  en: ['Near and far', 'Listen for the farthest sound you can hear. Come back to the nearest.', 'What do I usually miss?'],
  ru: ['Близко и далеко', 'Прислушайся к самому далёкому звуку. Вернись к самому близкому.', 'Что я обычно не замечаю?'],
  be: ['Блізка і далёка', 'Прыслухайся да самага далёкага гуку. Вярніся да найбліжэйшага.', 'Чаго я звычайна не заўважаю?'],
  uk: ['Близько й далеко', 'Прислухайся до найдальшого звуку. Повернися до найближчого.', 'Чого я зазвичай не помічаю?'],
  it: ['Vicino e lontano', 'Ascolta il suono più lontano che riesci a sentire. Torna al più vicino.', 'Cosa mi sfugge di solito?'],
  tr: ['Yakın ve uzak', 'Duyabildiğin en uzak sese kulak ver. Sonra en yakındaki sese dön.', 'Genelde neyi gözden kaçırıyorum?'],
  es: ['Cerca y lejos', 'Escucha el sonido más lejano que alcances a oír. Vuelve al más cercano.', '¿Qué suelo pasar por alto?']
 });
 const dome = lesson(5, 6, {
  en: ['Inside the dome', 'Picture the warm light under the dome. Find a place to sit in it.', 'Where can I be myself?'],
  ru: ['Под куполом', 'Представь тёплый свет под куполом. Найди в этом свете место для себя.', 'Где я могу быть собой?'],
  be: ['Пад купалам', 'Уяві цёплае святло пад купалам. Знайдзі ў гэтым святле месца для сябе.', 'Дзе я магу быць сабой?'],
  uk: ['Під куполом', 'Уяви тепле світло під куполом. Знайди в цьому світлі місце для себе.', 'Де я можу бути собою?'],
  it: ['Sotto la cupola', 'Immagina la luce calda sotto la cupola. Scegli un angolo in cui sederti.', 'Dove mi sento a mio agio?'],
  tr: ['Kubbenin altında', 'Kubbenin altındaki sıcak ışığı hayal et. Kendine orada oturacak bir yer bul.', 'Nerede kendim olabiliyorum?'],
  es: ['Bajo la cúpula', 'Imagina la luz cálida bajo la cúpula. Elige un rincón para sentarte.', '¿Dónde puedo ser yo?']
 });
 const snow = lesson(5, 0, {
  en: ['Snow on the lake', 'Let each thought land like a snowflake on water. Watch what happens next.', 'Which thought keeps coming back?'],
  ru: ['Снег над озером', 'Представь, как каждая мысль падает снежинкой на воду. Понаблюдай, что будет дальше.', 'Какая мысль возвращается?'],
  be: ['Снег над возерам', 'Уяві, як кожная думка падае сняжынкай на ваду. Паназірай, што будзе далей.', 'Якая думка вяртаецца?'],
  uk: ['Сніг над озером', 'Уяви, як кожна думка падає сніжинкою на воду. Поспостерігай, що буде далі.', 'Яка думка повертається?'],
  it: ['Neve sul lago', 'Lascia che ogni pensiero si posi come un fiocco di neve sull’acqua. Osserva cosa accade.', 'Quale pensiero continua a tornare?'],
  tr: ['Gölde kar', 'Her düşünce bir kar tanesi gibi suya konsun. Sonra ne olduğunu izle.', 'Hangi düşünce tekrar tekrar geliyor?'],
  es: ['Nieve en el lago', 'Deja que cada pensamiento caiga como un copo de nieve sobre el agua. Observa qué pasa.', '¿Qué pensamiento vuelve una y otra vez?']
 });
 const word = lesson(3, 3, {
  en: ['One word', 'Choose a word for how you want to feel. Whisper it once, then listen.', 'What word will I carry today?'],
  ru: ['Одно слово', 'Назови одним словом то, что хочется почувствовать. Прошепчи его и прислушайся.', 'Какое слово я возьму с собой сегодня?'],
  be: ['Адно слова', 'Назаві адным словам тое, што хочацца адчуць. Прашапчы яго і прыслухайся.', 'Якое слова я вазьму з сабой сёння?'],
  uk: ['Одне слово', 'Назви одним словом те, що хочеться відчути. Прошепочи його й прислухайся.', 'Яке слово я візьму із собою сьогодні?'],
  it: ['Una parola', 'Scegli una parola che esprima come vuoi sentirti. Sussurrala una volta, poi ascolta.', 'Quale parola porterò con me oggi?'],
  tr: ['Tek kelime', 'Nasıl hissetmek istediğini anlatan bir kelime seç. Bir kez fısılda ve dinle.', 'Bugün hangi kelime bana eşlik edecek?'],
  es: ['Una palabra', 'Elige una palabra que exprese cómo quieres sentirte. Susúrrala una vez y escucha.', '¿Qué palabra me acompañará hoy?']
 });
 const paper = lesson(5, 1, {
  en: ['A blank page', 'Imagine a notebook on your knees. Slowly trace one wish on the page with a finger.', 'What do I really want?'],
  ru: ['Чистый лист', 'Представь тетрадь на коленях. Медленно выведи пальцем на бумаге одно желание.', 'Чего я на самом деле хочу?'],
  be: ['Чысты аркуш', 'Уяві сшытак на каленях. Павольна выведзі пальцам на паперы адно жаданне.', 'Чаго я насамрэч хачу?'],
  uk: ['Чистий аркуш', 'Уяви зошит на колінах. Повільно виведи пальцем на папері одне бажання.', 'Чого я насправді хочу?'],
  it: ['Una pagina bianca', 'Immagina un quaderno sulle ginocchia. Scrivi piano un desiderio con un dito.', 'Che cosa desidero davvero?'],
  tr: ['Boş bir sayfa', 'Dizlerinde bir defter hayal et. Parmağınla sayfaya yavaşça bir dilek yaz.', 'Gerçekten ne istiyorum?'],
  es: ['Una página en blanco', 'Imagina un cuaderno en el regazo. Escribe despacio un deseo con el dedo.', '¿Qué deseo de verdad?']
 });
 const bag = lesson(5, 2, {
  en: ['The heavy bag', 'Picture setting a heavy bag down on the shore. Let your shoulders follow.', 'What can I put down for now?'],
  ru: ['Тяжёлая сумка', 'Представь, как ставишь тяжёлую сумку на берег. Позволь плечам опуститься.', 'Что я могу пока отложить?'],
  be: ['Цяжкая торба', 'Уяві, як ставіш цяжкую торбу на бераг. Дазволь плячам апусціцца.', 'Што я магу пакуль адкласці?'],
  uk: ['Важка сумка', 'Уяви, як ставиш важку сумку на берег. Дозволь плечам опуститися.', 'Що я можу поки що відкласти?'],
  it: ['La borsa pesante', 'Immagina di posare una borsa pesante sulla riva. Lascia scendere le spalle.', 'Quale peso posso lasciare qui per ora?'],
  tr: ['Ağır çanta', 'Ağır bir çantayı kıyıya bıraktığını hayal et. Omuzlarını serbest bırak.', 'Şimdilik neyi bırakabilirim?'],
  es: ['La maleta', 'Imagina que dejas una maleta pesada en la orilla. Deja que bajen los hombros.', '¿Qué peso puedo dejar aquí por ahora?']
 });
 const hands = lesson(1, 0, {
  en: ['Open hands', 'Uncurl your fingers one by one. Rest your palms facing up.', 'What am I ready to receive?'],
  ru: ['Открытые ладони', 'Разожми пальцы один за другим. Положи руки ладонями вверх.', 'Что мне хочется принять?'],
  be: ['Адкрытыя далоні', 'Разагні пальцы адзін за адным. Пакладзі рукі далонямі ўверх.', 'Што мне хочацца прыняць?'],
  uk: ['Відкриті долоні', 'Розігни пальці один за одним. Поклади руки долонями догори.', 'Що мені хочеться прийняти?'],
  it: ['Mani aperte', 'Distendi le dita una alla volta. Appoggia le mani con i palmi verso l’alto.', 'Cosa posso accogliere?'],
  tr: ['Açık avuçlar', 'Parmaklarını tek tek aç. Ellerini avuçların yukarı bakacak şekilde dinlendir.', 'Neyi kabul etmeye hazırım?'],
  es: ['Manos abiertas', 'Estira los dedos uno a uno. Descansa con las palmas hacia arriba.', '¿Qué puedo recibir?']
 });
 const boat = lesson(5, 1, {
  en: ['A white sail', 'Place one “I should” on the little boat. Watch the sail drift away.', 'Whose expectation was that?'],
  ru: ['Белый парус', 'Положи одно своё «надо» в лодку. Проследи, как удаляется парус.', 'Кто этого от меня ждал?'],
  be: ['Белы ветразь', 'Пакладзі адно сваё «трэба» ў лодку. Паназірай, як аддаляецца ветразь.', 'Хто гэтага ад мяне чакаў?'],
  uk: ['Біле вітрило', 'Поклади одне своє «треба» в човен. Простеж, як віддаляється вітрило.', 'Хто цього від мене чекав?'],
  it: ['Una vela bianca', 'Metti un «dovrei» sulla barca. Guarda la vela allontanarsi.', 'Chi se lo aspettava da me?'],
  tr: ['Beyaz yelken', 'Bir “yapmalıyım” düşüncesini tekneye bırak. Yelkenin uzaklaşmasını izle.', 'Bu kimin beklentisiydi?'],
  es: ['Una vela blanca', 'Deja un «debería» en la barca. Mira cómo se aleja la vela.', '¿Quién esperaba eso de mí?']
 });
 const voice = lesson(5, 6, {
  en: ['A kinder voice', 'Think of a small mistake. Speak to yourself as you would to a dear friend.', 'Which words felt kind?'],
  ru: ['Голос друга', 'Вспомни небольшую оплошность. Поговори с собой, как с близким другом.', 'Какие слова меня согрели?'],
  be: ['Голас сябра', 'Успомні невялікую памылку. Пагавары з сабой, як з блізкім сябрам.', 'Якія словы мяне сагрэлі?'],
  uk: ['Голос друга', 'Згадай невелику помилку. Поговори із собою, як із близьким другом.', 'Які слова мене зігріли?'],
  it: ['Una voce gentile', 'Ricorda un piccolo errore. Parlati come parleresti a una persona cara.', 'Quali parole mi hanno fatto bene?'],
  tr: ['Bir dostun sesi', 'Küçük bir hatanı hatırla. Kendinle yakın bir dostunla konuşur gibi konuş.', 'Hangi sözler içimi ısıttı?'],
  es: ['Una voz amable', 'Recuerda un pequeño error. Háblate como le hablarías a alguien que quieres.', '¿Qué palabras me hicieron bien?']
 });
 const door = lesson(5, 4, {
  en: ['The open door', 'Imagine opening the door of the dome. Take in the air before you step outside.', 'What would freedom look like today?'],
  ru: ['Открытая дверь', 'Представь, как открываешь дверь купола. Вдохни свежий воздух, прежде чем выйти.', 'В чём сегодня моя свобода?'],
  be: ['Адчыненыя дзверы', 'Уяві, як адчыняеш дзверы купала. Удыхні свежае паветра, перш чым выйсці.', 'У чым сёння мая свабода?'],
  uk: ['Відчинені двері', 'Уяви, як відчиняєш двері купола. Вдихни свіже повітря, перш ніж вийти.', 'У чому сьогодні моя свобода?'],
  it: ['La porta aperta', 'Immagina di aprire la porta della cupola. Respira l’aria fresca prima di uscire.', 'Che forma ha la libertà oggi?'],
  tr: ['Açık kapı', 'Kubbenin kapısını açtığını hayal et. Dışarı adım atmadan önce temiz havayı içine çek.', 'Bugün özgürlük benim için ne demek?'],
  es: ['La puerta abierta', 'Imagina que abres la puerta de la cúpula. Respira el aire fresco antes de salir.', '¿Cómo sería sentirme libre hoy?']
 });
 const path = lesson(5, 5, {
  en: ['The path home', 'Picture the way home from the lake. Notice one thing you want to take with you.', 'What feels like home to me?'],
  ru: ['Дорога домой', 'Представь дорогу от озера домой. Заметь что-нибудь, что хочется взять с собой.', 'Что даёт мне ощущение дома?'],
  be: ['Дарога дадому', 'Уяві дарогу ад возера дадому. Заўваж нешта, што хочацца ўзяць з сабой.', 'Што дае мне адчуванне дому?'],
  uk: ['Дорога додому', 'Уяви дорогу від озера додому. Поміть щось, що хочеться взяти із собою.', 'Що дає мені відчуття дому?'],
  it: ['Verso casa', 'Immagina il sentiero dal lago a casa. Nota qualcosa che vorresti portare con te.', 'Cosa mi fa sentire a casa?'],
  tr: ['Eve giden yol', 'Gölden eve uzanan yolu hayal et. Yanına almak istediğin bir şeyi fark et.', 'Ne zaman kendimi evimde hissediyorum?'],
  es: ['Camino a casa', 'Imagina el camino del lago a casa. Fíjate en algo que quieras llevarte.', '¿Qué me hace sentir en casa?']
 });
 const tide = lesson(10, 1, {
  en: ['Out to sea', 'Imagine the lake widening into the ocean. Soften your gaze at the horizon.', 'What seems possible now?'],
  ru: ['К океану', 'Представь, как озеро становится океаном. Позволь взгляду отдохнуть на горизонте.', 'Что теперь кажется возможным?'],
  be: ['Да акіяна', 'Уяві, як возера робіцца акіянам. Дай позірку адпачыць на даляглядзе.', 'Што цяпер здаецца магчымым?'],
  uk: ['До океану', 'Уяви, як озеро стає океаном. Дай погляду відпочити на обрії.', 'Що тепер здається можливим?'],
  it: ['Verso il mare', 'Immagina che il lago si allarghi fino a diventare oceano. Riposa lo sguardo sull’orizzonte.', 'Cosa mi sembra possibile ora?'],
  tr: ['Okyanusa doğru', 'Gölün genişleyip okyanusa dönüştüğünü hayal et. Bakışlarını ufukta dinlendir.', 'Şimdi neler mümkün görünüyor?'],
  es: ['Hacia el mar', 'Imagina que el lago se ensancha hasta ser océano. Descansa la mirada en el horizonte.', '¿Qué parece posible ahora?']
 });
 const morning = lesson(3, 4, {
  en: ['Before breakfast', 'Rehearse the first minute of tomorrow. Give one breath to a small new ritual.', 'What can I do before breakfast?'],
  ru: ['До завтрака', 'Представь первую минуту завтрашнего дня. Посвяти один вдох новому маленькому ритуалу.', 'Что я могу сделать до завтрака?'],
  be: ['Да сняданку', 'Уяві першую хвіліну заўтрашняга дня. Прысвяці адзін удых новаму маленькаму рытуалу.', 'Што я магу зрабіць да сняданку?'],
  uk: ['До сніданку', 'Уяви першу хвилину завтрашнього дня. Присвяти один вдих новому маленькому ритуалу.', 'Що я можу зробити до сніданку?'],
  it: ['Prima di colazione', 'Immagina il primo minuto di domani. Dedica un respiro a un piccolo rito nuovo.', 'Cosa posso fare prima di colazione?'],
  tr: ['Kahvaltıdan önce', 'Yarının ilk dakikasını hayal et. Yeni, küçük bir alışkanlığa bir nefes ayır.', 'Kahvaltıdan önce ne yapabilirim?'],
  es: ['Antes de desayunar', 'Imagina el primer minuto de mañana. Dedica un respiro a un pequeño ritual nuevo.', '¿Qué puedo hacer antes de desayunar?']
 });
 const step = lesson(5, 1, {
  en: ['One small promise', 'Recall a wish. Picture the smallest step toward it, right down to the first movement.', 'What promise can I keep even on a hard day?'],
  ru: ['Одно обещание', 'Вспомни своё желание. Представь крошечный шаг к нему, вплоть до первого движения.', 'Какое обещание я сдержу даже в трудный день?'],
  be: ['Адно абяцанне', 'Успомні сваё жаданне. Уяві маленькі крок да яго, аж да першага руху.', 'Якое абяцанне я стрымаю нават у цяжкі дзень?'],
  uk: ['Одна обіцянка', 'Згадай своє бажання. Уяви крихітний крок до нього, аж до першого руху.', 'Якої обіцянки я дотримаюся навіть у важкий день?'],
  it: ['Una promessa', 'Ripensa a un desiderio. Immagina il passo più piccolo per avvicinarti, fino al primo gesto.', 'Quale promessa posso mantenere anche nei giorni difficili?'],
  tr: ['Küçük bir söz', 'Bir dileğini hatırla. Ona doğru atabileceğin en küçük adımı, ilk hareketine kadar hayal et.', 'Zor bir günde bile hangi sözü tutabilirim?'],
  es: ['Una promesa', 'Recuerda un deseo. Imagina el paso más pequeño para acercarte a él, hasta el primer gesto.', '¿Qué promesa puedo cumplir incluso en un día difícil?']
 });
 const thanks = lesson(5, 6, {
  en: ['A hand to hold', 'Remember a small kindness. Silently thank the person who offered it.', 'Whose kindness can I pass on?'],
  ru: ['Рука помощи', 'Вспомни маленькое доброе дело. Мысленно поблагодари того, кто его сделал.', 'Чью доброту я могу передать дальше?'],
  be: ['Рука дапамогі', 'Успомні маленькую добрую справу. У думках падзякуй за яе чалавеку.', 'Чыю дабрыню я магу перадаць далей?'],
  uk: ['Рука допомоги', 'Згадай маленький добрий вчинок. Подумки подякуй людині за нього.', 'Чию доброту я можу передати далі?'],
  it: ['Una mano tesa', 'Ricorda un piccolo gesto gentile. Ringrazia in silenzio chi l’ha fatto.', 'Quale gentilezza posso offrire a mia volta?'],
  tr: ['Uzanan bir el', 'Küçük bir iyiliği hatırla. Bunu yapan kişiye içinden teşekkür et.', 'Hangi iyiliği bir başkasına yapabilirim?'],
  es: ['Una mano amiga', 'Recuerda un gesto amable. Dale las gracias en silencio a quien lo tuvo contigo.', '¿Qué gesto puedo tener ahora con otra persona?']
 });
 const anotherLanguage = lesson(5, 3, {
  en: ['Finding my voice', 'Imagine saying something true in a language you are still learning. Let it sound imperfect.', 'What do I want someone to hear?'],
  ru: ['Мой голос', 'Представь, как говоришь о важном на языке, который ещё учишь. Пусть звучит несовершенно.', 'Что мне хочется сказать вслух?'],
  be: ['Мой голас', 'Уяві, як кажаш пра важнае на мове, якую яшчэ вучыш. Няхай гучыць недасканала.', 'Што мне хочацца сказаць уголас?'],
  uk: ['Мій голос', 'Уяви, як говориш про важливе мовою, яку ще вивчаєш. Нехай звучить недосконало.', 'Що мені хочеться сказати вголос?'],
  it: ['La mia voce', 'Immagina di dire qualcosa che senti in una lingua che stai imparando. Lascia spazio agli errori.', 'Cosa vorrei dire ad alta voce?'],
  tr: ['Kendi sesim', 'Öğrendiğin bir dilde içinden gelen bir şeyi söylediğini hayal et. Kusursuz olması gerekmiyor.', 'Neyi yüksek sesle söylemek istiyorum?'],
  es: ['Mi propia voz', 'Imagina decir algo sincero en un idioma que todavía aprendes. Deja sitio para los errores.', '¿Qué quiero decir en voz alta?']
 });
 const returnToLake = lesson(5, 2, {
  en: ['Begin again', 'Whenever your attention wanders, greet its return like a friend at the door.', 'Where can I begin again?'],
  ru: ['Начать снова', 'Когда внимание возвращается, встречай его как друга на пороге.', 'Что я могу начать заново?'],
  be: ['Пачаць нанова', 'Кожны раз, калі ўвага вяртаецца, сустракай яе як сябра на парозе.', 'Што я магу пачаць нанова?'],
  uk: ['Почати знову', 'Щоразу, коли увага повертається, зустрічай її як друга на порозі.', 'Що я можу почати заново?'],
  it: ['Ricominciare', 'Ogni volta che la mente vaga, accogli il suo ritorno come un amico sulla soglia.', 'Da dove posso ricominciare?'],
  tr: ['Yeniden başlamak', 'Dikkatin her geri geldiğinde onu kapındaki bir dost gibi karşıla.', 'Nereden yeniden başlayabilirim?'],
  es: ['Volver a empezar', 'Cada vez que regrese tu atención, recíbela como a un amigo en la puerta.', '¿Por dónde puedo volver a empezar?']
 });
 const lights = lesson(10, 5, {
  en: ['Lights on the shore', 'Choose three small moments from this journey. Picture a light on the shore for each one.', 'What has changed since my first visit?'],
  ru: ['Огни на берегу', 'Выбери три мгновения этого пути. Зажги в воображении по огоньку на берегу за каждое.', 'Что изменилось с моей первой встречи с озером?'],
  be: ['Агеньчыкі на беразе', 'Выберы тры імгненні гэтага шляху. У думках запалі на беразе па агеньчыку за кожнае.', 'Што змянілася з маёй першай сустрэчы з возерам?'],
  uk: ['Вогники на березі', 'Вибери три миті цієї подорожі. Подумки запали на березі по вогнику за кожну.', 'Що змінилося від моєї першої зустрічі з озером?'],
  it: ['Luci sulla riva', 'Scegli tre momenti di questo cammino. Immagina di accendere una luce sulla riva per ognuno.', 'Cosa è cambiato dalla mia prima visita al lago?'],
  tr: ['Kıyıdaki ışıklar', 'Bu yolculuktan üç an seç. Her biri için kıyıda bir ışık yaktığını hayal et.', 'Göle ilk gelişimden beri ne değişti?'],
  es: ['Luces en la orilla', 'Elige tres momentos de este viaje. Imagina que enciendes una luz en la orilla por cada uno.', '¿Qué cambió desde mi primera visita al lago?']
 });
 const letter = lesson(10, 1, {
  en: ['A year from here', 'Imagine opening a letter from yourself a year from now. Listen for its first line, then write it.', 'A year from now, what will I want to remember about today?'],
  ru: ['Через год', 'Представь, как через год открываешь письмо от себя. Прислушайся к первой строке и запиши её.', 'Что я хочу помнить об этом дне через год?'],
  be: ['Праз год', 'Уяві, як праз год адкрываеш ліст ад сябе. Прыслухайся да першага радка і запішы яго.', 'Што я хачу памятаць пра гэты дзень праз год?'],
  uk: ['За рік', 'Уяви, як за рік відкриваєш лист від себе. Прислухайся до першого рядка й запиши його.', 'Що я хочу пам’ятати про цей день за рік?'],
  it: ['Fra un anno', 'Immagina di aprire fra un anno una lettera che scrivi oggi. Ascolta la prima frase, poi scrivila.', 'Cosa voglio ricordare di oggi fra un anno?'],
  tr: ['Bir yıl sonra', 'Bir yıl sonra kendinden gelen bir mektubu açtığını hayal et. İlk cümlesine kulak ver, sonra yaz.', 'Bir yıl sonra bugüne dair neyi hatırlamak istiyorum?'],
  es: ['Dentro de un año', 'Imagínate abriendo dentro de un año una carta que escribes hoy. Escucha la primera frase y escríbela.', '¿Qué quiero recordar de hoy dentro de un año?']
 });
 const seat = lesson(1, 1, {
  en: ['A place to sit', 'Shift a little until you can sit comfortably. Let the chair take your weight.', 'What makes it easier to settle?'],
  ru: ['Устроиться поудобнее', 'Найди удобное положение. Позволь стулу принять на себя вес тела.', 'Что помогает мне освоиться?'],
  be: ['Зручнае месца', 'Сядзь так, каб табе было зручна. Адчуй, як крэсла трымае цябе.', 'Што дапамагае мне асвоіцца?'],
  uk: ['Зручне місце', 'Сядь так, щоб було зручно. Відчуй, як стілець тримає вагу твого тіла.', 'Що допомагає мені освоїтися?'],
  it: ['Un posto comodo', 'Cerca una posizione comoda. Lascia che la sedia sostenga il tuo peso.', 'Cosa mi aiuta a trovare un po’ di quiete?'],
  tr: ['Rahat bir yer', 'Rahat bir oturuş bul. Ağırlığını sandalyeye bırak.', 'Yerleşmemi ne kolaylaştırıyor?'],
  es: ['Un sitio cómodo', 'Busca una postura cómoda. Deja que la silla sostenga tu peso.', '¿Qué me ayuda a acomodarme?']
 });
 const palm = lesson(3, 0, {
  en: ['Under my palm', 'Rest a hand on your belly if you like. Feel it move at its own pace.', 'How does my breath move me?'],
  ru: ['Под ладонью', 'Если хочется, положи ладонь на живот. Почувствуй его естественное движение.', 'Как движется тело, когда я дышу?'],
  be: ['Пад далонню', 'Калі хочаш, пакладзі далонь на жывот. Адчуй яго натуральны рух.', 'Як цела рухаецца ў такт дыханню?'],
  uk: ['Під долонею', 'Якщо хочеш, поклади долоню на живіт. Відчуй його природний рух.', 'Як тіло рухається в такт диханню?'],
  it: ['Sotto il palmo', 'Se vuoi, posa una mano sulla pancia. Senti come si muove al suo ritmo.', 'Come si muove il corpo quando respiro?'],
  tr: ['Avucumun altında', 'İstersen elini karnına koy. Kendi ritminde hareket edişini hisset.', 'Nefes alırken bedenim nasıl hareket ediyor?'],
  es: ['Bajo la palma', 'Si quieres, apoya la mano en el vientre. Siente cómo se mueve a su ritmo.', '¿Cómo se mueve el cuerpo al respirar?']
 });
 const count = lesson(3, 2, {
  en: ['Counting to five', 'Count five easy breaths. If you lose count, gently start at one.', 'How do I treat myself when I lose count?'],
  ru: ['Счёт до пяти', 'Отсчитай пять обычных вдохов. Если собьёшься, спокойно начни с одного.', 'Как я отношусь к себе, когда сбиваюсь?'],
  be: ['Лічым да пяці', 'Адлічы пяць звычайных удыхаў. Калі саб’ешся, спакойна пачні з аднаго.', 'Як я стаўлюся да сябе, калі збіваюся?'],
  uk: ['Лічимо до п’яти', 'Відлічи п’ять звичайних вдихів. Якщо зіб’єшся, спокійно почни з одного.', 'Як я ставлюся до себе, коли збиваюся?'],
  it: ['Fino a cinque', 'Conta cinque respiri naturali. Se perdi il conto, riparti con calma da uno.', 'Come mi tratto quando perdo il conto?'],
  tr: ['Beşe kadar', 'Beş doğal nefes say. Sayıyı şaşırırsan sakince birden başla.', 'Sayıyı şaşırınca kendime nasıl davranıyorum?'],
  es: ['Hasta cinco', 'Cuenta cinco respiraciones naturales. Si pierdes la cuenta, vuelve con calma al uno.', '¿Cómo me trato cuando pierdo la cuenta?']
 });
 const gaze = lesson(3, 4, {
  en: ['A softer gaze', 'Rest your eyes on one still point. Notice the colors at the edges of your vision.', 'What else is here?'],
  ru: ['Мягкий взгляд', 'Останови взгляд на одной точке. Заметь цвета на краю поля зрения.', 'Что ещё есть вокруг?'],
  be: ['Мяккі позірк', 'Спыні позірк на адной кропцы. Заўваж колеры на краі поля зроку.', 'Што яшчэ ёсць навокал?'],
  uk: ['М’який погляд', 'Зупини погляд на одній точці. Поміть кольори на краю поля зору.', 'Що ще є довкола?'],
  it: ['Lo sguardo', 'Posa lo sguardo su un punto fermo. Nota i colori ai margini del campo visivo.', 'Cos’altro c’è qui?'],
  tr: ['Yumuşak bakış', 'Gözlerini sabit bir noktada dinlendir. Görüş alanının kenarındaki renkleri fark et.', 'Burada başka ne var?'],
  es: ['La mirada', 'Descansa la mirada en un punto fijo. Nota los colores que ves por el rabillo del ojo.', '¿Qué más hay aquí?']
 });
 const label = lesson(5, 3, {
  en: ['A thought', 'When a thought arrives, quietly say “thinking” and return to the sounds around you.', 'What draws my attention away?'],
  ru: ['Просто мысль', 'Когда придёт мысль, скажи про себя «думаю» и вернись к звукам вокруг.', 'Что отвлекает моё внимание?'],
  be: ['Проста думка', 'Калі прыйдзе думка, скажы сабе «думаю» і вярніся да гукаў навокал.', 'Што адцягвае маю ўвагу?'],
  uk: ['Просто думка', 'Коли з’явиться думка, скажи подумки «думаю» й повернися до звуків навколо.', 'Що відвертає мою увагу?'],
  it: ['Un pensiero', 'Quando arriva un pensiero, dì dentro di te «sto pensando» e torna ai suoni intorno a te.', 'Cosa cattura la mia attenzione?'],
  tr: ['Bir düşünce', 'Aklına bir düşünce gelince içinden “düşünüyorum” de ve çevrendeki seslere dön.', 'Dikkatimi ne dağıtıyor?'],
  es: ['Un pensamiento', 'Cuando llegue un pensamiento, di por dentro «estoy pensando» y vuelve a los sonidos del entorno.', '¿Qué distrae mi atención?']
 });
 const senses = lesson(5, 1, {
  en: ['Three anchors', 'Notice one color, one sound and one point of contact. Return to whichever feels easiest.', 'Which anchor works for me?'],
  ru: ['Три опоры', 'Заметь один цвет, один звук и одно прикосновение. Вернись к тому, что даётся легче.', 'Какая опора мне ближе?'],
  be: ['Тры апоры', 'Заўваж адзін колер, адзін гук і адзін дотык. Вярніся да таго, што даецца лягчэй.', 'Якая апора мне бліжэй?'],
  uk: ['Три опори', 'Поміть один колір, один звук і один дотик. Повернися до того, що дається легше.', 'Яка опора мені ближча?'],
  it: ['Tre appigli', 'Nota un colore, un suono e un punto di contatto. Torna a quello più facile da percepire.', 'Quale appiglio fa per me?'],
  tr: ['Üç dayanak', 'Bir renk, bir ses ve bir temas noktası fark et. En kolay hissettiğine dön.', 'Hangi dayanak bana uygun?'],
  es: ['Tres anclas', 'Nota un color, un sonido y un punto de contacto. Vuelve a lo que te resulte más fácil percibir.', '¿Qué ancla me sirve más?']
 });
 const ritual = lesson(5, 6, {
  en: ['My own rhythm', 'Practice in the way you liked most this week. Choose a familiar moment to try it again.', 'When would I like to come back?'],
  ru: ['Свой ритм', 'Повтори любимую практику этой недели. Выбери время, чтобы повторить её завтра.', 'Когда мне хочется вернуться?'],
  be: ['Свой рытм', 'Паўтары любімую практыку гэтага тыдня. Выберы час, каб вярнуцца да яе заўтра.', 'Калі мне хочацца вярнуцца?'],
  uk: ['Свій ритм', 'Повтори улюблену практику цього тижня. Знайди час, щоб повернутися до неї завтра.', 'Коли мені хочеться повернутися?'],
  it: ['Il mio ritmo', 'Ripeti la pratica che hai preferito questa settimana. Trovale un posto nella tua giornata.', 'Quando vorrei tornare?'],
  tr: ['Kendi ritmim', 'Bu hafta en sevdiğin pratiği tekrarla. Günlük hayatında ona bir yer aç.', 'Ne zaman geri dönmek isterim?'],
  es: ['Mi ritmo', 'Repite la práctica que más te gustó esta semana. Búscale un lugar en tu rutina.', '¿Cuándo quiero volver?']
 });
 const pillow = lesson(5, 5, {
  en: ['The pillow', 'Let the pillow carry your head. Notice where your body meets the bed.', 'Where can I let a little more weight go?'],
  ru: ['Подушка', 'Доверь подушке тяжесть головы. Почувствуй, где тело касается постели.', 'Где я могу ещё немного расслабиться?'],
  be: ['Падушка', 'Давер падушцы цяжар галавы. Адчуй, дзе цела дакранаецца да ложка.', 'Дзе я магу яшчэ крыху расслабіцца?'],
  uk: ['Подушка', 'Довір подушці вагу голови. Відчуй, де тіло торкається ліжка.', 'Де я можу ще трохи розслабитися?'],
  it: ['Il cuscino', 'Lascia che il cuscino sorregga la testa. Senti dove il corpo tocca il letto.', 'Dove posso cedere ancora un po’ di peso?'],
  tr: ['Yastık', 'Başının ağırlığını yastığa bırak. Bedeninin yatağa değdiği yerleri hisset.', 'Neremi biraz daha gevşetebilirim?'],
  es: ['La almohada', 'Deja que la almohada sostenga tu cabeza. Siente dónde toca la cama tu cuerpo.', '¿Dónde puedo soltar un poco más el peso?']
 });
 const face = lesson(5, 2, {
  en: ['A face at rest', 'Soften your forehead, the corners of your eyes and the space between your teeth.', 'Where did the day leave its mark?'],
  ru: ['Лицо отдыхает', 'Расслабь лоб и уголки глаз. Слегка разомкни зубы.', 'Где этот день оставил след?'],
  be: ['Твар адпачывае', 'Дай адпачыць мышцам ілба і вакол вачэй. Крыху разнямі зубы.', 'Дзе гэты дзень пакінуў след?'],
  uk: ['Обличчя відпочиває', 'Розслаб чоло й куточки очей. Ледь розімкни зуби.', 'Де цей день залишив слід?'],
  it: ['Il viso riposa', 'Distendi la fronte e gli angoli degli occhi. Lascia un po’ di spazio tra i denti.', 'Dove ha lasciato il segno la giornata?'],
  tr: ['Dinlenen yüz', 'Alnını ve göz çevreni gevşet. Dişlerinin arasında biraz boşluk bırak.', 'Bugün neremde iz bıraktı?'],
  es: ['El rostro descansa', 'Relaja la frente y las comisuras de los ojos. Separa un poco los dientes.', '¿Dónde dejó huella el día?']
 });
 const quilt = lesson(10, 1, {
  en: ['A blanket of dusk', 'Imagine dusk covering your toes like a blanket. Let it rise slowly to your shoulders.', 'Where do I feel warmth?'],
  ru: ['Одеяло сумерек', 'Представь, как сумерки укрывают пальцы ног. Медленно подтяни это одеяло до плеч.', 'Где я чувствую тепло?'],
  be: ['Коўдра змяркання', 'Уяві, як змярканне ахінае пальцы ног. Павольна падцягні гэтую коўдру да плячэй.', 'Дзе я адчуваю цяпло?'],
  uk: ['Ковдра сутінків', 'Уяви, як сутінки вкривають пальці ніг. Повільно підтягни цю ковдру до плечей.', 'Де я відчуваю тепло?'],
  it: ['La coperta della sera', 'Immagina che la sera copra i piedi come una coperta. Tirala piano fino alle spalle.', 'Dove sento calore?'],
  tr: ['Akşam örtüsü', 'Alacakaranlığın ayak parmaklarını örttüğünü hayal et. Örtüyü yavaşça omuzlarına çek.', 'Sıcaklığı nerede hissediyorum?'],
  es: ['Manta de atardecer', 'Imagina que el atardecer te cubre los pies como una manta. Súbela despacio hasta los hombros.', '¿Dónde siento calor?']
 });
 const shelf = lesson(10, 2, {
  en: ['Until morning', 'Place tomorrow’s tasks on an imaginary shelf. Let them wait there until morning.', 'What can wait?'],
  ru: ['До утра', 'Разложи завтрашние дела на воображаемой полке. Пусть побудут там до утра.', 'Что может подождать?'],
  be: ['Да раніцы', 'Раскладзі заўтрашнія справы на ўяўнай паліцы. Няхай пабудуць там да раніцы.', 'Што можа пачакаць?'],
  uk: ['До ранку', 'Розклади завтрашні справи на уявній полиці. Нехай побудуть там до ранку.', 'Що може зачекати?'],
  it: ['Fino a domani', 'Appoggia gli impegni di domani su una mensola immaginaria. Lasciali lì fino al mattino.', 'Cosa può aspettare?'],
  tr: ['Sabaha kadar', 'Yarının işlerini hayalindeki rafa koy. Sabaha kadar orada beklesinler.', 'Ne bekleyebilir?'],
  es: ['Hasta mañana', 'Coloca las tareas de mañana en una repisa imaginaria. Déjalas ahí hasta el amanecer.', '¿Qué puede esperar?']
 });
 const crickets = lesson(10, 5, {
  en: ['Crickets at dusk', 'Listen for one cricket, then the whole chorus. Let the sounds blur together.', 'What is the last sound I notice?'],
  ru: ['Сверчки в сумерках', 'Услышь одного сверчка, потом весь хор. Позволь звукам слиться.', 'Какой звук я замечаю последним?'],
  be: ['Цвыркуны ў прыцемках', 'Паслухай аднаго цвыркуна, потым увесь хор. Дазволь гукам зліцца.', 'Які гук я заўважаю апошнім?'],
  uk: ['Цвіркуни в сутінках', 'Почуй одного цвіркуна, потім увесь хор. Дозволь звукам злитися.', 'Який звук я помічаю останнім?'],
  it: ['Grilli al crepuscolo', 'Ascolta un solo grillo, poi tutto il coro. Lascia che i suoni si fondano.', 'Qual è l’ultimo suono che noto?'],
  tr: ['Cırcır böcekleri', 'Önce tek bir cırcır böceğini, sonra tüm koroyu dinle. Sesler birbirine karışsın.', 'Fark ettiğim son ses hangisi?'],
  es: ['Grillos al anochecer', 'Escucha primero a un grillo y después al coro entero. Deja que se mezclen los sonidos.', '¿Cuál es el último sonido que noto?']
 });
 const lamp = lesson(15, 6, {
  en: ['A bedside light', 'Recall a gentle moment from today. Let the image dim like a bedside lamp.', 'What little moment is worth keeping?'],
  ru: ['Ночник', 'Вспомни тёплый момент дня. Пусть этот образ медленно гаснет, как ночник.', 'Какое мгновение хочется сохранить?'],
  be: ['Начнік', 'Успомні цёплы момант дня. Няхай гэты вобраз паволі згасае, як начнік.', 'Якое імгненне хочацца захаваць?'],
  uk: ['Нічник', 'Згадай теплу мить дня. Нехай цей образ поволі згасає, як нічник.', 'Яку мить хочеться зберегти?'],
  it: ['La lampada', 'Ricorda un momento dolce di oggi. Lascia che si affievolisca come la luce sul comodino.', 'Quale piccolo momento vorrei custodire?'],
  tr: ['Gece lambası', 'Bugünden güzel bir anı hatırla. Bir gece lambası gibi yavaşça sönmesine izin ver.', 'Hangi küçük anı saklamak isterim?'],
  es: ['La lámpara', 'Recuerda un instante agradable de hoy. Deja que se apague como la luz de la mesita de noche.', '¿Qué pequeño momento quiero conservar?']
 });
 const moon = lesson(20, 1, {
  en: ['Under the moon', 'Picture moonlight moving on water. Let the waves keep time while you rest.', 'What helps me welcome the night?'],
  ru: ['Под луной', 'Представь лунную дорожку на воде. Пусть волны отмеряют время, пока ты отдыхаешь.', 'Что помогает мне встретить ночь?'],
  be: ['Пад месяцам', 'Уяві месяцовую сцежку на вадзе. Няхай хвалі адмяраюць час, пакуль ты адпачываеш.', 'Што дапамагае мне сустрэць ноч?'],
  uk: ['Під місяцем', 'Уяви місячну доріжку на воді. Нехай хвилі відміряють час, поки ти відпочиваєш.', 'Що допомагає мені зустріти ніч?'],
  it: ['Sotto la luna', 'Immagina il riflesso della luna sull’acqua. Lascia che le onde segnino il tempo mentre riposi.', 'Cosa mi aiuta ad accogliere la notte?'],
  tr: ['Ay ışığında', 'Ay ışığının sudaki dansını hayal et. Sen dinlenirken zamanı dalgalar saysın.', 'Geceyi nasıl daha huzurlu karşılayabilirim?'],
  es: ['Bajo la luna', 'Imagina el reflejo de la luna en el agua. Deja que las olas marquen el tiempo mientras descansas.', '¿Qué me ayuda a recibir la noche?']
 });
 const stone = lesson(3, 1, {
  en: ['A pebble', 'Imagine holding a pebble for one small worry. Feel its shape without solving anything.', 'What am I carrying?'],
  ru: ['Камешек', 'Представь маленькую заботу в виде камешка в руке. Ощути его форму. Решение подождёт.', 'Что я ношу с собой?'],
  be: ['Каменьчык', 'Уяві дробны клопат каменьчыкам у руцэ. Адчуй яго форму. Рашэнне пачакае.', 'Што я нашу з сабой?'],
  uk: ['Камінчик', 'Уяви дрібну турботу камінчиком у руці. Відчуй його форму. Рішення зачекає.', 'Що я ношу із собою?'],
  it: ['Un sassolino', 'Immagina che un piccolo pensiero sia un sasso nella mano. Sentine la forma senza cercare soluzioni.', 'Cosa porto con me?'],
  tr: ['Çakıl taşı', 'Ufak bir kaygını elinde bir çakıl taşı gibi hayal et. Çözüm aramadan şeklini hisset.', 'Yanımda ne taşıyorum?'],
  es: ['Una piedrita', 'Imagina una pequeña preocupación como una piedra en la mano. Siente su forma sin buscar soluciones.', '¿Qué llevo conmigo?']
 });
 const knots = lesson(3, 2, {
  en: ['Loosening a knot', 'Find a tight spot in your body. On each exhale, offer it a little space.', 'What feels different now?'],
  ru: ['Ослабить узел', 'Найди в теле напряжённое место. С каждым выдохом давай ему чуть больше пространства.', 'Что ощущается иначе?'],
  be: ['Аслабіць вузел', 'Знайдзі ў целе напружанае месца. З кожным выдыхам давай яму крыху больш прасторы.', 'Што адчуваецца інакш?'],
  uk: ['Послабити вузол', 'Знайди в тілі напружене місце. З кожним видихом давай йому трохи більше простору.', 'Що відчувається інакше?'],
  it: ['Allentare il nodo', 'Trova un punto teso nel corpo. A ogni espirazione dagli un po’ di spazio.', 'Cosa sento di diverso?'],
  tr: ['Düğümü gevşetmek', 'Bedeninde gergin bir yer bul. Her nefes verişinde ona biraz alan aç.', 'Şimdi ne farklı geliyor?'],
  es: ['Aflojar el nudo', 'Busca una zona tensa del cuerpo. Dale un poco de espacio al soltar el aire.', '¿Qué siento diferente?']
 });
 const leaf = lesson(5, 4, {
  en: ['A turning leaf', 'Give a recurring thought the shape of a leaf. Let the wind turn it over.', 'What is on the other side?'],
  ru: ['Лист на ветру', 'Придай навязчивой мысли форму листа. Позволь ветру перевернуть его.', 'Что на другой стороне?'],
  be: ['Ліст на ветры', 'Надай назойлівай думцы форму ліста. Дазволь ветру перавярнуць яго.', 'Што на адваротным баку?'],
  uk: ['Листок на вітрі', 'Надай настирливій думці форми листка. Дозволь вітру перевернути його.', 'Що по той бік?'],
  it: ['Una foglia al vento', 'Dai a un pensiero ricorrente la forma di una foglia. Lascia che il vento la giri.', 'Cosa c’è dall’altra parte?'],
  tr: ['Rüzgârda yaprak', 'Tekrarlayan bir düşünceye yaprak şekli ver. Rüzgârın onu çevirmesine izin ver.', 'Diğer yüzünde ne var?'],
  es: ['Una hoja al viento', 'Dale a un pensamiento recurrente la forma de una hoja. Deja que el viento le dé la vuelta.', '¿Qué hay al otro lado?']
 });
 const weather = lesson(5, 2, {
  en: ['Inner weather', 'Name your mood as weather. Watch for the smallest change in the sky.', 'What is the weather like inside me?'],
  ru: ['Внутренняя погода', 'Опиши настроение как погоду. Замечай малейшие перемены на небе.', 'Какая погода у меня внутри?'],
  be: ['Унутранае надвор’е', 'Апішы настрой як надвор’е. Заўважай найменшыя змены на небе.', 'Якое надвор’е ў мяне ўнутры?'],
  uk: ['Внутрішня погода', 'Опиши настрій як погоду. Помічай найменші зміни на небі.', 'Яка погода в мене всередині?'],
  it: ['Il tempo dentro', 'Descrivi il tuo umore come se fosse il tempo. Osserva i minimi cambiamenti nel cielo.', 'Che tempo fa dentro di me?'],
  tr: ['İçimdeki hava', 'Ruh halini hava durumu gibi tarif et. Gökyüzündeki en ufak değişimi izle.', 'İçimde hava nasıl?'],
  es: ['Tiempo interior', 'Describe tu ánimo como si fuera el clima. Observa los cambios más pequeños en el cielo.', '¿Qué tiempo hace dentro de mí?']
 });
 const margins = lesson(5, 0, {
  en: ['In the margin', 'Picture an unfinished page. Leave a blank line where the answer would go.', 'Which question can stay open?'],
  ru: ['На полях', 'Представь недописанную страницу. Оставь пустую строку там, где мог бы быть ответ.', 'Какой вопрос можно оставить открытым?'],
  be: ['На палях', 'Уяві недапісаную старонку. Пакінь пусты радок там, дзе мог бы быць адказ.', 'Якое пытанне можна пакінуць адкрытым?'],
  uk: ['На полях', 'Уяви недописану сторінку. Залиш порожній рядок там, де могла б бути відповідь.', 'Яке питання можна залишити відкритим?'],
  it: ['Sul margine', 'Immagina una pagina incompiuta. Lascia una riga vuota al posto della risposta.', 'Quale domanda può restare aperta?'],
  tr: ['Sayfa kenarında', 'Yarım kalmış bir sayfa hayal et. Cevabın geleceği satırı boş bırak.', 'Hangi soru açık kalabilir?'],
  es: ['Al margen', 'Imagina una página a medio escribir. Deja un renglón en blanco en lugar de la respuesta.', '¿Qué pregunta puede quedar abierta?']
 });
 const pace = lesson(5, 1, {
  en: ['At my pace', 'Listen to a wave from beginning to end. Let your breath keep its own rhythm.', 'Where am I trying to keep up?'],
  ru: ['В своём темпе', 'Послушай одну волну от начала до конца. Позволь дыханию идти в своём ритме.', 'За чем я пытаюсь угнаться?'],
  be: ['У сваім тэмпе', 'Паслухай адну хвалю ад пачатку да канца. Дыхай у сваім рытме.', 'За чым я спрабую ўгнацца?'],
  uk: ['У своєму темпі', 'Послухай одну хвилю від початку до кінця. Дихай у своєму ритмі.', 'За чим я намагаюся встигнути?'],
  it: ['Con i miei tempi', 'Ascolta un’onda dall’inizio alla fine. Lascia al respiro il suo ritmo.', 'Con chi cerco di tenere il passo?'],
  tr: ['Kendi hızımda', 'Bir dalgayı başından sonuna kadar dinle. Nefesin kendi ritminde aksın.', 'Neye yetişmeye çalışıyorum?'],
  es: ['A mi paso', 'Escucha una ola de principio a fin. Deja que tu respiración siga su propio ritmo.', '¿A quién intento seguirle el ritmo?']
 });
 const distance = lesson(5, 3, {
  en: ['Across the lake', 'Place a small frustration on the far shore. Feel the space between you and it.', 'What becomes clearer from here?'],
  ru: ['На другом берегу', 'Оставь мелкую неприятность на дальнем берегу. Ощути расстояние до неё.', 'Что отсюда видно яснее?'],
  be: ['На тым беразе', 'Пакінь дробную непрыемнасць на далёкім беразе. Адчуй адлегласць да яе.', 'Што адсюль бачна лепш?'],
  uk: ['На тому березі', 'Залиш дрібну прикрість на далекому березі. Відчуй відстань до неї.', 'Що звідси видно чіткіше?'],
  it: ['Sull’altra riva', 'Lascia un piccolo fastidio sulla riva opposta. Senti la distanza che vi separa.', 'Cosa vedo meglio da qui?'],
  tr: ['Karşı kıyıda', 'Canını sıkan küçük bir şeyi karşı kıyıya bırak. Aranızdaki mesafeyi hisset.', 'Buradan neyi daha net görüyorum?'],
  es: ['En la otra orilla', 'Deja una pequeña molestia en la otra orilla. Siente la distancia que te separa de ella.', '¿Qué veo mejor desde aquí?']
 });
 const footprints = lesson(5, 5, {
  en: ['Footprints', 'Imagine old footprints in the snow. Notice where you can choose a different path.', 'Which old habit can I leave behind?'],
  ru: ['Следы', 'Представь старые следы на снегу. Заметь, где можно свернуть на другую тропу.', 'Какую привычку я могу оставить в прошлом?'],
  be: ['Сляды', 'Уяві старыя сляды на снезе. Заўваж, дзе можна збочыць на іншую сцежку.', 'Якую звычку я магу пакінуць у мінулым?'],
  uk: ['Сліди', 'Уяви давні сліди на снігу. Поміть, де можна звернути на іншу стежку.', 'Яку звичку я можу залишити в минулому?'],
  it: ['Impronte', 'Immagina vecchie impronte nella neve. Nota dove puoi imboccare un altro sentiero.', 'Quale abitudine posso lasciarmi alle spalle?'],
  tr: ['Ayak izleri', 'Karda eski ayak izleri hayal et. Nerede başka bir yola sapabileceğini fark et.', 'Hangi alışkanlığı geride bırakabilirim?'],
  es: ['Huellas', 'Imagina unas huellas antiguas en la nieve. Observa dónde puedes tomar otro camino.', '¿Qué hábito puedo dejar atrás?']
 });
 const enough = lesson(5, 4, {
  en: ['Enough for now', 'Name one thing you have already done today. Let it be enough for these few minutes.', 'What effort deserves a little credit?'],
  ru: ['Пока достаточно', 'Назови одно дело, уже сделанное сегодня. Пусть на эти несколько минут его будет достаточно.', 'За что я могу себя похвалить?'],
  be: ['Пакуль хопіць', 'Назаві адну ўжо зробленую сёння справу. Няхай на гэтыя некалькі хвілін яе будзе дастаткова.', 'За што я магу сябе пахваліць?'],
  uk: ['Наразі досить', 'Назви одну вже зроблену сьогодні справу. Нехай на ці кілька хвилин її буде досить.', 'За що я можу себе похвалити?'],
  it: ['Per ora basta', 'Nomina una cosa che hai già fatto oggi. Per questi pochi minuti lascia che basti.', 'Quale mio sforzo merita un riconoscimento?'],
  tr: ['Şimdilik yeter', 'Bugün yaptığın bir şeyi hatırla. Bu birkaç dakika için bu kadarı yeterli olsun.', 'Hangi çabam takdiri hak ediyor?'],
  es: ['Por ahora basta', 'Nombra algo que ya hayas hecho hoy. Deja que eso sea suficiente por unos minutos.', '¿Qué esfuerzo mío merece reconocimiento?']
 });
 const line = lesson(5, 1, {
  en: ['A line in the sand', 'Trace a line in imaginary sand. Keep your own tasks on this side of it.', 'What belongs to someone else?'],
  ru: ['Черта на песке', 'Мысленно проведи черту на песке. Оставь по эту сторону только свои дела.', 'Что мне не обязательно брать на себя?'],
  be: ['Рыса на пяску', 'У думках правядзі рысу на пяску. Пакінь з гэтага боку толькі свае справы.', 'Што мне не абавязкова браць на сябе?'],
  uk: ['Межа на піску', 'Подумки проведи лінію на піску. Залиш по цей бік тільки свої справи.', 'Що мені не обов’язково брати на себе?'],
  it: ['Sulla sabbia', 'Traccia una linea immaginaria sulla sabbia. Da questa parte tieni solo i tuoi compiti.', 'Cosa spetta a qualcun altro?'],
  tr: ['Kumda bir çizgi', 'Kumda hayali bir çizgi çiz. Bu tarafta yalnızca kendi işlerin kalsın.', 'Hangi sorumluluk başkasına ait?'],
  es: ['Una raya en la arena', 'Traza una línea imaginaria en la arena. Deja de este lado solo tus propias tareas.', '¿Qué le corresponde a otra persona?']
 });
 const room = lesson(10, 6, {
  en: ['Room for two', 'Notice one difficult feeling and one pleasant sensation. Let both be here.', 'What happens when I make room for both?'],
  ru: ['Место для двоих', 'Заметь одно непростое чувство и одно приятное ощущение. Дай место обоим.', 'Каково мне с ними обоими?'],
  be: ['Месца для дваіх', 'Заўваж адно няпростае пачуццё і адно прыемнае адчуванне. Дай месца абодвум.', 'Як мне з імі абодвума?'],
  uk: ['Місце для двох', 'Поміть одне непросте почуття й одне приємне відчуття. Дай місце обом.', 'Як мені з ними обома?'],
  it: ['Spazio per due', 'Nota un’emozione difficile e una sensazione piacevole. Fai spazio a entrambe.', 'Cosa succede quando accolgo entrambe?'],
  tr: ['İkisine de yer', 'Zor bir duyguyu ve hoş bir hissi fark et. İkisine de yer aç.', 'İkisine de yer açınca ne oluyor?'],
  es: ['Sitio para dos', 'Nota una emoción difícil y una sensación agradable. Hazles sitio a las dos.', '¿Qué pasa cuando acojo ambas?']
 });
 const rain = lesson(10, 2, {
  en: ['Rain on glass', 'Picture a raindrop sliding down a window. Let a lingering sentence slide away with it.', 'What can I stop rehearsing?'],
  ru: ['Дождь на стекле', 'Представь, как капля скользит по стеклу. Пусть вместе с ней стечёт застрявшая в голове фраза.', 'Что можно больше не прокручивать в уме?'],
  be: ['Дождж на шкле', 'Уяві, як кропля слізгае па шкле. Няхай разам з ёй сцячэ фраза, якая засела ў галаве.', 'Што можна больш не паўтараць у думках?'],
  uk: ['Дощ на склі', 'Уяви, як крапля ковзає склом. Нехай разом з нею стече фраза, що засіла в голові.', 'Що можна більше не прокручувати в думках?'],
  it: ['Pioggia sul vetro', 'Immagina una goccia che scivola sul vetro. Lascia scorrere con lei una frase che hai in testa.', 'Cosa posso smettere di ripetermi?'],
  tr: ['Camdaki yağmur', 'Camdan süzülen bir damla hayal et. Aklında kalan bir cümle de onunla aksın.', 'Neyi zihnimde tekrarlamayı bırakabilirim?'],
  es: ['Lluvia en el cristal', 'Imagina una gota que resbala por el cristal. Deja que arrastre una frase que te ronda.', '¿Qué puedo dejar de repetirme?']
 });
 const empty = lesson(5, 0, {
  en: ['An empty minute', 'Leave the next minute unplanned. Notice the urge to fill it, then wait a moment.', 'What did the quiet make room for?'],
  ru: ['Свободная минута', 'Оставь ближайшую минуту без планов. Заметь желание её заполнить и немного подожди.', 'Для чего в тишине нашлось место?'],
  be: ['Вольная хвіліна', 'Пакінь наступную хвіліну без планаў. Заўваж жаданне яе запоўніць і крыху пачакай.', 'Для чаго ў цішыні знайшлося месца?'],
  uk: ['Вільна хвилина', 'Залиш наступну хвилину без планів. Поміть бажання її заповнити й трохи зачекай.', 'Для чого в тиші знайшлося місце?'],
  it: ['Un minuto libero', 'Lascia il prossimo minuto senza programmi. Nota la voglia di riempirlo e aspetta un po’.', 'A cosa ha fatto spazio il silenzio?'],
  tr: ['Boş bir dakika', 'Önündeki dakikayı plansız bırak. Onu doldurma isteğini fark et ve biraz bekle.', 'Sessizlik neye yer açtı?'],
  es: ['Un minuto libre', 'Deja el próximo minuto sin planes. Nota las ganas de llenarlo y espera un poco.', '¿A qué le hizo sitio el silencio?']
 });
 const ripples = lesson(10, 1, {
  en: ['Ripples', 'Return to that pebble. If you like, let it fall into the lake and follow the ripples.', 'What feels lighter now?'],
  ru: ['Круги на воде', 'Вернись к тому камешку. Если хочется, опусти его в озеро и проводи взглядом круги на воде.', 'Что теперь стало легче?'],
  be: ['Кругі на вадзе', 'Вярніся да таго каменьчыка. Калі хочаш, апусці яго ў возера і правядзі позіркам кругі на вадзе.', 'Што цяпер стала лягчэй?'],
  uk: ['Кола на воді', 'Повернися до того камінчика. Якщо хочеш, опусти його в озеро й проведи поглядом кола на воді.', 'Що тепер стало легшим?'],
  it: ['Cerchi nell’acqua', 'Ritrova il sassolino. Se vuoi, lascialo cadere nel lago e segui i cerchi nell’acqua.', 'Cosa sento più leggero ora?'],
  tr: ['Sudaki halkalar', 'O çakıl taşına dön. İstersen onu göle bırak ve sudaki halkaları izle.', 'Şimdi ne daha hafif geliyor?'],
  es: ['Círculos en el agua', 'Vuelve a aquella piedrita. Si quieres, déjala caer en el lago y sigue los círculos en el agua.', '¿Qué pesa menos ahora?']
 });
 const bowl = lesson(10, 6, {
  en: ['Singing bowls', 'At a comfortable volume, follow one note as it blends into the next.', 'Where did the tones seem to meet?'],
  ru: ['Поющие чаши', 'Выбери комфортную громкость. Проследи, как одна нота переливается в другую.', 'Где встретились эти звуки?'],
  be: ['Чашы, якія спяваюць', 'Выберы зручную гучнасць. Паслухай, як адна нота пераліваецца ў другую.', 'Дзе сустрэліся гэтыя гукі?'],
  uk: ['Співочі чаші', 'Вибери комфортну гучність. Простеж, як одна нота переливається в іншу.', 'Де зустрілися ці звуки?'],
  it: ['Campane tibetane', 'Scegli un volume gradevole. Segui una nota mentre si fonde con quella successiva.', 'Dove si sono incontrati i suoni?'],
  tr: ['Ses çanakları', 'Rahat bir ses düzeyi seç. Bir notanın diğerine karışmasını dinle.', 'Sesler nerede buluştu?'],
  es: ['Cuencos sonoros', 'Elige un volumen agradable. Sigue una nota mientras se funde con la siguiente.', '¿Dónde se encontraron los sonidos?']
 });
 const gong = lesson(5, 3, {
  en: ['After the gong', 'Listen for the last trace of each tone. Stay with the quiet until the next one arrives.', 'When does sound become silence?'],
  ru: ['После гонга', 'Проследи за каждым звуком до конца. Побудь в тишине до следующего удара.', 'Когда звук становится тишиной?'],
  be: ['Пасля гонга', 'Услухайся ў кожны гук да канца. Пабудзь у цішыні да наступнага ўдару.', 'Калі гук робіцца цішынёй?'],
  uk: ['Після гонга', 'Дослухайся до кожного звуку до кінця. Побудь у тиші до наступного удару.', 'Коли звук стає тишею?'],
  it: ['Dopo il gong', 'Ascolta l’ultima traccia di ogni suono. Resta nel silenzio fino al prossimo rintocco.', 'Quando il suono diventa silenzio?'],
  tr: ['Gongun ardından', 'Her sesin son izini dinle. Bir sonraki vuruşa kadar sessizlikte kal.', 'Ses ne zaman sessizliğe dönüşüyor?'],
  es: ['Tras el gong', 'Escucha el último rastro de cada sonido. Descansa en el silencio hasta el siguiente golpe.', '¿Cuándo se vuelve silencio el sonido?']
 });
 const surf = lesson(15, 1, {
  en: ['Layers of water', 'Listen beneath the brighter hiss of the waves for the low, steady sound of water.', 'Which sound invites me to stay?'],
  ru: ['Глубина воды', 'За тихим шелестом волн попробуй услышать низкий, ровный гул воды.', 'С каким звуком хочется побыть подольше?'],
  be: ['Глыбіня вады', 'За лёгкім шолахам хваляў пачуй нізкі, роўны гул вады.', 'З якім гукам хочацца пабыць даўжэй?'],
  uk: ['Глибина води', 'За легким шелестом хвиль почуй низький, рівний гул води.', 'З яким звуком хочеться побути довше?'],
  it: ['Suoni d’acqua', 'Sotto il fruscio più acuto delle onde cerca il suono basso e costante dell’acqua.', 'Quale suono mi invita a restare?'],
  tr: ['Suyun katmanları', 'Dalgaların ince hışırtısının altında suyun alçak, sürekli uğultusunu dinle.', 'Hangi ses beni kalmaya çağırıyor?'],
  es: ['Capas de agua', 'Bajo el roce agudo de las olas, busca el rumor grave y constante del agua.', '¿Qué sonido me invita a quedarme?']
 });
 const message = lesson(1, 0, {
  en: ['Before I reply', 'Let your hands rest. Take three ordinary breaths before choosing your words.', 'What do I actually want to say?'],
  ru: ['Перед ответом', 'Дай рукам отдохнуть. Сделай три обычных вдоха, прежде чем подбирать слова.', 'Что я на самом деле хочу сказать?'],
  be: ['Перад адказам', 'Дай рукам адпачыць. Зрабі тры спакойныя ўдыхі, перш чым падбіраць словы.', 'Што я насамрэч хачу сказаць?'],
  uk: ['Перед відповіддю', 'Дай рукам відпочити. Зроби три звичайні вдихи, перш ніж добирати слова.', 'Що я насправді хочу сказати?'],
  it: ['Prima di rispondere', 'Riposa le mani. Fai tre respiri naturali prima di scegliere le parole.', 'Che cosa voglio dire davvero?'],
  tr: ['Yanıt vermeden önce', 'Ellerini dinlendir. Sözcüklerini seçmeden önce üç doğal nefes al.', 'Aslında ne söylemek istiyorum?'],
  es: ['Antes de responder', 'Deja descansar las manos. Respira tres veces a tu ritmo antes de elegir las palabras.', '¿Qué quiero decir de verdad?']
 });
 const eyes = lesson(1, 4, {
  en: ['Beyond the screen', 'Look away from the screen. Find the farthest patch of light and let your eyes rest there.', 'What color did I find?'],
  ru: ['За экраном', 'Отведи взгляд от экрана. Найди самое далёкое светлое пятно и дай глазам отдохнуть.', 'Какого оно цвета?'],
  be: ['За экранам', 'Адвядзі позірк ад экрана. Знайдзі самую далёкую светлую пляму і дай вачам адпачыць.', 'Якога яна колеру?'],
  uk: ['За екраном', 'Відведи погляд від екрана. Знайди найдальшу світлу пляму й дай очам відпочити.', 'Якого вона кольору?'],
  it: ['Oltre lo schermo', 'Distogli lo sguardo dallo schermo. Cerca la chiazza di luce più lontana e riposa lì gli occhi.', 'Di che colore è?'],
  tr: ['Ekranın ötesi', 'Bakışlarını ekrandan uzaklaştır. En uzaktaki aydınlık alanı bul ve gözlerini orada dinlendir.', 'Hangi rengi buldum?'],
  es: ['Más allá de la pantalla', 'Aparta la vista de la pantalla. Busca la zona de luz más lejana y descansa allí los ojos.', '¿De qué color es?']
 });
 const between = lesson(3, 2, {
  en: ['Between tasks', 'Name what you just finished. Listen to the rain before you begin the next thing.', 'What deserves my attention next?'],
  ru: ['Между делами', 'Вспомни последнее завершённое дело. Послушай дождь, прежде чем браться за следующее дело.', 'Чему теперь стоит уделить внимание?'],
  be: ['Паміж справамі', 'Успомні апошнюю зробленую справу. Паслухай дождж, перш чым брацца за наступную справу.', 'Чаму цяпер варта надаць увагу?'],
  uk: ['Між справами', 'Згадай останню завершену справу. Послухай дощ, перш ніж братися за наступну справу.', 'Чому тепер варто приділити увагу?'],
  it: ['Tra due impegni', 'Dai un nome a quello che hai appena finito. Ascolta la pioggia prima di ricominciare.', 'Cosa merita ora la mia attenzione?'],
  tr: ['İki iş arasında', 'Az önce bitirdiğin işin adını söyle. Sonrakine başlamadan önce yağmuru dinle.', 'Şimdi neye dikkat vermeliyim?'],
  es: ['Entre tareas', 'Nombra lo que acabas de terminar. Escucha la lluvia antes de empezar la siguiente tarea.', '¿Qué merece ahora mi atención?']
 });

 return [
  {
   id: 'beginning',
   titles: {en:'21 Days to a New Breath', ru:'21 день до нового вдоха', be:'21 дзень да новага дыхання', uk:'21 день до нового подиху', it:'21 giorni per un nuovo respiro', tr:'Yeni Bir Nefese 21 Gün', es:'21 días para un nuevo aliento'},
   lessons: [
    shore, air, birds, dome, snow, word, paper,
    bag, hands, boat, voice, door, path, tide,
    morning, step, thanks, anotherLanguage, returnToLake, lights, letter
   ]
  },
  {
   id: 'first',
   titles: {en:'The First Breath', ru:'Первый вдох', be:'Першы ўдых', uk:'Перший вдих', it:'Il primo respiro', tr:'İlk Nefes', es:'El primer aliento'},
   lessons: [seat, palm, count, gaze, label, senses, ritual]
  },
  {
   id: 'night',
   titles: {en:'Seven Nights by the Lake', ru:'Семь ночей у озера', be:'Сем начэй ля возера', uk:'Сім ночей біля озера', it:'Sette notti sul lago', tr:'Göl Kıyısında Yedi Gece', es:'Siete noches junto al lago'},
   lessons: [pillow, face, quilt, shelf, crickets, lamp, moon]
  },
  {
   id: 'release',
   titles: {en:'Letting Go', ru:'Учимся отпускать', be:'Вучымся адпускаць', uk:'Вчимося відпускати', it:'Lasciare andare', tr:'Bırakabilmek', es:'Aprender a soltar'},
   lessons: [stone, knots, leaf, weather, margins, pace, distance, footprints, enough, line, room, rain, empty, ripples]
  },
  {
   id: 'sound',
   titles: {en:'Sound Healing', ru:'Звуковые практики', be:'Гукавыя практыкі', uk:'Звукові практики', it:'Bagni sonori', tr:'Ses Banyoları', es:'Baños de sonido'},
   lessons: [bowl, gong, surf]
  },
  {
   id: 'pause',
   titles: {en:'One Minute for Myself', ru:'Минута для себя', be:'Хвіліна для сябе', uk:'Хвилина для себе', it:'Un minuto per me', tr:'Kendime Bir Dakika', es:'Un minuto para mí'},
   lessons: [message, eyes, between]
  }
 ];
})();
