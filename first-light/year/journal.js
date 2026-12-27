(() => {
 const copy=window.YearPrint;
 const byId=id=>document.getElementById(id);
 const picker=byId('language');
 const requested=new URL(location.href).searchParams.get('lang');
 for(const [code,[,label]] of Object.entries(copy)){
  const option=new Option(label,code);
  option.lang=code;
  picker.add(option);
 }
 picker.value=Object.hasOwn(copy,requested)?requested:'en';
 function render(){
  const lang=picker.value;
  const [locale,,language,lead,format,booklet,download,full,fold]=copy[lang];
  document.documentElement.lang=lang;
  picker.setAttribute('aria-label',language);
  byId('home').href='../?lang='+lang;
  byId('cover').src='2026-27/'+lang+'.jpg';
  byId('format').textContent=format;
  byId('caption').textContent=download;
  byId('lead').textContent=lead;
  const options=byId('sizes');
  options.replaceChildren();
  // The publisher's Latvian A4 file already places two A5 pages on each sheet.
  const editions=lang==='lv'?[['A4',booklet+' A5',true]]:[
    ['A4','A4',false],['A5',booklet+' A5',true]
  ];
  if(lang==='en')editions.unshift(['US-letter','US Letter',false],['US-half-letter','Half Letter',true]);
  editions.forEach(([size,name,isFolded],index)=>{
   const us=size.startsWith('US-');
   const radio=document.createElement('input');
   radio.type='radio';radio.name='size';radio.value=size;
   const label=document.createElement('label');
   label.append(radio,name);
   options.append(label);
   const choose=()=>{
    byId('help').textContent=(isFolded?fold:full).replace('A4',us?'US Letter':'A4');
    const pdf=(us?'en-US':locale)+'-YearCompass-booklet-'+size+'-printable.pdf';
    byId('download').href='2026-27/'+pdf;
    byId('download').download=pdf;
   };
   radio.addEventListener('change',choose);
   if(index===0){radio.checked=true;choose()}
  });
 }
 picker.addEventListener('change',()=>{
  history.replaceState(null,'','?lang='+picker.value);
  render();
 });
 render();
})();
