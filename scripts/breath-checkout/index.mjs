// This code runs only on the Worker. The static site never sees the Stripe key.
const origin='https://sergey-ulyanov.pro';
const languages=new Set(['en','pl','lt','lv','et','ro','it','ru','tr','be','uk','es']);
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const api='https://api.stripe.com/v1/checkout/sessions';

function reply(status,body={}){
 return Response.json(body,{status,headers:{
  'Access-Control-Allow-Origin':origin,
  'Cache-Control':'no-store',
  'X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'no-referrer'
 }});
}

function checkoutData(cents,lang){
 const home=origin+'/first-light/?lang='+lang;
 return new URLSearchParams({
  mode:'subscription',
  'line_items[0][quantity]':'1',
  'line_items[0][price_data][currency]':'usd',
  'line_items[0][price_data][unit_amount]':cents,
  'line_items[0][price_data][recurring][interval]':'month',
  'line_items[0][price_data][product_data][name]':'A New Breath · Monthly support',
  'line_items[0][price_data][product_data][description]':'Optional monthly support for Sergey’s personal video message. A New Breath stays free for everyone.',
  'subscription_data[metadata][source]':'a-new-breath-video',
  success_url:home,
  cancel_url:home+'#support'
 });
}

async function checkout(request,env){
 const url=new URL(request.url);
 if(url.pathname!=='/checkout'||url.search)return reply(404);
 if(request.method!=='POST')return reply(405);
 if(request.headers.get('origin')!==origin)return reply(403);
 const type=request.headers.get('content-type')||'';
 if(type.split(';')[0].trim()!=='application/x-www-form-urlencoded')return reply(415);
 if(!request.body||Number(request.headers.get('content-length'))>150)return reply(413);
 const reader=request.body.getReader();
 const buffer=new Uint8Array(150);
 let size=0;
 for(;;){
  const {done,value}=await reader.read();
  if(done)break;
  if(size+value.byteLength>buffer.length){await reader.cancel();return reply(413)}
  buffer.set(value,size);
  size+=value.byteLength;
 }
 // Only three canonical, non-personal fields. No client-supplied product, URLs,
 // customer identity, discount, trial, quantity or billing interval.
 const fields=new URLSearchParams(new TextDecoder().decode(buffer.subarray(0,size)));
 const cents=fields.get('cents'),lang=fields.get('lang'),id=fields.get('id');
 if([...fields].length!==3||!languages.has(lang)||!uuid.test(id)||
    !/^[1-9]\d{1,7}$/.test(cents)||Number(cents)<50)return reply(400);
 const key=env.STRIPE_RESTRICTED_KEY;
 if(!/^rk_(test|live)_[a-zA-Z0-9]{12,}$/.test(key))return reply(503);
 const client=request.headers.get('CF-Connecting-IP');
 if(!client||!env.CHECKOUT_LIMIT)return reply(503);
 const {success}=await env.CHECKOUT_LIMIT.limit({key:'breath:'+client});
 if(!success)return reply(429);
 const response=await fetch(api,{
  // Workers at this compatibility date support manual, not error. Never
  // forward Authorization on a redirect; the non-2xx check rejects it below.
  method:'POST',redirect:'manual',signal:AbortSignal.timeout(10000),
  headers:{
   Authorization:'Bearer '+key,
   'Stripe-Version':'2025-06-30.basil',
   'Idempotency-Key':'breath-monthly-'+id,
   'Content-Type':'application/x-www-form-urlencoded'
  },
  body:checkoutData(cents,lang)
 });
 if(!response.ok)return reply(502);
 const session=await response.json();
 const live=key.startsWith('rk_live_');
 const prefix=live?'cs_live_':'cs_test_';
 if(session.livemode!==live||session.mode!=='subscription'||session.status!=='open'||
    session.currency!=='usd'||session.amount_subtotal!==Number(cents)||
    !session.id?.startsWith(prefix)||typeof session.url!=='string'||
    !session.url.startsWith('https://checkout.stripe.com/c/pay/'+session.id))return reply(502);
 return reply(200,{url:session.url});
}

export default {
 async fetch(request,env){
  try{return await checkout(request,env)}
  catch{return reply(502)}
 }
};
