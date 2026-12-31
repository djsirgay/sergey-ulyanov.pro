import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('first-light/index.html'),script=read('first-light/contact.js');
const endpoint=read('site.js').match(/fetch\('(https:\/\/formsubmit\.co\/ajax\/\w+)'/)[1];
const fields={message:'Hello from the lake',email:'reply@example.org',Updates:'No',_subject:'A New Breath | Postcard',_template:'table',
 _url:'https://sergey-ulyanov.pro/first-light/',_captcha:'false'};

// The isolated context has a recording stub, never access to the real delivery service.
const worker='https://www.nostalgairecordz.com/api/breath/checkout';
function form(endpointURL=worker){
 const calls=[],replies=[],events={},routes=[],window={addEventListener(k,f){events[k]=f}},elements={};
 for(const [,tag,id] of html.matchAll(/(<[^>]+ id="([^"]+)"[^>]*>)/g)){
  elements[id]={
   value:'',textContent:'',validity:{valid:true},maxLength:Number(tag.match(/maxlength="(\d+)"/)?.[1]),
   hidden:tag.includes(' hidden'),checked:tag.includes(' checked'),disabled:tag.includes(' disabled'),
   addEventListener(type,fn){const prior=this[type];this[type]=e=>{prior?.(e);return fn(e)}},
   focus(){this.focused=true},scrollIntoView(){},
   setAttribute(name,value){this[name]=value},replaceChildren(){this.cleared=true}
  };
 }
 const $=id=>elements[id],card=$('postcard'),note=$('postcardMessage');
 const anonymous=$('postcardAnonymous'),email=$('postcardEmail'),result=$('postcardResult');
 const writer=$('postcardName'),updates=$('postcardUpdates');
 card.reset=()=>{writer.value=note.value=email.value='';anonymous.checked=updates.checked=false};
 $('film').open=true;
 $('message').value='Private future letter';
 $('address').value='owner@example.org';
 $('monthlyForm').dataset={checkout:endpointURL};
 $('monthlyForm').reset=()=>{$('monthlyAmount').value=''};
 const location=new URL(fields._url+'?secret=private#cancel=secret');
 location.assign=url=>routes.push(url);
 runInNewContext([script,read('first-light/support-copy.js'),read('first-light/support.js')].join('\n'),{
  window,document:{getElementById:$},location,URL,URLSearchParams,crypto:globalThis.crypto,
  AbortController,FormData,setTimeout,clearTimeout,
  fetch:async (url,init)=>{
   calls.push({url,...init,body:Object.fromEntries(init.body)});
   const reply=replies.shift();
   if(!reply)throw Error('Offline');
   return {ok:reply.ok!==false,json:async()=>reply};
  }
 });
 const submit=()=>card.submit({preventDefault(){}});
 const paint=lang=>{window.BreathContact.paint(lang);window.BreathSupport.paint(lang)};
 paint('en');
 return {$,calls,replies,events,routes,card,note,email,writer,updates,anonymous,result,paint,submit,open:()=>$('writeMe').click()};
}

test('Gratitude is opt-in, under the film only, with no suggested amount in any locale',()=>{
 const {$,paint,calls}=form();
 assert.match(html,/<a id="giveOnce" href="https:\/\/buy\.stripe\.com\/[a-zA-Z0-9]+" target="_blank" rel="noopener noreferrer"/);
 assert.ok($('support').hidden&&$('monthlyForm').hidden);
 for(const [,lang] of html.matchAll(/data-lang="(\w+)"/g)){
  paint(lang);
  for(const id of ['thanksLabel','thanksText','giveOnce','giveMonthly','monthlySummary','monthlyBack','amountLabel','walletNote','monthlySubmit']){
   assert.ok($(id).textContent?.trim(),lang+' '+id);
   assert.doesNotMatch($(id).textContent,/\d|☕|\btea\b|ча[её]м/iu);
  }
  assert.match($('walletNote').textContent,/Apple Pay/);
  assert.doesNotMatch($('monthlySummary').textContent,/FormSubmit/);
  assert.match($('monthlySummary').textContent,/Stripe/);
  assert.ok($('monthlyCancel').textContent);
 }
 $('thanksToggle').click();
 assert.ok(!$('support').hidden&&$('monthlyForm').hidden);
 $('giveMonthly').click();
 assert.ok(!$('monthlyForm').hidden&&!$('monthlyAmount').value);
 $('monthlyBack').click();
 assert.ok($('monthlyForm').hidden);
 assert.equal(calls.length,0);
});

test('Monthly support only opens for the label checkout and never asks for an email',()=>{
 assert.ok(html.includes('data-checkout="'+worker+'"'));
 assert.match(html,/id="monthlyCancel"[^>]+mailto:careteam@nostalgairecordz\.com/);
 const markup=html.match(/<form id="monthlyForm"[\s\S]*?<\/form>/)[0];
 assert.doesNotMatch(markup,/email|_honey|type="hidden"/i);
 assert.equal(markup.match(/<input /g).length,1);
 for(const endpoint of ['','https://other.test/checkout',worker+'.other.test',worker+'?price=500','https://a-new-breath-checkout.sample.workers.dev/checkout']){
  const {$,calls}=form(endpoint);
  $('thanksToggle').click();
  assert.equal($('giveMonthly').hidden,true);
  assert.equal($('giveOnce').hidden,false);
  $('giveMonthly').click();
  assert.ok($('monthlyForm').hidden&&!calls.length);
 }
});

test('Monthly checkout: only exact USD cents, UI language and a retry-safe ID go to the Worker',async()=>{
 const {$,paint,calls,replies,routes}=form();
 paint('ru');
 const submit=()=>$('monthlyForm').submit({preventDefault(){}});
 const amount=$('monthlyAmount');
 $('thanksToggle').click();$('giveMonthly').click();
 for(const bad of ['','0,00','-1','1.234','1e4','1,2,3','USD','0.49','1000000','99,999.99']){
  amount.value=bad;await submit();
  assert.ok($('monthlyResult').textContent);
 }
 assert.equal(calls.length,0);
 amount.value='12,5';
 const url='https://checkout.stripe.com/c/pay/cs_live_example#info';
 replies.push(null,{url});
 await submit();
 assert.equal(amount.value,'12,5');
 assert.ok($('monthlyResult').textContent);
 const pending=submit();await submit();await pending;
 assert.equal(calls.length,2);
 const req=calls[1];
 assert.equal(req.url,worker);
 assert.equal(req.referrerPolicy,'no-referrer');
 assert.equal(req.credentials,'omit');
 assert.equal(req.redirect,'error');
 assert.deepEqual(req.body,calls[0].body);
 assert.match(req.body.id,/^[a-f0-9-]{36}$/);
 assert.deepEqual(req.body,{lang:'ru',cents:'1250',id:req.body.id});
 assert.deepEqual(routes,[url]);
});

test('A live Stripe-hosted URL can use an opaque path instead of a session ID',async()=>{
 const {$,replies,routes}=form();
 $('thanksToggle').click();$('giveMonthly').click();
 $('monthlyAmount').value='2.50';
 const url='https://checkout.stripe.com/c/opaque_reference';
 replies.push({url});
 await $('monthlyForm').submit({preventDefault(){}});
 assert.deepEqual(routes,[url]);
});

test('Monthly checkout rejects wrong hosts, test URLs and stale replies after closing',async()=>{
 const {$,calls,replies,routes}=form();
 const submit=()=>$('monthlyForm').submit({preventDefault(){}});
 $('thanksToggle').click();$('giveMonthly').click();
 const amount=$('monthlyAmount');
 for(const url of ['https://checkout.stripe.com.attacker.test/c/pay/cs_live_1','https://checkout.stripe.com/c/pay/cs_test_1','https://user@checkout.stripe.com/c/pay/cs_live_1']){
  amount.value='.50';replies.push({url});await submit();
  assert.equal(calls.at(-1).body.cents,'50');
  assert.ok(!$('monthlySubmit').disabled);
 }
 amount.value='999999.99';
 replies.push({url:'https://checkout.stripe.com/c/pay/cs_live_example'});
 const pending=submit();
 $('monthlyBack').click();
 await pending;
 assert.notEqual(calls[0].body.id,calls.at(-1).body.id);
 assert.equal(calls.at(-1).body.cents,'99999999');
 assert.deepEqual(routes,[]);
});

test('The video reply opens on demand, stops playback and changes language without losing the draft',()=>{
 assert.match(html,/contact\.css\?v=[a-z0-9]+/);
 assert.match(html,/contact\.js\?v=[a-z0-9]+[\s\S]*src="gift\.js/);
 const {$,open,note,anonymous,email,card,paint,calls}=form();
 assert.ok(card.hidden&&!anonymous.checked&&!email.disabled);
 assert.ok($('postcardName').required&&!$('postcardUpdates').checked);
 assert.match(html,/<input id="postcardEmail"[^>]* required/);
 open();
 assert.ok($('player').cleared&&$('player').hidden&&$('filmActions').hidden);
 assert.ok(!card.hidden&&note.focused&&!$('postcardReply').hidden&&!$('postcardByline').hidden);
 note.value=fields.message;
 const labels=['postcardPrompt','postcardChoice','postcardNameLabel','postcardReplyLabel','postcardSend','postcardPrivacy','postcardUpdatesLabel'];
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

test('Without a signature the name is omitted, even when autofilled, but the email is always sent once',async()=>{
 const {$,calls,replies,open,note,email,writer,anonymous,submit,result}=form();
 open();
 note.value='  '+fields.message+'  ';
 writer.value='Do not send';
 anonymous.checked=true;anonymous.change();
 assert.ok($('postcardByline').hidden&&writer.disabled&&!writer.required);
 assert.equal(writer.value,'');
 assert.match($('postcardPrivacy').textContent,/email address to Sergey even without your name/);
 writer.value='Accidental autofill';
 await submit();
 assert.ok(!calls.length&&email.focused);
 email.value=fields.email;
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
 assert.ok(!anonymous.checked&&writer.required&&!writer.disabled);
 assert.ok(!$('postcardSend').disabled&&!note.readOnly);
});

test('A signed letter requires a non-blank name and valid email; it never opts the visitor in by default',async()=>{
 const {open,note,email,writer,anonymous,calls,replies,submit}=form();
 open();
 note.value=fields.message;
 writer.value='   ';
 await submit();
 assert.ok(writer.focused&&!calls.length);
 writer.value='  Mira  ';
 await submit();
 assert.ok(!calls.length&&email.focused);
 email.value='bad';email.validity.valid=false;
 await submit();
 assert.ok(email.focused);
 assert.equal(calls.length,0);
 email.validity.valid=true;email.value=fields.email;
 replies.push({success:'true'});
 await submit();
 assert.deepEqual(calls[0].body,{...fields,name:'Mira'});
 assert.ok(!anonymous.checked&&!email.disabled&&!email.value&&!writer.value&&!note.value);
});

test('Only affirmative consent marks a postcard for news, and changing the address resets that choice',async()=>{
 const {$,open,note,email,writer,updates,replies,calls,submit,paint}=form();
 open();paint('ru');
 writer.value='Мира';note.value=fields.message;
 email.value='different@example.org';updates.checked=true;
 email.value=fields.email;email.input();
 assert.equal(updates.checked,false);
 updates.checked=true;
 replies.push({success:true});
 await submit();
 assert.deepEqual(calls[0].body,{...fields,name:'Мира',Updates:'Yes',Consent:$('postcardUpdatesLabel').textContent,
  _subject:'A New Breath | Postcard | News signup'});
 assert.ok(!updates.checked);
});

test('A missing message or a filled honeypot never posts; unconfirmed delivery keeps the draft',async()=>{
 const {$,open,submit,calls,replies,note,result,email,writer}=form();
 open();
 writer.value='Mira';email.value=fields.email;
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
