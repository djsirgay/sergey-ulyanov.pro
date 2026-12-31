import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {randomUUID} from 'node:crypto';

const src=['future-copy','letters'].map(name=>readFileSync(new URL('../first-light/'+name+'.js',import.meta.url),'utf8')).join('\n');
const tomorrowYear=new Date(2027,11,26,12);
function form(hash='#letter',lang='en'){
 const calls=[], fields={}, replies=[], events={};
 const $=id=>fields[id]??={value:'',setAttribute(k,v){this[k]=v},setCustomValidity(v){this.error=v},scrollIntoView(){},focus(){},reportValidity(){return true}};
 const ctx={
  window:{addEventListener:(type,fn)=>{events[type]=fn},removeEventListener(type,fn){if(events[type]===fn)delete events[type]}},
  location:{hash,pathname:'/first-light/',search:''},history:{replaceState(){}},
  URLSearchParams, AbortController, setTimeout, clearTimeout, crypto:{randomUUID},
  lang,copy:{en:{start:'Begin'},es:{start:'Empezar'},it:{start:'Inizia'},tr:{start:'Başla'},uk:{start:'Почати'}}, future:(years=1)=>new Date(2026+years,11,26,12),
  $, text:(id,val)=>$(id).text=val, readNote:()=>$('message').value,
  fetch:async(url,opt)=>{
   calls.push({url,body:Object.fromEntries(opt.body),credentials:opt.credentials});
   const response=replies.shift();
   if(!response)throw Error('offline');
   return {ok:true,json:async()=>response};
  }
 };
 runInNewContext(src+'\nconst api=setupLetters();api.render()',ctx);
 $('message').value='My private note';
 $('address').value='test@example.org';
 $('letter').reset=()=>{for(const id of ['intent','promise','message','address','verify'])$(id).value=''};
 return {$,calls,replies,ctx,events,submit:()=>$('letter').onsubmit({preventDefault(){}})};
}
test('Future letters: warn on accidental browser navigation only while a draft is unsent',async()=>{
 const {$,ctx,events,replies,submit}=form();
 assert.equal(events.beforeunload,undefined);
 $('message').oninput();
 const event={preventDefault(){this.prevented=true}};
 events.beforeunload(event);
 assert.equal(event.prevented,true);
 runInNewContext('api.clear()',ctx);
 assert.equal(events.beforeunload,undefined);
 $('message').value='One more note';
 $('message').oninput();
 $('address').value='test@example.org';
 replies.push({status:'code'},{status:'scheduled',due:tomorrowYear.getTime()});
 await submit();
 assert.equal(typeof events.beforeunload,'function');
 $('verify').value='123456';
 await submit();
 assert.equal(events.beforeunload,undefined);
});
test('Future letters: changing UI language while verifying does not rewrite the letter or exceed its limit',async()=>{
 const {$,ctx,calls,replies,submit}=form();
 $('message').value='';
 $('intent').value='a'.repeat(650-'My intention: '.length);
 replies.push({status:'code'},{status:'scheduled',due:tomorrowYear.getTime()});
 await submit();
 ctx.lang='ru';
 runInNewContext('api.render()',ctx);
 assert.equal($('intentLabel').text,ctx.window.BreathFutureWords.ru.intent);
 assert.equal($('letterCount').text,'650 / 650');
 $('verify').value='123456';
 await submit();
 assert.equal(calls[1].body.note,'My intention: '+$('intent').value);
 assert.equal(runInNewContext('api.read()',ctx),calls[1].body.note);
});
test('Future letters: returning from webmail preserves a frozen draft and verification challenge, not the code',async()=>{
 const {$,events,submit,calls,replies}=form();
 $('years5').onclick();
 $('intent').value='Keep learning';
 $('promise').value='Call home';
 replies.push({status:'code'},{status:'scheduled',due:new Date(2031,11,26,12).getTime()});
 await submit();
 $('verify').value='123';
 events.pagehide({persisted:true});
 events.pageshow({persisted:true});
 assert.equal($('verify').value,'');
 assert.equal($('address').value,'test@example.org');
 assert.equal($('address').readOnly,true);
 assert.equal($('message').value,'My private note');
 assert.equal($('years5')['aria-pressed'],'true');
 assert.equal(calls.length,1);
 $('verify').value='654321';
 await submit();
 assert.equal(calls[1].body.id,calls[0].body.id);
 assert.match(calls[1].body.note,/Keep learning[\s\S]*Call home[\s\S]*My private note/);
 assert.match($('letterResult').text,/2031/);
});
test('Future letters: a discarded page clears private fields instead of keeping a draft',()=>{
 const {$,events}=form();
 events.pagehide({persisted:false});
 events.pageshow({persisted:true});
 assert.equal($('message').value,'');
 assert.equal($('address').value,'');
});
test('A New Breath: the video reply is separate from the standalone future letter',()=>{
 const html=readFileSync(new URL('../first-light/index.html',import.meta.url),'utf8');
 const film=html.match(/<dialog id="film"[\s\S]*?<\/dialog>/)[0];
 assert.ok(film.indexOf('id="writeMe"')>film.indexOf('id="player"'));
 assert.match(film,/<button id="writeMe"[^>]*aria-controls="postcard"/);
 assert.match(film,/<form id="postcard" hidden/);
 // Only the separate Stripe cancellation link may use a mail client.
 const withoutCancel=film.replace(/<a id="monthlyCancel"[^>]+href="mailto:careteam@nostalgairecordz\.com\?subject=Cancel[^"]*"><\/a>/,'');
 assert.doesNotMatch(withoutCancel,/mailto:|id="(?:letter|address|message|verify)"/);
 const {$,calls}=form('#letter');
 assert.equal($('closing').text,'A letter to my future self');
 assert.equal($('letter').hidden,false);
 assert.equal(calls.length,0);
});
test('A New Breath: request contains no letter, failed confirmation never promises delivery',async()=>{
 const {$,calls,replies,submit}=form();
 replies.push({status:'code'},{status:'incorrect'},null,{status:'scheduled',due:tomorrowYear.getTime()});
 await submit();
 const id=calls[0].body.id;
 assert.match(id,/^[a-f0-9]{32}$/);
 assert.deepEqual(calls[0].body,{action:'request',id,email:'test@example.org',lang:'en',years:'1'});
 assert.equal(calls[0].credentials,'omit');
 assert.equal($('verify').disabled,false);
 $('verify').value='123456';
 await submit();
 assert.match($('letterResult').text,/didn’t match/);
 $('verify').value='654321';
 await submit();
 assert.match($('letterResult').text,/No confirmation/);
 await submit();
 assert.deepEqual(calls[2].body,calls[3].body);
 assert.deepEqual(calls[3].body,{action:'confirm',note:'My private note',years:'1',id,code:'654321',due:String(tomorrowYear.getTime())});
 assert.match($('letterResult').text,/Scheduled for/);
 await submit();
 assert.equal(calls.length,4);
});
test('A New Breath: Spanish verification, date, confirmation and cancellation',async()=>{
 const {$,calls,replies,submit}=form('#letter','es');
 assert.equal($('schedule').text,'Recibir un código');
 replies.push({status:'code'},{status:'scheduled',due:tomorrowYear.getTime()});
 await submit();
 assert.equal(calls[0].body.lang,'es');
 assert.equal($('schedule').text,'Programar para el 26 de diciembre de 2027');
 $('verify').value='123456';
 await submit();
 assert.match($('letterResult').text,/Envío programado para el 26 de diciembre de 2027/);
 const undo=form('#cancel='+'a'.repeat(32)+'.'+'b'.repeat(32),'es');
 assert.match(undo.$('cancelInfo').text,/cancelar el envío/);
});
test('A New Breath: Italian verification, scheduling and cancellation',async()=>{
 const {$,calls,replies,submit}=form('#letter','it');
 assert.equal($('schedule').text,'Ricevi un codice');
 replies.push({status:'code'},{status:'scheduled',due:tomorrowYear.getTime()});
 await submit();
 assert.equal(calls[0].body.lang,'it');
 assert.equal($('schedule').text,'Programma l’invio per il 26 dicembre 2027');
 $('verify').value='123456';
 await submit();
 assert.match($('letterResult').text,/Invio programmato: 26 dicembre 2027/);
 const undo=form('#cancel='+'a'.repeat(32)+'.'+'b'.repeat(32),'it');
 assert.match(undo.$('cancelInfo').text,/annullare l’invio/);
 assert.equal(undo.calls.length,0);
});
test('A New Breath: Turkish verification, scheduling and cancellation',async()=>{
 const {$,calls,replies,submit}=form('#letter','tr');
 assert.equal($('schedule').text,'Bana kod gönder');
 assert.match($('explain').text,/26 Aralık 2027/);
 replies.push({status:'code'},{status:'scheduled',due:tomorrowYear.getTime()});
 $('message').value='İçimdeki dinginliği hatırla.';
 await submit();
 assert.equal(calls[0].body.lang,'tr');
 assert.ok(!('note' in calls[0].body));
 assert.equal($('schedule').text,'26 Aralık 2027 için planla');
 $('verify').value='123456';
 await submit();
 assert.equal(calls[1].body.note,$('message').value);
 assert.match($('letterResult').text,/gönderileceği tarih: 26 Aralık 2027/);
 const undo=form('#cancel='+'a'.repeat(32)+'.'+'b'.repeat(32),'tr');
 assert.match(undo.$('cancelInfo').text,/Gönderimi iptal/);
 assert.equal(undo.calls.length,0);
 undo.replies.push({status:'cancelled'});
 await undo.$('cancelLetter').onclick();
 assert.match(undo.$('cancelInfo').text,/Mektubun silindi/);
});
test('A New Breath: Ukrainian verification, scheduling and cancellation',async()=>{
 const {$,calls,replies,submit}=form('#letter','uk');
 assert.equal($('total').text,'Новий подих');
 assert.equal($('schedule').text,'Отримати код');
 assert.match($('explain').text,/26 грудня 2027/);
 replies.push({status:'code'},{status:'incorrect'},{status:'scheduled',due:tomorrowYear.getTime()});
 $('message').value='Пам’ятай, як тихо було біля озера.';
 await submit();
 assert.equal(calls[0].body.lang,'uk');
 assert.ok(!('note' in calls[0].body));
 assert.equal($('schedule').text,'Запланувати на 26 грудня 2027 р.');
 $('verify').value='123456';
 await submit();
 assert.match($('letterResult').text,/Перевір усі шість цифр/);
 $('verify').value='654321';
 await submit();
 assert.equal(calls[2].body.note,$('message').value);
 assert.match($('letterResult').text,/Лист буде надіслано 26 грудня 2027/);
 const undo=form('#cancel='+'a'.repeat(32)+'.'+'b'.repeat(32),'uk');
 assert.match(undo.$('cancelInfo').text,/Скасувати надсилання/);
 assert.equal(undo.calls.length,0);
 undo.replies.push({status:'cancelled'});
 await undo.$('cancelLetter').onclick();
 assert.match(undo.$('cancelInfo').text,/Лист видалено/);
});
test('A New Breath: opening a cancellation link does not take action without a click',async()=>{
 const id='a'.repeat(32), token='b'.repeat(32);
 const {$,calls,replies}=form('#cancel='+id+'.'+token);
 assert.equal(calls.length,0);
 assert.equal($('letter').hidden,true);
 replies.push({status:'cancelled'});
 await $('cancelLetter').onclick();
 assert.deepEqual(calls[0].body,{action:'cancel',id,token});
 assert.ok(!calls[0].url.includes(token));
 assert.equal($('cancelLetter').hidden,true);
});
test('Future letters: every language and period shows the exact date and keeps choices frozen while checking',async()=>{
 for(const lang of 'en ru be uk pl lt lv et ro it tr es'.split(' ')){
  for(const years of [1,5,10]){
   const {$,calls,replies,submit,ctx}=form('#letter',lang);
   const f=ctx.window.BreathFutureWords[lang];
   $('years'+years).onclick();
   assert.equal($('years'+years)['aria-pressed'],'true');
   assert.equal($('futureLabel').text,f.open);
   assert.match($('readDate').text,new RegExp(2026+years));
   const privacy=$('privacyNote').text;
   assert.ok($('privacyLabel').text);
   assert.match(privacy,/Google/);
   assert.match(privacy,/Gmail/);
   assert.doesNotMatch(privacy,/undefined|DATE/);
   const due=new Date(2026+years,11,26,12).getTime();
   replies.push({status:'code'},{status:'scheduled',due});
   $('intent').value='First';$('promise').value='Second';
   await submit();
   assert.equal(calls[0].body.years,String(years));
   assert.ok(!('note' in calls[0].body));
   assert.equal($('privacyNote').text,privacy);
   assert.equal($('routing').hidden,false);
   assert.ok($('years5').disabled);
   $('years5').onclick();
   assert.match($('schedule').text,new RegExp(2026+years));
   $('verify').value='123456';
   await submit();
   assert.equal(calls[1].body.years,String(years));
   assert.equal(calls[1].body.due,String(due));
   assert.equal(calls[1].body.note,f.intent+': First\n\n'+f.promise+': Second\n\nMy private note');
   assert.match($('letterResult').text,new RegExp(2026+years));
  }
 }
});
test('Future letters: wrong confirmation date never shows a success message',async()=>{
 const {$,replies,submit,ctx}=form();
 $('years10').onclick();
 replies.push({status:'code'},{status:'scheduled',due:tomorrowYear.getTime()});
 await submit();await submit();
 assert.equal($('letterResult').text,ctx.window.BreathFutureWords.en.mismatch);
 assert.ok($('schedule').disabled);
});
test('Future letters: count includes headings, any field alone works, overlong/empty messages do not send',async()=>{
 const {$,submit,calls,ctx}=form();
 $('message').value=' ';
 await submit();
 assert.equal(calls.length,0);
 $('intent').value='a'.repeat(650);
 $('intent').oninput();
 assert.equal($('letterCount')['data-over'],'true');
 await submit();assert.equal(calls.length,0);
 $('intent').value='a'.repeat(650-'My intention: '.length);
 $('intent').oninput();
 assert.equal($('letterCount').text,'650 / 650');
 assert.equal(runInNewContext('api.read()',ctx).length,650);
 $('intent').value='';$('promise').value='Start today';
 assert.equal(runInNewContext('api.read()',ctx),'A promise to myself: Start today');
});
test('Future letters: choosing a different period after a rate limit cannot reuse a stale date',async()=>{
 const {$,submit,calls,replies}=form();
 replies.push({status:'limited'},{status:'code'});
 await submit();
 $('years10').onclick();
 assert.match($('readDate').text,/2036/);
 await submit();
 assert.equal(calls[1].body.years,'10');
 assert.match($('schedule').text,/2036/);
 $('changeAddress').onclick();
 $('years5').onclick();
 assert.match($('readDate').text,/2031/);
});
