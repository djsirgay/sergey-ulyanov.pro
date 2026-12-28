// A single guide for the library and the end of a practice. The latter has
// its own dialog so opening it never replaces a recording or a letter draft.
'use strict';
window.createInstallGuide=({el,btn,icon,external})=>{
 const install=window.BreathInstall,help=$('installHelp'),body=$('installBody');
 const ua=navigator.userAgent||'';
 const ipad=/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
 const platforms={ios:'iPhone / iPad',android:'Android',mac:'Mac · Safari',desktop:'PC / Mac · Chrome'};
 // This choice only determines which example is shown first.
 let device=/iPhone|iPad|iPod/.test(ua)||ipad?'ios':/Android/.test(ua)?'android':
  /Macintosh/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Chromium|Edg\//.test(ua)?'mac':'desktop';
 let code,w,showAfter=false;
 const mobile=()=>device==='ios'||device==='android';
 const apple=()=>device==='ios'||device==='mac';
 const compass=()=>{
  const image=el('img','installCompass');
  image.src='icon-192.png?v=compass1';image.alt='';
  return image;
 };
 // Link only verified public examples. System UI varies by OS version;
 // the translated instructions never depend on external images.
 const examples={
  en:'c814d9ca-196f-4969-aa65-4c91a863afcc',ru:'e9b5498f-11df-4408-854f-e48450b5bb14',
  es:'c6cdea10-5434-48ed-84a9-47165c530acd'
 };
 function example(){
  const url={
   ios:'https://ipcdn-web.apple.com/assets/v2/web/'+(examples[code]||examples.en),
   mac:'https://cdsassets.apple.com/live/7WUAS350/images/macos/tahoe/macos-tahoe-26-safari-webpage-add-to-dock.png',
   android:'https://web.dev/static/learn/pwa/installation/image/mini-info-bar-installati-ccdb28e301b54.png',
   desktop:'https://web.dev/static/learn/pwa/installation/image/chrome-step2.jpg'
  }[device];
  const label=w.how.screenshot+' · '+(apple()?'Apple':'Google');
  const details=el('details','installExample'),link=external(label,url);
  const summary=el('summary','',label);
  details.append(summary);
  // Fetch the original only if requested. Keep all three local examples
  // available even if the phone is offline.
  details.ontoggle=()=>{
   if(!details.open)return;
   details.ontoggle=null;
   const image=el('img');
   image.referrerPolicy='no-referrer';
   image.alt=label;
   image.onerror=()=>{link.textContent=label+' ↗'};
   link.replaceChildren();link.append(image);details.append(link);
   image.src=url;
  };
  return details;
 }

 // Small browser illustrations use local labels and work offline. The
 // actions they depict belong to the browser, not to this page.
 function picture(n){
  const how=w.how,screen=el('div','installScreen step'+n);
  screen.setAttribute('aria-hidden','true');
  const target=el('span','installTarget');
  if(n===1){
   const bar=el('span','installAddress');
   bar.append(icon('back'),el('span','','sergey-ulyanov.pro'));
   if(apple())target.append(icon('share'),how.share);
   else target.append(el('b','installDots','⋮'));
   screen.append(bar,target);
  }else if(n===2){
   if(device==='desktop')screen.append(el('span','installParent',how.menu+' ›'));
   const label={ios:how.home,android:how.androidMenu,mac:how.dock,desktop:how.page};
   target.append(el('span','',label[device]),icon(apple()?'addHome':'down'));
   screen.append(target);
  }else{
   const name=el('span','installName','A New Breath');
   name.prepend(compass());
   target.textContent=apple()?how.add:how.install;
   screen.append(name,target);
   if(device==='ios'){
    const setting=el('span','installSetting',how.web);
    setting.append(el('i'));screen.append(setting);
   }
  }
  return screen;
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
  const buttons={};
  function select(next){
   device=next;
   for(const key in buttons)buttons[key].setAttribute('aria-pressed',String(key===device));
   steps.replaceChildren();
   const list=el('ol','installSteps');
   for(let n=1;n<=3;n++){
    const row=el('li'),caption=el('p','',w.how[device+n]);
    row.append(caption,picture(n));
    if(n===(device==='ios'?2:3))row.append(example());
    list.append(row);
   }
   const handoff=copyLink();
   const embedded=/Instagram|FBAN|FBAV|FB_IAB|Line\/|; wv\)/i.test(ua);
   if(embedded&&mobile())steps.append(handoff,list);
   else steps.append(list,handoff);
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
