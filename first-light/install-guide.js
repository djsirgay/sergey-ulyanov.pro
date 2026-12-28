// A single guide for the library and the end of a practice. The latter has
// its own dialog so opening it never replaces a recording or a letter draft.
'use strict';
window.createInstallGuide=({el,btn,icon,external})=>{
 const install=window.BreathInstall,help=$('installHelp'),body=$('installBody');
 const ua=navigator.userAgent||'';
 const ipad=/iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const platforms={ios:'iPhone',ipad:'iPad',android:'Android',mac:'Mac · Safari',desktop:'PC / Mac · Chrome'};
 // This choice only determines which example is shown first.
 let device=ipad?'ipad':/iPhone|iPod/.test(ua)?'ios':/Android/.test(ua)?'android':
  /Macintosh/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Chromium|Edg\//.test(ua)?'mac':'desktop';
 let code,w,showAfter=false;
 const mobile=()=>device==='ios'||device==='ipad'||device==='android';
 const apple=()=>device==='ios'||device==='ipad'||device==='mac';
 const compass=()=>{
  const image=el('img','installCompass');
  image.src='icon-192.png?v=compass1';image.alt='';
  return image;
 };
 // Viewports into the publishers' original screenshots. Coordinates are in
 // source pixels: image size, visible rectangle, optional focus ring.
 // Apple: Safari user guides (Browse the web / Bookmark a website), HT104996.
 // Google: Chrome DevTools (Open) and How Chrome helps users install apps.
 const appleImage=id=>'https://ipcdn-web.apple.com/assets/v2/web/'+id;
 const chromeImage=id=>'https://developer.chrome.com/static/blog/how_chrome_helps_users_install_the_apps_they_value/howchromehelps--'+id+'.png';
 const shots={
  ios1:{
   url:appleImage('45b1684c-65e7-4848-83d6-1ab7257364fe'),size:[490,1008],
   view:[38,881,414,78],mark:[128,897,47,46]
  },
  ios2:{
   url:appleImage('c814d9ca-196f-4969-aa65-4c91a863afcc'),size:[562,1008],
   view:[31,727,530,126]
  },
  ios2es:{
   url:appleImage('c6cdea10-5434-48ed-84a9-47165c530acd'),size:[561,1008],
   view:[31,727,530,126]
  },
  ipad1:{
   url:appleImage('85b2b1aa-d116-41a8-89ed-5a2ae3c7c2dc'),size:[1210,814],
   view:[674,176,248,48],mark:[818,183,33,34]
  },
  android1:{
   url:chromeImage('btrkpbr68d8'),size:[738,1600],
   view:[0,73,738,104],mark:[660,89,70,70]
  },
  android2:{
   url:chromeImage('8umsgtwp3zf'),size:[738,1600],view:[265,1162,462,106]
  },
  android3:{
   url:chromeImage('j2ockleskzd'),size:[738,1600],view:[38,1192,662,292]
  },
  mac3:{
   url:'https://cdsassets.apple.com/live/7WUAS350/images/macos/tahoe/macos-tahoe-26-safari-webpage-add-to-dock.png',
   size:[2000,1600],view:[1100,911,490,96],mark:[1404,921,156,70]
  },
  desktop1:{
   url:'https://developer.chrome.com/static/docs/devtools/open/image/the-developer-tools-optio-2d9d9b7c0ac96.png',
   size:[2070,1336],view:[1418,143,540,104]
  },
  desktop2:{
   url:chromeImage('i057x8oiq6e'),size:[571,138],view:[220,62,351,76]
  },
  desktop3:{
   url:chromeImage('unwkqlv6do'),size:[1564,636],
   view:[1140,475,414,150],mark:[1356,508,164,84]
  }
 };
 function example(shot){
  const {url,size:[width,height],view:[x,y,w,h],mark}=shot;
  const frame=el('div','installShot'),image=el('img');
  frame.setAttribute('aria-hidden','true');
  frame.style.aspectRatio=w+' / '+h;
  function position(item,left,top,wide,tall){
   Object.assign(item.style,{
    left:100*(left-x)/w+'%',top:100*(top-y)/h+'%',
    width:100*wide/w+'%',height:100*tall/h+'%'
   });
  }
  position(image,0,0,width,height);
  // Don't send page URLs or letter data. Only the selected guide requests images.
  image.referrerPolicy='no-referrer';
  image.alt='';image.decoding='async';image.loading='lazy';
  frame.append(image);
  image.onerror=()=>{frame.hidden=true};
  image.onload=()=>{
   // Never point at an unrelated control if the provider replaces a screenshot.
   if(image.naturalWidth!==width||image.naturalHeight!==height){frame.hidden=true;return}
   if(mark){
    const ring=el('span','installRing');
    position(ring,...mark);
    frame.append(ring);
   }
   frame.classList.add('loaded');
  };
  image.src=url;
  return frame;
 }
 function reference(){
  const locale={ru:'ru-ru',uk:'uk-ua',es:'es-es',it:'it-it',tr:'tr-tr',pl:'pl-pl',
   ro:'ro-ro',lt:'lt-lt',lv:'lv-lv',et:'et-ee'}[code]||'en-us';
  const guide={ios:'guide/iphone/iphea86e5236/ios',ipad:'guide/ipad/ipad8f1f7a29/ipados',mac:'104996'};
  const url=apple()?'https://support.apple.com/'+locale+'/'+guide[device]:
   'https://support.google.com/chrome/answer/9658361?hl='+code+'&co=GENIE.Platform%3D'+(mobile()?'Android':'Desktop');
  return external(w.how.help+' · '+(apple()?'Apple':'Google'),url);
 }
 function copyLink(){
  const block=el('div','installCopy');
  const copy=btn(w.how.copy,async()=>{
   // Never copy a letter's hash, a private query string or an audio position.
   const url=new URL('./',location.href);
   url.searchParams.set('lang',code);
   url.hash='install';
   try{
    await navigator.clipboard.writeText(url.href);
    copy.textContent=w.how.copied;
   }catch{
    let input=block.querySelector('input');
    if(!input){
     input=el('input');input.readOnly=true;input.value=url.href;
     input.setAttribute('aria-label',w.how.copy);block.append(input);
    }
    input.focus();input.select();
   }
  });
  copy.setAttribute('aria-live','polite');
  block.append(w.how.browser.replace('{browser}',apple()?'Safari':'Chrome'),' ',copy);
  return block;
 }
 function instructions(){
  const box=el('div','installGuide'),picker=el('div','installPlatforms'),steps=el('div');
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label',w.get);
  steps.setAttribute('aria-live','polite');
  const buttons={};
  function select(next){
   device=next;
   for(const key in buttons)buttons[key].setAttribute('aria-pressed',String(key===device));
   steps.replaceChildren();
   const list=el('ol','installSteps');
   for(let n=1;n<=3;n++){
    const key=device+n;
    const row=el('li'),caption=el('p','',w.how[key==='ipad3'?'ios3':key]);
    row.append(caption);
    const shot=shots[key==='ios2'&&code==='es'?'ios2es':key];
    if(shot)row.append(example(shot));
    if(key==='ios1'){
     const note=el('small','installAlt',w.how.iosAlt);
     note.prepend(icon('share'));row.append(note);
    }
    list.append(row);
   }
   const handoff=copyLink();
   const embedded=/Instagram|FBAN|FBAV|FB_IAB|Line\/|; wv\)/i.test(ua);
   const otherIos=(device==='ios'||device==='ipad')&&/CriOS|FxiOS|EdgiOS|GSA\//.test(ua);
   if((embedded&&mobile())||otherIos)steps.append(handoff,list);
   else steps.append(list,handoff);
   steps.append(reference());
  }
  for(const [key,label] of Object.entries(platforms)){
   buttons[key]=btn(label,()=>select(key),'installPlatform');
   picker.append(buttons[key]);
  }
  select(device);
  box.append(picker,steps);
  return box;
 }
 function page(ready){
  const box=el('div','dInstall'),head=el('div','installName','A New Breath');
  head.prepend(compass());box.append(head);
  if(install.installed())box.append(el('p','dMeta',w.installed));
  else{
   if(install.canPrompt())box.append(btn(w.get,()=>install.prompt(),'dPrimary','phone'));
   box.append(instructions());
  }
  box.append(el('p','dIntro',w.about),el('p','dMeta',ready?w.ready:w.noOffline),el('p','dCredit',w.local));
  return box;
 }
 function open(){
  if(install.installed())return;
  if(install.canPrompt())return install.prompt();
  body.replaceChildren();body.append(instructions());
  help.showModal();body.scrollTop=0;
 }
 function offer(host){
  if(install.installed()){host.hidden=true;return}
  const card=btn(null,open,'installOffer');
  const label=el('span');
  label.append(el('strong','',w.install),el('span','',mobile()?w.how.home:w.get));
  card.append(compass(),label,icon('next'));
  card.setAttribute('aria-haspopup','dialog');
  host.replaceChildren();host.append(card);host.hidden=false;
 }
 function update(){
  if(!w)return;
  text('install',install.installed()?w.installed:w.get);
  if(showAfter)offer($('afterInstall'));
  else $('afterInstall').hidden=true;
  if(install.installed()){
   if(help.open)help.close();
   const recording=$('library').querySelector('.afterAudioInstall');
   if(recording)recording.hidden=true;
  }
 }
 function paint(language,after,closeLabel){
  code=language;w=window.BreathWords[code];showAfter=after;
  text('installHeading',w.get);
  $('closeInstall').setAttribute('aria-label',closeLabel);
  update();
 }
 $('closeInstall').onclick=()=>help.close();
 help.onclose=()=>body.replaceChildren();
 window.addEventListener('breathinstallchange',update);
 return {paint,offer,page};
};
