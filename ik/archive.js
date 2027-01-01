'use strict';
// No video players are loaded here. Links take visitors to the original publisher.
const interviewsURL='https://musecube.org/cubeinterview/xudoznik-budet-drugaya-epoha/';
const gigStory='https://www.km.ru/music/e70ad6c0d6464621974b75992d433e08';
const areas={live:['Live','Концерты'],videos:['Videos','Клипы'],broadcast:['TV & radio','ТВ и радио'],interviews:['Interviews','Интервью'],press:['Articles','Статьи']};
// Keep editorial selections separate from release evidence and passing mentions.
const aspenPremiere='https://musecube.org/newskub/premera-debyutnogo-video-gruppy-aspen-n/';
const lounaAnnouncement='https://louna.ru/3312-2/';
const radioTranscript='https://www.svoboda.org/a/24646298.html';
const conversations=[
 {source:'MuseCube',year:2014,url:interviewsURL,kind:['Interview','Интервью'],
  title:['How Vanya picked up the guitar','Как Ваня взял в руки гитару'],
  more:['Vanya and Vova Afonsky lived on the same floor. When Vanya stopped by, Vova and their friend Pasha were trying to master a barre chord. When the two neighbors started their band, Vanya suggested that Vova rap and he sing.',
        'Ваня и Вова Афонский жили на одной лестничной площадке. В тот день Вова с общим приятелем Пашей пытались взять баррэ. А когда дело дошло до собственной группы, Ваня сам предложил распределить партии. Вова будет читать рэп, а он — петь.'],
  note:['Two friends were trying to play a Lyapis Trubetskoy song. They doubted Vanya could learn it. He taught himself to play, went back to his neighbor Vova and suggested they start a band.',
        'Друзья разучивали песню «Ляписа Трубецкого» и сомневались, что у Вани получится так же. В интервью Иван вспоминает, как сам научился играть и пришёл к соседу Вове с предложением собрать группу.']},
 {source:'MuseCube',year:2015,url:xudo,kind:['Band interview','Интервью с группой'],
  title:['Inside the Xudoznik studio','В студии Xudoznik'],
  more:['The first sessions for Dvoe took place in 2004. Shapovalov focused on the music and left management to the band. By 2015 the musicians were recording their own albums, shooting videos and booking shows themselves.',
        '«Двое» записывали в 2004 году. Шаповалов занимался звучанием, а организацию оставил музыкантам. К моменту интервью в 2015 году группа уже сама записывала альбомы, снимала клипы и устраивала концерты.'],
  note:['Vanya sang and played guitar in Xudoznik. The band recalls recording its first demo album, Dvoe, with Ivan Shapovalov and putting its earnings towards a studio of its own.',
        'В Xudoznik Иван пел и играл на гитаре. Музыканты рассказывают, как записали демоальбом «Двое» с Иваном Шаповаловым и на заработанные деньги оборудовали собственную студию.']}
];
const features=[
 {source:['Vechernyaya Moskva','Вечерняя Москва'],year:2017,url:'https://vm.ru/entertainment/634613-v-efire-shou-proekta-ploshad-soglasiya-vystupit-gruppa-aspen',kind:['Profile','Портрет'],
  title:['From t.A.T.u. to ASPEN','От t.A.T.u. до ASPEN'],
  note:['Ahead of ASPEN’s TV appearance, the paper profiled its guitarist and arranger. Vanya’s credits include two t.A.T.u. albums, soundtracks and musicals.',
        'К телеэфиру с ASPEN газета представила каждого участника группы. В портрете Ивана — работа над двумя альбомами t.A.T.u., саундтреками и мюзиклами.']},
 {source:'StageOK',year:2021,url:mk,kind:['Photo essay','Фоторепортаж'],
  title:['Recording vocals with Lusine Gevorkyan','Запись вокала с Лусинэ Геворкян'],
  note:['Photographer Alla Che follows Vanya and LOUNA vocalist Lusine Gevorkyan as they teach a class on recording and processing vocals at Moscow’s Muztorg.',
        'Алла Че сняла, как Иван и вокалистка LOUNA Лусинэ Геворкян ведут мастер-класс по записи и обработке вокала в московском «Музторге».']},
 {source:['Kluch Media','Ключ-Медиа'],year:2021,url:lounaInterview,kind:['Interview & review','Беседа и репортаж'],
  title:['How Vanya joined LOUNA','Как Ваня стал гитаристом LOUNA'],
  note:['Lusine Gevorkyan explains how the band’s electronic arranger joined the live lineup. At a show in Vladimir, the reporter catches Vanya spinning across the stage.',
        'Лусинэ Геворкян рассказывает, как аранжировщик электронных партий LOUNA стал гитаристом группы. А на концерте во Владимире журналист замечает фирменные вращения Вани на сцене.']},
 {source:['Nashe Radio','НАШЕ Радио'],year:2020,url:'https://www.nashe.ru/news/louna-vypustili-akusticheskuyu-vendettu',kind:['Studio','В студии'],
  title:['A home demo becomes LOUNA’s acoustic Vendetta','Как домашнее демо стало акустической «Вендеттой»'],
  note:['LOUNA rediscovered a demo recorded before a show. Vanya mixed it, and the band used his mix as the soundtrack for the acoustic video.',
        'Перед концертом LOUNA записала дома акустический вариант песни. Когда музыканты снова нашли демо, Ваня свёл запись. В таком виде она и прозвучала в клипе.']},
 {source:'MuseCube',year:2015,url:'https://musecube.org/cubeinterview/gruppa-aspen-muzyka-po-prednaznacheniyu/',kind:['Interview','Интервью'],
  title:['The search for a singer that led to ASPEN','Как из аранжировок выросла группа ASPEN'],
  more:['The electronic project never took off. But Vanya’s arrangements helped bring Kristina’s own songs to a full band, with Nikita Muravyov on bass and Leonid Kinzbursky on drums. By the time ASPEN released Lotsiya, its sound was moving toward heavier rock.',
        'Электронный проект так и не сложился. Зато с аранжировками Ивана песни Кристины зазвучали в полном составе. На басу играл Никита Муравьёв, на барабанах — Леонид Кинзбурский. К выходу «Лоции» ASPEN всё больше тяготела к тяжёлому звучанию.'],
  note:['Vanya was looking for a singer for an electronic project. Kristina Sotyukova answered his ad. She tells MuseCube how he ended up arranging her songs instead.',
        'Иван искал вокалистку для электронного проекта. На объявление откликнулась Кристина Сотюкова. Она вспоминает, как Ваня взялся за аранжировки её песен и вокруг них собрался состав ASPEN.']},
 {source:'MuseCube',year:2014,url:'https://musecube.org/cubeinterview/roman-sologub-romeo-dolzhen-byl-umeret/',kind:['Interview','Интервью'],
  title:['Roman Sologub on recording Ptitsa Sirin','Роман Сологуб о записи «Птицы Сирин»'],
  more:['As Sologub prepared to perform under his own name, he described Vanya as a longtime friend and musical partner. They had already recorded the acoustic version and were planning to try several arrangements for an EP.',
        'Впервые на афише концерта Роман указал собственное имя. Говоря об Иване, он вспоминает годы дружбы и совместной работы. Акустическая запись уже была готова, а для мини-альбома музыканты собирались попробовать ещё несколько аранжировок.'],
  note:['As Romeo Must Die changed its lineup, Sologub kept working with Vanya. He recalls recording an acoustic version of the song with him.',
        'Во время смены состава «Ромео должен умереть» Роман продолжил работать с Ваней. В интервью он вспоминает их совместную акустическую запись «Птицы Сирин».']},
 {source:'MuseCube',year:2012,url:'https://musecube.org/otchet/otchet-music/romeo-dolzhen-umeret-on-ostavil-nam-sv/',kind:['Live review','Рецензия'],
  title:['The guitar behind Romeo Must Die’s new sound','Гитара в новом звучании «Ромео должен умереть»'],
  more:['The band traced its return to an acoustic show with Vanya after a long break. By the May 5 concert the set had turned toward synth-pop, but the musicians kept an acoustic rendition of Zima in the program.',
        'По словам музыкантов, после перерыва они снова заиграли вместе благодаря пробному акустическому концерту с Иваном. К выступлению 5 мая программа стала танцевальной, но «Зиму» по-прежнему играли в акустике.'],
  note:['At a show at Moscow’s China-Town club, the reviewer singles out Vanya’s light guitar phrasing against Marat Taturas’s dance arrangements.',
        'На концерте в московском China-Town автор рецензии отмечает, как лёгкие гитарные партии Ивана сочетаются с танцевальной электроникой Марата Татураса.']}
];
const reading=[...conversations,...features];
const pressArchive=[
 [lounaAnnouncement,'LOUNA · 2019',['The band welcomes Vanya as its new guitarist','Группа представляет нового гитариста']],
 [aspenPremiere,'MuseCube · 2015',['ASPEN’s first music video, Lotsiya','Премьера «Лоции», первого клипа ASPEN']],
 [radioTranscript,['Radio Liberty · 2012','Радио Свобода · 2012'],['Xudoznik perform Shag on air','«Художник» исполняет «Шаг» в эфире']],
 [gigStory,'KM.RU · 2010',['Xudoznik open for Babyshambles at B1','Xudoznik на разогреве у Babyshambles в «Б1»']]
];
function pressSection(){
 const outlet=s=>Array.isArray(s)?local(s):s;
 const cards=items=>items.map(r=>{
  const meta=`<span class="tiny">${outlet(r.source)} · ${r.year}<small>${local(r.kind)}</small></span>`;
  const text=`<div><h3>${local(r.title)}</h3><p>${local(r.note)}</p></div>`;
  if(!r.more)return `<article>${ext(r.url,meta+text,'reading-link')}</article>`;
  return `<article><details class="press-story">
   <summary class="reading-link">${meta}${text}${ico('arrow','down')}</summary>
   <div class="press-copy"><p>${local(r.more)}</p>
    <div class="refs">${ext(r.url,tx('Original on MuseCube','Оригинал на MuseCube'))}
    ${r.url===interviewsURL?link('media/interviews/xudo',tx('Interview archive','Архив интервью')):''}</div>
    <small>${tx('MuseCube may be unavailable in some regions.','В некоторых регионах MuseCube может не открываться.')}</small>
   </div>
  </details></article>`
 }).join('');
 return `<section class="reading" aria-labelledby="reading-title">
 <div class="reading-head"><h2 class="tiny" id="reading-title">${tx('Vanya in conversation','Иван рассказывает')}</h2><span>${tx('Originals in Russian','Оригиналы на русском')}</span></div>
 ${cards(conversations)}
 <div class="reading-head"><h2 class="tiny">${tx('On stage and in the studio','На сцене и в студии')}</h2></div>
 ${cards(features)}
 <details class="press-archive"><summary>${tx('Band archives','Архив групп')}<sup>${pressArchive.length}</sup></summary>
 ${pressArchive.map(([url,source,title])=>ext(url,`<span class="tiny">${outlet(source)}</span><span>${local(title)}</span>`,'reading-link archive-ref')).join('')}
 </details></section>`
}
const musicFilm=new Map([...films.live,...films.videos].filter(f=>f.song).map(f=>[f.song,f]));
const kindText=f=>local(({artist:['Artist video','Видео артиста'],videos:['Music video','Клип'],live:['Live video','Концерт'],broadcast:['On air','В эфире'],interviews:['Conversation','Разговор']})[f.kind]);
const watch=(f,seconds)=>yt(f.id)+(seconds?'&t='+seconds+'s':'');
const padTime=s=>new Date(s*1000).toISOString().slice(s<3600?14:11,19);
const mediaLink=(f,body,cls,seconds=0)=>{
 let label=local(f.artist)+' · '+local(f.title)+(seconds?' · '+padTime(seconds):'')+' · YouTube';
 return `<a class="${cls}" target="_blank" rel="noopener noreferrer" aria-label="${label}" href="${watch(f,seconds)}">${body}</a>`
};
const still=f=>`<span class="photo-frame"><img width="480" height="360" src="${asset(f.pic)}" loading="lazy" alt=""><i>${ico('play')}</i><small>${f.duration}</small></span>`;
function filmCard(f,details=true){
 let caption=f.note?local(f.note):kindText(f);
 const jump=f.alternate?ext(yt(f.alternate),tx('Earlier upload','Первая публикация'),'film-credits bare'):details&&f.song?link('credits/'+f.song,tx('Track credits','О записи'),'film-credits bare'):'';
 const line=`${still(f)}<span class="film-meta tiny">${local(f.artist)} &nbsp; / &nbsp; ${f.year}</span>
 <span class="film-name">${local(f.title)}${ico('arrow','ne')}</span>`;
 return `<article class="film">${mediaLink(f,line,'film-open')}<div class="film-note">${f.kind==='interviews'?tx('In Russian','На русском'):caption}${jump}</div></article>`
}
function liveSection(){
 // Four sessions side by side, with additional recordings visible even on touch screens.
 const packs=['xudo','romeo','aspen','louna'].map(id=>{
  let entries=films.live.filter(f=>f.group===id);
  if(id==='louna')entries=[entries[1],entries[2],entries[0]];
  const f=entries[0],title=local(f.artist);
  const context=id==='louna'?tx('2019–2021 · Live & on tour','2019–2021 · Концерты и тур'):[f.year,local(f.note)].join(' · ');
  const primary=mediaLink(f,still(f)+`<span class="film-meta tiny">${context}</span><span class="film-name">${title}${ico('arrow','ne')}</span>`,'film-open');
  return `<section class="gig">${primary}<div class="setlist">${entries.map(t=>mediaLink(t,`${ico('play')}<span>${local(t.title)}</span><small>${t.duration}</small>`,'songlink')).join('')}</div></section>`
 }).join('');
 return `<div id="stage" class="releaseTitle"><h2>${tx('Live performances','На сцене')}</h2>${link('media/live',tx('Live archive','Все концерты'))}</div><div class="stagegrid">${packs}</div>`
}
function listenChip(id){
 // A short path into the artist's own words for each role.
 const topics={
  arranger:[0,223,'Writing for t.A.T.u.','Первый трек для t.A.T.u.'],
  teaching:[0,4216,'On teaching music','О преподавании'],
  sound:[1,0,'Inside the studio','Как работает звукорежиссёр'],
  musician:[0,3611,'Joining LOUNA','Как Ваня попал в LOUNA'],
  kilar:[0,2196,'Songs and YouTube','Песни и YouTube']
 };
 const [n,t,en,ru]=topics[id],f=films.interviews[n];
 return `<a class="voice-note" target="_blank" rel="noopener noreferrer" href="${watch(f,t)}">
 <i>${ico('play')}</i><span><small>${tx('Interview','Интервью')} · ${t?padTime(t):f.duration}</small>${tx(en,ru)}</span>${ico('arrow','ne')}</a>`
}
function featuredTalk(){
 const f=films.interviews[0];
 return `<div class="talk-feature">
 <div>${mediaLink(f,still(f),'film-open')}<div class="talk-source tiny">${local(f.artist)} · ${f.year} · ${tx('In Russian','На русском')}</div></div>
 <section><h2>${local(f.title)}</h2><div class="moments">${chapters.map(([time,en,ru])=>`<a target="_blank" rel="noopener noreferrer" href="${watch(f,time)}"><small>${padTime(time)}</small><span>${tx(en,ru)}</span>${ico('arrow','ne')}</a>`).join('')}</div></section></div>`
}
function bioTalks(){
 return `<section class="bio-talks"><div class="releaseTitle"><h2>${tx('Interviews','Интервью')}</h2>${link('media/interviews',tx('All interviews','Все интервью'))}</div>${featuredTalk()}</section>`
}
function filmOnSong(r){
 const f=musicFilm.get(r.id);
 if(!f)return art(r);
 return `<a class="record-film" target="_blank" rel="noopener noreferrer" href="${watch(f)}" aria-label="${kindText(f)} · ${r.title} · YouTube">
 <span class="record-image">${art(r)}<i>${ico('play')}</i></span>
 <span class="record-label">${kindText(f)}<small>${f.duration}</small>${ico('arrow','ne')}</span></a>`
}
function recordingLinks(r){
 const f=musicFilm.get(r.id),seen=f?watch(f):'';
 let items=[];
 if(r.roles.includes('cowrite'))return ext(r.listen,tx('Listen on Apple Music','Открыть в Apple Music'))+ext(r.proof,tx('Song credits','Титры песни'));
 if(r.listen!==seen)items.push(ext(r.listen,r.listen.includes('apple.com')?'Apple Music':'YouTube'));
 if(r.listen===seen||r.listen===r.proof)items.push(ext(music,'YouTube Music'));
 if(r.proof!==r.listen||r.proof===seen){
  const source=(r.proof===book||r.proof===smilesBook)?tx('Album booklet','Буклет альбома'):r.proof===seen?tx('Credits in video description','Титры в описании видео'):tx('Credit source','Источник титров');
  items.push(ext(r.proof,source))
 }
 if(r.id==='robe'||r.id==='you'){
  items.push(ext('https://disqueriatiendapop.com.ar/productos/cd-t-a-t-u-tatu-waste-management-rusia-edicion-especial-limitada-transcendent-con-bonus-tracks-15-tracks-lvpwa/','Waste Management · CD · Tienda Pop'));
 }
 if(r.id==='plaschik'){
  items.push(ext('https://www.discogs.com/sell/release/1361095',tx('Single','Сингл')+' · CD + DVD · Discogs'),
   ext('https://www.cdvpodarok.ru/products/tatu-veselye-ulybki-firmennyi-disk',tx('Happy Smiles · CD · Special order','Весёлые улыбки · CD под заказ')));
 }
 if(r.id==='robe')items.push(link('credits/plaschik',tx('Beliy Plaschik · Russian version','Белый плащик · Русская версия')));
 if(r.id==='plaschik')items.push(link('credits/robe',tx('White Robe · English version','White Robe · Английская версия')));
 const pressing={dangerous:'B5',loves:'C4',remix:'C5'}[r.id];
 if(pressing)items.push(ext('https://interscope.com/products/dangerous-and-moving-deluxe-edition-caution-yellow-2lp',tx('Buy vinyl','Купить винил')+' · Interscope 2LP · '+pressing));
 if(r.id==='remix')items.push(ext('https://www.universal-music.co.jp/t-a-t-u/products/uics-1125/','The Best · CD + DVD · Universal Japan'));
 if(r.id==='remix')items.push(ext(nameEvidence.remix,tx('MusicBrainz · Vanya Kilar','MusicBrainz · Ваня Килар')));
 if(r.signature==='Xudoznik')items.push(link('bio',tx('Vanya’s biography','Биография Ивана')));
 return items.join('')
}
function filmMark(r){
 const f=musicFilm.get(r.id);
 return f?`<span class="video-mark">${ico('play')}${kindText(f)}</span>`:''
}
function mediaPath(path){
 let [section,group]=path;
 if(!Object.hasOwn(areas,section))section='live';
 if(section==='press')return {section,group:''};
 if(section==='interviews'&&group==='xudo')return {section,group};
 if(section==='interviews'||!films[section].some(f=>f.group===group))group='';
 return {section,group}
}
// Keep songs from the same broadcast together. Years on cards are publication years.
const programs={
 rain:[['TV Rain','Дождь'],['Live in the studio','В студии «Дождя»']],
 fm:[['Strana FM','Страна FM'],['Kontsertnyy zal','Концертный зал']],
 vip:[['MUZ-TV','МУЗ-ТВ'],['VIP-Zona · Gorky Park','VIP-Зона · Парк Горького']],
 o2:[['O2TV','о2тв'],['Brat zhivyom','Брать живьём']],
 svoe:[['Svoyo Radio','Своё Радио'],['Zhivye','Живые']]
};
function broadcastPanel(all){
 const cards=Object.keys(programs).map(show=>{
  const songs=all.filter(f=>f.show===show);
  if(!songs.length)return null;
  const [first]=songs,[channel,program]=programs[show];
  const title=local(first.artist),multi=songs.length>1;
  const meta=`<span class="film-meta tiny">${local(channel)} &nbsp; / &nbsp; ${first.year}</span>
    <span class="film-name">${title}${ico('arrow','ne')}</span>
    <span class="film-note">${local(program)}</span>`;
  const list=songs.map(f=>mediaLink(f,`${ico('play')}<span>${local(f.title)}</span><small>${f.duration}</small>`,'songlink')).join('');
  const offset=show==='o2'?mediaLink(first,tx('Watch from 02:48','Смотреть с 02:48')+ico('arrow','ne'),'bare air-offset',168):'';
  return {multi,html:`<section class="on-air" aria-label="${title} · ${local(channel)}">
   ${mediaLink(first,still(first)+meta,'film-open')}
   <div class="setlist">${list}${offset}</div></section>`};
 }).filter(Boolean);
 return [true,false].map(multi=>{
  const items=cards.filter(c=>c.multi===multi);
  return items.length?`<div class="film-grid air-list ${multi?'air-sets':'air-shows'}">${items.map(c=>c.html).join('')}</div>`:''
 }).join('')
}
function mediaHome(state){
 const {section,group}=state,pool=section==='press'?reading:films[section],all=group&&section!=='interviews'?pool.filter(f=>f.group===group):pool;
 const submenu=Object.keys(areas).map(k=>`<a href="${href('media/'+k)}" ${k===section?'aria-current="page"':''}>${local(areas[k])}<sup>${k==='press'?reading.length:k==='interviews'?films[k].length+1:films[k].length}</sup></a>`).join('');
 let panel;
 if(section==='press'){
  panel=pressSection();
 }else if(section==='interviews'){
  panel=featuredTalk()+`<div class="film-grid interviews">${all.slice(1).map(f=>filmCard(f)).join('')}</div>
  ${mediaLink(films.broadcast.find(f=>f.show==='svoe'),`<span class="tiny">ASPEN &nbsp; / &nbsp; 2016</span> ${tx('Interview and live set on Svoyo Radio','Интервью и концерт на «Своём Радио»')}${ico('arrow','ne')}`,'radio-talk')}
  <details class="paper-talk" ${group==='xudo'?'open':''}><summary><div class="tiny">MuseCube · 2014 · ${tx('Interview highlights','Коротко из интервью')}</div><strong>${tx('How Xudoznik started','Как появилась группа Xudoznik')}</strong>${ico('arrow','down')}</summary>
  <div class="story"><p>${tx('Vanya grew up across the hall from Vova. One day he found Vova and a friend working out a song on guitar. They doubted he could learn it. Vanya taught himself, came back and suggested they start a band together.','В детстве Иван жил на одной площадке с Вовой. Однажды застал его с приятелем за гитарами. Ребята усомнились, что Ваня научится играть. Он освоил гитару сам, вернулся к Вове и предложил собрать группу.')}</p>
  <p class="byline">${tx('Interview by Anastasia Zhironkina for MuseCube, November 8, 2014.','Беседовала Анастасия Жиронкина, MuseCube, 8 ноября 2014 года.')}</p>
  <div class="refs">${link('media/live/xudo',tx('Live at B1','Концерт в «Б1»'))}${ext(interviewsURL,tx('Original interview','Оригинал интервью'))}${ext(xudo,tx('2015 band profile','Состав группы, 2015'))}</div>
  <p class="byline">${tx('MuseCube links may be unavailable in some regions.','Ссылки MuseCube могут открываться не во всех регионах.')}</p></div></details>`
 }else{
  const groups=new Map([['',tx('All','Все')],...pool.map(f=>[f.group,local(f.artist)])]);
  const tags=Array.from(groups,([key,name])=>`<a ${group===key?'aria-current="true"':''} href="${href('media/'+section+(key?'/'+key:''))}">${name}</a>`).join('');
  panel=`<nav class="media-tags" aria-label="${tx('Artists','Артисты')}">${tags}</nav>
   ${section==='broadcast'?broadcastPanel(all):`<div class="film-grid">${all.map(f=>filmCard(f)).join('')}</div>`}`
 }
 main.innerHTML=`<article class="page archive">${back()}
 <div class="arch-head"><h1>${tx('Media','Медиа')}</h1><nav class="arch-nav" aria-label="${tx('Categories','Категории')}">${submenu}</nav></div>
 ${panel}</article>`
}
