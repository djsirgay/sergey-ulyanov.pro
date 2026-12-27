// This keepsake never leaves the browser. Only the finished PNG is downloaded.
async function saveBreathCard(note,lang){
 const scene=document.getElementById('scene'),link=document.createElement('a');
 const card=document.createElement('canvas'),c=card.getContext('2d');
 if(!c||!scene?.width||!scene.height||!card.toBlob||!('download' in link))throw Error('Card unavailable');
 const today=new Date(),next=future();
 const [written,revisit,brand='A New Breath']={
  pl:['NAPISANO','PRZECZYTAJ ZNOWU','Nowy oddech'],
  lt:['PARAŠYTA','PERSKAITYK VĖL','Naujas įkvėpimas'],
  lv:['UZRAKSTĪTS','PĀRLASI','Jauna elpa'],
  et:['KIRJUTATUD','LOE UUESTI','Uus hingamine'],
  ro:['SCRISĂ PE','RECITEȘTE PE','Un nou suflu'],
  uk:['НАПИСАНО','ПЕРЕЧИТАЙ','Новий подих'],
  tr:['YAZILDIĞI TARİH','TEKRAR OKU'],
  en:['WRITTEN','READ AGAIN'],es:['ESCRITA EL','VOLVER A LEER EL'],it:['SCRITTA','DA RILEGGERE'],ru:['НАПИСАНО','ПЕРЕЧИТАТЬ'],be:['НАПІСАНА','ПЕРАЧЫТАЦЬ']
 }[lang];
 const dates=new Intl.DateTimeFormat(lang,{year:'numeric',month:'long',day:'numeric'});
 const date=d=>lang==='be'&&!dates.resolvedOptions().locale.startsWith('be')
  ? d.toLocaleDateString('en-GB').replaceAll('/','.') : dates.format(d);

 const width=1080,art=720,margin=90,measure=width-2*margin;
 const serif='Georgia, "Times New Roman", serif';
 const segments=Intl.Segmenter&&new Intl.Segmenter(lang,{granularity:'grapheme'});
 function wrap(size){
  c.font=size+'px '+serif;
  const lines=[];
  for(const paragraph of note.split(/\r\n?|\n/)){
   let line='';
   for(const word of paragraph.match(/\S+|\s+/gu)||[]){
    if(c.measureText(line+word).width<=measure){line+=word;continue}
    if(line.trim())lines.push(line.trimEnd());
    line=word.trimStart();
    if(c.measureText(line).width<=measure)continue;
    // Only break a word when it cannot fit even on its own line.
    const parts=segments?Array.from(segments.segment(line),s=>s.segment):Array.from(line);
    line='';
    for(const part of parts){
     if(line&&c.measureText(line+part).width>measure){lines.push(line);line=''}
     line+=part;
    }
   }
   lines.push(line.trimEnd());
  }
  return lines;
 }
 let size,lines;
 for(size of [64,54,46,40]){
  lines=wrap(size);
  if(lines.length*size<=450)break;
 }
 // A verse with hundreds of explicit line breaks must still fit mobile canvas limits.
 const leading=Math.min(Math.round(size*1.42),Math.floor(11000/lines.length));
 size=Math.min(size,Math.floor(leading/1.4));
 const body=lines.length*leading;
 card.width=width;
 card.height=Math.max(1440,art+390+body);
 const ink='#0c2336',cream='#fff6e6',gold='#ffda92';
 c.fillStyle=ink;c.fillRect(0,0,width,card.height);

 // Follow the horizon in landscape.js, keeping both the sun and dome in frame.
 const mobile=innerWidth<=760;
 const w=Math.min(scene.width,scene.height*width/art),h=w*art/width;
 const x=Math.max(0,Math.min(scene.width-w,scene.width*(mobile ? .6 : .744)-w*.6));
 const y=Math.max(0,Math.min(scene.height-h,scene.height*(mobile ? .355 : .622)-h*.59));
 c.drawImage(scene,x,y,w,h,0,0,width,art);
 const weather=scene.nextElementSibling;
 if(weather?.tagName==='CANVAS'){
  const sx=weather.width/scene.width,sy=weather.height/scene.height;
  c.drawImage(weather,x*sx,y*sy,w*sx,h*sy,0,0,width,art);
 }
 const fade=c.createLinearGradient(0,art-188,0,art);
 fade.addColorStop(0,'#0c233600');fade.addColorStop(1,ink);
 c.fillStyle=fade;c.fillRect(0,art-188,width,188);

 c.textAlign='center';
 for(const [label,day,center] of [[written,today,282],[revisit,next,798]]){
  c.fillStyle=gold;c.font='bold 25px "Courier New",monospace';
  c.letterSpacing='3px';c.fillText(label,center,art+46);
  c.letterSpacing='0px';c.fillStyle=cream;c.font='38px '+serif;
  c.fillText(date(day),center,art+110,440);
 }
 c.fillStyle=gold;
 c.fillRect(539,art+29,2,85);
 c.globalAlpha=.35;c.fillRect(margin,art+173,measure,2);c.globalAlpha=1;

 const top=art+173,bottom=card.height-160;
 const short=lines.length<=4;
 c.textAlign=short?'center':'left';
 c.fillStyle=cream;c.font=size+'px '+serif;
 const first=(top+bottom-body)/2+leading*.74;
 lines.forEach((line,i)=>c.fillText(line,short?width/2:margin,first+i*leading,measure));
 c.fillStyle=gold;c.textAlign='center';c.font='italic 41px '+serif;
 c.fillText(brand,width/2,card.height-74,320);
 c.fillRect(264,card.height-88,105,2);c.fillRect(711,card.height-88,105,2);

 const blob=await new Promise(resolve=>card.toBlob(resolve,'image/png'));
 card.width=card.height=0;
 if(!blob?.size)throw Error('Could not encode card');
 link.href=URL.createObjectURL(blob);
 link.download='a-new-breath-'+next.getFullYear()+'.png';
 try{link.click()}finally{setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
}
