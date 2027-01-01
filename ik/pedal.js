/* KILAR 01 / SIGNAL — a silent, hand-built hardware study. Three r160. */
window.makePedal = function makePedal(canvas) {
  'use strict';
  const T = window.THREE;
  if (!T || !canvas) return null;
  const options = {alpha:true, antialias:true, powerPreference:'low-power'};
  const gl = canvas.getContext('webgl2',options) || canvas.getContext('webgl',options);
  if (!gl) return null;
  const renderer = new T.WebGLRenderer({...options, context:gl, canvas});
  renderer.setClearColor(0xffffff,0);
  renderer.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-3,3,3,-3,.1,30);
  camera.position.z=12;
  const box = new T.Group(); scene.add(box);
  const pi=Math.PI, tau=2*pi, ink='#161719', blue='#204aff', paper='#f9f8f4';
  let seed = 7212;
  function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
  const resources=new Set();
  function save(t){ resources.add(t);return t }
  function paint(w,h,draw) {
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    draw(c.getContext('2d'),w,h);
    return c;
  }
  function texture(w,h,draw) {
    const tex=save(new T.CanvasTexture(paint(w,h,draw)));
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    return tex;
  }
  function fillDisc(g,x,y,r,color){
    g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
  }
  function line(g,x,y,u,v,color,width=2){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=width;g.strokeStyle=color;g.stroke()
  }
  function label(g,str,x,y,size,weight=700,mono=true,color=ink) {
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;
    g.font=weight+' '+size+'px '+(mono?'"Courier New", monospace':'"Helvetica Neue", Arial, sans-serif');
    g.fillText(str,x,y)
  }
  function hatch(g,w,h,count){
    g.save();
    g.lineCap='round';
    for(let j=0;j<count;j++){
      const x=random()*w,y=random()*h,L=1+random()*3;
      line(g,x,y,x+L*.6,y-L,'rgba(23,24,26,'+(.02+random()*.15)+')',.5+random()*1.3)
    }
    for(let j=0;j<150;j++){
      const x=random()*w,y=random()*h,L=random()*23;
      line(g,x,y,x+L*.5,y-L,'#14141a18',.7)
    }
    g.restore();
  }
  function shadow(g,x,y,r){
    const shade=g.createRadialGradient(x,y,r*.54,x,y,r*1.47);
    shade.addColorStop(0,'#111217ae');shade.addColorStop(.45,'#15161a4b');shade.addColorStop(1,'#15161a00');
    fillDisc(g,x,y,r*1.47,shade)
  }
  // Print plate is drawn at 300 px per model unit, local origin at the upper left.
  const W=3,H=4.8,D=1.14, faceZ=D/2+.076;
  const lid=texture(900,1440,(g,w,h)=>{
    g.fillStyle=paper;g.fillRect(0,0,w,h);
    hatch(g,w,h,23500);
    const edge=g.createLinearGradient(0,0,w,h);
    edge.addColorStop(0,'#ffffff42');edge.addColorStop(.74,'#e7e4da0d');edge.addColorStop(1,'#b8b8b350');
    g.fillStyle=edge;g.fillRect(0,0,w,h);
    for(const x of [224,676]){
      const y=271;
      shadow(g,x+14,y+31,151);
      for(let j=0;j<=30;j++){
        const a=(.71+j*1.58/30)*pi,major=j%5===0;
        const ux=Math.cos(a),uy=Math.sin(a),r=major?193:180;
        line(g,x+ux*161,y+uy*161,x+ux*r,y+uy*r,ink,major?6:3);
      }
      label(g,x<450?'D R I V E':'L E V E L',x,470,29);
    }
    line(g,59,532,841,532,ink,3);
    line(g,60,542,840,542,ink,1);
    g.save();
    g.translate(450,672);g.transform(1,0,-.15,1.38,0,0);
    g.scale(.97,1);label(g,'KILAR',0,1,165,1000,false);
    g.restore();
    label(g,'0 1   /   S I G N A L',450,819,29,700,true,blue);
    for(let i=0;i<2;i++){
      const x=i?768:132;
      label(g,i?'IN':'OUT',x,983,30);
      line(g,x-49,1016,x+46,1016,ink,4);
      line(g,x-49,1016,x-33,1004,ink,4);line(g,x-49,1016,x-33,1028,ink,4)
    }
    shadow(g,466,1134,149);
    g.fillStyle=blue;g.fillRect(0,1320,w,124);
    for(let j=0;j<3;j++){
      g.fillStyle=paper;g.beginPath();g.moveTo(66+j*36,1399);g.lineTo(90+j*36,1346);g.lineTo(111+j*36,1346);g.lineTo(87+j*36,1399);g.closePath();g.fill()
    }
    label(g,'9V   ·   DC',741,1374,26,700,true,paper)
  });
  const back=texture(600,960,(g,w,h)=>{
    g.fillStyle='#dddcd4';g.fillRect(0,0,w,h);hatch(g,w,h,16000);
    g.fillStyle=ink;g.fillRect(86,346,428,274);
    label(g,'KILAR',300,413,63,950,false,paper);
    label(g,'01 / SIGNAL',300,479,26,700,true,paper);line(g,129,520,471,520,paper,1);
    label(g,'DC 9V    •    MONO',300,563,22,700,true,paper);
    label(g,'Nº 0001',300,699,26);
    for(let i=0;i<80;i++)line(g,146+4*i,742,146+4*i,790,ink,1+random()*3)
  });
  const wall=texture(512,256,(g,w,h)=>{
    g.fillStyle='#e1e0da';g.fillRect(0,0,w,h);hatch(g,w,h,4900);
    for(let i=-140;i<525;i+=5){
      const l=38+random()*34;line(g,i,0,i+l,l*1.15,'#17171a48',.95);
      const q=17+random()*18;line(g,i,h,i-q,h-q*1.1,'#19191b40',.8)
    }
  });
  wall.wrapS=T.RepeatWrapping;wall.repeat.x=1.8;
  // Six hand-painted cards in a small reflection cube give the metal clean studio highlights.
  const studio=save(new T.CubeTexture(Array.from({length:6},(_,i)=>paint(192,192,(g,w,h)=>{
    const grad=g.createLinearGradient(0,0,0,h);
    for(const [t,c] of [[0,'#fff'],[.28,'#bcbdbf'],[.38,'#282a2e'],[.48,'#161719'],[.49,'#fbfbfa'],[.72,'#b5b7ba'],[1,'#454853']])grad.addColorStop(t,c);
    g.fillStyle=grad;g.fillRect(0,0,w,h);
    g.fillStyle=i===3?'#17181c':'#fff';g.fillRect(19,2,23,165);g.fillRect(125,0,4,192);
    g.fillStyle='#17181be8';g.fillRect(102,0,16,192);g.fillRect(172,55,20,115);
  }))));
  studio.colorSpace=T.SRGBColorSpace;studio.needsUpdate=true;
  const basic=(arg)=>save(new T.MeshBasicMaterial(typeof arg==='object'?arg:{color:arg}));
  const dark=basic(ink),cobalt=basic(blue),black=basic('#070809'),white=basic('#fbfafa');
  const chrome=save(new T.MeshPhongMaterial({color:0xdadbe0,envMap:studio,combine:T.MixOperation,reflectivity:.86,specular:0xfefefe,shininess:52}));
  const enamel=save(new T.MeshLambertMaterial({color:0xffffff,map:wall}));
  const edgeMat=save(new T.LineBasicMaterial({color:0x141416,transparent:true,opacity:.89}));
  scene.add(new T.HemisphereLight(0xfffdf8,0xc4c5ce,1.42));
  const key=new T.DirectionalLight(0xfffdfa,1.75);key.position.set(-4,7,6);scene.add(key);
  const fill=new T.DirectionalLight(0xe7edff,.65);fill.position.set(4,-1,1);scene.add(fill);
  const put=(parent,geom,mat,x=0,y=0,z=0)=>{
    const m=new T.Mesh(save(geom),mat);m.position.set(x,y,z);parent.add(m);return m
  };
  function outline(mesh,threshold=35){
    const edges=save(new T.EdgesGeometry(mesh.geometry,threshold));
    mesh.add(new T.LineSegments(edges,edgeMat));return mesh;
  }
  function pad(w,h,r){
    const p=new T.Shape(),x=w/2,y=h/2;
    p.moveTo(x-r,y);p.lineTo(-x+r,y);p.quadraticCurveTo(-x,y,-x,y-r);
    p.lineTo(-x,-y+r);p.quadraticCurveTo(-x,-y,-x+r,-y);p.lineTo(x-r,-y);
    p.quadraticCurveTo(x,-y,x,-y+r);p.lineTo(x,y-r);p.quadraticCurveTo(x,y,x-r,y);
    return p;
  }
  function face(w,h,r,z,mat,reverse=false){
    const geo=new T.ShapeGeometry(pad(w,h,r),10),a=geo.attributes.position,b=geo.attributes.uv;
    for(let i=0;i<b.count;i++)b.setXY(i,.5+a.getX(i)/w,.5+a.getY(i)/h);
    const m=put(box,geo,mat,0,0,z);if(reverse)m.rotation.y=pi;return m;
  }
  function hull(w,h,r,depth,z,b,mat){
    const geo=new T.ExtrudeGeometry(pad(w,h,r),{depth,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:9,steps:1});
    return outline(put(box,geo,mat,0,0,z),26)
  }
  hull(W,H,.195,D,-D/2,.075,enamel);
  face(W,H,.195,faceZ,basic({map:lid}));
  hull(W+.11,H+.11,.24,.064,-D/2-.145,.013,dark);
  hull(W+.055,H+.055,.215,.155,-D/2-.277,.04,enamel);
  face(W+.05,H+.05,.215,-D/2-.318,basic({map:back}),true);
  const cylinder=(parent,x,y,z,r,depth,mat,segments=48)=>{
    const m=put(parent,new T.CylinderGeometry(r,r,depth,segments),mat,x,y,z);
    m.rotation.x=pi/2;return m
  };
  const rim=(parent,x,y,z,r,width,mat=dark)=>put(parent,new T.TorusGeometry(r,width,6,52),mat,x,y,z);
  function knob(x,a){
    const y=(720-271)/300;
    const base=new T.Group();base.position.set(x,y,faceZ);box.add(base);
    cylinder(base,0,0,.037,.47,.074,black);
    cylinder(base,0,0,.084,.448,.059,chrome);
    cylinder(base,0,0,.244,.418,.274,dark);
    const n=52, ring=new T.CylinderGeometry(.437,.437,.285,n*2,1,true);
    const pos=ring.attributes.position;
    for(let i=1;i<pos.count;i++)if((i%(n*2+1))%2)pos.setXYZ(i,pos.getX(i)*.918,pos.getY(i),pos.getZ(i)*.918);
    ring.computeVertexNormals();
    const ridges=ring.toNonIndexed();ring.dispose();ridges.computeVertexNormals();
    const edge=put(base,ridges,chrome,0,0,.253);edge.rotation.x=pi/2;
    rim(base,0,0,.391,.427,.012);
    cylinder(base,0,0,.409,.415,.039,chrome);
    const top=texture(320,320,(g,w,h)=>{
      const grad=g.createConicGradient?g.createConicGradient(a+pi*.8,160,160):g.createLinearGradient(0,0,w,h);
      for(const [t,c] of [[0,'#c7c7c7'],[.1,'#fff'],[.27,'#8f9294'],[.47,'#e0e1dd'],[.58,'#ffffff'],[.77,'#b4b6b9'],[1,'#c7c7c7']])grad.addColorStop(t,c);
      g.fillStyle=grad;g.fillRect(0,0,w,h);
      for(let i=11;i<160;i+=4){g.beginPath();g.arc(160,160,i,0,tau);g.strokeStyle='#16171932';g.lineWidth=.9;g.stroke()}
      line(g,160+Math.sin(a)*75,160-Math.cos(a)*75,160+Math.sin(a)*160,160-Math.cos(a)*160,ink,19)
    });
    put(base,new T.CircleGeometry(.401,64),basic({map:top}),0,0,.431);
    rim(base,0,0,.431,.398,.009);
  }
  knob(-.753,-.78);knob(.753,1.09);
  // Latching switch with a spring-loaded plunger and a locking hex nut.
  const sy=-1.305;
  cylinder(box,0,sy,faceZ+.013,.485,.024,dark);
  cylinder(box,0,sy,faceZ+.045,.463,.043,chrome);
  rim(box,0,sy,faceZ+.064,.417,.008);
  outline(cylinder(box,0,sy,faceZ+.128,.385,.13,chrome,6));
  cylinder(box,0,sy,faceZ+.194,.277,.021,dark);
  cylinder(box,0,sy,faceZ+.253,.195,.15,chrome);
  const plunger=new T.Group();box.add(plunger);plunger.position.set(0,sy,faceZ+.332);
  cylinder(plunger,0,0,0,.267,.117,chrome);
  rim(plunger,0,0,.056,.263,.009);rim(plunger,0,0,.06,.212,.007);
  rim(plunger,0,0,.058,.244,.007,white);
  const lightY=-.575;
  cylinder(box,0,lightY,faceZ+.026,.116,.052,black);
  rim(box,0,lightY,faceZ+.054,.093,.013,chrome);
  const led=put(box,new T.SphereGeometry(.079,20,10),cobalt,0,lightY,faceZ+.048);
  const glint=put(box,new T.SphereGeometry(.017,8,6),white,-.024,lightY+.02,faceZ+.119);
  const halo=put(box,new T.PlaneGeometry(.58,.58),basic({transparent:true,depthWrite:false,map:texture(128,128,(g,w,h)=>{
    const grad=g.createRadialGradient(64,64,18,64,64,63);
    grad.addColorStop(0,'#204aff77');grad.addColorStop(1,'#204aff00');g.fillStyle=grad;g.fillRect(0,0,w,h)
  })}),0,lightY,faceZ+.137);
  for(const side of [-1,1]){
    const jack=new T.Group();jack.position.set(side*1.575,-.91,-.1);jack.rotation.y=side*pi/2;box.add(jack);
    cylinder(jack,0,0,.022,.347,.042,dark);outline(cylinder(jack,0,0,.089,.319,.095,chrome,6));
    cylinder(jack,0,0,.169,.23,.089,chrome);rim(jack,0,0,.202,.209,.024,chrome);
    cylinder(jack,0,0,.217,.157,.008,black);rim(jack,0,0,.218,.145,.007,enamel);
    for(const y of [-2.06,2.06]){
      const x=side*1.16;
      cylinder(box,x,y,-.927,.245,.081,dark);cylinder(box,x,y,-.973,.184,.034,chrome);
      put(box,new T.BoxGeometry(.21,.034,.01),dark,x,y,-.991).rotation.z=.36*side;
      put(box,new T.BoxGeometry(.034,.21,.01),dark,x,y,-.991).rotation.z=.36*side;
    }
  }
  const dc=new T.Group();dc.rotation.x=-pi/2;dc.position.set(0,2.46,-.127);box.add(dc);
  cylinder(dc,0,0,.026,.24,.059,dark);rim(dc,0,0,.068,.183,.025,chrome);
  cylinder(dc,0,0,.066,.155,.01,black);cylinder(dc,0,0,.086,.044,.05,chrome);
  const footShadow=put(scene,new T.PlaneGeometry(5.5,.72),basic({transparent:true,depthWrite:false,map:texture(256,256,(g,w,h)=>{
    const grad=g.createRadialGradient(128,128,0,128,128,128);
    grad.addColorStop(0,'#17171750');grad.addColorStop(.48,'#1b1b211e');grad.addColorStop(1,'#16171900');
    g.fillStyle=grad;g.fillRect(0,0,w,h)
  })}),.055,-2.855,-4);

  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let active=false,disposed=false,frame=0,last=0,drag=null,pressed=0,on=true;
  const rest={yaw:-.48,pitch:-.38};
  let yaw=rest.yaw,pitch=rest.pitch,toY=yaw,toX=pitch,automatic=!reduced.matches,spin=0;
  const ac=new AbortController();
  const bind=(node,ev,fn,options)=>node.addEventListener(ev,fn,{...options,signal:ac.signal});
  const rig=canvas.closest('.instrument')||canvas.parentElement;
  const plus=rig?.querySelector('[data-model-zoom="in"]'),minus=rig?.querySelector('[data-model-zoom="out"]');
  const value=rig?.querySelector('[data-model-value]'),oldTouch=canvas.style.touchAction;
  canvas.style.touchAction='none';
  let zoom=1,second=null,travel=0;
  function syncZoom(){
    const text=Math.round((automatic?camera.zoom:zoom)*100)+'%';
    if(value&&value.textContent!==text)value.textContent=text;
    if(plus&&plus.disabled!==(zoom>=2.4))plus.disabled=zoom>=2.4;
    if(minus&&minus.disabled!==(zoom<=.6))minus.disabled=zoom<=.6;
  }
  syncZoom();
  const auto=rig?.querySelector('[data-model-auto]');
  function syncAuto(){
    if(!auto)return;
    auto.setAttribute('aria-pressed',String(automatic));
    auto.title=automatic?auto.dataset.pause:auto.dataset.play;
    auto.setAttribute('aria-label',auto.title)
  }
  function manual(){
    if(!automatic)return;
    automatic=false;toY=yaw;toX=pitch;zoom=camera.zoom;
    syncAuto();syncZoom()
  }
  syncAuto();
  if(auto)bind(auto,'click',()=>{
    if(automatic){manual();return}
    if(drag)return;
    automatic=true;toY=yaw;toX=pitch;spin=0;last=0;syncAuto();queue()
  });
  bind(reduced,'change',()=>{if(reduced.matches)manual();queue()});
  function setZoom(next){
    manual();
    zoom=Math.max(.6,Math.min(2.4,next));syncZoom();
    spin=0;queue()
  }
  function stepZoom(by){manual();setZoom((Math.round(100*zoom)+by)/100)}
  if(plus)bind(plus,'click',()=>stepZoom(20));
  if(minus)bind(minus,'click',()=>stepZoom(-20));
  bind(canvas,'wheel',e=>{
    if(!(e.ctrlKey||e.metaKey))return;
    e.preventDefault();
    const delta=Math.max(-150,Math.min(150,e.deltaY*(e.deltaMode?16:1)));
    manual();setZoom(zoom*Math.exp(-delta*.003))
  },{passive:false});
  function pinch(e){
    const point=e.pointerId===drag.id?drag:e.pointerId===second.id?second:null;
    if(!point)return;
    const gap=()=>Math.max(8,Math.hypot(drag.x-second.x,drag.y-second.y));
    const before=gap();
    point.x=e.clientX;point.y=e.clientY;point.t=e.timeStamp;
    setZoom(zoom*gap()/before)
  }
  function size(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const aspect=w/h, halfH=Math.max(3.22,2.42/aspect),halfW=halfH*aspect;
    camera.left=-halfW;camera.right=halfW;camera.top=halfH;camera.bottom=-halfH;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2.25,Math.sqrt(1650000/(w*h))));
    renderer.setSize(w,h,false);queue();
  }
  function queue(){
    if(!disposed&&active&&!document.hidden&&!frame)frame=requestAnimationFrame(render)
  }
  function render(time){
    frame=0;if(disposed||!active||document.hidden)return;
    if(last&&time-last<25&&!drag&&camera.zoom===zoom){queue();return}
    const dt=last?Math.min((time-last)*.001,.05):.016;
    last=time;
    if(automatic){
      toY+=dt*.41*(1-.54*Math.cos(toY));
      travel+=dt;
      const move=travel*1.035;
      toX=rest.pitch+.066*Math.sin(move*.65);
      zoom=.916+.143*Math.sin(move-.58);
    }
    if(!drag&&Math.abs(spin)>.0003){toY+=spin*dt;spin*=Math.exp(-7*dt)}
    const amt=reduced.matches&&!automatic?1:1-Math.exp(-(drag?29:14)*dt);
    yaw+=(toY-yaw)*amt;pitch+=(toX-pitch)*amt;
    if(camera.zoom!==zoom){
      const delta=zoom-camera.zoom;
      const easing=automatic?Math.min(1-Math.exp(-7*dt),2*dt/Math.abs(delta)):1-Math.exp(-17*dt);
      camera.zoom=(reduced.matches&&!automatic)||second||Math.abs(delta)<.0005?zoom:camera.zoom+delta*easing;
      camera.updateProjectionMatrix()
    }
    if(automatic)syncZoom();
    box.rotation.set(pitch,yaw,-.085,'ZXY');
    box.position.y=.095;
    footShadow.scale.x=.57+.43*Math.abs(Math.cos(yaw));
    pressed=Math.max(0,pressed-dt);
    plunger.position.z=faceZ+.332-(reduced.matches?0:.083*Math.sin(pi*pressed/.24));
    renderer.render(scene,camera);
    if(camera.zoom!==zoom||automatic||Math.abs(toY-yaw)+Math.abs(toX-pitch)>.00015||Math.abs(spin)>.0003||pressed>0)queue();
  }
  function toggle(){
    manual();on=!on;led.material=on?cobalt:dark;halo.visible=on;glint.visible=on;pressed=.24;queue();return on
  }
  function reset(){
    manual();toY=rest.yaw+Math.round((yaw-rest.yaw)/tau)*tau;toX=rest.pitch;
    setZoom(1)
  }
  function down(e){
    if(second||e.button!==0)return;
    const point={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,moved:false};
    canvas.setPointerCapture?.(e.pointerId);
    if(drag){
      second=point;drag.moved=second.moved=true;spin=0;return
    }
    drag=point;canvas.style.cursor='grabbing';manual();spin=0
  }
  function move(e){
    if(second)return pinch(e);
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    const w=Math.max(190,canvas.clientWidth);
    if(Math.hypot(dx,dy)>4)drag.moved=true;
    if(!drag.moved)return;
    toY+=dx*5/w;toX=Math.min(1.35,Math.max(-1.35,toX+dy*4/w));
    spin=reduced.matches?0:Math.max(-5,Math.min(5,dx*2400/w/Math.max(e.timeStamp-drag.t,8)));
    Object.assign(drag,{x:e.clientX,y:e.clientY,t:e.timeStamp});queue()
  }
  function end(e){
    if(!drag)return;
    if(second){
      if(e.pointerId===drag.id)drag=second;
      else if(e.pointerId!==second.id)return;
      second=null;spin=0;queue();return
    }
    if(e.pointerId!==drag.id)return;
    const tap=!drag.moved&&e.type==='pointerup';
    if(e.timeStamp-drag.t>90)spin=0;
    drag=null;canvas.style.cursor='grab';if(tap)toggle();queue()
  }
  function keydown(e){
    if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&['+','=','-','_'].includes(e.key)){
      e.preventDefault();stepZoom(e.key==='-'||e.key==='_'?-20:20);return
    }
    if(e.key==='Home'){reset();e.preventDefault();return}
    if(e.key===' '||e.key==='Enter'){toggle();e.preventDefault();return}
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();manual();spin=0;
    toY+=e.key==='ArrowLeft'?-.23:e.key==='ArrowRight'?.23:0;
    toX=Math.min(1.35,Math.max(-1.35,toX+(e.key==='ArrowUp'?-.15:e.key==='ArrowDown'?.15:0)));queue()
  }
  const oldCursor=canvas.style.cursor;
  canvas.style.cursor='grab';
  const hooks={pointerdown:down,pointermove:move,pointerup:end,pointercancel:end,lostpointercapture:end,keydown};
  for(const k in hooks)bind(canvas,k,hooks[k]);
  const obs=new ResizeObserver(size);obs.observe(canvas);size();
  bind(document,'visibilitychange',()=>{last=0;queue()});
  return {
    toggle,reset,
    setActive(flag){
      active=!!flag;last=0;
      if(active){queue()}else{cancelAnimationFrame(frame);frame=0}
    },
    dispose(){
      if(disposed)return;disposed=true;cancelAnimationFrame(frame);obs.disconnect();
      ac.abort();canvas.style.touchAction=oldTouch;
      canvas.style.cursor=oldCursor;
      resources.forEach(x=>x.dispose());resources.clear();renderer.dispose()
    }
  };
};
