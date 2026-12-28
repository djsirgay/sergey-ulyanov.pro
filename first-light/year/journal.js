(() => {
 const copy=window.YearPrint;
 const seasons=window.LakeSeason;
 const byId=id=>document.getElementById(id);
 const picker=byId('language');
 const sizes=byId('sizes');
 const labels={a4:'A4',a5:'A5',letter:'US Letter',half:'Half Letter'};
 const initial=new URL(location.href).searchParams;
 const requested=initial.get('lang');
 // Mirror the language bar at the lake, independently of translation file order.
 for(const code of ['lv','lt','ro','et','pl','it','ru','tr','be','en','uk','es']){
  const option=new Option(copy[code].name,code);
  option.lang=code;
  picker.add(option);
 }
 picker.value=Object.hasOwn(copy,requested)?requested:'en';
 let selected=Object.hasOwn(labels,initial.get('size'))?initial.get('size'):null;

 function choose(size){
  const lang=picker.value;
  const season=seasons.current;
  const text=copy[lang];
  const folded=size==='a5'||size==='half';
  const us=size==='letter'||size==='half';
  const sheet=us?'US Letter':'A4';
  byId('paper').textContent=text.paper[folded?1:0]+' ('+sheet+')';
  byId('help').textContent=(folded?text.fold:text.full).replace('{sheet}',sheet);
  byId('download').href=season.path+'pdf/'+lang+'-'+size+'.pdf';
  byId('download').download='Two-Shores-YearCompass-'+season.year+'-'+season.next+'-'+lang+'-'+size+'.pdf';
  byId('selected').textContent=labels[size];

  // The unmodified Latvian A4 file contains a preimposed A5 booklet.
  // Only the English publisher files have US paper options.
  const originalUS=lang==='en'&&us;
  const originalSize=originalUS?(folded?'US-half-letter':'US-letter'):(folded&&lang!=='lv'?'A5':'A4');
  const edition=originalUS?'en-US':text.locale;
  const file=edition+'-YearCompass-booklet-'+originalSize+'-printable.pdf';
  const original=byId('original');
  original.href='2026-27/'+file;
  original.download=file;
  original.textContent=text.original+' · 2026 / 2027 · '+(text.originalSize||(originalUS?labels[size]:originalSize));
 }

 function render(){
  const lang=picker.value;
  const text=copy[lang];
  const season=seasons.current;
  document.documentElement.lang=lang;
  const name=text.title+' · YearCompass '+season.label;
  byId('period').textContent=season.label;
  document.title=name+' · '+text.home;
  picker.setAttribute('aria-label',text.language);
  byId('home').href='../?lang='+lang+seasons.suffix;
  byId('homeTitle').textContent=text.home;
  const cover=byId('cover');
  cover.alt=name;
  cover.onerror=()=>{cover.onerror=null;cover.src='../compass.svg'};
  cover.src=season.path+lang+'.jpg';
  for(const id of ['title','format','guide','credit'])byId(id).textContent=text[id];
  byId('lead').textContent=season.format(text.lead);
  byId('caption').textContent=text.download;
  text.steps.forEach((step,i)=>{byId('step'+i).textContent=season.format(step)});
  const size=selected||(lang==='en'?'letter':'a4');
  for(const radio of sizes.querySelectorAll('input')){
   radio.checked=radio.value===size;
   const booklet=radio.value==='a5'||radio.value==='half';
   radio.setAttribute('aria-label',(booklet?text.booklet+' ':'')+labels[radio.value]);
  }
  choose(size);
 }
 sizes.addEventListener('change',event=>{
  selected=event.target.value;
  choose(selected);
  const url=new URL(location.href);
  url.searchParams.set('size',selected);
  history.replaceState(null,'',url);
 });
 picker.addEventListener('change',()=>{
  const url=new URL(location.href);
  url.searchParams.set('lang',picker.value);
  history.replaceState(null,'',url);
  render();
 });
 render();
 seasons.onChange(render);
 window.addEventListener('online',render);
 picker.hidden=false;
 byId('formats').hidden=false;
})();
