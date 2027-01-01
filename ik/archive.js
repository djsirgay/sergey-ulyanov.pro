'use strict';
// No video players are loaded here. Links take visitors to the original publisher.
const interviewsURL='https://musecube.org/cubeinterview/xudoznik-budet-drugaya-epoha/';
const gigStory='https://www.km.ru/music/e70ad6c0d6464621974b75992d433e08';
const areas={live:['Live','Концерты'],videos:['Videos','Клипы'],interviews:['Interviews','Интервью'],press:['Articles','Статьи']};
// Editorial context is distinct from the release evidence in the recording dialog.
const neonArticle='https://tatu-rocks.blogspot.com/2007/09/neon-mag-tatu.html';
const reading=[
 {source:'Neon',year:2007,url:neonArticle,
  title:['The remix Lena Katina played in her car','Ремикс, который Лена Катина слушала в машине'],
  note:['Katina recalls how Vanya Kilar made “Ludi Invalidi” sound like a new song. The fan archive t.A.T.u. Rocks! preserves the English translation of her column.',
        'Лена Катина вспоминает, как в ремиксе Вани Килара «Люди-инвалиды» зазвучали для неё как новая песня. Английский перевод колонки сохранился в фан-архиве t.A.T.u. Rocks!']},
 {source:'tomsbrain',year:2023,url:'https://thomasmcnab.wordpress.com/2023/04/24/deconstructed-and-mixed/#:~:text=Vanya%20Kilar',
  title:['Deconstructed and Mixed','Электроника от The Best до Waste Management'],
  note:['Writing about Kilar’s remix on The Best, Thomas McNab hears the first hints of the electronic sound that would shape Waste Management.',
        'В статье Deconstructed and Mixed Томас Макнаб разбирает ремикс Килара для сборника The Best и отмечает, как его электронное звучание предвосхитило альбом Waste Management.']},
 {source:'Salve Music',year:2021,url:'https://en.salvemusic.com.ua/louna-luna-biografiya-gruppy/#:~:text=Ivan%20Kilar',
  title:['LOUNA’s new guitarist','Новый гитарист LOUNA'],
  note:['Salve Music’s history of the band briefly mentions Ivan Kilar taking over from guitarist Ruben Kazaryan during LOUNA’s tenth anniversary tour.',
        'В истории группы есть короткое упоминание о том, как во время юбилейного тура Иван сменил Рубена Казарьяна на гитаре.']}
];
function pressSection(){
 return `<section class="reading" aria-labelledby="reading-title">
 <div class="reading-head"><h2 class="tiny" id="reading-title">${tx('Articles in English','Статьи на английском')}</h2>${link('credits/remix',tx('Remix credits','О ремиксе'))}</div>
 ${reading.map(r=>`<article>${ext(r.url,`<span class="tiny">${r.source} &nbsp; / &nbsp; ${r.year}</span><div><h3>${local(r.title)}</h3><p>${local(r.note)}</p></div>`,'reading-link')}</article>`).join('')}
 </section>`
}
const musicFilm=new Map([...films.live,...films.videos].filter(f=>f.song).map(f=>[f.song,f]));
const kindText=f=>local(({artist:['Artist video','Видео артиста'],videos:['Music video','Клип'],live:['Live video','Концерт'],interviews:['Conversation','Разговор']})[f.kind]);
const watch=(f,seconds)=>yt(f.id)+(seconds?'&t='+seconds+'s':'');
const padTime=s=>new Date(s*1000).toISOString().slice(s<3600?14:11,19);
const mediaLink=(f,body,cls,seconds=0)=>{
 let label=local(f.artist)+' · '+local(f.title)+(seconds?' · '+padTime(seconds):'')+' · YouTube';
 return `<a class="${cls}" target="_blank" rel="noopener noreferrer" aria-label="${label}" href="${watch(f,seconds)}">${body}</a>`
};
const still=f=>`<span class="photo-frame"><img width="480" height="360" src="${asset(f.pic)}" loading="lazy" alt=""><i>${ico('play')}</i><small>${f.duration}</small></span>`;
function filmCard(f,details=true){
 let caption=f.note?local(f.note):kindText(f);
 const jump=details&&f.song?link('credits/'+f.song,tx('Track credits','О записи'),'film-credits bare'):'';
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
  const source=r.proof===book?tx('Album booklet','Буклет альбома'):r.proof===seen?tx('Credits in video description','Титры в описании видео'):tx('Credit source','Источник титров');
  items.push(ext(r.proof,source))
 }
 const pressing={dangerous:'B5',loves:'C4',remix:'C5'}[r.id];
 if(pressing)items.push(ext('https://interscope.com/products/dangerous-and-moving-deluxe-edition-caution-yellow-2lp',tx('Buy vinyl','Купить винил')+' · Interscope 2LP · '+pressing));
 if(r.id==='remix')items.push(ext('https://www.universal-music.co.jp/t-a-t-u/products/uics-1125/','The Best · CD + DVD · Universal Japan'));
 if(r.id==='remix')items.push(ext(nameEvidence.remix,tx('MusicBrainz · Vanya Kilar','MusicBrainz · Ваня Килар')),ext(neonArticle,tx('Lena Katina in Neon','Лена Катина в Neon · EN')));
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
function mediaHome(state){
 const {section,group}=state,pool=section==='press'?reading:films[section],all=group&&section!=='interviews'?pool.filter(f=>f.group===group):pool;
 const submenu=Object.keys(areas).map(k=>`<a href="${href('media/'+k)}" ${k===section?'aria-current="page"':''}>${local(areas[k])}<sup>${k==='press'?reading.length:k==='interviews'?films[k].length+1:films[k].length}</sup></a>`).join('');
 let panel;
 if(section==='press'){
  panel=pressSection();
 }else if(section==='interviews'){
  panel=featuredTalk()+`<div class="film-grid interviews">${all.slice(1).map(f=>filmCard(f)).join('')}</div>
  <details class="paper-talk" ${group==='xudo'?'open':''}><summary><div class="tiny">MuseCube · 2014 · ${tx('Interview highlights','Коротко из интервью')}</div><strong>${tx('How Xudoznik started','Как появилась группа Xudoznik')}</strong>${ico('arrow','down')}</summary>
  <div class="story"><p>${tx('Vanya grew up across the hall from Vova. One day he found Vova and a friend working out a song on guitar. They doubted he could learn it. Vanya taught himself, came back and suggested they start a band together.','В детстве Иван жил на одной площадке с Вовой. Однажды застал его с приятелем за гитарами. Ребята усомнились, что Ваня научится играть. Он освоил гитару сам, вернулся к Вове и предложил собрать группу.')}</p>
  <p class="byline">${tx('Interview by Anastasia Zhironkina for MuseCube, November 8, 2014.','Беседовала Анастасия Жиронкина, MuseCube, 8 ноября 2014 года.')}</p>
  <div class="refs">${link('media/live/xudo',tx('Live at B1','Концерт в «Б1»'))}${ext(interviewsURL,tx('Original interview','Оригинал интервью'))}${ext(xudo,tx('2015 band profile','Состав группы, 2015'))}</div>
  <p class="byline">${tx('MuseCube links may be unavailable in some regions.','Ссылки MuseCube могут открываться не во всех регионах.')}</p></div></details>`
 }else{
  const groups=new Map([['',tx('All','Все')],...pool.map(f=>[f.group,local(f.artist)])]);
  const tags=Array.from(groups,([key,name])=>`<a ${group===key?'aria-current="true"':''} href="${href('media/'+section+(key?'/'+key:''))}">${name}</a>`).join('');
  panel=`<nav class="media-tags" aria-label="${tx('Artists','Артисты')}">${tags}</nav>
   <div class="film-grid">${all.map(f=>filmCard(f)).join('')}</div>`
 }
 main.innerHTML=`<article class="page archive">${back()}
 <div class="arch-head"><h1>${tx('Media','Медиа')}</h1><nav class="arch-nav" aria-label="${tx('Categories','Категории')}">${submenu}</nav></div>
 ${panel}</article>`
}
