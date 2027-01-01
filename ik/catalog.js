const music='https://music.youtube.com/channel/UCG_dcIIXFucjIzwkUXBI6PA';
const youtube='https://www.youtube.com/@ivankilar';
const insta='https://www.instagram.com/ivankilar/';
const vk='https://vk.com/ivankilar';
const apple=id=>'https://music.apple.com/us/song/'+id;
const yt=id=>'https://www.youtube.com/watch?v='+id;
const lounaInterview='https://kluch.media/materials/kontsert-louna-vo-vladimire-neistovaya-energiya-nastoyashchego-roka/';
const xudo='https://musecube.org/musecube-meet/musecube-znakomstva-vypusk-228-xudoznik/';
const book='https://www.scribd.com/doc/236378995/t-a-T-u-Waste-Management-Digital-Booklet';
const lyudi='https://www.qobuz.com/gb-en/album/-tatu/0060249887358';
const school='https://uteens.ru/about/teacher/ivan-kilar/';
const mk='https://stageok.ru/play/foto-mk-lusine-ivankilar-24-marta-2021/';
const roleNames={author:['Music','Музыка'],words:['Lyrics','Текст'],artist:['Artist','Исполнитель'],arrange:['Arrangement','Аранжировка'],producer:['Co-production','Сопродюсирование'],remix:['Remix','Ремикс'],keys:['Keyboards','Клавишные'],mix:['Vocal mix','Сведение вокала'],electro:['Electronics','Электроника'],coauthor:['Co-composition','Соавтор музыки'],cowrite:['Co-writer','Соавтор песни']};
// These spellings are for display and search only. The source strings and original
// release identifiers remain intact, even when a distributor uses Cyrillic.
const latinNames=new Map(Object.entries({
 'Люди Инвалиды':'Ludi Invalidi','Белый плащик':'Beliy Plaschik',
 'Весёлые улыбки':'Happy Smiles','Ваня Килар':'Vanya Kilar',
 'Бывай.by':'Byvay.by','Исповедь последнего романтика на Земле':'Ispoved poslednego romantika na Zemle',
 'Мой рок-н-ролл':'Moy rok-n-roll','в этой тишине':'V etoy tishine','Пока мы живы':'Poka my zhivy',
 'Взрывай':'Vzryvay','Девочка':'Devochka','Может хватит':'Mozhet khvatit',
 'Поднебесные':'Podnebesnye','Иван Килар':'Ivan Kilar','Килар Иван':'Kilar Ivan',
 'Килар Иван Юрьевич':'Kilar Ivan Yuryevich',
 'бумажный самолёт':'Bumazhnyy samolyot','прощай':'Proshchay','молчим':'Molchim',
 'вселенская любовь':'Vselenskaya lyubov','КРАСОТКИ':'Krasotki','красотки':'Krasotki',
 'ОСТАНКИНО ГИМН':'Ostankino gimn','ЕБШМ':'EBSHM',
 'Инеем':'Ineem','Аэропорты':'Aeroporty','Лоция':'Lotsiya','Города':'Goroda',
 'Штурмуя небеса':'Shturmuya nebesa','Начало нового круга':'Nachalo novogo kruga',
 'Сядь поговорим':'Syad pogovorim','Каково это быть…?':'Kakovo eto byt…?'
}));
const latin=value=>latinNames.get(value)??value;
function latinRecord(r){
 return {...r,title:latin(r.title),artist:latin(r.artist),album:latin(r.album),signature:latin(r.signature)}
}

const catalog=[];
function credit(id,artist,title,album,year,pic,roles,signature,listen,proof,note,native=''){
 catalog.push({id,artist,title,album,year,pic:'assets/'+pic+'.jpg',roles,signature,listen,proof,note,native})
}
credit('dangerous','t.A.T.u.','Dangerous and Moving','Dangerous and Moving',2005,'dangerous',['producer'],'Xudoznik',apple('1444084171'),yt('jbrCvZef3us'),['As Xudoznik, Vanya co-produced the title track with Martin Kierszenbaum. A 49-second intro opens the Interscope double LP. The full song closes side B.','Иван (Xudoznik) спродюсировал заглавную песню вместе с Мартином Киршенбаумом. Двойной винил Interscope открывает 49-секундное интро. Полная версия песни завершает сторону B.']);
credit('loves','t.A.T.u.','Loves Me Not','Люди Инвалиды',2005,'lyudi',['arrange'],'Xudoznik',apple('1444161948'),yt('XqgDoMK-BnQ'),['The arrangement on track 4 of Ludi Invalidi is credited to Xudoznik. The English album features a different recording.','В титрах четвёртого трека альбома «Люди Инвалиды» аранжировщик указан как Xudoznik. На англоязычном альбоме звучит другая версия.']);
credit('people','t.A.T.u.','Люди Инвалиды','Люди Инвалиды',2005,'lyudi',['arrange'],'Xudoznik',apple('1444162363'),yt('_ZCuik_jxEI'),['Vanya arranged the title track under the name Xudoznik. His remix appeared on The Best a year later.','Иван подписал аранжировку заглавной песни псевдонимом Xudoznik. Год спустя на сборнике The Best вышел его ремикс.'],'Ludi Invalidi');
credit('remix','t.A.T.u.','Ludi Invalidi (Russian Version Remix)','The Best',2006,'best',['remix'],'Vanya Kilar',apple('1440787444'),yt('cUE3YqOCQ04'),['Track 17 of The Best carries an individual remix credit for Vanya Kilar. The remix also appears on the 2025 deluxe reissue of Dangerous and Moving.','На семнадцатой дорожке The Best ремикс подписан именем Vanya Kilar. В 2025 году он также вошёл в расширенное переиздание Dangerous and Moving.']);
const smilesBook='https://www.scribd.com/document/373022647/Digital-Booklet-%D0%92%D0%B5%D1%81%D0%B5%D0%BB%D1%8B%D0%B5-%D0%A3%D0%BB%D1%8B%D0%B1%D0%BA%D0%B8';
credit('plaschik','t.A.T.u.','Белый плащик','Весёлые улыбки',2008,'art/plaschik',['author','arrange'],'Ваня Килар',apple('294025527'),smilesBook,['Vanya composed and arranged “Beliy Plaschik”. The 2008 CD + DVD single shown here pairs the Russian song with “White Robe” in English.','Иван написал музыку и сделал аранжировку. На сингле 2008 года «Белый плащик» вышел вместе с англоязычной версией White Robe.'],'Bely Plashchik Belyi Plashchik Весёлые улыбки Vesyolye Ulybki Happy Smiles');
credit('robe','t.A.T.u.','White Robe','Waste Management',2009,'art/waste',['author','arrange'],'Vanya Kilar',apple('341803763'),book,['Vanya composed and arranged the opening track. The booklet also credits Robert Orton for the mix.','Иван написал музыку и сделал аранжировку для первой песни альбома. Сведением занимался Роберт Ортон.']);
credit('you','t.A.T.u.','You and I','Waste Management',2009,'art/waste',['arrange'],'Vanya Kilar',apple('341803764'),book,['The second song on Waste Management was written by Ed Buller and Andy Kubiszewski and arranged by Vanya Kilar.','Вторая композиция на Waste Management. Авторы песни — Эд Буллер и Энди Кубишевски. Аранжировка Вани Килара.']);
credit('by','ULYANOOW / Ray','Бывай.by','Исповедь последнего романтика на Земле',2015,'art/ray',['keys'],'Ivan Kilar',apple('1334846112'),'https://tuzin.byculture.org/performer/mp3/2482/byvajby.html',['Vanya recorded the keyboard part for Ray’s first single in Belarusian. Alexander Muratovsky arranged the song. The sleeve pictured here is from the 2018 EP.','Партия клавишных Ивана в первом белорусскоязычном сингле Рэя. Аранжировку написал Александр Муратовский. Здесь показана обложка мини-альбома 2018 года.'],'Byvay.by Рэй');
credit('rock','LOUNA','Мой рок-н-ролл','X (The Best Of)',2019,'art/x',['electro','mix'],'Иван Килар',apple('1462646246'),yt('jrzIaKhje7k'),['For their tenth anniversary LOUNA recorded a new take on “Moy rok-n-roll”. Vanya worked on the electronics, processing and vocal mix.','К десятилетию LOUNA записала новую версию «Моего рок-н-ролла». Иван отвечал за электронику, обработку и сведение вокала.'],'My Rock and Roll');
credit('quiet','LOUNA','в этой тишине','',2026,'art/quiet',['coauthor'],'Иван Килар','https://music.apple.com/us/album/в-этой-тишине-single/1865424092','https://www.qobuz.com/us-en/album/-louna/l3e6lc0i8ru0a',['Released in January 2026. Vanya is one of the five band members credited with writing the music.','Январский сингл LOUNA. Иван — один из пяти участников группы, написавших музыку.'],'V etoy tishine');
credit('alive','LOUNA','Пока мы живы','',2026,'art/alive',['coauthor'],'Килар Иван','https://music.apple.com/us/album/пока-мы-живы-single/1892040454',yt('2zAfG8vlnP0'),['Vanya co-wrote the music for this LOUNA single, released in April 2026.','В апреле 2026 года вышел сингл LOUNA, музыку к которому Иван написал вместе с другими участниками группы.'],'Poka my zhivy');
// For Girls Only. The four separate track pages credit both writers.
const forGirls=[['love-story','Love Story'],['vzryvai','Взрывай'],['devochka','Девочка'],['mozhet','Может хватит']];
for(const n of [3,2,1,0]){
 const [id,title]=forGirls[n];
 credit(id,'Поднебесные',title,'For Girls Only',2020,'art/pod',['cowrite'],'Иван Килар',
 'https://music.apple.com/us/album/for-girls-only-ep/1640692398?i='+(1640692399+n),apple(String(1640692399+n)),
 [`Vanya Kilar and Elizaveta Kuznetsova co-wrote “${latin(title)}”, track ${n+1} on the EP For Girls Only. The two are credited on all four songs.`,
 `«${title}» — ${['первая','вторая','третья','заключительная'][n]} песня мини-альбома For Girls Only. Иван Килар и Елизавета Кузнецова написали вместе все четыре песни.`],
 'Podnebesnye '+id+' Elizaveta Kuznetsova Елизавета Кузнецова')
}
const soloTracks=[
 ['бумажный самолёт','Paper Plane','Suponev Kirill',2026,'jSjyHca2-pw','jSjyHca2-pw'],
 ['прощай','Goodbye','',2024,'rcsb6uRZF0w','xBdTPYcOF5o'],
 ['молчим','In Silence','Alyona Alekhina',2024,'Xoov5iLwTT4','6B-BuwwrF-I'],
 ['вселенская любовь','Universal Love','',2024,'LRUV5HJayNI','hlkLcbrqfPM'],
 ['КРАСОТКИ','Beauties','',2024,'2RGZp0nM6iQ','k2IO6DybT_g'],
 ['ОСТАНКИНО ГИМН','Ostankino Anthem','',2024,'UV0lChoR9Sg','UV0lChoR9Sg'],
 ['ЕБШМ','EBSHM','',2025,'PEdttVwEvxM','PEdttVwEvxM']
];
for(const i of [4,3,2,5,1,6,0]){
 const [title,eng,feat,year,vid,src]=soloTracks[i];
 credit('solo'+(i+1),'Kilar',title,feat?'feat. '+feat:'',year,'solo'+(i+1),i===0?['artist']:['artist','author','words'],i===0?'Kilar':'Килар Иван Юрьевич',yt(vid),yt(src),
  ['“'+latin(title)+'”'+(feat?' with '+feat:'')+'. '+(i===0?'From Vanya’s KILAR channel.':'Vanya wrote the words and music for this KILAR single.'),
  (feat?'Совместная работа с '+feat+'. ':'')+(i===0?'Релиз на авторском канале Ивана.':'Сингл сольного проекта Kilar. Музыка и слова Ивана Килара.')],eng)
}
const pick=id=>catalog.find(r=>r.id===id);
const ordered=catalog.slice().reverse().sort((a,b)=>b.year-a.year);


// Release-specific recording identifiers, independently checked against Deezer metadata.
const releaseCodes={
  "dangerous":["USUM70502641",24260051],
  "loves":["USUM70504729",2426792],
  "people":["USUM70502735",2426804],
  "remix":["USUM70607797",884788],
  "plaschik":["USTC60863143",1084964362],
  "robe":["USTCB0930368",1091771732],
  "you":["USTCB0930370",1091771742],
  "rock":["SMRUS0059447",676245892],
  "quiet":["DGA082599398",3748697032],
  "alive":["FR96X2602140",3951195001],
  "by":["AEA0Q1804391",449554032],
  "solo1":["RUA5E2667393",4223389202],
  "solo2":["AEA2Z2503543",3151020431],
  "solo3":["AEA2Z2464551",2925377111],
  "solo4":["AEA2Z2436947",2787163702],
  "solo5":["AEA2Z2416497",2685095602],
  "solo6":["AEA2Z2474136",2986016691],
  "solo7":["AEA2Z2581426",3519942011]
};
for(const row of catalog)if(releaseCodes[row.id])[row.isrc,row.deezer]=releaseCodes[row.id];
