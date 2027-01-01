(()=>{
'use strict';
// Seven-string stage guitar. Dimensions in cm, from bridge (x=0) to nut (x=68.58).
function guitar(T,group,kit){
 const pi=Math.PI, V=(x,y,z)=>new T.Vector3(x,y,z);
 const finish=(color,specular,shininess)=>new T.MeshPhongMaterial({color,specular,shininess});
 const ivory=finish(0xf3f2e9,0x626f7a,36), binding=finish(0xb1bed0,0x8a909c,60);
 const black=finish(0x10151b,0x424b58,38), carbon=finish(0x2c3440,0x506073,65);
 const ebony=finish(0x211c21,0x201e20,25), neck=finish(0x856149,0x504443,35);
 const alloy=finish(0x99a8be,0xf4fbff,64), chrome=finish(0xe3eaf1,0xffffff,90);
 const guide=new T.MeshBasicMaterial({color:0x44c9d6}), track=new T.MeshBasicMaterial({color:0x156272});
 const shaft=new T.Matrix4().makeRotationZ(46*pi/180);
 const bins=new Map();
 // Bake the assembly into one static surface per finish, including all the small hardware.
 function add(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const mat=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'ZXY')).setPosition(x,y,z);
  g.applyMatrix4(mat.premultiply(shaft));
  if(!bins.has(m))bins.set(m,{p:[],n:[],i:[]});
  const b=bins.get(m),off=b.p.length/3,{position,normal}=g.attributes;
  for(const v of position.array)b.p.push(v);
  for(const v of normal.array)b.n.push(v);
  if(g.index){for(const k of g.index.array)b.i.push(k+off)}
  else for(let k=0;k<position.count;k++)b.i.push(k+off);
  g.dispose();
 }
 function rect(m,x,y,z,w,h,d,angle=0){add(new T.BoxGeometry(w,h,d),m,x,y,z,0,0,angle)}
 function disc(m,x,y,z,r,h,n=18){add(new T.CylinderGeometry(r,r,h,n),m,x,y,z,pi/2)}
 function rod(m,a,b,r,segments=8){
  const v=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize());
  const geo=new T.CylinderGeometry(r,r,v.length(),segments).applyQuaternion(q);
  const c=a.clone().lerp(b,.5);add(geo,m,c.x,c.y,c.z)
 }
 function plate(path,m,z,height,r=.08){
  add(new T.ExtrudeGeometry(path,{depth:height,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:4,curveSegments:12}),m,0,0,z)
 }
 function screw(x,y,z,back=1){
  disc(alloy,x,y,z,.151,.064,10);rect(black,x,y,z+back*.034,.205,.045,.012,.52)
 }
 // The upper horn sweeps beyond the neck joint. Keep a deeper, shorter treble cutaway.
 const outline=new T.Shape();
 outline.moveTo(-12.8,0);
 for(const c of [[-12.8,9.3,-8,15.3,.15,15.3],[5.85,15.3,8.7,11.65,14.55,11.65],
  [19.5,11.65,26.4,16.95,32.15,10.24],[32.58,9.75,32.2,9.44,31.7,9.59],
  [25.5,11.18,19,9.35,19,4.2],[19,3.1,20,2.8,20,2.4],[20,1,18,-1,18,-2.5],
  [18,-3.45,16.4,-3.9,16.4,-6.3],[16.4,-10.55,22.05,-12.06,25.44,-9.54],
  [25.96,-9.16,26.27,-9.63,25.91,-10.07],[20.5,-16.96,15.84,-10.55,9.9,-10.55],
  [6.16,-10.55,4.09,-15.15,-1.85,-15.15],[-8.38,-15.15,-12.8,-8.65,-12.8,0]])outline.bezierCurveTo(...c);
 plate(outline,ivory,-1.48,2.35,.8);
 // A thin contrasting perimeter and shallow facet around the pearl top.
 const top=outline.getPoints(11).map(p=>V(p.x,p.y,1.669));
 top.pop();add(new T.TubeGeometry(new T.CatmullRomCurve3(top,true),174,.051,5,true),binding);
 const scale=68.58, fret=i=>scale*2**(-i/12), width=x=>3.48-.018*(x-fret(24));
 const start=fret(24)-.48;
 function taper(m,z,h,pad){
  const p=new T.Shape(),a=width(start)+pad,b=width(scale)+pad;
  p.moveTo(start,a);p.lineTo(scale,b);p.lineTo(scale,-b);p.lineTo(start,-a);p.closePath();
  plate(p,m,z,h,.038)
 }
 // Rounded maple neck with a graphite centre stripe and heel. Ebony, nickel and pearl above.
 const neckGeo=new T.CylinderGeometry(width(scale),width(start),scale-start,32);
 neckGeo.rotateZ(-pi/2);neckGeo.scale(1,1,.59);
 add(neckGeo,neck,(scale+start)*.5,0,.39);
 rod(ebony,V(start,0,.39-.59*width(start)),V(scale,0,.39-.59*width(scale)),.13);
 taper(binding,1.65,.17,0);taper(ebony,1.82,.62,-.055);
 for(let i=1;i<=24;i++){
  const x=fret(i),w=width(x)-.13;
  rod(alloy,V(x,-w,2.47),V(x,w,2.47),.109,10);
  if(![3,5,7,9,12,15,17,19,21,24].includes(i))continue;
  const cx=(fret(i-1)+x)*.5;
  const octave=i%12===0;
  for(const y of (octave?[-1.48,1.48]:[0])){
   rect(octave?guide:ivory,cx,y,2.487,.51,octave?1.42:1.12,.027,-.42);
   if(octave)rect(ivory,cx+.42,y+.08,2.487,.098,1.12,.029,-.42);
  }
  rod(ivory,V(cx,w,2.14),V(cx,w+.139,2.14),.142);
 }
 rect(black,scale,0,2.52,.44,5.06,.55);
 const head=new T.Shape();
 head.moveTo(scale,2.56);head.bezierCurveTo(72.7,2.76,72.35,5.26,74.35,4.94);
 head.lineTo(86.9,2.36);head.bezierCurveTo(86.8,.6,85.4,-.25,82.8,-1.34);
 head.lineTo(74.21,-4.87);head.bezierCurveTo(72.22,-5.51,72.5,-2.83,scale,-2.56);head.closePath();
 plate(head,ivory,-1.08,2.11,.24);
 rect(black,71.05,0,1.31,3.82,.94,.089);
 screw(69.65,0,1.38);screw(72.4,0,1.38);
 for(let j=0;j<3;j++)rect(j===2?guide:black,76.5+j*.9,.05,1.308,.38,1.75,.084,-.49);
 const pickups=[3.6,13.25];
 for(const x of pickups){
  rect(carbon,x,0,1.8,4.33,9.1,.34);
  rect(black,x,0,2.07,4,8.25,.6);
  rect(ebony,x,0,2.387,.13,8,.038);
  for(const side of [-1,1]){
   screw(x,4.33*side,2);
   rect(track,x+side*1.78,0,2.387,.108,7.34,.046);
  }
 }
 rect(black,-.86,0,1.872,3.14,8.15,.48);
 for(const side of [-1,1])screw(-1.33,side*3.83,2.13);
 const paths=[];
 for(let j=0;j<7;j++){
  const y=3-j,side=y>=0?1:-1,i=side>0?j:6-j;
  const x=73.9+i*2.76,post=side*(3.41-i*(side>0?.504:1.048));
  const edge=post+side*1.77;
  // Four bass-side and three treble-side locking tuners.
  disc(black,x,post,-1.55,.901,.88,16);
  disc(carbon,x,post,-2.03,.72,.19,12);
  rod(alloy,V(x,post,-1.56),V(x,edge+side*.49,-1.56),.216);
  add(new T.SphereGeometry(1,12,9).scale(1.06,.44,.69),alloy,x,edge+side*.69,-1.56);
  rect(black,x,edge+side*.70,-.899,.75,.117,.061);
  disc(carbon,x,post,1.37,.78,.21,6);
  disc(black,x,post,1.57,.59,.36);
  disc(alloy,x,post,1.95,.335,.63);
  disc(carbon,x,post,2.33,.26,.15);
  const y0=y*1.024,y1=y*.688;
  const saddle=.24-j*.05;
  rect(carbon,saddle-.89,y0,2.192,2.19,.889,.3);
  rect(alloy,saddle-.12,y0,2.45,.63,.813,.52);
  disc(black,saddle-1.45,y0,2.391,.258,.13,12);
  for(const xc of pickups)for(const dx of [-.94,.94])disc(alloy,xc+dx,y0*(1-xc*.0048),2.413,.188,.093,10);
  disc(black,-1.2,y0,-2.31,.345,.126);disc(alloy,-1.2,y0,-2.395,.21,.072);
  const r=.077-j*.0055;
  const a=V(saddle,y0,2.793),b=V(scale,y1,2.793);
  rod(alloy,V(saddle-1.45,y0,2.44),a,r);
  const end=a.clone().lerp(b,(start-saddle)/(scale-saddle));
  rod(alloy,a,end,r);rod(chrome,end,b,r);
  rod(alloy,b,V(x,post,2.1),r);
  paths.push([a,b]);
 }
 // Volume, tone and blade switch. The cyan markers are the only colour on the ivory top.
 for(const [x,y,t] of [[-.65,-10,.36],[5.37,-6.67,1.44]]){
  disc(binding,x,y,1.711,1.59,.12,28);disc(black,x,y,2.306,1.375,1.27,32);
  disc(carbon,x,y,2.979,1.222,.147,24);
  disc(black,x,y,3.06,.957,.06,24);
  for(let k=0;k<20;k++){
   const a=k*pi/10;
   rect(carbon,x+1.363*Math.cos(a),y+1.363*Math.sin(a),2.345,.082,.099,1.01,a);
   if(k>=2&&k<=17)rect(ebony,x+1.86*Math.cos(a-.96),y+1.86*Math.sin(a-.96),1.695,k%5===0?.56:.217,.082,.04,a-.96)
  }
  rect(guide,x+.81*Math.cos(t),y+.81*Math.sin(t),3.111,.76,.239,.051,t)
 }
 rect(black,2.65,-11.02,1.7,4.52,.215,.09,.517);
 screw(.51,-12.24,1.741);screw(4.86,-9.75,1.741);
 rod(chrome,V(2.65,-11.02,1.7),V(3.36,-10.62,3.115),.169);
 rod(black,V(3.2,-10.72,2.9),V(3.86,-10.34,4.045),.412,12);
 for(const [x,y,d] of [[-13.36,0,-1],[32.43,9.92,1]]){
  rod(black,V(x-.77*d,y,-.36),V(x+.89*d,y,-.36),.305);
  rod(carbon,V(x+.72*d,y,-.36),V(x+1*d,y,-.36),.587,16)
 }
 // Electronics access cover and neck mounting bolts, visible as the guitar is turned over.
 const cover=new T.Shape();
 cover.moveTo(-3.7,-11.4);cover.bezierCurveTo(-3.6,-14.7,1,-13.61,4.04,-11.16);
 cover.lineTo(8.21,-7.88);cover.bezierCurveTo(10.3,-6,7.43,-3.36,4.92,-4.49);
 cover.lineTo(-2.4,-8.19);cover.quadraticCurveTo(-3.9,-9.04,-3.7,-11.4);
 plate(cover,black,-2.373,.13,.039);
 for(const [x,y] of [[-2.99,-11.67],[1.32,-12],[7.92,-6.58],[5,-5.22],[-2.12,-8.78]])screw(x,y,-2.439,-1);
 for(const x of [14.41,17.98])for(const y of [-2.22,2.22]){
  disc(carbon,x,y,-2.32,.54,.12,14);
  screw(x,y,-2.41,-1)
 }
 const bounds=new T.Box3(),surfaces=[];
 for(const [material,batch] of bins){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(batch.p,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(batch.n,3));
  g.setIndex(batch.i);g.computeBoundingBox();bounds.union(g.boundingBox);
  surfaces.push(new T.Mesh(g,material))
 }
 const shift=bounds.getCenter(new T.Vector3()).negate();
 for(const surface of surfaces){surface.geometry.translate(shift.x,shift.y,shift.z);group.add(surface)}
 bins.clear();
 // Each string gets its own moving reflection. The pickups illuminate together.
 const glow=new T.MeshBasicMaterial({color:0x65f7fa});
 const beam=new T.CylinderGeometry(.134,.072,1,7);
 const glints=paths.map(([a,b])=>{
  const mesh=new T.Mesh(beam,glow);mesh.visible=false;
  a.z+=.08;b.z+=.08;a.applyMatrix4(shaft).add(shift);b.applyMatrix4(shaft).add(shift);
  mesh.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());
  group.add(mesh);return mesh;
 });
 return {update(time,on,dt){
  track.color.setHex(on?0x45f2f8:0x156272);
  for(let j=0;j<7;j++){
   const streak=glints[j];streak.visible=!!on;
   if(!on)continue;
   const u=(time*.445+j*.127)%1;
   const size=Math.sin(pi*u);
   streak.position.lerpVectors(paths[j][0],paths[j][1],u);
   streak.scale.set(size,7.15*size,size)
  }
 }}
}


// Eight channel arrange desk. X/Y is the plate, positive Z points at the player.
function consoleDesk(T,group,kit){
  const tau=2*Math.PI, lane=i=>-3.53+.725*i;
  const basic=color=>new T.MeshBasicMaterial({color});
  const finish=(color,specular=0x35383b,shininess=34)=>new T.MeshPhongMaterial({color,specular,shininess});
  const black=basic(0x090d12), steel=finish(0x99a4ab,0xe5f1ff,50),
        casework=finish(0x363d47), graphite=finish(0x222931), rubber=finish(0x161a1f),
        pearl=finish(0xfff9ec,0x63615c), teal=basic(0x51efe0), gray=basic(0x62717b),
        amber=basic(0xffba50), vermilion=basic(0xff5547), ice=basic(0xe7f8fa);
  const cuboid=new T.BoxGeometry(), round=new T.CylinderGeometry(1,1,1,32).rotateX(Math.PI/2);
  function mesh(geo,mat,x,y,z){
    const node=new T.Mesh(geo,mat);
    node.position.set(x,y,z);group.add(node);return node;
  }
  function box(x,y,z,w,h,depth,mat,rot=0){
    const node=mesh(cuboid,mat,x,y,z);
    node.scale.set(w,h,depth);node.rotation.z=rot;return node;
  }
  function drum(x,y,z,r,d,mat){
    const node=mesh(round,mat,x,y,z);
    node.scale.set(r,r,d);return node;
  }
  // Bevels catch light on the metal cheeks and the ivory slider caps.
  function shell(w,h,d,b){
    const X=w/2-b,Y=h/2-b,r=b*.8, s=new T.Shape();
    s.moveTo(X-r,Y);s.lineTo(-X+r,Y);s.quadraticCurveTo(-X,Y,-X,Y-r);
    s.lineTo(-X,-Y+r);s.quadraticCurveTo(-X,-Y,-X+r,-Y);
    s.lineTo(X-r,-Y);s.quadraticCurveTo(X,-Y,X,-Y+r);
    s.lineTo(X,Y-r);s.quadraticCurveTo(X,Y,X-r,Y);
    return new T.ExtrudeGeometry(s,{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:3}).translate(0,0,-d/2+b);
  }
  function silk(w,h,draw,fallback){
    if(typeof document==='undefined')return basic(fallback);
    const el=document.createElement('canvas');el.width=w;el.height=h;
    const g=el.getContext('2d');
    if(!g)return basic(fallback);
    draw(g,w,h);
    const map=new T.CanvasTexture(el);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return new T.MeshBasicMaterial({map});
  }
  function words(g,x,y,text,px,ink='#d2d9dc',family='monospace'){
    g.font='bold '+px+'px '+family;
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink;g.fillText(text,x,y);
  }
  function ticks(g,x,y,r,n,arc){
    g.save();g.translate(x,y);g.rotate(-arc*.5);
    for(let i=0;i<n;i++){
      g.fillStyle=i%4?'#949ca4':'#ffffff';
      g.fillRect(-1.4,-r,2.8,i%4?5:11);g.rotate(arc/(n-1));
    }
    g.restore();
  }
  // Static brushed faceplate, calibrated in 240 pixels per model unit.
  const panel=silk(1920,1344,(g,w,h)=>{
    const bg=g.createLinearGradient(0,0,680,h);
    bg.addColorStop(0,'#4a555f');bg.addColorStop(.52,'#313942');bg.addColorStop(1,'#212932');
    g.fillStyle=bg;g.fillRect(0,0,w,h);
    let seed=71;
    for(let i=0;i<h;i++){
      seed=seed*16807%2147483647;g.fillStyle=seed&4?'#fafbff09':'#04060b0c';
      g.fillRect((seed%200)-200,i,w+150,1);
    }
    const names=['KICK','SNARE','BASS','KEYS','GTR L','GTR R','VOX','FX'];
    for(let i=0;i<8;i++){
      const x=960+lane(i)*240;
      g.fillStyle=i%2?'#01050a32':'#07091310';g.fillRect(x-85,343,171,973);
      g.fillStyle='#b3bbc636';g.fillRect(x+86,343,1.5,973);
      words(g,x,382,'0'+(i+1),28);
      ticks(g,x,486,78,17,4.72);
      g.fillStyle='#101820';g.fillRect(x-23,713,22,511);
      for(let t=0;t<=20;t++){
        g.fillStyle=t%4?'#979fa7':'#e1e6eb';
        g.fillRect(x-42,733+23.4*t,t%4?10:22,t%4?1.3:3.2);
      }
      for(let j=0;j<6;j++)words(g,x-61,733+93.6*j,['+6','0','6','12','24','∞'][j],16);
      g.fillStyle='#081319';g.fillRect(x+37,718,34,488);
      g.fillStyle=i<2?'#ff735c':i===6?'#f7be61':'#70dcd7';g.fillRect(x-61,1243,122,6);
      words(g,x,1280,names[i],23);
    }
    g.fillStyle='#111821';g.fillRect(1440,24,3,1296);
    g.fillStyle='#606975';g.fillRect(1444,24,2,1296);
    words(g,1670,124,'KILAR',100,'#ffffff','Arial, sans-serif');
    words(g,1670,214,'ARRANGE  /  08',36,'#77eee0');
    g.fillStyle='#95a2ae';g.fillRect(1496,289,348,2);
    words(g,1670,336,'DATA   /   JOG',26);
    ticks(g,1670,568,202,41,5.15);
    words(g,1670,786,'–                      +',25);
    g.fillStyle='#161d25';g.fillRect(1495,840,350,78);
    words(g,1640,882,'TRANSPORT',23);
    g.fillStyle='#101924';g.fillRect(1496,970,348,292);
  },0x343e47);
  mesh(shell(8.22,5.83,.72,.08),graphite,0,0,-.12);
  mesh(shell(8.09,5.73,.06,.014),steel,0,0,.245);
  mesh(new T.PlaneGeometry(8,5.6),panel,0,0,.28);
  const cheek=shell(.22,5.92,.84,.042);
  for(const s of [-1,1]){
    mesh(cheek,steel,4.16*s,0,-.105);
    box(4.027*s,0,.278,.048,5.69,.016,black);
    box(4.273*s,0,-.11,.01,5.42,.036,graphite);
    for(const u of [-1,1]){
      drum(s*3.77,u*2.54,-.51,.172,.116,rubber);
      drum(s*3.77,u*2.54,-.57,.081,.011,steel);
      box(s*3.77,u*2.54,-.579,.107,.019,.01,black,s*.57);
      for(const layer of [0,1]){
        const screw=drum(4.28*s,u*2.55,layer?.128:-.35,.053,.021,black);
        screw.rotation.y=Math.PI/2;
      }
    }
  }
  // Miniature timeline under its own bezel. All clips are abstract arrangement blocks.
  const timeline=silk(1280,244,(g,w,h)=>{
    g.fillStyle='#08131a';g.fillRect(0,0,w,h);
    for(let i=0;i<16;i++){
      g.fillStyle=i%4?'#192f38':'#43616b';
      g.fillRect(15+i*78,29,2,h-36);
      if(i%2===0)words(g,32+i*78,17,String(i+1).padStart(2,'0'),20,'#bbd0d9');
    }
    const clips=[[0,4,5,10,11,16],[2,7,8,13],[0,6,7,14],[3,11,12,16],[1,5,6,10,12,14],[1,5,6,10,12,14],[4,8,9,13,14,16],[0,2,5,7,9,12,15,16]];
    clips.forEach((track,i)=>{
      const y=39+24*i;
      for(let j=0;j<track.length;j+=2){
        const start=16+track[j]*78,len=(track[j+1]-track[j])*78-6;
        g.fillStyle=['#41d2d8','#39a4ad','#b4eade','#eaa66a','#65addc','#6387d4','#eb6461','#66bfb2'][i];
        g.fillRect(start,y,len,18);g.fillStyle='#03112182';
        for(let k=4;k<len-4;k+=5){
          const amp=2+Math.abs(6*Math.sin(k*.07+7*i)*Math.cos(k*2.3));
          g.fillRect(start+k,y+9-amp,3,amp*2);
        }
      }
    });
  },0x214a58);
  mesh(shell(5.74,1.23,.083,.026),black,-.997,2.064,.313);
  mesh(new T.PlaneGeometry(5.58,1.084),timeline,-.997,2.064,.358);
  const head=box(-1.62,2.064,.366,.021,1.07,.01,ice);
  const flag=box(-1.62,2.534,.376,.085,.082,.01,ice,Math.PI/4);
  // Turned encoders and oversized shuttle dial share a knurled wall.
  const flutes=new T.CylinderGeometry(1,1,1,72);
  const xyz=flutes.attributes.position;
  for(let i=0;i<xyz.count;i++){
    const scale=Math.round(Math.atan2(xyz.getX(i),xyz.getZ(i))*72/tau)%2?.945:1;
    xyz.setXYZ(i,xyz.getX(i)*scale,xyz.getY(i),xyz.getZ(i)*scale);
  }
  flutes.rotateX(Math.PI/2);flutes.computeVertexNormals();
  function dial(x,y,r,z,angle,large){
    drum(x,y,.31,r*1.17,.05,black);
    drum(x,y,.35,r*1.045,.032,large?steel:gray);
    mesh(flutes,rubber,x,y,(z+.355)*.5).scale.set(r,r,z-.355);
    drum(x,y,z,r*.894,.024,large?steel:casework);
    const d=r*.55;
    box(x+Math.sin(angle)*d,y+Math.cos(angle)*d,z+.019,r*.145,r*.78,.017,large?black:ice,-angle);
  }
  const fader=shell(.363,.493,.156,.031), key=shell(.395,.172,.083,.019);
  const bars=[], colors=[teal,amber,vermilion], pending=basic(0x20434a);
  for(let i=0;i<8;i++){
    const x=lane(i),f=x-.058,capY=[-.82,-1.34,-.51,-1.47,-1,-1.01,-.72,-1.68][i];
    dial(x,.775,.216,.588,[-.52,.35,-.86,.27,-1.44,1.44,.01,1.72][i],false);
    mesh(key,i===6?vermilion:i===3?amber:graphite,x,.14,.341);
    box(x,.14,.388,.214,.037,.01,i===6||i===3?black:teal);
    box(f,-1.247,.294,.055,2.11,.021,black);
    box(f,capY,.371,.11,.22,.18,steel);
    mesh(fader,i===7?steel:pearl,f,capY,.467);
    box(f,capY,.547,.348,.041,.013,black);
    for(const v of [-1,1])for(const d of [.135,.181])box(f,capY+v*d,.547,.28,.016,.013,steel);
    bars.push(Array.from({length:14},(_,j)=>box(x+.226,-2.166+j*.142,.292,.095,.112,.017,pending)));
  }
  dial(2.96,.433,.692,.571,-.53,true);
  drum(3.29,.182,.584,.119,.02,graphite);
  drum(3.29,.182,.594,.098,.015,rubber);
  const status=drum(3.51,-.851,.301,.056,.027,gray);
  const transport=shell(.623,.48,.146,.037);
  const icon=new T.CylinderGeometry(1,1,1,3).rotateX(Math.PI/2);
  for(let i=0;i<4;i++){
    const x=2.598+(i%2)*.718,y=-1.56-(i>>1)*.588;
    mesh(transport,[graphite,graphite,pearl,teal][i],x,y,.382);
    if(i<2){
      for(const u of [-1,1]){const chevron=mesh(icon,ice,x+u*.082,y,.464);chevron.scale.set(.094,.094,.014);chevron.rotation.z=i?-Math.PI/2:Math.PI/2;}
    }else if(i===2)box(x,y,.463,.182,.182,.014,black);
    else {const play=mesh(icon,black,x,y,.464);play.scale.set(.14,.14,.018);play.rotation.z=-Math.PI/2;}
  }
  // Recessed sockets and stamped vent slots remain visible from the reverse side.
  for(let i=0;i<8;i++){
    const x=lane(i);
    for(const [r,y,mat] of [[.178,2.927,steel],[.112,2.952,black]])drum(x,y,-.106,r,.045,mat).rotation.x=-Math.PI/2;
    for(const s of [-1,1])for(let k=0;k<2;k++)box(x,s*(1.74+.155*k),-.486,.575,.065,.015,black);
  }
  mesh(new T.PlaneGeometry(4.04,1.748),silk(850,368,(g,w,h)=>{
    g.fillStyle='#14181b';g.fillRect(0,0,w,h);
    words(g,425,110,'KILAR',93,'#fff','Arial');
    words(g,425,212,'08   /   ARRANGE',43,'#64e9e5');
    words(g,425,293,'8 CHANNEL   ·   CONTROL SURFACE',27);
  },0x13181b),0,0,-.49).rotation.y=Math.PI;
  const rest=[9,6,10,5,8,7,12,4];
  function update(time,on,dt){
    const progress=on?(time/8)%1:.386;
    head.position.x=flag.position.x=-3.716+5.44*progress;
    status.material=on?teal:amber;
    for(let i=0;i<8;i++){
      const level=on?Math.round(2+11*Math.abs(Math.sin(time*3.3+i*1.592)*Math.cos(time*1.1+.2*i))):rest[i];
      for(let j=0;j<14;j++)bars[i][j].material=j<level?colors[j>=12?2:j>=10?1:0]:pending;
    }
  }
  update(0,false,0);return {update};
}


// Silent mechanical study. The bob and shaft swing about the same pivot.
function metronome(T,group,{print}){
 const turn=Math.PI*2,bpm=96;
 const mat=(color,shine=0x353737)=>new T.MeshPhongMaterial({color,specular:shine,shininess:32});
 const coal=mat(0x191b21),rim=mat(0x33343a),brass=mat(0xce9258,0xb89b76),nickel=mat(0xd6dce0,0xededed),raw=mat(0x080a0e,0x15171a);
 function mount(g,m,x,y,z,parent=group){let o=new T.Mesh(g,m);parent.add(o);o.position.set(x,y,z);return o}
 function block(w,h,d,m,x,y,z,parent){return mount(new T.BoxGeometry(w,h,d),m,x,y,z,parent)}
 function tube(r,l,m,x,y,z){const b=mount(new T.CylinderGeometry(r,r,l,48),m,x,y,z);b.rotation.x=Math.PI/2;return b}
 function shell(w1,w2,thick,h,y,m){
   const profile=new T.Shape();profile.moveTo(-w1/2,0);profile.lineTo(w1/2,0);profile.lineTo(w2/2,h);profile.lineTo(-w2/2,h);profile.closePath();
   const geo=new T.ExtrudeGeometry(profile,{depth:thick,bevelEnabled:true,bevelSize:.032,bevelThickness:.036,bevelSegments:4});
   mount(geo,m,0,y,-thick/2)
 }
 shell(2.84,.94,1.94,5.28,-2.46,coal);
 shell(2.9,2.82,2,.17,-2.69,rim);shell(2.92,2.92,2.02,.042,-2.8,brass);shell(2.94,2.94,2.04,.08,-2.93,raw);
 for(let x of [-1.12,1.12])for(let z of [-.74,.74])mount(new T.CylinderGeometry(.132,.148,.18,20),raw,x,-3.04,z);
 shell(.94,.85,1.96,.13,2.88,raw);shell(.81,.78,1.86,.044,3.065,brass);
 const dial=print(310,1200,(g,w,h)=>{
   g.fillStyle='#f0e8d4';g.fillRect(0,0,w,h);
   for(let i=0;i<31;i++){
     const y=128+i*32;
     const left=i%2===0;
     g.fillStyle='#22222a';g.fillRect(left?104:148,y,58,3);
     g.font='bold 27px monospace';g.textAlign=left?'right':'left';g.fillText(40+i*4,left?90:218,y+9);
     if(40+i*4===bpm){g.fillStyle='#ec3923';g.fillRect(97,y-3,110,8)}
   }
   g.textAlign='center';g.font='bold 33px Arial';g.fillStyle='#191c21';g.fillText('B P M',155,1135);
   g.strokeStyle='#a68b61';g.lineWidth=4;g.strokeRect(13,13,284,1174)
 });
 block(.97,3.8,.054,brass,0,.784,1.014);block(.92,3.75,.042,raw,0,.784,1.064);
 mount(new T.PlaneGeometry(.857,3.65),dial,0,.785,1.09);
 const nameplate=print(610,224,(g,w,h)=>{
   g.fillStyle='#101219';g.fillRect(0,0,w,h);
   g.fillStyle='#f8eee0';g.font='italic 950 101px Arial';g.textAlign='center';g.fillText('KILAR',w/2,114);
   g.fillStyle='#dfb77d';g.font='bold 27px monospace';g.fillText('M E T R O N O M E',w/2,181);
 });
 block(1.68,.627,.063,brass,0,-1.955,1.019);mount(new T.PlaneGeometry(1.59,.55),nameplate,0,-1.955,1.055);
 for(let x of [-.70,.70])tube(.037,.037,nickel,x,-1.955,1.061);
 for(let i=0;i<11;i++)block(.024,1.16,.038,raw,(i-5)*.105,-1.34,-1.015);
 for(let y of [-2.24,2.55])for(let x of [-1,1])tube(.05,.022,brass,x*(y>0?.36:1.14),y,-1.012);
 const key=tube(.065,.51,nickel,1.544,-1.77,0);key.rotation.set(0,0,Math.PI/2);
 const loop=mount(new T.TorusGeometry(.21,.053,12,48),brass,2,-1.77,0);loop.scale.y=1.48;
 const pivot=new T.Group();group.add(pivot);pivot.position.set(0,-1.14,1.18);
 block(.083,3.98,.06,nickel,0,1.97,0,pivot);block(.024,3.92,.012,rim,0,1.975,.036,pivot);
 const weight=1.14+.785+(.5-(128+(bpm-40)*8)/1200)*3.65;
 block(.393,.32,.206,brass,0,weight,0,pivot);block(.436,.053,.245,nickel,0,weight+.153,0,pivot);
 block(.436,.053,.245,nickel,0,weight-.158,0,pivot);block(.41,.055,.238,raw,0,weight,0,pivot);
 for(let i=0;i<3;i++)tube([.204,.148,.069][i],[.31,.11,.045][i],[raw,brass,nickel][i],0,-1.14,[1.19,1.38,1.45][i]);
 const cue=new T.MeshBasicMaterial({color:0xe0502b});tube(.067,.068,cue,0,-1.436,1.036);
 return {update(time,on){
    const angle=on?Math.sin(time*turn*bpm/120-.674)*.41:-.256;
    pivot.rotation.z=angle;cue.color.setHex(on&&Math.abs(angle)>.401?0xffd478:0xcd4322)
 }};
}

// Three original, double-sided designs for KILAR singles. Local screen-print art only.
function pickSet(T,group,{print}){
 const shape=new T.Shape();
 shape.moveTo(0,-2.35);shape.bezierCurveTo(-.52,-2.35,-2.23,.45,-2.05,1.39);
 shape.bezierCurveTo(-1.89,2.24,1.89,2.24,2.05,1.39);shape.bezierCurveTo(2.23,.45,.52,-2.35,0,-2.35);
 const core=new T.ExtrudeGeometry(shape,{depth:.17,bevelThickness:.045,bevelSize:.048,bevelSegments:5,curveSegments:50});
 core.translate(0,0,-.085);
 const disk=new T.ShapeGeometry(shape,50),p=disk.attributes.position;
 for(let i=0;i<p.count;i++)disk.attributes.uv.setXY(i,p.getX(i)/4.4+.5,1-(2.2-p.getY(i))/4.7);
 const colors=[['#55e2e0','#086d85','#d3fff7','#0c1623'],['#e24d39','#ae192a','#ffad72','#fff1dc'],['#dedaca','#ada590','#fffbfa','#161629']];
 function face(i,back){return print(880,940,(g,w,h)=>{
   const [base,dark,pearl,ink]=colors[i];
   let seed=721+i;
   const rnd=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
   const grad=g.createLinearGradient(20,30,790,920);
   grad.addColorStop(0,pearl);grad.addColorStop(.23,base);grad.addColorStop(.76,base);grad.addColorStop(1,dark);
   g.fillStyle=grad;g.fillRect(0,0,w,h);
   // Veins in pearloid sheet, ink is screen printed over them.
   for(let n=0;n<510;n++){
     const u=rnd()*w,v=rnd()*h;
     g.globalAlpha=rnd()*.17;
     g.fillStyle=n%2?pearl:dark;g.beginPath();g.moveTo(u,v);
     g.bezierCurveTo(u+88,v-18,u+112,v-37,u+136,v-88);
     g.bezierCurveTo(u+50,v-34,u+51,v-49,u,v);g.fill()
   }
   g.globalAlpha=1;g.fillStyle=g.strokeStyle=ink;g.textAlign='center';
   function text(t,x,y,size,face='monospace'){g.font='bold '+size+'px '+face;g.fillText(t,x,y)}
   function ring(r){g.beginPath();g.arc(440,444,r,0,Math.PI*2);g.stroke()}
   if(back){
    g.lineWidth=4;ring(187);ring(196);
    g.fillStyle=ink;text('0'+(i+1),440,431,128);text(['0.73','0.88','1.14'][i]+' MM',440,512,39);text('K I L A R',440,174,36);
   }else{
    g.save();g.transform(1,0,-.23,1,0,0);text('KILAR',493,248,151,'Arial');g.restore();
    g.lineJoin='round';g.lineCap='round';g.lineWidth=10;
    if(!i){
      g.beginPath();g.moveTo(168,433);g.lineTo(707,295);g.lineTo(475,612);g.lineTo(392,488);g.closePath();g.stroke();
      g.beginPath();g.moveTo(392,488);g.lineTo(707,295);g.lineTo(337,464);g.lineTo(358,576);g.lineTo(408,522);g.stroke();
      g.setLineDash([6,16]);g.lineWidth=6;g.beginPath();g.moveTo(322,531);g.bezierCurveTo(267,659,514,604,403,716);g.stroke()
    }else if(i===1){
      g.lineWidth=3;ring(155);g.lineWidth=19;
      for(let k=-8;k<=8;k++){let h=6+Math.sin(Math.abs(k)*.82)**2*(127-12*Math.abs(k));g.fillRect(435+k*28,444-h,10,2*h)}
      g.beginPath();g.moveTo(310,583);g.lineTo(570,305);g.stroke()
    }else{
      g.save();g.translate(440,444);g.rotate(-.53);g.lineWidth=7;
      for(let k=0;k<5;k++){g.beginPath();g.ellipse(0,0,225-k*12,68+k*20,0,0,Math.PI*2);g.stroke()}
      g.restore();g.beginPath();g.arc(440,444,90,0,Math.PI*2);g.fill();g.fillStyle=base;text('✦',440,482,108,'Arial');g.fillStyle=ink
    }
    text(['PAPER PLANE','IN SILENCE','UNIVERSAL LOVE'][i],440,666,i===2?29:34);
    text('0'+(i+1)+' / 03',440,773,23);
   }
   g.globalAlpha=.11;
   for(let j=0;j<37000;j++){g.fillStyle=j%2?'#090611':'#fdfdfb';g.fillRect(rnd()*w,rnd()*h,1.5,1.5)}
 })}
 const models=colors.map(([base],i)=>{
   const node=new T.Group();group.add(node);
   const body=new T.Mesh(core,new T.MeshPhongMaterial({color:base,shininess:53,specular:0xa7bec4}));node.add(body);
   for(const back of [false,true]){
    const plate=new T.Mesh(disk,face(i,back));plate.rotation.y=back?Math.PI:0;plate.position.z=back?-.131:.131;node.add(plate)
   }
   return node
 });
 return {update(time,on,dt,item){models.forEach((m,i)=>m.visible=i===item)}}
}

// Every role view shares the same camera and keeps its own mechanical action.
const models={teaching:metronome,musician:guitar,arranger:consoleDesk,kilar:pickSet};
const rest={teaching:[.09,-.37,-.03],musician:[.2,-.26,0],arranger:[-.34,-.32,.052],kilar:[.12,-.36,-.16]};
function viewer(canvas,kind,sync){
 const T=window.THREE;
 const params={alpha:true,antialias:true,powerPreference:'low-power'};
 const context=canvas.getContext('webgl2',params)||canvas.getContext('webgl',params);
 if(!context)return null;
 const engine=new T.WebGLRenderer({...params,canvas,context});
 engine.setClearColor(0,0);engine.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,20);
 camera.position.z=7;
 const pivot=new T.Group(),group=new T.Group();pivot.add(group);scene.add(pivot);
 scene.add(new T.HemisphereLight(0xf4fbff,0xd0cedb,1.72));
 function sun(color,power,x,y,z){
   const light=new T.DirectionalLight(color,power);light.position.set(x,y,z);scene.add(light)
 }
 sun(0xfff9ec,1.92,-4,7,6);sun(0xc3dfff,.77,5,-1,4);sun(0xe7faff,1.6,1,3,-4);
 function print(w,h,paint){
  const art=document.createElement('canvas');art.width=w;art.height=h;paint(art.getContext('2d'),w,h);
  const map=new T.CanvasTexture(art);map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,engine.capabilities.getMaxAnisotropy());
  return new T.MeshPhongMaterial({map,specular:0x252831,shininess:34})
 }
 const mech=models[kind](T,group,{print});
 const bb=new T.Box3().setFromObject(group);
 group.position.sub(bb.getCenter(new T.Vector3()));
 const size=bb.getSize(new T.Vector3());
 const [pitch,yaw,roll]=rest[kind];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const ac=new AbortController();
 const bind=(node,ev,fn)=>node.addEventListener(ev,fn,{signal:ac.signal});
 let spin=0,active=false,drag=null,live=true,dy=pitch,dx=yaw,ay=pitch,ax=yaw,
     tick=0,prior=0,seq=0,disposed=false,automatic=true,sample=0,animatedTime=0;
 const tau=2*Math.PI,limit=x=>Math.max(-1.34,Math.min(1.34,x));
 const queue=()=>{if(!tick&&live&&!document.hidden&&!disposed)tick=requestAnimationFrame(paint)};
 function paint(now){
  tick=0;if(!live||disposed||document.hidden)return;
  const dt=prior?Math.min(.065,(now-prior)/1000):0;prior=now;
  const idle=automatic&&!reduce.matches&&!drag;
  if(idle)animatedTime+=dt;
  if(active)seq+=dt;
  if(!drag){dx+=spin;spin*=Math.exp(-8.2*dt)}
  const k=reduce.matches||drag?1:1-Math.exp(-13*dt);
  ax+=(dx-ax)*k;ay+=(dy-ay)*k;
  const drift=idle?.12*Math.sin(animatedTime*.75):0;
  pivot.rotation.set(ay+(idle?.035*Math.sin(animatedTime*.98):0),ax+drift,roll,'YXZ');
  mech.update(seq,active,dt,sample);engine.render(scene,camera);
  if(idle||active||Math.abs(spin)>.0005||Math.abs(dx-ax)+Math.abs(dy-ay)>.0004)queue();
 }
 function measure(){
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!(w&&h))return;
  engine.setPixelRatio(Math.min(window.devicePixelRatio||1.4,2.3,Math.sqrt(1400000/(w*h))));
  engine.setSize(w,h,false);
  const aspect=w/h;
  const fit={kilar:.77,arranger:.85,teaching:.875,musician:.922}[kind];
  pivot.scale.setScalar(2*fit/Math.max(size.x/aspect,size.y));
  camera.left=-aspect;camera.right=aspect;camera.top=1;camera.bottom=-1;camera.updateProjectionMatrix();queue()
 }
 function reset(){
  dx=yaw+Math.round((ax-yaw)/tau)*tau;dy=pitch;automatic=false;spin=0;queue()
 }
 function action(){
  if(kind==='kilar'){
    automatic=false;spin=0;dx=yaw+(Math.round((dx-yaw)/Math.PI)+1)*Math.PI;dy=pitch;
  }else{active=!active;seq=0}
  sync(active,sample);queue()
 }
 function change(step){
  sample=(sample+step+3)%3;reset();sync(active,sample);
 }
 bind(canvas,'pointerdown',e=>{
  if(drag||e.button!==0)return;
  drag={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId,moved:false};spin=0;
  automatic=false;canvas.setPointerCapture(e.pointerId);queue()
 });
 bind(canvas,'pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!drag.moved&&Math.hypot(x,y)<4)return;
  const scale=4.8/Math.max(160,canvas.clientWidth);
  drag.moved=true;dx+=x*scale;dy=limit(dy+y*scale);
  spin=reduce.matches?0:Math.max(-.068,Math.min(.068,8*x*scale/Math.max(8,e.timeStamp-drag.t)));
  drag.x=e.clientX;drag.y=e.clientY;drag.t=e.timeStamp;queue()
 });
 function release(e){
  if(!drag||drag.id!==e.pointerId)return;
  const tap=!drag.moved&&e.type==='pointerup';
  if(e.timeStamp-drag.t>70)spin=0;
  drag=null;if(tap)action();else queue()
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])bind(canvas,event,release);
 bind(canvas,'keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();action();return}
  if(e.key==='Home'){e.preventDefault();reset();return}
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();automatic=false;spin=0;
  if(e.key==='ArrowLeft')dx-=.3;if(e.key==='ArrowRight')dx+=.3;
  if(e.key==='ArrowUp')dy=limit(dy-.16);if(e.key==='ArrowDown')dy=limit(dy+.16);queue()
 });
 bind(reduce,'change',queue);bind(document,'visibilitychange',()=>{prior=0;queue()});
 const observer=new ResizeObserver(measure);observer.observe(canvas);
 const screen=new IntersectionObserver(entries=>{live=entries[0].isIntersecting;prior=0;queue()});screen.observe(canvas);
 measure();sync(active,sample);
 return {toggle:action,reset,change,dispose(){
   disposed=true;cancelAnimationFrame(tick);observer.disconnect();screen.disconnect();ac.abort();
   const used=new Set();
   group.traverse(obj=>{if(!obj.isMesh)return;used.add(obj.geometry);
    for(const m of [].concat(obj.material)){used.add(m);if(m.map)used.add(m.map)}
   });
   used.forEach(o=>o.dispose());engine.dispose();
 }}
}
if(typeof module!=='undefined'&&module.exports)module.exports=models;
else window.makeInstrument=viewer;

})();
