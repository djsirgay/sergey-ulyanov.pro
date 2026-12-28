import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import worker from '../scripts/breath-checkout/index.mjs';

const lake='https://sergey-ulyanov.pro';
const url='https://a-new-breath-checkout.sample.workers.dev/checkout';
const fields={cents:'1234',lang:'pl',id:randomUUID()};
const key='rk_test_'+randomUUID().replaceAll('-','');
const session={
 id:'cs_test_fake',url:'https://checkout.stripe.com/c/pay/cs_test_fake#go',
 mode:'subscription',status:'open',livemode:false,currency:'usd',amount_subtotal:1234
};
function setup(t){
 const calls=[],replies=[];
 const env={STRIPE_RESTRICTED_KEY:key,CHECKOUT_LIMIT:{async limit(){return {success:true}}}};
 // No request ever leaves this test process.
 t.mock.method(globalThis,'fetch',async (target,options)=>{
  calls.push({target,options});
  const response=replies.shift();
  if(response===null)throw Error('timeout');
  if(response instanceof Response)return response;
  return Response.json(response??session);
 });
 const post=(body=fields,origin=lake)=>worker.fetch(new Request(url,{
  method:'POST',headers:{origin,'CF-Connecting-IP':'192.0.2.7'},body:new URLSearchParams(body)
 }),env);
 return {post,calls,replies,env};
}

test('Monthly Worker creates a hosted Stripe subscription checkout, not a charge, for the exact entered amount',async t=>{
 const {post,calls}=setup(t);
 const response=await post();
 assert.equal(response.status,200);
 assert.equal(response.headers.get('access-control-allow-origin'),lake);
 assert.equal(response.headers.get('cache-control'),'no-store');
 assert.deepEqual(await response.json(),{url:session.url});
 assert.equal(calls.length,1);
 const {target,options}=calls[0];
 assert.equal(target,'https://api.stripe.com/v1/checkout/sessions');
 assert.equal(options.method,'POST');
 assert.equal(options.redirect,'manual');
 assert.equal(options.headers.Authorization,'Bearer '+key);
 assert.equal(options.headers['Idempotency-Key'],'breath-monthly-'+fields.id);
 const params=options.body;
 assert.equal(params.get('mode'),'subscription');
 assert.equal(params.get('line_items[0][quantity]'),'1');
 assert.equal(params.get('line_items[0][price_data][recurring][interval]'),'month');
 assert.equal(params.get('line_items[0][price_data][unit_amount]'),'1234');
 assert.equal(params.get('line_items[0][price_data][currency]'),'usd');
 assert.equal(params.get('success_url'),lake+'/first-light/?lang=pl');
 assert.equal(params.get('cancel_url'),lake+'/first-light/?lang=pl#support');
 assert.doesNotMatch(params.toString(),/customer|email|payment_method_types|trial|discount/i);
});

test('Monthly Worker rejects forged fields, out-of-range amounts, unexpected origins and a missing or full key',async t=>{
 const {post,env,calls}=setup(t);
 for(const cents of ['','0','49','100000000','0100','-300','1.5','5e2','+100','NaN']){
  assert.equal((await post({...fields,cents})).status,400);
 }
 for(const extra of [{email:'example'},{id:'1'},{lang:'xx'},{success_url:'https://example.org'},{currency:'eur'}]){
  assert.equal((await post({...fields,...extra})).status,400);
 }
 assert.equal((await post(new URLSearchParams(fields)+'&cents=555')).status,400);
 assert.equal((await post({...fields,id:'a'.repeat(200)})).status,413);
 assert.equal((await post(fields,lake+'.example.org')).status,403);
 assert.equal((await worker.fetch(new Request(url),env)).status,405);
 env.STRIPE_RESTRICTED_KEY='';
 assert.equal((await post()).status,503);
 env.STRIPE_RESTRICTED_KEY='sk_test_'+randomUUID();
 assert.equal((await post()).status,503);
 env.STRIPE_RESTRICTED_KEY=key;
 env.CHECKOUT_LIMIT.limit=async()=>({success:false});
 assert.equal((await post()).status,429);
 assert.equal(calls.length,0);
});

test('Monthly Worker fails closed without exposing Stripe responses or private details',async t=>{
 const {post,replies}=setup(t);
 for(const bad of [null,Response.redirect('https://example.org/',307),{error:key},{...session,currency:'eur'},{...session,amount_subtotal:1235},
  {...session,mode:'payment'},{...session,status:'complete'},{...session,livemode:true},
  {...session,url:'https://checkout.stripe.com.example.org/c/pay/cs_test_fake'}]){
  replies.push(bad);
  const response=await post();
  assert.equal(response.status,502);
  assert.deepEqual(await response.json(),{});
 }
});
