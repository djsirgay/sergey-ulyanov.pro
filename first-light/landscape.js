// The detailed woodcut is painted only on resize. Weather uses a lighter layer.
let paintedBox;
function dawn(){
 const canvas=document.getElementById('scene');
 // Before the styles arrive the intrinsic 300 × 150 box is not the lake.
 // Changing its backing store then would also change its layout size.
 if(getComputedStyle(canvas).position==='static')return;
 const W=canvas.clientWidth,H=canvas.clientHeight;
 if(!W||!H)return;
 const mobile=matchMedia('(max-width:760px)').matches;
 const box=[W,H,devicePixelRatio,mobile].join(':');
 if(box===paintedBox)return;
 const c=canvas.getContext('2d'),d=Math.min(devicePixelRatio||1,2,2300/W);
 canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);
 c.scale(d,d);
 const X=W*(mobile ? .6 : .744), horizon=H*(mobile ? .355 : .622);
 const size=Math.min(W*(mobile ? .91 : .55),H*(mobile ? .54 : .96));
 const Y=horizon-.189*size;
 const pulse=document.getElementById('pulse');
 pulse.style.left=X+'px';pulse.style.top=Y+'px';pulse.style.width=size*.214+'px';
 let seed=734;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const tau=Math.PI*2;
 function grad(y,yy,stops){
  const g=c.createLinearGradient(0,y,0,yy);
  stops.forEach(([v,color])=>g.addColorStop(v,color));return g;
 }
 function disk(x,y,r,col){
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
 }
 function glow(x,y,r,rgb,a){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');disk(x,y,r,g);
 }
 function line(x,y,x2,y2,col,w=1){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
 }
 function poly(nodes,col){
  c.beginPath();nodes.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=col;c.fill();
 }
 function star(x,y,r){
  c.beginPath();c.moveTo(x,y-r);
  c.quadraticCurveTo(x+.06*r,y-.09*r,x+.68*r,y);
  c.quadraticCurveTo(x+.06*r,y+.09*r,x,y+r);
  c.quadraticCurveTo(x-.06*r,y+.09*r,x-.68*r,y);
  c.quadraticCurveTo(x-.06*r,y-.09*r,x,y-r);
  c.fillStyle='#ffe9ac';c.fill();
 }
 c.fillStyle=grad(0,horizon,[[0,'#06162c'],[.26,'#123453'],[.56,'#386780'],[.76,'#c5887d'],[1,'#ffd38a']]);
 c.fillRect(0,0,W,horizon+2);
 glow(X,Y+size*.13,size*.51,'255,163,91',.9);
 for(let i=0;i<W*horizon/900;i++){
  const x=W*rand(),y=rand()**1.45*horizon*.85;
  disk(x,y,rand()**3*1.18+.19,'rgba(255,239,201,'+(.12+rand()*.8)+')');
 }
 for(const [x,y,r] of [[-.3,-.25,7],[.21,-.27,5],[-.14,-.14,5],[.248,-.082,7],[-.23,.058,4],[0,-.31,14]]){
  star(X+x*size,Y+y*size,r*size/620)
 }
 const rad=size*.107;
 for(const factor of [1.22,1.76,2.86]){
  c.strokeStyle='#ffe7a37a';c.lineWidth=.7;
  c.beginPath();c.arc(X,Y,rad*factor,0,tau);c.stroke();
 }
 for(let i=0;i<96;i++){
  let a=tau*i/96,x=Math.cos(a),y=Math.sin(a),l=rad*(i%12===0?1.7:i%4===0?1.45:1.29);
  line(X+x*rad*1.22,Y+y*rad*1.22,X+x*l,Y+y*l,'#fff2af99',.7);
 }
 for(let a of [-.84,-2.42,-.25,3.38]){
  let x=X+Math.cos(a)*rad*2.86,y=Y+Math.sin(a)*rad*2.86;
  disk(x,y,rad*.034,'#ffe5a9');
 }
 glow(X,Y,rad*2,'255,207,116',.66);
 disk(X,Y,rad,grad(Y-rad,Y+rad,[[0,'#fffbd0'],[.58,'#ffdf86'],[1,'#ff9961']]));
 for(let i=0;i<70;i++){
  let x=X+(rand()-.5)*size,y=Y+rand()*rad*1.25;
  line(x,y,x+rand()*.13*size,y,'#ffebb044',rand()*2)
 }
 function pine(x,y,h,col){
  line(x,y,x,y-h,col,Math.max(.6,h*.018));
  const points=[[x,y-h]];
  for(let dir of [1,-1]){
   for(let j=1;j<=22;j++){
    let p=(dir===1?j:23-j)/23;
    let w=h*p*(.095+rand()*.13);
    if(dir===1)points.push([x+w*.43,y-h+p*h*.87-h*.05]);
    points.push([x+dir*w,y-h+p*h*.87]);
    if(dir===-1)points.push([x-w*.43,y-h+p*h*.87-h*.05]);
   }
  }
  poly(points,col)
 }
 function mountain(path,col,trees){
  let coords=[[0,horizon+1]],j=1;
  for(let x=0;x<=W+2;x+=2){
   let u=(x-X)/size;while(u>path[j][0]&&j<path.length-1)j++;
   const [l,m]=path[j-1],[r,n]=path[j];
   const height=m+(n-m)*(u-l)/(r-l);
   let y=horizon-size*(height+.003*Math.sin(u*160)+.002*Math.sin(u*377)+rand()*.006);
   coords.push([x,y]);if(trees)pine(x,y+3,size*trees*(.18+rand()*.85),col)
  }
  coords.push([W+2,horizon+1]);poly(coords,col)
 }
 mountain([[-8,.25],[-.57,.15],[-.46,.205],[-.36,.14],[-.22,.2],[-.06,.106],[.04,.13],[.16,.222],[.19,.205],[.3,.263],[.46,.2],[8,.18]],'#aa6561');
 mountain([[-8,.21],[-.38,.208],[-.34,.174],[-.23,.165],[-.11,.1],[0,.087],[.23,.18],[.36,.139],[.52,.24],[8,.2]],'#654864');
 mountain([[-8,.23],[-.6,.22],[-.22,.112],[-.115,.086],[.066,.038],[.27,.116],[.44,.182],[8,.18]],'#34445c',.025);
 mountain([[-8,.16],[-.6,.12],[-.22,.053],[-.03,.014],[.12,.01],[.26,.052],[.47,.148],[8,.18]],'#142f46',.039);
 c.fillStyle=grad(horizon,H,[[0,'#db9180'],[.18,'#376379'],[.58,'#12344c'],[1,'#051326']]);
 c.fillRect(0,horizon,W,H-horizon);
 for(let i=0;i<2400;i++){
  let t=rand()**2,y=horizon+t*(H-horizon),x=rand()*W;
  line(x,y,x+size*(.005+rand()*.06),y,rand()<.5?'#ffd9b62e':'#05263844',.35+rand()*1.4);
 }
 for(let i=0;i<390;i++){
  const t=rand()**2,y=horizon+t*size*.34;
  const x=X+(rand()+rand()-1)*size*(.072+t*.14);
  c.globalAlpha=.92*(1-t);
  line(x,y,x+rand()*size*.03,y,'#ffe6a4',.3+rand()*1.65)
 }
 c.globalAlpha=1;
 const shore=horizon+.125*size;
 for(let i=0;i<90;i++){
  const x=X+size*(.198+rand()*.63);
  pine(x,shore+1,size*(.05+rand()*.18)*Math.min(1,(x-X)/size*3),'#0b2736');
 }
 const house=X+.203*size,base=shore-.024*size,R=size*.054;
 // Share the painted coordinates, including the phone's actual canvas height.
 const wrap=document.querySelector('.wrap');
 if(wrap){
  wrap.style.setProperty('--lake',size+'px');
  wrap.style.setProperty('--dome-x',house+'px');
  wrap.style.setProperty('--shore',base+'px');
 }
 glow(house,base,R*2,'255,168,60',.29);
 c.save();c.beginPath();c.rect(house-R,base-R,2*R,R+1);c.clip();
 disk(house,base,R,grad(base-R,base,[[0,'#ffeaab'],[1,'#f08a41']]));
 c.restore();
 c.save();c.beginPath();c.arc(house,base,R,0,tau);c.clip();
 for(let j=0;j<4;j++){
  for(let k=-3;k<3;k++){
   let x=house+(k+(j%2)*.5)*R*.65,y=base-j*R*.47;
   for(let z of [-1,1])line(x,y,x+R*.325*z,y-R*.47,'#5e3a31',1.3);
   line(x,y,x+R*.65,y,'#5e3a31',1.4)
  }
 }
 c.restore();
 poly([[house-R*.2,base],[house-R*.2,base-R*.45],[house+R*.15,base-R*.45],[house+R*.15,base]],'#593533');
 poly([[X+.025*size,shore],[house-R*1.9,base],[house+R*2,base-3],[W,base-size*.02],[W,shore+8]],'#081e2d');
 for(let i=0;i<4;i++)pine(house+R*(1.3+i*.42),base+2,size*(.12+rand()*.18),'#061c2b');
 pine(house-1.58*R,base+4,size*.134,'#0a2030');
 for(let j=0;j<65;j++){
  let y=shore+rand()*.125*size,x=house+R*(rand()-.5);
  line(x,y,x+rand()*R*.32,y,'#ffc28166',1)
 }
 for(const dir of [-1,1]){
  const edge=dir>0?W:0;
  const y=H*.94;
  poly([[edge,H],[edge,y-size*.1],[edge-dir*size*.32,H]],'#071827');
  for(let i=0;i<52;i++){
   const t=rand(),x=edge-dir*t*size*.29;
   pine(x,H+4,size*((dir===1 ? .53 : .39)*(1-t)+.04)*(.25+rand()*.77),'#071827');
  }
 }
 // Grain binds the warm colors and silhouettes like ink on paper.
 const texture=document.createElement('canvas');
 texture.width=texture.height=168;
 const g=texture.getContext('2d'),pixels=g.createImageData(168,168);
 for(let i=0;i<pixels.data.length;i+=4){
  const v=rand()<.5?255:0;
  pixels.data.set([v,v,v,rand()*21],i)
 }
 g.putImageData(pixels,0,0);c.fillStyle=c.createPattern(texture,'repeat');c.fillRect(0,0,W,H);
 weather({W,H,X,Y,horizon,rad,size,mobile,rand});
 paintedBox=box;
}

const weather=(()=>{
 const layer=document.createElement('canvas'),ctx=layer.getContext('2d');
 layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:var(--scene-pin,fixed);inset:0;width:100%;height:var(--scene-height,100%);pointer-events:none;z-index:-2';
 document.getElementById('scene').after(layer);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // Keep a single clock across resizes; hidden tabs and reduced motion pause it.
 let frame,timer,paint,delay,previous,elapsed=0;
 let meteor,nextStar=1+Math.random();
 function tick(now){
  if(previous!==undefined)elapsed+=(now-previous)/1000;
  previous=now;
  paint(elapsed);
  timer=setTimeout(()=>{frame=requestAnimationFrame(tick)},delay);
 }
 function sync(){
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  previous=undefined;
  if(document.hidden||!paint)return;
  if(reduced.matches)paint(0);
  else frame=requestAnimationFrame(tick);
 }
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 return ({W,H,X,Y,horizon,rad,size,mobile,rand})=>{
  delay=mobile?50:32;
  const scale=Math.min(devicePixelRatio||1,1.5,1600/W,1400/H);
  layer.width=Math.round(W*scale);layer.height=Math.round(H*scale);
  ctx.scale(scale,scale);
  const moon=document.createElement('canvas');
  moon.width=moon.height=256;
  const m=moon.getContext('2d'),halo=m.createRadialGradient(128,128,22,128,128,128);
  halo.addColorStop(0,'#fffbd6');halo.addColorStop(.5,'#ffda8f99');halo.addColorStop(1,'#ffba6900');
  m.fillStyle=halo;m.fillRect(0,0,256,256);
  // Stretch a soft brush into overlapping, feathered strands of high cloud.
  const brush=document.createElement('canvas');
  brush.width=brush.height=96;
  const b=brush.getContext('2d'),mist=b.createRadialGradient(48,48,0,48,48,48);
  mist.addColorStop(0,'#ffe4d2');mist.addColorStop(1,'#ffe4d200');
  b.fillStyle=mist;b.fillRect(0,0,96,96);
  const clouds=Array.from({length:7},(_,i)=>({
   x:i/7,y:horizon*(.19+.42*rand()),speed:2+3*rand(),
   strands:Array.from({length:6},()=>[rand()*.16,rand()*.018,.14+rand()*.34,.012+rand()*.032])
  }));
  const waves=Array.from({length:mobile?110:195},(_,i)=>{
   const depth=rand()**1.4,offset=rand()+rand()-1;
   const glint=i%3!==0;
   const x=X+size*(glint?offset*(.075+.16*depth):rand()*.44-.31);
   return {depth,x,glint,phase:rand()*Math.PI*2,speed:1.1+rand()*1.4,width:.012+.04*rand()};
  });
  const flakes=Array.from({length:Math.min(mobile?90:165,Math.ceil(W*H/4800))},()=>({
   x:rand()*W,y:rand()*H,r:.7+rand()**2*1.76,phase:rand()*Math.PI*2
  }));
  // Coordinates are fractions of the sky so an in-flight star survives resize.
  function shootingStar(t){
   if(t<nextStar)return;
   if(!meteor)meteor={
    x:.55+Math.random()*.12,y:.08+Math.random()*.11,
    dx:.12+Math.random()*.08,dy:.13+Math.random()*.1,
    duration:1.05+Math.random()*.55
   };
   const p=(t-nextStar)/meteor.duration;
   if(p>=1){
    meteor=null;nextStar=t+8+Math.random()*19;
    return;
   }
   const dx=-W*meteor.dx,dy=horizon*meteor.dy;
   const x=W*meteor.x+p*dx,y=horizon*(meteor.y+(mobile ? .14 : 0))+p*dy;
   const trail=Math.min(.48,p);
   ctx.globalAlpha=Math.sin(p*Math.PI);
   ctx.drawImage(brush,x-11,y-11,22,22);
   ctx.fillStyle='#fffde2';
   ctx.beginPath();ctx.arc(x,y,mobile?1.45:1.9,0,Math.PI*2);ctx.fill();
   const tail=ctx.createLinearGradient(x,y,x-dx*trail,y-dy*trail);
   tail.addColorStop(0,'#fff9da');tail.addColorStop(1,'#ffe4bc00');
   ctx.strokeStyle=tail;ctx.lineWidth=mobile?1.3:1.8;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-dx*trail,y-dy*trail);ctx.stroke();
  }
  // Draw the sails once. Reuse thin, mirrored strips for the broken reflection.
  const boat=document.createElement('canvas');
  boat.width=boat.height=128;
  const ink=boat.getContext('2d');
  ink.scale(2,2);
  ink.fillStyle='#392e35';ink.fillRect(32,3,1.6,54);
  ink.fillStyle='#e89a59';
  ink.beginPath();ink.moveTo(32,3);ink.lineTo(19,6);ink.lineTo(32,8);ink.fill();
  const sail=ink.createLinearGradient(7,0,32,0);
  sail.addColorStop(0,'#ffe2ac');sail.addColorStop(.65,'#fffef2');sail.addColorStop(1,'#ffedc9');
  ink.fillStyle=sail;
  ink.beginPath();ink.moveTo(30,7);ink.quadraticCurveTo(13,29,8,50);
  ink.quadraticCurveTo(19,47,30,50);ink.fill();
  ink.fillStyle='#fffff4';
  ink.beginPath();ink.moveTo(35,15);ink.lineTo(55,49);
  ink.quadraticCurveTo(44,46,35,50);ink.fill();
  ink.fillStyle='#122839';
  ink.beginPath();ink.moveTo(3,54);ink.quadraticCurveTo(34,57,62,52);
  ink.lineTo(52,62);ink.lineTo(12,62);ink.fill();
  ink.strokeStyle='#f6bc74';ink.lineWidth=1.5;ink.stroke();
  function sailboat(t){
   const side=size*(mobile ? .085 : .078);
   const x=X+size*((mobile ? -.23 : -.132)+(mobile ? .094 : .052)*Math.sin(.068*t));
   const y=horizon+size*(mobile ? .055 : .15)+side*.02*Math.sin(1.6*t);
   ctx.save();ctx.translate(x,y);
   ctx.fillStyle='#fff1c5';
   for(let i=0;i<9;i++){
    const age=(i/9+t*.19)%1;
    ctx.globalAlpha=.52*(1-age);
    ctx.fillRect(-side*(.37+age*1.5),side*age*.12,side*(.14+.23*age),1);
   }
   ctx.save();ctx.scale(1,-1);
   for(let i=0;i<10;i++){
    const shift=.065*side*Math.sin(2.1*t+i*1.7);
    ctx.globalAlpha=.36-i*.028;
    ctx.drawImage(boat,0,116-12*i,128,9,shift-side/2,-side*.057*(i+1),side,side*.04);
   }
   ctx.restore();
   ctx.globalAlpha=1;ctx.rotate(.035*Math.sin(1.12*t));
   ctx.drawImage(boat,-side/2,-side,side,side);
   ctx.restore();
  }
  paint=t=>{
   ctx.clearRect(0,0,W,H);
   for(const cloud of clouds){
    const span=W+size*.65,x=(span*cloud.x+t*cloud.speed)%span-size*.65;
    ctx.globalAlpha=.09;
    for(const [dx,dy,w,h] of cloud.strands)
     ctx.drawImage(brush,x+dx*size,cloud.y+dy*size,w*size,h*size);
   }
   shootingStar(t);
   const light=.5+.5*Math.sin(.59*t),radius=rad*(1.67+.55*light);
   ctx.globalAlpha=.1+.39*light;
   ctx.drawImage(moon,X-radius,Y-radius,2*radius,2*radius);
   // Moving flecks in the vertical reflection, clear of the cabin and shore.
   for(const {depth,x:origin,glint,phase,speed,width} of waves){
    const a=phase+t*speed,crest=.5+.5*Math.sin(a);
    const y=horizon+size*(.007+.32*depth+.005*Math.cos(a));
    const x=origin+size*.019*Math.sin(a*.55);
    const w=size*width*(.23+crest);
    if(y<horizon+.125*size+9&&x+w/2>X+.022*size)continue;
    ctx.fillStyle=glint?'#ffefae':'#c7e6ff';
    ctx.globalAlpha=(glint ? .65+.35*light : .42)*crest*(1-.78*depth);
    ctx.fillRect(x-w/2,y,w,1+crest*1.55);
   }
   sailboat(t);
   ctx.fillStyle='#fffaf0';
   for(const {x,y,r,phase} of flakes){
    const drift=20*Math.sin(t*.46+phase)+t*(3+r);
    const px=(x+drift+20)%(W+40)-20,py=(y+t*(8+r*9))%(H+10)-5;
    ctx.globalAlpha=(.57+.16*Math.sin(t*.8+phase))*Math.min(1,r);
    ctx.beginPath();ctx.arc(px,py,r,0,2*Math.PI);ctx.fill();
   }
  };
  sync();
 };
})();
// An installed app can settle on its real viewport without a window resize.
// Observe the same box that positions the dome, the guide and the weather.
if(typeof ResizeObserver!=='undefined'){
 new ResizeObserver(dawn).observe(document.getElementById('scene'));
}
window.addEventListener('pageshow',event=>{
 if(event.persisted)paintedBox=undefined;
 dawn();
});
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(dawn,110)});
dawn();
