// The Little Dome. Keep the lake usable even if private storage is unavailable.
(()=>{
 'use strict';
 const dialog=$('library'), shelf=$('shelf'), install=window.BreathInstall;
 const courses=[...window.BreathStreams,...window.BreathJourneys];
 const list=courses.flatMap(group=>group.lessons.map((lesson,index)=>({
  ...lesson,id:lesson.id||group.id+'-'+(index+1),group:group.id,index, paced:['first','beginning','pause'].includes(group.id)
 })));
 const get=id=>list.find(item=>item.id===id);
 const course=id=>courses.find(g=>g.id===id);
 // Keep the full index for existing notes and downloads. Filter only the visible shelf.
 const visible=()=>window.BreathInLanguage(list,lang);
 const lessons=id=>visible().filter(item=>item.group===id);
 let w=window.BreathWords[lang],view='browse',stack=[],current='',ready=false,cleanup=null;
 let noticeTimer,activeNote='',pending=new Set();
 // Keep unsaved reflections only in this tab, never in persistent storage.
 const drafts=new Map();
 const db=createSanctuary(()=>alertUser(w.failed));
 const name=item=>item.name||item.copy[lang][0];
 const title=g=>g.title||g.titles[lang];
 const count=g=>lessons(g.id).filter(i=>db.data.completed[i.id]).length;
 const saved=item=>db.files.has(item.id);
 const pos=item=>db.data.listening[item.id]?.ms||0;
 const format=ms=>new Date(ms).toISOString().slice(14,19);
 const size=n=>n>=1e6?(n/1e6).toFixed(1)+' MB':Math.ceil(n/1e3)+' KB';
 const kind=item=>item.file?w.audio:w.original;
 const languageName=(code=lang)=>window.BreathVoices[code].language;
 const sub=item=>item.file?languageName(item.language)+' · '+item.length:
  item.minutes+' '+w.min+' · '+extra[lang].sounds[item.track];
 const icons={
  heart:'M12 20S3 14.5 3 8.8C3 3 10 2 12 6.7 14 2 21 3 21 8.8 21 14.5 12 20 12 20Z',
  down:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  back:'M19 12H4m7-7-7 7 7 7',next:'m9 5 7 7-7 7',
  play:'M6 4v16l13-8Z',check:'m4 12 5 5 11-11',
  pencil:'M4 20l1-5L17 3l4 4-12 12Z M14 6l4 4',phone:'M6 3h12v18H6zM11 18h2',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  book:'M4 4h5l3 2 3-2h5v14h-5l-3 2-3-2H4ZM12 6v14',
  share:'M8 9H4v12h16V9h-4M12 15V2M8 6l4-4 4 4',
  addHome:'M3 3h18v18H3zM12 7v10M7 12h10'
 };
 function icon(key){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',icons[key]);svg.append(path);return svg;
 }
 function el(tag,cls,value){
  const node=document.createElement(tag);
  if(cls)node.className=cls;
  if(value!=null)node.textContent=value;
  return node;
 }
 function btn(label,action,cls='dLink',glyph){
  const b=el('button',cls,label);b.type='button';b.onclick=action;
  if(glyph)b.prepend(icon(glyph));return b;
 }
 function external(label,url){
  const a=el('a','dLink',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
 }
 const guide=window.createInstallGuide({el,btn,icon,external});
 function alertUser(msg){
  clearTimeout(noticeTimer);
  if(!dialog.open){text('noteStatus',msg);return}
  text('notice',msg);$('notice').hidden=false;
  noticeTimer=setTimeout(()=>{$('notice').hidden=true},3800);
 }
 function lights(){
  const n=count(course('beginning'));
  const bank=$('lanterns');
  if(bank.childElementCount===n)return;
  bank.replaceChildren();
  for(let i=0;i<n;i++){
   const light=el('i');
   light.style.left=(i*37%101)+'%';light.style.top=(Math.sin(i*4)*4+3)+'px';
   bank.append(light);
  }
 }
 function paint(code,stage,item){
  w=window.BreathWords[code];
  $('explore').hidden=stage!=='setup';
  text('domeLink',w.explore);$('explore').title=w.dome;
  text('domeName',w.dome);$('closeDome').setAttribute('aria-label',filmCopy[code][1]);
  text('browse',w.courses);text('mine',w.mine);
  // Direct letter and cancellation links share #done but have no farewell.
  guide.paint(code,stage==='done'&&!$('farewell').hidden,filmCopy[code][1]);
  $('lanterns').hidden=stage!=='setup';
  $('keepNote').hidden=stage!=='done'||$('letter').hidden;
  text('saveNote',w.write);
  if(item){
   text('kind',name(item));
   if(stage==='done'){
    text('farewell',item.copy[code][2]);
    text('again',w.courses+' →');
    if(item.group==='beginning'&&item.index===20)text('closing',letterWords[code].title);
   }
  }
  if(stage==='setup'){activeNote='';text('noteStatus','')}
  lights();
 }
 $('saveNote').onclick=()=>{
  const value=readNote();if(!value||value===activeNote)return;
  if(db.note(journey?.item.id||'',value)){
   activeNote=value;text('noteStatus',w.saved);
  }else text('noteStatus',w.failed);
 };
 $('letter').addEventListener('input',()=>text('noteStatus',activeNote&&letters.compose()===activeNote?w.saved:''));
 function navigate(section,id,y=0){
  const changedPractice=(view==='detail')!==(section==='detail');
  view=section;current=id;
  // Dispose the previous recording before restoring the lake on the way out.
  render(y);
  if(changedPractice)syncSound();
 }
 function jump(section,id='',push=true){
  if(push)stack.push([view,current,shelf.scrollTop]);
  else stack=[];
  navigate(section,id);
 }
 function back(){
  const [section,id,y]=stack.pop()||['browse','',0];
  navigate(section,id,y);
 }
 function head(label){
  const bar=el('div','dTrail');
  bar.append(btn(w.back,back,'dLink','back'),el('span','dMeta',label));shelf.append(bar);
 }
 function row(item,options={}){
  const line=el('div','dRow'),main=btn('',()=>jump('detail',item.id),'dItem');
  let mark=el('span','dMark');
  if(db.data.completed[item.id]){mark.append(icon('check'));mark.classList.add('lit');mark.setAttribute('aria-label',w.done)}
  else if(options.numbers)mark.textContent=String(item.index+1).padStart(2,'0');
  else mark.append(icon('play'));
  const t=el('span','dRowTitle'),label=el('strong','',name(item));
  label.lang=item.language||lang;
  const detail=[options.group?title(course(item.group)):'',sub(item),pos(item)?'↻ '+format(pos(item)):'',saved(item)?size(db.files.get(item.id)):''].filter(Boolean).join(' · ');
  t.append(label,el('small','',detail));main.append(mark,t);
  line.append(main,favButton(item,true),storeButton(item,true));
  return line;
 }
 function symbol(b,label,pressed){
  b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(pressed));
 }
 function favButton(item,mini=false){
  const on=!!db.data.hearts[item.id],label=on?w.unfave:w.add;
  const b=btn(mini?'':label,()=>{
   db.favorite(item);
   if(view==='favorites')render(shelf.scrollTop);
   else {const next=favButton(item,mini); b.replaceWith(next);next.focus({preventScroll:true})}
  },mini?'dIcon heart':'dLink heart','heart');
  symbol(b,label,on);return b;
 }
 function storeButton(item,mini=false){
  const has=saved(item),busy=!!scan||pending.has(item.id);
  const label=busy?w.loading:has?w.remove:w.save+(item.bytes?' · '+size(item.bytes):'');
  const b=btn(mini?'':label,async()=>{
   if(pending.has(item.id))return;
   pending.add(item.id);b.disabled=true;b.classList.add('waiting');
   if(!mini)b.textContent=w.loading;
   try{
    if(saved(item))await db.remove(item);
    else {await db.download(item);ready=true;alertUser(w.ready+' · '+name(item))}
   }catch(e){alertUser(e.message==='offline'?w.noOffline:w.failed)}
   finally{
    pending.delete(item.id);
    if(dialog.open){
     if(view==='detail'){
      if(current===item.id)refreshDownload(item);
     }else render(shelf.scrollTop,false);
    }
   }
  },mini?'dIcon store':'dLink store',has?'check':'down');
  b.disabled=busy;symbol(b,label,has);return b;
 }
 function refreshDownload(item){
  shelf.querySelector('.store')?.replaceWith(storeButton(item));
  const label=shelf.querySelector('.fileSize');
  if(label)label.textContent=fileSize(item);
 }
 function fileSize(item){
  return saved(item)?w.downloads+' · '+size(db.files.get(item.id)):'';
 }

 function progressBar(group){
  const box=el('span','dTicks'),n=count(group);
  box.setAttribute('role','img');box.setAttribute('aria-label',w.done+': '+n+' / '+lessons(group.id).length);
  for(const i of lessons(group.id))box.append(el('i',db.data.completed[i.id]?'lit':''));
  return box;
 }
 function collection(group){
  const lead=group.id==='beginning',b=btn('',()=>jump('group',group.id),'dCover art-'+group.id);
  const body=el('span','dCoverText'),items=lessons(group.id);
  const lengths=items.map(i=>i.minutes||Math.ceil(i.seconds/60));
  const range=Math.min(...lengths)+'–'+Math.max(...lengths)+' '+w.min;
  const days={en:'days',ru:'дней',be:'дзён',uk:'днів',it:'giorni',es:'días',tr:'gün',pl:'dni',ro:'zile',lt:items.length===14?'dienų':'dienos',lv:'dienas',et:'päeva'};
  const meta=items[0].file?languageName()+' · '+items.length+' · '+range:group.id==='sound'?w.free:
   group.id==='pause'||lead?range:items.length+' '+(group.id==='night'?w.nights:days[lang])+' · '+range;
  body.append(el('span','dMeta',meta),el('strong','',title(group)));
  if(items[0].file)body.append(el('span','dSlogan',group.id==='lake'?window.BreathVoices[lang].credit:items[0].credit));
  if(lead)body.append(el('span','dSlogan',w.noReset));
  if(lead||count(group))body.append(progressBar(group));
  b.append(body,icon('next'));return b;
 }
 function recently(items){
  return items.filter(i=>pos(i)>0).sort((a,b)=>db.data.listening[b.id].time-db.data.listening[a.id].time);
 }
 function browse(){
  const last=recently(visible())[0];
  if(last)shelf.append(el('h3','dMeta',w.resume),row(last));
  const grid=el('div','dGrid');
  for(const group of courses)if(lessons(group.id).length)grid.append(collection(group));
  shelf.append(grid);
 }
 function showCourse(group){
  const items=lessons(group.id);
  head(kind(items[0]));
  shelf.append(el('h3','dTitle',title(group)),el('div','dMeta',w.done+' · '+count(group)+' / '+items.length),progressBar(group));
  if(group.id==='beginning')shelf.append(el('p','dIntro',w.noReset));
  if(group.id==='ucla')shelf.append(external('UCLA Mindful · '+w.other,'https://www.uclahealth.org/uclamindful/guided-meditations'));
  const pending=items.find(i=>!db.data.completed[i.id]);
  if(pending&&count(group)>0&&!items[0].file){
   shelf.append(btn(w.next+' · '+name(pending),()=>jump('detail',pending.id),'dPrimary','play'));
  }
  for(const item of items)shelf.append(row(item,{numbers:!item.file}));
  if(items[0].file)shelf.append(credits(items[0],true));
 }
 function credits(item,collection=false){
  const block=el('div','dCredit');
  if(item.group==='lake'){
   const voice=window.BreathVoices[item.language];
   block.append('A New Breath · '+voice.credit+' · ',external('Piper / '+voice.model,voice.source));
   if(item.language==='lt')block.append(' · ',external('LIEPA · Vilnius University / MEL DYNAMICS','https://huggingface.co/datasets/meldynamics/liepa-tts'),
    ' · Arūnas Smaliukas (svogunas/g2p-lt-lexicon) · ',external('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'));
   if(item.language==='et')block.append(' · ',external('Speech Corpus of Estonian News Sentences · University of Tartu','https://metashare.ut.ee/repository/browse/speech-corpus-of-estonian-news-sentences/37b7c5d6a0d411eebb4773db10791bcfb0c0cf788d2d4030bfaf2f2e6e55dd8d/'),
    ' · ',external('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'));
   if(item.language==='tr')block.append(' · ',external('Antalia (Patientdesk.ai)','https://huggingface.co/datasets/cloud0day3/antalia-voice-corpus'),
    ' · Antalia Turkish single-speaker scripted speech · ozgurguler · ',
    external('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'));
   return block;
  }
  block.append(external('UCLA Mindful','https://www.uclahealth.org/uclamindful/guided-meditations'),
   ' · Mindful Meditations · Diana Winston'+(item.language==='en'?'':' · '+item.credit)+
   ' · © 2011–2024 The Regents of the University of California · Unmodified · ',
   external('CC BY-NC-ND 4.0','https://creativecommons.org/licenses/by-nc-nd/4.0/'));
  if(!collection)block.append(' · ',external(w.source,item.source));
  return block;
 }
 function markButton(item){
  const done=!!db.data.completed[item.id];
  const b=btn(done?w.undo:w.mark,()=>{
   db.complete(item,!done);lights();
   b.replaceWith(markButton(item));
  },'dLink mark','check');
  b.setAttribute('aria-pressed',String(done));return b;
 }
 function player(item){
  const audio=el('audio'),issue=el('p','dIntro',w.error);
  issue.hidden=true;audio.controls=true;audio.preload='metadata';
  audio.lang=item.language;audio.setAttribute('aria-label',item.name);
  let disposed=false,objectUrl='',lastSave=0,lastPosition;
  function remember(){
   if(disposed||audio.ended||lastPosition===undefined||lastPosition===audio.currentTime)return;
   lastPosition=audio.currentTime;
   db.position(item,1000*lastPosition);
  }
  audio.onloadedmetadata=()=>{
   if(disposed)return;
   if(pos(item)&&pos(item)<audio.duration*1000)audio.currentTime=pos(item)/1000;
   lastPosition=audio.currentTime;
  };
  audio.ontimeupdate=()=>{if(Date.now()-lastSave>5000){remember();lastSave=Date.now()}};
  audio.onpause=audio.onseeked=remember;
  const afterAudio=el('div','afterAudioInstall');
  afterAudio.hidden=true;
  audio.onplay=()=>{afterAudio.hidden=true};
  audio.onended=()=>{
   if(disposed)return;
   db.complete(item);
   guide.offer(afterAudio);
   shelf.querySelector('.mark')?.replaceWith(markButton(item));
   alertUser(w.done);
  };
  audio.onerror=()=>{issue.hidden=false};
  const setSource=blob=>{
   if(disposed)return;
   audio.src=blob?(objectUrl=URL.createObjectURL(blob)):item.file;
  };
  // On a cold offline launch the recording index may still be loading.
  function loadSource(){
   if(disposed)return;
   if(!saved(item))return setSource(null);
   db.read(item).then(blob=>{
    if(!disposed&&!blob)refreshDownload(item);
    setSource(blob);
   }).catch(()=>setSource(null));
  }
  if(scan)scan.then(loadSource);
  else loadSource();
  cleanup=()=>{
   remember();disposed=true;audio.pause();audio.removeAttribute('src');audio.load();
   if(objectUrl)URL.revokeObjectURL(objectUrl);
  };
  if(item.group==='ucla')shelf.append(el('p','dIntro',item.credit));
  else shelf.append(el('p','dIntro',item.credit+' · '+extra[lang].sounds[1]));
  shelf.append(audio,issue,afterAudio);
 }
 function practice(item){
  const offset=pos(item);
  const run=ms=>{
   // The offline shell already contains every timed practice. Use its current
   // translations, even when the downloaded plan predates a language.
   if(!dialog.open||current!==item.id||view!=='detail')return;
   if(!ms&&offset)db.position(item,0);
   dialog.close();beginJourney(item,ms);
  };
  shelf.append(el('p','dPrompt',item.copy[lang][1]));
  const actions=el('div','dActions');
  actions.append(btn(offset?w.resume+' · '+format(offset):w.begin,()=>run(offset),'dPrimary','play'));
  if(offset)actions.append(btn(w.restart,()=>run(0)));
  shelf.append(actions);
 }
 function detail(item){
  const group=course(item.group);
  head(title(group));
  const number=item.index+1;
  const label=lang==='lt'?number+' diena':lang==='lv'?number+'. diena':lang==='et'?number+'. päev':w.day+' '+number;
  const day=item.file||['sound','pause'].includes(group.id)?'':label+' · ';
  const titleNode=el('h3','dTitle',name(item));titleNode.lang=item.language||lang;
  shelf.append(el('div','dMeta',day+sub(item)),titleNode);
  if(item.copy)practice(item);
  else player(item);
  const buttons=el('div','dActions dTools');
  buttons.append(favButton(item));
  buttons.append(storeButton(item),el('small','fileSize',fileSize(item)));
  buttons.append(markButton(item));shelf.append(buttons);
  if(item.file)shelf.append(credits(item));
  const box=el('div','dReflect'),input=el('textarea'),status=el('small');
  const prompt=item.copy?.[lang][2]||w.reflection;
  input.rows=2;input.maxLength=650;input.placeholder=prompt;
  input.value=drafts.get(item.id)||'';
  input.setAttribute('aria-label',prompt);input.autocomplete='off';
  const save=btn(w.write,()=>{
   if(!input.value.trim()){input.focus();return}
   if(db.note(item.id,input.value)){drafts.delete(item.id);input.value='';status.textContent=w.saved}
   else status.textContent=w.failed;
  },'dLink','pencil');
  status.setAttribute('role','status');
  input.oninput=()=>{
   if(input.value)drafts.set(item.id,input.value);
   else drafts.delete(item.id);
   status.textContent='';
  };
  box.append(el('div','dMeta',w.question),input,save,status);shelf.append(box);
 }

 // The public catalog follows the UI language. A visitor's own library
 // keeps every recording, even if they have since switched languages.
 const personalItems={
  favorites:()=>list.filter(i=>db.data.hearts[i.id]),
  downloads:()=>list.filter(saved),
  resume:()=>recently(list),
  progress:()=>list.filter(i=>db.data.completed[i.id]).sort((a,b)=>db.data.completed[b.id]-db.data.completed[a.id]),
  notes:()=>db.data.journal
 };
 function mine(){
  const tabs=[
   ['resume','clock'],['favorites','heart'],['downloads','down'],
   ['progress','check'],['notes','pencil']
  ];
  shelf.append(el('h3','dTitle',w.mine));
  const bank=el('div','dBank');
  bank.append(el('span','dMeta',w.light+' · '+count(course('beginning'))+' / 21'),progressBar(course('beginning')));
  shelf.append(bank);
  for(const [key,glyph] of tabs){
   const button=btn(w[key],()=>jump(key),'dTab',glyph);
   button.append(el('small','',String(personalItems[key]().length)),icon('next'));shelf.append(button);
  }
  shelf.append(el('p','dCredit',w.local));
 }
 function notes(){
  for(const entry of db.data.journal){
   const note=el('article','dJournal'),item=get(entry.id);
   const date=new Date(entry.time).toLocaleDateString(lang,{dateStyle:'medium'});
   const erase=btn(w.delete,()=>{
    const box=el('div','dActions');
    box.append(w.confirm,btn(w.delete,()=>{db.forget(entry);render(shelf.scrollTop)}),
     btn(w.cancel,()=>box.replaceWith(erase)));
    erase.replaceWith(box);
   });
   note.append(el('div','dMeta',date+' · '+(item?name(item):'A New Breath')),el('p','',entry.body),erase);
   shelf.append(note);
  }
 }
 function personal(){
  head(w.mine);shelf.append(el('h3','dTitle',w[view]));
  const items=personalItems[view]();
  if(view==='downloads'){
   const total=items.reduce((n,i)=>n+db.files.get(i.id),0);
   shelf.append(el('p','dIntro',size(total)+' · '+w.downloadHelp),el('p','dMeta',ready?w.ready:w.noOffline));
  }
  if(!items.length)shelf.append(el('p','dPrompt',w.empty),btn(w.find,()=>jump('browse','',false),'dPrimary','book'));
  else if(view==='notes')notes();
  else for(const item of items)shelf.append(row(item,{group:true}));
  shelf.append(el('p','dCredit',w.local));
 }
 function render(y=0,focus=true){
  if(cleanup){cleanup();cleanup=null}
  const active=view==='install'?'install':view==='mine'||stack[0]?.[0]==='mine'?'mine':'browse';
  for(const tab of ['browse','mine','install'])$(tab).setAttribute('aria-pressed',String(active===tab));
  shelf.replaceChildren();
  if(view==='browse')browse();
  else if(view==='mine')mine();
  else if(view==='install')shelf.append(guide.page(ready));
  else if(view==='group')showCourse(course(current));
  else if(view==='detail')detail(get(current));
  else personal();
  if(focus&&dialog.open)shelf.focus({preventScroll:true});
  shelf.scrollTop=y;
 }
 function open(group,section='browse'){
  $('notice').hidden=true;stack=[];view=section;current='';
  if(group){stack.push(['browse','',0]);view='group';current=group}
  render();dialog.showModal();shelf.scrollTop=0;
 }
 $('explore').onclick=()=>open();
 $('closeDome').onclick=()=>dialog.close();
 dialog.onclose=()=>{
  if(dialog.open)return;
  if(cleanup){cleanup();cleanup=null}
  shelf.replaceChildren();$('notice').hidden=true;
  if(view==='detail'&&state==='setup')syncSound();
 };
 dialog.onclick=e=>{
  if(e.target!==dialog)return;
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
 };
 for(const id of ['browse','mine','install'])$(id).onclick=()=>jump(id,'',false);
 async function refresh(){
  ready=await install.offlineReady();
  if(dialog.open&&view==='install')render(shelf.scrollTop,false);
 }
 let scan=db.scan(list);
 scan.then(()=>{
  scan=null;
  if(!dialog.open)return;
  if(view==='detail')refreshDownload(get(current));
  else render(shelf.scrollTop,false);
 });
 window.addEventListener('breathinstallchange',refresh);
 window.addEventListener('online',refresh);
 window.addEventListener('pagehide',()=>{
  // The queued dialog close event may not run before the page is frozen.
  if(cleanup){cleanup();cleanup=null}
  if(dialog.open)dialog.close();
 });
 window.addEventListener('storage',()=>{lights();if(dialog.open&&view==='mine')render(shelf.scrollTop,false)});
 window.BreathLibrary={
  get inPractice(){return dialog.open&&view==='detail'},
  paint,position:db.position,complete:db.complete,returnTo:item=>open(item.group)
 };
 refresh();paint(lang,state);
 // A handoff from a messenger opens the steps, never the system prompt.
 if(state==='setup'&&location.hash==='#install'){
  history.replaceState(null,'',location.pathname+location.search);
  open(null,'install');
 }
})();
