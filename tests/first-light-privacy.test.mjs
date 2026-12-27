import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=file=>readFileSync(new URL('../first-light/'+file,import.meta.url),'utf8');
const location=new URL('https://example.org/first-light/?secret=secret#cancel=private');
function session(choice,paper=false){
 const log=[],frames=[];
 const element=tag=>({tag,children:[],append(...newChildren){
  this.children.push(...newChildren);
  for(const el of newChildren)if(el.tag==='iframe')frames.push(el);
 },remove(){this.removed=true},addEventListener(type,fn){this[type]=fn},
 contentWindow:{postMessage(data,origin){assert.equal(origin,location.origin);log.push(data)}}});
 const body=element('body'),start=element('button'),window=element('window');
 const document={...element('document'),body,documentElement:{lang:'lv'},
  createElement:element,getElementById:id=>id==='start'||id==='download'&&paper?start:null,querySelector:()=>null};
 const storage={getItem:k=>choice,setItem(k,v){assert.equal(k,'sergey-portfolio-analytics-consent');choice=v}};
 runInNewContext(read('privacy.js'),{document,window,location,localStorage:storage,
  MutationObserver:class{observe(){}disconnect(){}}});
 return {log,frames,window,start,body,choice:()=>choice};
}

test('A New Breath: no analytics before consent, decline persists and revocation stops tracking',()=>{
 for(const choice of [undefined,'declined']){
  const s=session(choice);
  s.start.click();
  assert.equal(s.frames.length,0);
  if(!choice){s.body.children[0].children[1].click();assert.equal(s.choice(),'declined')}
  assert.equal(s.frames.length,0);
 }
 const s=session();
 s.body.children[0].children[2].click();
 assert.equal(s.choice(),'accepted');
 assert.equal(s.frames[0].referrerPolicy,'no-referrer');
 s.frames[0].load();
 s.start.click({target:{value:'private'}});
 assert.equal(JSON.stringify(s.log),JSON.stringify(['page_view','meditation_start'].map(name=>({name,language:'lv',page:'lake'}))));
 s.window.storage({key:'sergey-portfolio-analytics-consent',newValue:'declined'});
 s.start.click();
 assert.equal(s.frames[0].removed,true);
 assert.equal(s.log.length,2);
 const p=session('accepted',true);
 assert.equal(p.frames[0].src,'../metrics.html');
 p.frames[0].load();p.start.click();
 assert.equal(p.log[1].name,'yearcompass_download');
});

test('A New Breath: GA receives only known page paths, languages and public events',()=>{
 const frame=read('metrics.html').split('<script>')[1].split('</script>')[0];
 let handler,src;
 const ctx={location,parent:{},document:{createElement:()=>({}),head:{append(s){src=s.src}}},
  addEventListener(name,fn){handler=fn}};
 ctx.window=ctx;
 runInNewContext(frame,ctx);
 const msg={source:ctx.parent,origin:location.origin,data:{name:'page_view',language:'ro',page:'lake',message:'secret'}};
 for(const args of [{source:{}},{origin:'https://other.org'},{data:{...msg.data,name:'form_submit'}},{data:{...msg.data,language:'private'}}])handler({...msg,...args});
 assert.equal(src,undefined);
 handler(msg);
 assert.ok(src.endsWith(read('../site.js').match(/GA4_ID='([^']+)'/)[1]));
 assert.ok(!ctx.dataLayer[1][2].send_page_view);
 assert.equal(ctx.dataLayer[2][2].page_location,'https://sergey-ulyanov.pro/first-light/');
 assert.doesNotMatch(JSON.stringify(ctx.dataLayer),/secret|private/);
});
