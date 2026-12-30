'use strict';
const Review=(()=>{
 const cols=['GuestID','Guest','Ticket','Table','Seat'],key=s=>s.trim().normalize('NFC').toUpperCase(),loc=r=>r.Table&&r.Seat?JSON.stringify([key(r.Table),key(r.Seat)]):'';
 function demo(){
  const names='Ada Ben Clare Dani Eli Fran Gene Hale Iris Jean Kai Luna Max Nia Otto Pia Quinn Rae Sam Tu'.split(' '),last='Lee Flores Kim Castro Bell Marin'.split(' ');
  const confirmations=Array.from({length:120},(_,i)=>{const n=String(i+1).padStart(3,'0');return {GuestID:'G'+n,Guest:names[i%20]+' '+last[Math.floor(i/20)],Ticket:'R'+n,Table:String(1+Math.floor(i/10)),Seat:String(1+i%10)}});
  const rows=confirmations.map(r=>({...r}));rows[0].Seat=''; rows[1].Seat='3';rows[3].Ticket='R005';rows[5].Ticket='R998';
  return {rows,confirmations}
 }
 function parse(text){
  const out=[];let row=[],v='',quoted=false,end=false;
  text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n';
  for(let i=0;i<text.length;i++){
   const c=text[i];
   if(quoted){if(c==='"'){if(text[i+1]==='"'){v+=c;i++}else{quoted=false;end=true}}else v+=c;continue}
   if(c===','||c==='\n'){row.push(v.trim());v='';end=false;if(row.length>5)throw Error('Use only the five columns in the template.');if(c==='\n'){if(row.length>1||row[0])out.push(row);row=[]}continue}
   if(end||c==='"'&&v) throw Error('Check the quotation marks in the CSV.');
   if(c==='"')quoted=true;else v+=c;
  }
  if(quoted)throw Error('Close the last quotation mark.');
  const h=out.shift()?.map(key)||[], ix=cols.map(c=>h.indexOf(key(c)));
  if(h.length!==5||ix.includes(-1))throw Error('Use GuestID, Guest, Ticket, Table and Seat as the five column headings.');
  if(!out.length||out.length>5000)throw Error('Use 1 to 5,000 guest rows.');
  return out.map((r,i)=>{
   if(r.length!==5||r.some(s=>s.length>120||/^[=+@－\-]|[\x00-\x1f\x7f\uFFFD]/.test(s)))throw Error('Row '+(i+2)+' needs five plain-text cells, up to 120 characters each. Remove formulas and line breaks.');
   return Object.fromEntries(cols.map((c,j)=>[c,r[ix[j]]]))
  })
 }
 function csv(rows,headers=cols){return '\uFEFF'+[headers,...rows.map(r=>headers.map(h=>r[h]))].map(r=>r.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n'}
 function groups(rows,fn){const m=new Map;for(const r of rows){const k=fn(r);if(!k)continue;if(!m.has(k))m.set(k,[]);m.get(k).push(r)}return m}
 function compare(rows,confirmations){
  if(!rows.length||rows.length!==confirmations.length)throw Error('Both files must list the same guests, once each.');
  for(const list of [rows,confirmations])if(groups(list,r=>key(r.GuestID)).size!==rows.length)throw Error('Each guest needs one unique GuestID in each file.');
  if(confirmations.some(r=>cols.some(k=>!r[k]))||groups(confirmations,r=>key(r.Ticket)).size!==rows.length||groups(confirmations,loc).size!==rows.length)throw Error('Check the confirmations first. Fill every cell and use each ticket and seat only once.');
  const ref=new Map(confirmations.map(r=>[key(r.GuestID),r])),seats=groups(rows,loc),tickets=groups(rows,r=>key(r.Ticket));
  const results=rows.map((r,i)=>{
   const target=ref.get(key(r.GuestID));if(!target)throw Error('GuestID '+r.GuestID+' is missing from confirmations.');
   const diff=cols.slice(1).filter(c=>r[c]!==target[c]),tags=[];
   if(!r.Seat||!r.Table)tags.push('Missing seat');
   if(!r.Ticket)tags.push('Missing ticket');
   if(seats.get(loc(r))?.length>1)tags.push('Shared seat');
   if(tickets.get(key(r.Ticket))?.length>1)tags.push('Shared ticket');
   if(diff.length&&!tags.length)tags.push(diff.join(' / ')+' mismatch');
   return {i,r,target,diff,tags,shared:[...new Set([...(seats.get(loc(r))||[]),...(tickets.get(key(r.Ticket))||[])])].filter(q=>q!==r)}
  });
  return {results,flags:results.filter(x=>x.tags.length),fix:results.filter(x=>x.diff.length)}
 }
 return {cols,parse,csv,compare,demo}
})();
if(typeof module!=='undefined')module.exports=Review;
