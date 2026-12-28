// A season spans November through October in the visitor's local time.
// Only explicitly requested previews are pinned. Shared lake links keep rolling.
window.LakeSeason=(()=>{
 'use strict';
 const first=2026,last=2036;
 const param=new URL(location.href).searchParams.get('edition');
 const pinned=/^\d{4}$/.test(param)&&Number(param)>=first&&Number(param)<=last;
 const suffix=pinned?'&edition='+param:'';
 function yearAt(date){
  if(pinned)return Number(param);
  const year=date.getFullYear()-(date.getMonth()<10?1:0);
  return Math.min(last,Math.max(first,year));
 }
 function edition(year){
  const next=year+1;
  return {
   year,next,label:year+' / '+next,
   path:year===first?'':'editions/'+year+'/',
   format:text=>text.replaceAll('{past}',year).replaceAll('{next}',next)
  };
 }
 let current=edition(yearAt(new Date()));
 function onChange(render){
  if(pinned)return;
  let timer;
  const refresh=()=>{
   clearTimeout(timer);
   if(document.hidden)return;
   const now=new Date();
   const year=yearAt(now);
   if(year!==current.year){
    current=edition(year);
    render();
   }
   // A daily boundary avoids overflowing a long timeout. Never reload the page:
   // audio, unfinished letters and the visitor's current screen must survive.
   const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
   timer=setTimeout(refresh,Math.max(1000,midnight-now));
  };
  window.addEventListener('pageshow',refresh);
  window.addEventListener('focus',refresh);
  document.addEventListener('visibilitychange',refresh);
  refresh();
 }
 return {get current(){return current},suffix,onChange};
})();
