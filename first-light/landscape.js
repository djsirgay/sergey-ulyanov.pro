// The detailed woodcut is painted only on resize. Weather uses a lighter layer.
function dawn(){
 const canvas=document.getElementById('scene'), c=canvas.getContext('2d');
 const W=innerWidth,H=innerHeight, d=Math.min(devicePixelRatio||1,2,2300/W);
 canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);
 c.scale(d,d);
 const mobile=W<=760, X=W*(mobile ? .6 : .744), horizon=H*(mobile ? .355 : .622);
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
}

const weather=(()=>{
 const layer=document.createElement('canvas'),ctx=layer.getContext('2d');
 layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:-2';
 document.getElementById('scene').after(layer);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame,timer,paint,delay;
 function tick(now){
  paint(now/1000);
  timer=setTimeout(()=>{frame=requestAnimationFrame(tick)},delay);
 }
 function sync(){
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  layer.hidden=reduced.matches;
  if(!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);
 }
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 return ({W,H,X,Y,horizon,rad,size,mobile,rand})=>{
  delay=mobile?50:32;
  const scale=Math.min(devicePixelRatio||1,1.5,1600/W,1400/H);
  layer.width=Math.round(W*scale);layer.height=Math.round(H*scale);
  ctx.scale(scale,scale);
  const halo=ctx.createRadialGradient(X,Y,rad*.32,X,Y,rad*1.85);
  halo.addColorStop(0,'#fffbd6');halo.addColorStop(.5,'#ffda8f99');halo.addColorStop(1,'#ffba6900');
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
  const waves=Array.from({length:mobile?72:138},()=>{
   const depth=rand()**1.6,offset=rand()+rand()-1;
   return {depth,offset,phase:rand()*Math.PI*2,speed:.8+rand(),width:.009+.032*rand()};
  });
  const flakes=Array.from({length:Math.min(110,Math.ceil(W*H/9400))},()=>({
   x:rand()*W,y:rand()*H,r:.58+rand()**2*1.46,phase:rand()*Math.PI*2
  }));
  paint=t=>{
   ctx.clearRect(0,0,W,H);
   for(const cloud of clouds){
    const span=W+size*.65,x=(span*cloud.x+t*cloud.speed)%span-size*.65;
    ctx.globalAlpha=.09;
    for(const [dx,dy,w,h] of cloud.strands)
     ctx.drawImage(brush,x+dx*size,cloud.y+dy*size,w*size,h*size);
   }
   ctx.globalAlpha=.18+.12*Math.sin(.43*t);
   ctx.fillStyle=halo;
   ctx.fillRect(X-2*rad,Y-2*rad,4*rad,4*rad);
   // Moving flecks in the vertical reflection, clear of the cabin and shore.
   ctx.fillStyle='#fff3bc';
   for(const {depth,offset,phase,speed,width} of waves){
    const a=phase+t*speed,light=.5+.5*Math.sin(a);
    const y=horizon+size*(.005+.32*depth+.003*Math.cos(a));
    const x=X+size*(offset*(.05+.14*depth)+.013*Math.sin(a*.55));
    const w=size*width*(.22+light);
    if(y<horizon+.125*size+9&&x+w/2>X+.022*size)continue;
    ctx.globalAlpha=.76*light*(1-depth)*(1-Math.abs(offset));
    ctx.fillRect(x-w/2,y,w,1+light);
   }
   ctx.fillStyle='#fffaf0';
   for(const {x,y,r,phase} of flakes){
    const drift=14*Math.sin(t*.32+phase)+t*3;
    const px=(x+drift+20)%(W+40)-20,py=(y+t*(5+r*6))%(H+10)-5;
    ctx.globalAlpha=(.34+.12*Math.sin(t*.65+phase))*Math.min(1,r);
    ctx.beginPath();ctx.arc(px,py,r,0,2*Math.PI);ctx.fill();
   }
  };
  sync();
 };
})();
dawn();
let resizeTimer;
window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(dawn,110)});
