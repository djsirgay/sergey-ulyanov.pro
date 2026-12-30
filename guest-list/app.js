'use strict';
const $=id=>document.getElementById(id),esc=s=>String(s||'—').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let files,stats,ran,sample,tab,page,journal,selected,trail;
function set(fileset,isSample){
 files=fileset;sample=isSample;ran=false;tab='all';page=0;journal=[];trail=[];$('search').value='';draw()
}
function save(name,rows,keys){
 const url=URL.createObjectURL(new Blob([Review.csv(rows,keys)],{type:'text/csv;charset=utf-8;'})),a=document.createElement('a');
 a.href=url;a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function draw(){
 stats=Review.compare(files.rows,files.confirmations);
 const n=files.rows.length,b=stats.flags.length,k=stats.fix.length,ready=ran&&!b;
 if(ran&&!b&&tab==='issues')tab='all';
 $('mode').textContent=sample?'Event operations  /  Sample event':'Event operations  /  Your CSV files';
 $('headline').textContent=!ran?(sample?'Try it with 120 fictional guests':n+' guests loaded'):ready?'Ready for check-in':b+' '+(b===1?'guest needs':'guests need')+' review';
 $('desc').textContent=!ran?'Both lists are loaded. Run checks to find missing seats, duplicate tickets and differences.':ready?'All '+n+' entries match the confirmations. Every ticket and seat is unique.':k+' '+(k===1?'entry differs':'entries differ')+' from the confirmed bookings. Review each proposed change before approving it.';
 $('action').textContent=!ran?'Run checks':ready?'Export check-in CSV':'Review next';
 $('metrics').innerHTML=[[n,'Guests',''],[ran?n-b:'–','Clear','green'],[ran?b:'–','Flagged',b?'amber':'green'],[ran?k:'–','Corrections left','']].map(([x,l,c])=>'<div class="metric"><strong class="'+c+'">'+x+'</strong><small>'+l+'</small></div>').join('');
 $('detail').textContent=!ran?'Start with the example below, or choose “Use my CSV files” to compare your own list.':ready?'Verify it yourself. Load the exported list with the same confirmations and run checks again. Expect zero flags.':b>k?'A shared seat or ticket flags both guests. Change only the record that disagrees with the confirmation.':'Every remaining flag needs a decision. Cancel to leave the working list unchanged.';
 $('undo').disabled=!trail.length;$('issues').disabled=!ran||!b;$('log').textContent='Change log ('+journal.length+')';render()
}
function render(){
 for(const t of ['all','issues','log'])$(t).setAttribute('aria-pressed',t===tab);
 const logging=tab==='log',q=$('search').value.trim().toLowerCase(), arr=(logging?journal:tab==='all'?stats.results:stats.flags).filter(x=>!q||Object.values(x.r).some(s=>s.toLowerCase().includes(q)));
 const pages=Math.ceil(arr.length/12);page=Math.max(0,Math.min(page,pages-1));let start=page*12;
 let head=logging?['Guest','Decision','Before','After','Time (local)']:['Guest','Ticket','Table','Seat','Status','Action'];
 let body=arr.slice(start,start+12).map(x=>{
  let r=x.r,fix=ran&&x.diff?.length,msg=ran&&x.tags?.length?x.tags.join(' · '):ran?'Clear':'Not checked';
  return '<tr><td>'+esc(r.Guest)+' <span>'+esc(r.GuestID)+'</span></td>'+(logging?'<td>'+x.action+'</td><td>'+esc(x.old)+'</td><td>'+esc(x.now)+'</td><td>'+esc(x.time)+'</td>':'<td>'+esc(r.Ticket)+'</td><td>'+esc(r.Table)+'</td><td>'+esc(r.Seat)+'</td><td class="'+(ran?x.tags.length?'amber':'green':'note')+'">'+esc(msg)+'</td><td>'+(ran?'<button data-id="'+x.i+'" aria-label="'+(fix?'Review ':'Inspect ')+esc(r.Guest)+'">'+(fix?'Review':x.tags.length?'See match':'Inspect')+'</button>':'—')+'</td>')+'</tr>'
 }).join('');
 $('table').innerHTML='<table><thead><tr>'+head.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>';
 $('count').textContent=arr.length?(start+1)+'–'+Math.min(start+12,arr.length)+' of '+arr.length:logging?'No matching decisions yet.':'No matching guests.';
 $('prev').disabled=!page;$('next').disabled=page+1>=pages;
 if(logging&&journal.length){$('table').insertAdjacentHTML('afterbegin','<div class="row"><span>All approvals and undos in this tab</span><button id="audit">Save change log</button></div>');$('audit').onclick=()=>save('review-log',journal.map(x=>({GuestID:x.r.GuestID,Action:x.action,Before:x.old,After:x.now,UTC:x.iso})),['GuestID','Action','Before','After','UTC'])}
}
function review(x){
 selected=x;const {r,target,diff,shared}=x;
 const match=stats.fix.find(f=>shared.includes(f.r));
 let issue=shared.length?'Also flagged with '+shared.map(p=>p.Guest+' ('+p.GuestID+')').join(', ')+'. ':'';
 const hint=!diff.length?'This booking is correct. Leave it as it is.':shared.length?'Update only this guest. The other bookings will be checked again.':'Check the highlighted details. Approval changes the working list only.';
 $('compare').innerHTML='<div class="label">'+esc(r.GuestID)+' / '+esc(x.tags.join(' · ')||'Confirmed')+'</div><h2 class="word" id="guest">'+esc(r.Guest)+'</h2><p class="word">'+esc(issue+hint)+'</p><table><thead><tr><th>Field</th><th>Guest list</th><th>Confirmed</th></tr></thead><tbody>'+Review.cols.slice(1).map(k=>'<tr><td>'+k+'</td><td class="'+(diff.includes(k)?'amber':'')+'">'+esc(r[k]||'Missing')+'</td><td class="'+(diff.includes(k)?'green':'')+'">'+esc(target[k])+'</td></tr>').join('')+'</tbody></table>';
 $('approve').hidden=!diff.length&&!match;$('approve').textContent=diff.length?'Approve correction':'Review '+(match?.r.Guest||'');$('approve').onclick=()=>{if(!diff.length)return review(match);record(x,'Approved');$('review').close();draw()};
 if(!$('review').open)$('review').showModal()
}
function record(x,action){
 let r=files.rows[x.i],to=action==='Approved'?{...x.target,GuestID:r.GuestID}:x.r,fmt=o=>x.diff.map(c=>c+' '+(o[c]||'(missing)')).join(' / '),d=new Date;
 journal.push({r,action,old:fmt(r),now:fmt(to),time:d.toLocaleTimeString(),iso:d.toISOString()});files.rows[x.i]=to;if(action==='Approved')trail.push(x)
}
$('table').onclick=e=>{const b=e.target.closest('[data-id]');if(b)review(stats.results[Number(b.dataset.id)])};
for(const t of ['all','issues','log'])$(t).onclick=()=>{tab=t;page=0;$('search').value='';render()};
$('search').oninput=()=>{page=0;render()};$('prev').onclick=()=>{page--;render()};$('next').onclick=()=>{page++;render()};
$('undo').onclick=()=>{if(trail.length){record(trail.pop(),'Undone');tab='issues';page=0;$('search').value='';draw()}};
$('action').onclick=()=>{
 if(!ran){ran=true;tab='issues';page=0;$('search').value='';draw();return}
 stats=Review.compare(files.rows,files.confirmations);
 if(stats.fix.length)return review(stats.fix[0]);
 if(!stats.flags.length)save('guest-check-in',files.rows)
};
$('reset').onclick=()=>{if((!sample||journal.length)&&!confirm('Replace this list and its change log with a fresh sample?'))return;set(Review.demo(),true);window.scrollTo(0,0)};
$('samples').onclick=$('template').onclick=()=>save('sample-guests',Review.demo().rows);
$('refs').onclick=$('template2').onclick=()=>save('sample-confirmations',Review.demo().confirmations);
$('upload').onclick=()=>{$('working').value=$('source').value=$('err').textContent='';$('importer').showModal()};
$('load').onclick=async()=>{
 $('load').disabled=true;
 try{
  const csv=async id=>{const f=$(id).files[0];if(!f)throw Error('Select both CSV files.');if(f.size>2e6)throw Error('Use files up to 2 MB.');return Review.parse(await f.text())};
  const rows=await csv('working'),confirmations=await csv('source');Review.compare(rows,confirmations);
  if($('importer').open){set({rows,confirmations},false);$('importer').close();window.scrollTo(0,0)}
 }catch(e){$('err').textContent=e.message}finally{$('load').disabled=false}
};
$('watch').onclick=()=>{$('film').showModal();$('film').querySelector('video').play().catch(()=>{})};$('film').onclose=()=>$('film').querySelector('video').pause();
$('read').onclick=()=>{$('film').close();$('help').open=true};
document.querySelectorAll('[data-close]').forEach(x=>x.onclick=()=>x.closest('dialog').close());
set(Review.demo(),true)
