import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('first-light/index.html'),script=read('first-light/contact.js');
const endpoint=read('site.js').match(/fetch\('(https:\/\/formsubmit\.co\/ajax\/\w+)'/)[1];
const fields={message:'Hello from the lake',_subject:'A New Breath',_template:'table',
 _url:'https://sergey-ulyanov.pro/first-light/',_captcha:'false'};

// The isolated context has a recording stub, never access to the real delivery service.
function form(){
 const calls=[],replies=[],window={},elements={};
 for(const [,tag,id] of html.matchAll(/(<[^>]+ id="([^"]+)"[^>]*>)/g)){
  elements[id]={
   value:'',textContent:'',validity:{valid:true},maxLength:Number(tag.match(/maxlength="(\d+)"/)?.[1]),
   hidden:tag.includes(' hidden'),checked:tag.includes(' checked'),disabled:tag.includes(' disabled'),
   addEventListener(type,fn){this[type]=fn},focus(){this.focused=true},
   setAttribute(name,value){this[name]=value},replaceChildren(){this.cleared=true}
  };
 }
 const $=id=>elements[id],card=$('postcard'),note=$('postcardMessage');
 const anonymous=$('postcardAnonymous'),email=$('postcardEmail'),result=$('postcardResult');
 card.reset=()=>{note.value=email.value='';anonymous.checked=true};
 $('film').open=true;
 $('message').value='Private future letter';
 $('address').value='owner@example.org';
 runInNewContext(script,{
  window,document:{getElementById:$},location:new URL(fields._url+'?secret=private#cancel=secret'),
  AbortController,FormData,setTimeout,clearTimeout,
  fetch:async (url,init)=>{
   calls.push({url,...init,body:Object.fromEntries(init.body)});
   const reply=replies.shift();
   if(!reply)throw Error('Offline');
   return {ok:reply.ok!==false,json:async()=>reply};
  }
 });
 const submit=()=>card.submit({preventDefault(){}});
 const paint=window.BreathContact.paint;
 paint('en');
 return {$,calls,replies,card,note,email,anonymous,result,paint,submit,open:()=>$('writeMe').click()};
}

test('The video reply opens on demand, stops playback and changes language without losing the draft',()=>{
 assert.match(html,/contact\.css\?v=[a-z0-9]+/);
 assert.match(html,/contact\.js\?v=[a-z0-9]+[\s\S]*src="gift\.js/);
 const {$,open,note,anonymous,email,card,paint,calls}=form();
 assert.ok(card.hidden&&anonymous.checked&&email.disabled);
 open();
 assert.ok($('player').cleared&&$('player').hidden&&$('filmActions').hidden);
 assert.ok(!card.hidden&&note.focused&&$('postcardReply').hidden);
 note.value=fields.message;
 const labels=['postcardPrompt','postcardChoice','postcardReplyLabel','postcardSend','postcardPrivacy'];
 const languages=[...html.matchAll(/data-lang="(\w+)"/g)].map(match=>match[1]);
 const prompts=new Set();
 for(const lang of languages){
  paint(lang);
  for(const key of labels)assert.ok($(key).textContent?.trim(),lang+' '+key);
  assert.match($('postcardPrivacy').textContent,/FormSubmit/);
  prompts.add($('postcardPrompt').textContent);
 }
 assert.equal(prompts.size,12);
 $('film').close();
 assert.ok(card.hidden&&!$('player').hidden&&!$('filmActions').hidden);
 open();
 assert.equal(note.value,fields.message);
 assert.equal(calls.length,0);
});

test('Anonymous submission sends only the message and fixed delivery fields, once',async()=>{
 const {$,calls,replies,open,note,email,submit,result}=form();
 open();
 note.value='  '+fields.message+'  ';
 email.value='autofilled@example.org';
 replies.push({success:true});
 const pending=submit();
 assert.ok($('postcardSend').disabled&&note.readOnly);
 await submit();
 await pending;
 assert.equal(calls.length,1);
 const [request]=calls;
 assert.equal(request.url,endpoint);
 assert.equal(request.method,'POST');
 assert.equal(request.credentials,'omit');
 assert.equal(request.referrerPolicy,'no-referrer');
 assert.equal(request.redirect,'error');
 assert.deepEqual(request.body,fields);
 assert.match(result.textContent,/accepted/);
 assert.equal(note.value,'');
 assert.ok(!$('postcardSend').disabled&&!note.readOnly);
});

test('A reply address is optional, checked when provided and excluded when anonymity is restored',async()=>{
 const {open,note,email,anonymous,calls,replies,submit}=form();
 open();
 note.value=fields.message;
 anonymous.checked=false;anonymous.change();
 assert.equal(email.disabled,false);
 email.value='bad';email.validity.valid=false;
 await submit();
 assert.ok(email.focused);
 assert.equal(calls.length,0);
 email.validity.valid=true;email.value='reply@example.org';
 anonymous.checked=true;anonymous.change();
 assert.equal(email.value,'');
 assert.equal(email.disabled,true);
 anonymous.checked=false;anonymous.change();
 await submit();
 assert.deepEqual(calls[0].body,fields);
 email.value='reply@example.org';
 replies.push({success:'true'});
 await submit();
 assert.deepEqual(calls[1].body,{...fields,email:'reply@example.org'});
 assert.ok(anonymous.checked&&email.disabled&&!email.value&&!note.value);
});

test('A missing message or a filled honeypot never posts; unconfirmed delivery keeps the draft',async()=>{
 const {$,open,submit,calls,replies,note,result}=form();
 open();
 note.value='   ';await submit();
 note.value='a'.repeat(4001);await submit();
 note.value=fields.message;
 $('postcardHoney').value='spam';await submit();
 assert.equal(calls.length,0);
 $('postcardHoney').value='';
 for(const reply of [null,{ok:false,success:true},{},{success:'false'},{success:1}]){
  replies.push(reply);
  await submit();
  assert.match(result.textContent,/No confirmation/);
  assert.equal(note.value,fields.message);
  assert.ok(!$('postcardSend').disabled&&!note.readOnly);
 }
 assert.equal(calls.length,5);
});
