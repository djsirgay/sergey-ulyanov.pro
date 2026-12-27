import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {randomUUID} from 'node:crypto';

const src=readFileSync(new URL('../first-light/letters.js',import.meta.url),'utf8');
const tomorrowYear=new Date(2027,11,26,12);
function form(hash='#letter',lang='en'){
 const calls=[], fields={}, replies=[];
 const $=id=>fields[id]??={value:'',setAttribute(){},scrollIntoView(){},focus(){},reportValidity(){return true}};
 const ctx={
  location:{hash,pathname:'/first-light/',search:''},history:{replaceState(){}},
  URLSearchParams, AbortController, setTimeout, clearTimeout, crypto:{randomUUID},
  lang,copy:{en:{start:'Begin'},es:{start:'Empezar'},it:{start:'Inizia'},tr:{start:'Başla'},uk:{start:'Почати'}}, future:()=>tomorrowYear,
  $, text:(id,val)=>$(id).text=val, readNote:()=>$('message').value,
  fetch:async(url,opt)=>{
   calls.push({url,body:Object.fromEntries(opt.body),credentials:opt.credentials});
   const response=replies.shift();
   if(!response)throw Error('offline');
   return {ok:true,json:async()=>response};
  }
 };
 runInNewContext(src+'\nsetupLetters().render()',ctx);
 $('message').value='My private note';
 $('address').value='test@example.org';
 return {$,calls,replies,submit:()=>$('letter').onsubmit({preventDefault(){}})};
}
test('A New Breath: the video reply is separate from the standalone future letter',()=>{
 const html=readFileSync(new URL('../first-light/index.html',import.meta.url),'utf8');
 const film=html.match(/<dialog id="film"[\s\S]*?<\/dialog>/)[0];
 const href=film.match(/<a id="writeMe" href="([^"]+)"/)[1];
 assert.ok(film.indexOf('id="writeMe"')>film.indexOf('id="player"'));
 const contact=new URL(href);
 assert.equal(contact.protocol,'mailto:');
 assert.equal(contact.pathname,'ulyanoow@gmail.com');
 assert.deepEqual([...contact.searchParams],[['subject','A New Breath']]);
 const {$,calls}=form('#letter');
 assert.equal($('closing').text,'A letter to yourself');
 assert.equal($('letter').hidden,false);
 assert.equal(calls.length,0);
});
test('A New Breath: request contains no letter, failed confirmation never promises delivery',async()=>{
 const {$,calls,replies,submit}=form();
 replies.push({status:'code'},{status:'incorrect'},null,{status:'scheduled',due:tomorrowYear.getTime()});
 await submit();
 const id=calls[0].body.id;
 assert.match(id,/^[a-f0-9]{32}$/);
 assert.deepEqual(calls[0].body,{action:'request',id,email:'test@example.org',lang:'en'});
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
 assert.deepEqual(calls[3].body,{action:'confirm',note:'My private note',id,code:'654321',due:String(tomorrowYear.getTime())});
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
 assert.equal($('schedule').text,'Enviar dentro de un año');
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
 assert.equal($('schedule').text,'Invia tra un anno');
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
 assert.equal($('schedule').text,'Bir yıl sonra gönder');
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
 assert.equal($('schedule').text,'Надіслати за рік');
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
