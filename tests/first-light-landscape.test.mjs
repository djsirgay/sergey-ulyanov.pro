import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source=readFileSync(new URL('../first-light/landscape.js',import.meta.url),'utf8');

test('Lake follows late phone layout, rotation and restoration without stretching either layer',()=>{
 const noop=()=>{};
 const ctx=new Proxy({
  createLinearGradient:()=>({addColorStop:noop}),
  createRadialGradient:()=>({addColorStop:noop}),
  createImageData:()=>({data:[]})
 },{get:(ctx,key)=>ctx[key]??noop});
 const canvas=()=>({width:300,height:150,style:{},getContext:()=>ctx,setAttribute:noop});
 const events={},vars={},pulse={style:{}};
 let position='static',observeSize,weather,paints=0;
 const scene={...canvas(),clientWidth:300,clientHeight:150,after(layer){weather=layer}};
 const document={
  getElementById:id=>id==='scene'?scene:pulse,
  createElement:canvas,addEventListener:noop,
  querySelector:()=>({style:{setProperty:(k,v)=>{vars[k]=parseFloat(v)}}})
 };
 const api={
  document,window:{addEventListener:(type,fn)=>{events[type]=fn}},
  getComputedStyle:()=>({position}),devicePixelRatio:3,
  matchMedia:q=>({matches:q.includes('max-width')&&scene.clientWidth<=760,addEventListener:noop}),
  ResizeObserver:class{constructor(fn){observeSize=fn}observe(el){assert.equal(el,scene)}},
  requestAnimationFrame:()=>++paints,cancelAnimationFrame:noop,clearTimeout:noop
 };
 runInNewContext(source,api);
 observeSize();
 assert.equal(paints,0,'ignore unstyled intrinsic size');
 position='absolute';
 function layout(w,h){
  scene.clientWidth=w;scene.clientHeight=h;
  observeSize(); // No window.resize: CSS and standalone viewport settle independently.
 }
 layout(430,873);
 assert.deepEqual([scene.width,scene.height,weather.width,weather.height],[860,1746,645,1310]);
 const size=430*.91;
 assert.equal(vars['--dome-x'],430*.6+size*.203);
 assert.ok(Math.abs(vars['--shore']-(873*.355+size*.101))<.01);
 assert.equal(parseFloat(pulse.style.width),size*.214);
 layout(430,873);
 layout(0,0);
 assert.equal(paints,1,'no redundant draws or zero-sized backing stores');
 layout(873,430);
 assert.deepEqual([scene.width,scene.height],[1746,860]);
 assert.equal(parseFloat(pulse.style.left),873*.744);
 events.pageshow({persisted:true});
 assert.equal(paints,3,'restore a suspended page even at the same size');
});
