/* Ivan Kilar / B1. A drawn turntable, animated by hand from two different jumps.
   Distances in centimetres. Three provides the articulated scene and projection.
   A small software depth pass also works when the browser has WebGL disabled. */
(function(root){
'use strict';
const pi=Math.PI,tau=pi*2,sq=x=>x*x,lerp=(a,b,t)=>a+(b-a)*t;
function smooth(a,b,x){const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)}
const duration=20,stops=[1.85,4.14,7.18,10.12,15,17.42].map(t=>t/duration);
// One revolution follows the performer, then a nearly stationary dolly along the frets.
// Columns: time, unwrapped heading, elevation, roll, zoom, target joint and section.
const cuts=[
 [0,.18,.018,-.008,.97,0,0],
 [.91,.201,.056,-.07,.98,0,0],
 [1.85,.229,.024,-.115,1.028,0,0],
 [2.58,.257,-.022,-.089,1.066,0,0],
 [3.35,.303,-.11,-.114,3.97,1,1],
 [4.85,.405,-.157,-.117,4.66,1,1],
 [5.75,.455,-.155,-.073,1.81,1,1],
 [6.61,.53,-.094,-.125,4.53,2,2],
 [7.85,.635,-.025,-.161,5.22,2,2],
 [8.61,.746,.01,-.077,1.42,2,2],
 [9.46,1.031,-.101,-.09,3.65,3,3],
 [10.64,1.381,-.145,-.195,4.23,3,3],
 [11.68,1.88,-.033,-.076,.986,0,0],
 [12.86,3.65,.012,.04,.993,0,0],
 [14.05,5.63,-.04,.077,1.014,0,0],
 [14.68,5.837,-.19,.031,1.95,4,4],
 [15.46,6.219,-.164,.062,2.16,4,4],
 [16.21,6.45,-.036,.022,1.34,4,4],
 [16.96,6.458,.042,-.115,4.42,5,5],
 [17.91,6.46,.048,-.137,4.97,5,5],
 [18.86,6.462,-.026,.027,.972,0,0],
 [20,tau+.18,.018,-.008,.97,0,0]
];
function clock(t){
  const sec=Math.max(0,Math.min(1,t))*duration;
  let i=0;while(i<cuts.length-2&&sec>cuts[i+1][0])i++;
  let a=cuts[i],b=cuts[i+1],span=b[0]-a[0],u=(sec-a[0])/span,k=u*u*(3-2*u);
  const slope=(n,j)=>{
    let c=cuts[n],l=cuts[n-1],r=cuts[n+1];
    if(!l||!r)return j===1?.0016:0;
    const d1=(c[j]-l[j])/(c[0]-l[0]),d2=(r[j]-c[j])/(r[0]-c[0]);
    return d1*d2<=0?0:2*d1*d2/(d1+d2)
  };
  const glide=j=>lerp(a[j],b[j],k)+span*u*(1-u)*((1-u)*slope(i,j)-u*slope(i+1,j));
  const q=sec/duration;
  // Time dilation from the spring into the orbit and back. Positive derivative at the apex.
  const phase=q===1?0:.218*q+.391*(1-(1-q)**22+q**22);
  return {elapsed:q,angle:glide(1),tilt:glide(2),bank:glide(3),zoom:glide(4),phase,
    from:a[5],to:b[5],blend:a[5]&&b[5]?k:k*b[4]/lerp(a[4],b[4],k),index:k<.52?a[6]:b[6]};
}

function frame(model,t,view={}){
  const c=typeof t==='number'?clock(t):t;
  const state=model.pose(c.phase,c.angle+(view.yaw||0),c.tilt+(view.tilt||0),c.bank);
  const scale=Math.max(.54,Math.min(9.4,c.zoom*(view.scale||1)));
  const at=i=>i?state.points[i-1]:[.5,.5];
  const p=at(c.from),q=at(c.to),x=lerp(p[0],q[0],c.blend),y=lerp(p[1],q[1],c.blend);
  const dx=x-.5-(view.panX||0)/scale,dy=y-.5-(view.panY||0)/scale;
  state.offset+=state.size*dx;state.center-=state.size*dy;state.size/=scale;
  state.points=state.points.map(([u,v])=>[.5+(u-.5-dx)*scale,.5+(v-.5-dy)*scale]);
  state.shadow=.5+state.center/state.size;
  return Object.assign(state,{index:c.index,zoom:scale,angle:c.angle+(view.yaw||0),phase:c.phase})
}


function rig(T){
  const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), vec=a=>V(...a),up=V(0,1,0);
  const parts=[],scene=new T.Group(), marker=(p,x=0,y=0,z=0)=>{
    const g=new T.Group();g.position.set(x,y,z);p.add(g);return g
  };
  function mesh(parent,geometry,color,x=0,y=0,z=0){
    const node=marker(parent,x,y,z);
    if(!geometry.attributes.normal)geometry.computeVertexNormals();
    const pos=geometry.attributes.position.array, idx=geometry.index?.array;
    parts.push({node,pos,norm:geometry.attributes.normal.array,idx,color,vertices:new Float32Array(pos.length/3*4)});
    return node;
  }
  const oval=(p,c,x,y,z,w,h,d,n=12)=>mesh(p,new T.SphereGeometry(1,n,Math.max(6,n>>1)).scale(w,h,d),c,x,y,z);
  const slab=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z);
  function line(p,c,r,points,n=5){
    const curve=new T.CatmullRomCurve3(points.map(vec));
    return mesh(p,new T.TubeGeometry(curve,Math.max(3,(points.length-1)*2),r,n),c)
  }
  // Elliptical rings with optional displaced centres, creased fabric and sloping hems.
  function loft(p,color,rows,creases=0,n=28){
    const v=[],ix=[];
    rows.forEach(([y,rx,rz,cz=0,cx=0,tilt=0],j)=>{
      for(let i=0;i<n;i++){
        const a=tau*i/n, f=1+creases*(.44*Math.sin(5*a+j*.43)+.56*Math.cos(8*a-j*.87));
        v.push(cx+rx*f*Math.cos(a),y+tilt*Math.sin(a+.4*j),cz+rz*f*Math.sin(a));
        if(j){const s=n*j+i,t=n*j+(i+1)%n;ix.push(s-n,s,t,t,t-n,s-n)}
      }
    });
    const last=n*(rows.length-1);
    for(let i=1;i<n-1;i++)ix.push(0,i,i+1,last,last+i+1,last+i);
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);
    return mesh(p,g,color);
  }
  const hips=marker(scene), body=marker(hips), head=marker(body,0,60.1,2.4);
  const cottonWhite=248,coal=40,ink=19,denim=57,bone=231,skin=211,silver=161;
  oval(hips,coal,0,0,-1,17,11,13.3,20);
  loft(body,cottonWhite,[[-2,18,13,0,0,1],[.4,18.6,13.5],[1,17,12],[4.2,17.5,12.5,0,0,2],[6,16,11,0,0,1.2],[8,17.7,12.7,0,0,1],[13,16,11,0,0,2],[15,16.5,11.7,0,0,2],[18,15,11,0,0,1],[28,17.5,11.2],[32,19,12],[40,20.2,12.6],[45,22,11.2],[50,23,9.1],[53,17,8.1],[56,7,7.3]],.045,38);
  // Flare sternomastoid and traps into the shirt. The nape tucks under the back of the skull.
  loft(body,skin,[[49.8,10,7.12,1.08],[52.1,9,7,1],[53.7,7.78,6.92,.89],[54.4,7,6.88,.78],[55.58,6.86,7.16,.75],[57.4,6.23,6.79,.64],[59.9,6.19,6.53,.44],[62.2,6.29,6.32,.5],[64.32,6.09,6.12,-.24],[66.35,5.94,5.33,-.23],[68,4.93,4.2,-.21]],.008,44);
  const nape=parts.at(-1),collarUV=[];
  nape.neck=true;
  // Use the neck strokes in both approved portrait elevations. Stay inside the
  // drawn boundary and let the throat follow the jaw in three quarter view.
  for(let j=0;j<nape.pos.length;j+=3){
    const [x,y,z]=nape.pos.subarray(j,j+3),width=Math.min(1,Math.abs(x)/6.5);
    const v=smooth(52,66.1,y),front=smooth(1.6,6.03,z);
    const u=Math.min(1,Math.max(0,(z+6.3)/13.6));
    collarUV.push(371+Math.max(-6.4,Math.min(6.4,x))*27,
      978-103*v-width**1.65*120,
      854+u*295,840+u*104-219*v,1-front);
  }
  nape.atlas=new Float32Array(collarUV);
  for(let s of [-1,1]){
    const trap=oval(body,cottonWhite,s*10.32,50.14,.49,10.54,4.43,7.72,22);trap.rotation.z=-s*.242;
    line(body,90,.108,[[s*17,50,5.4],[s*13,52.2,6.75],[s*10,53.4,7.18],[s*7.8,53.1,7.74],[s*5.04,52.2,8.04],[0,51.52,8.31]]);
  }
  loft(body,ink,[[50.6,10.4,8.38,.25,0,-1.53],[51.68,9.14,8.36,.44,0,-1.34],[53.44,8.08,7.56,.68,0,-1.32],[54.01,7.69,7.27,.67,0,-1.1]],.01,44);
  // Contours across a loose cotton tee, in the direction of the two strap tensions.
  for(let i=0;i<7;i++){
    const y=17.33+i*2.07;
    line(body,i%3===1?105:146,.13,[[-15,y-1,5.12],[-10.4,y-.12,8.6],[-3.7,y+1.81,11.16],[2,y+4.12,11.3],[9.77,y+7.3,10.4]]);
    line(body,i%2?94:143,.144,[[15.63,y-.13,-5.8],[10,y+2,-8.83],[2.12,y+4.33,-11.05],[-7,y+6.87,-10.56]])
  }

  // Creases radiating from the waist, shoulder seam and collar.
  for(let s of [-1,1]){
    line(body,77,.21,[[s*19,48,6],[s*14,49,7.3],[s*9,51,7.6]]);
    line(body,98,.19,[[s*17,45,-7],[s*11,49,-8],[s*6,51,-8.2]]);
    line(body,85,.22,[[s*15.4,30,6.7],[s*11,34,10.5],[s*7,37,11.88]]);
    for(let i=0;i<4;i++){
      const y=4+i*3.2;
      line(body,i%2?ink:91,.22,[[s*16,y,4],[s*13,y+1,8.4],[s*8,y+2.5,10.6],[s*2,y+3.7,11.5]]);
      line(body,i%2?66:ink,.24,[[s*14,y,-7],[s*10,y+2,-10],[s*3,y+3,-11.8]]);
    }
  }
  // Landmarks in the two ink elevations. Contours and relief both live in 3D.
  // Rows run crown-to-chin: height, half-width, occiput, facial plane, bridge, nose radius.
  const scan=[
    [26,5,1063,1067,0,0],[31,43,1013,1120,0,0],[44,98,959,1172,0,0],
    [68,150,904,1222,0,0],[105,193,858,1286,0,0],[150,227,820,1330,0,0],
    [202,251,790,1363,0,0],[260,264,769,1385,0,0],[310,267,757,1404,0,0],
    [335,267,751,1411,0,0],[355,265,748,1417,1,38],[374,261,745,1408,8,32],
    [394,257,745,1392,16,33],[416,254,747,1382,28,33],[440,250,751,1384,43,35],
    [468,247,760,1386,61,38],[500,242,772,1386,83,45],[526,236,789,1386,99,53],
    [545,233,803,1385,107,58],[562,231,820,1384,105,60],[577,229,837,1384,89,57],
    [591,227,852,1390,52,45],[601,226,869,1394,20,32],[614,223,893,1405,0,0],
    [637,220,937,1420,0,0],[656,215,989,1432,0,0],[668,212,1016,1437,0,0],
    [684,206,1042,1420,0,0],[691,204,1054,1415,0,0],[704,198,1070,1425,0,0],
    [714,193,1084,1426,0,0],[735,177,1106,1412,0,0],[753,163,1126,1407,0,0],
    [780,143,1157,1416,0,0],[803,118,1197,1420,0,0],[829,86,1242,1411,0,0],
    [846,59,1299,1394,0,0],[857,28,1330,1374,0,0],[861,3,1350,1355,0,0]
  ];
  const pos=[],uv=[],ids=[],count=84;
  for(let j=0;j<scan.length;j++){
    const [y,width,back,front,nose,radius]=scan[j];
    for(let i=0;i<count;i++){
      const a=tau*i/count,cos=Math.cos(a),x=width*Math.sin(a),ax=Math.abs(x);
      const k=smooth(245,355,y)*(1-smooth(714,850,y));
      const mid=lerp((back+front)/2,1055,.52*k*(1-smooth(530,700,y)));
      let z=mid+(cos<0?cos*(mid-back):Math.pow(Math.max(0,cos),1-.34*k)*(front-mid));
      if(cos>0){
        const bump=(u,v,w,h)=>Math.exp(-sq((ax-u)/w)-sq((y-v)/h));
        z+=nose*Math.exp(-sq(ax/(radius||1))*1.38);
        z+=cos*(19*bump(117,357,73,32)-21*bump(100,404,64,23)+14*bump(116,420,42,18)
         +25*bump(146,477,68,57)+35*bump(47,570,21,20)-10*bump(68,608,23,30)
         +9*bump(50,662,61,24)+11*bump(47,702,40,15)+6*bump(25,809,75,40));
      }
      pos.push(x/34.2,(774-y)/34.2,(z-1094)/34.2);
      // Front owns the eyes, lips and beard. Switch to the profile along the temples.
      const mix=1-smooth(1090,1238,z);
      const frontX=371+(x*.987)+smooth(226,473,y)*(1-smooth(550,719,y))*6;
      const sideY=lerp(32+(y-26)*.978,y,.62*smooth(169,394,y)*(1-smooth(425,571,y)));
      uv.push(frontX,y,z,sideY,mix);
      if(j){
        const v=j*count+i,w=j*count+(i+1)%count;
        ids.push(v-count,w-count,v,v,w-count,w)
      }
    }
  }
  const mask=new T.BufferGeometry();
  mask.setAttribute('position',new T.Float32BufferAttribute(pos,3));mask.setIndex(ids);
  mesh(head,mask,skin);
  parts.at(-1).atlas=new Float32Array(uv);
  for(const s of [-1,1]){
    const ear=oval(head,skin,s*7.51,8.7,-3.41,1.27,3.08,2.09,22);
    const p=parts.at(-1),tex=[];
    for(let i=0;i<p.pos.length;i+=3){
      const a=p.pos[i],b=p.pos[i+1],c=p.pos[i+2];
      tex.push(371+s*260+a*28,478-b*30,975+c*35,475-b*34,1-smooth(.58,1.86,c));
    }
    p.atlas=new Float32Array(tex);
    // Black in-ear monitor with a scarlet shell and a braided wire.
    oval(head,28,s*8.69,8.26,-3.11,.55,1.39,1.19,14);
    oval(head,-1,s*9.09,8.39,-3.07,.18,.84,.78,14);
    line(head,28,.153,[[s*8.9,8.67,-2.63],[s*8.87,10.48,-2.19],[s*7.86,11.51,-2.86],[s*7.59,11.85,-4.42],[s*7.02,9.8,-6.01],[s*6.46,6.41,-6.2],[s*6.12,4,-6.2],[s*5,1.2,-5.9],[s*3.24,-8.7,-3]]);
    // Silver cable behind the in-ear monitor.
    line(head,26,.117,[[s*8.2,8.1,-2.6],[s*8.04,11.43,-4.36],[s*6.8,10.48,-5.69],[s*6.31,6,-5.64],[s*5.15,1.5,-5.61],[s*2.85,-8.42,-3]]);
  }
  const vibrato=[];
// ASPEN, Grenadine, 30.03.2017. Four open corners and two flat-ended strokes.
// Units on the plane of the instrument, looking from the audience towards the strings.
function xMark(cx,cy,size,draw){
 const angle=33*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle),u=size/24;
 function bar(x,y,w,h,a=0){
  draw(cx+(x*c-y*s)*u,cy+(x*s+y*c)*u,w*u,h*u,angle+a)
 }
 for(const i of [-1,1]){
  for(const j of [-1,1]){
   bar(i*7,j*10.4,10,3.2);
   bar(i*10.4,j*5.4,3.2,6.8);
  }
  bar(0,0,16.35,3.45,i*Math.PI/4)
 }
}
  // Seven-string, two bevels around a hand-shaped double cutaway.
  const axe=marker(body,-8.5,8.7,18);
  const shape=new T.Shape();shape.moveTo(-20,0);
  for(let c of [[-20,8,-16,16,-9,16],[-2,16,3,10,11,12],[16,13,25,13,29,8.8],[17,10,14,6.8,16,2.9],[15,1,15,-1,16,-3.4],[11,-8,17,-10,21.5,-9],[17,-15,9,-13,5,-12],[-2,-12,-4,-17,-10,-16],[-17,-15,-20,-8,-20,0]])shape.bezierCurveTo(...c);
  mesh(axe,new T.ExtrudeGeometry(shape,{depth:3.25,bevelEnabled:true,bevelSize:.78,bevelThickness:.8,bevelSegments:2,curveSegments:9}),74,0,0,-2.13);
  line(axe,229,.17,shape.getPoints(5).map(p=>[p.x,p.y,1.92]));
  xMark(-13.04,-5.9,8.52,(x,y,w,h,a)=>{slab(axe,253,x,y,2.01,w,h,.086).rotation.z=a});
  slab(axe,177,41,0,-.1,55,6.15,3.25);
  slab(axe,ink,41,0,1.52,55,6.21,.74);
  slab(axe,bone,41,0,1.96,55,5.88,.41);
  const tip=new T.Shape();tip.moveTo(68.4,3);tip.lineTo(71,3.24);tip.lineTo(85.5,4.85);tip.quadraticCurveTo(81,-.8,73.5,-2.4);tip.lineTo(68.4,-3.1);tip.closePath();
  mesh(axe,new T.ExtrudeGeometry(tip,{depth:1.8,bevelEnabled:true,bevelSize:.25,bevelThickness:.2,bevelSegments:1}),74,0,0,-.3);
  for(let i=0;i<24;i++){
    const x=68.3-69*(1-2**(-i/12));
    slab(axe,57,x,0,2.28,i===0?.72:.17,6,.24);
    if([3,5,7,9,12,15,17,19,21,24].includes(i))for(const y of (i===12?[1,-1]:[0]))oval(axe,ink,x+1.2,y,2.27,.46,.42,.17,7);
  }
  for(let i=0;i<7;i++){
    const x=70.4+i*2.07,y=3.48+i*.215;
    oval(axe,ink,x,y+.92,-.2,.9,1,.8,7);oval(axe,45,x,y-1,1.68,.59,.62,.68,7);
    const y0=(i-3)*.75;
    const wire=new T.CylinderGeometry(.047-i*.0025,.047-i*.0025,75,5,25);
    wire.rotateZ(-pi/2);wire.translate(31,y0,3.13);
    mesh(axe,wire,85);vibrato.push({y:y0,part:parts.at(-1),base:parts.at(-1).pos.slice()});
  }
  for(let x of [-6,1.5,11.6]){
    slab(axe,ink,x,0,2.42,3.6,8.35,1);
    for(let i=0;i<7;i++)slab(axe,152,x,(i-3)*.97,2.92,1.78,.22,.18);
  }
  for(let [x,y] of [[-4.2,-9.5],[2.6,-6.5]])oval(axe,ink,x,y,2.68,1.45,1.45,.93);
  // A woven ribbon with two stitched selvedges bends over the collarbone.
  const strapPath=new T.CatmullRomCurve3([[-19,1,-6],[-14,10,-11.4],[-6.5,21,-11.6],[3.8,33,-12.4],[12,44,-10.45],[13.91,50.1,-6.78],[13.85,53.59,-3.48],[13.23,54.54,.47],[12.7,54.03,3.33],[11.4,51.83,6.79],[9,45,12.2]].map(vec));
  const edge=(u,w)=>{
    let c=strapPath.getPoint(u),along=strapPath.getTangent(u);
    return c.addScaledVector(V(1,0,0).addScaledVector(along,-along.x).normalize(),w);
  };
  const stitch=[];
  for(let j=0;j<15;j++){
    const w=(j-7)*.298;
    stitch.length=0;
    for(let n=0;n<=42;n++)stitch.push(edge(n/42,w).toArray());
    line(body,j===0||j===14?22:j===1||j===13?125:58+j%2*9,.208,stitch);
  }

  // Keep both ends of the guitar strap anchored as the instrument tilts.
  const ties=[[V(9,45,12.2),V(23,10.18,-2.26)],[V(-19,1,-6),V(-19,-2.9,-1.42)]].map(([start,end])=>{
    const joint=marker(body,...start.toArray());
    slab(joint,61,0,.5,0,3.66,1,.64);
    for(let side of [-1,1])slab(joint,35,1.82*side,.5,0,.23,1,.72);
    oval(axe,35,...end.toArray(),1,1,.69);
    return ()=>{
      const diff=end.clone().applyEuler(axe.rotation).add(axe.position).sub(start);
      joint.scale.y=diff.length();joint.quaternion.setFromUnitVectors(up,diff.normalize());
    }
  });
  const cord=marker(axe,-19,-3,0);
  slab(cord,61,-1,0,0,4,1.51,1.5);
  line(cord,ink,.3,[[-2,0,0],[-9,1,-2],[-16,6,-6],[-17,18,-8],[-11,31,-8],[-6,35,-11],[-1,33,-13],[2,24,-13],[-2,16,-15],[1,11,-17],[9,9,-17]]);

  const arms=[],legs=[],fretting=[];let neckThumb;
  for (let side of [-1,1]){
    const fret=side>0;
    const palm=marker(axe,0,fret?-4.48:0,fret?.45:6.22);
    const handStart=parts.length;
    // An elliptical loft along a joint path. Parallel transport holds the nail side
    // stable through the knuckle, intermediate joint and distal curl.
    function flesh(group,knots,aspect=.91,res=14){
      const path=new T.CatmullRomCurve3(knots.map(a=>vec(a.slice(0,3))));
      let sh=V(0,0,1),verts=[],faces=[];
      const n=(knots.length-1)*4;
      for(let i=0;i<=n;i++){
        const u=i/n,k=Math.min(knots.length-2,i>>2),f=i/4-k;
        const tangent=path.getTangent(u),o=path.getPoint(u);
        sh.addScaledVector(tangent,-sh.dot(tangent)).normalize();
        const across=sh.clone().cross(tangent).normalize();
        const r=lerp(knots[k][3],knots[k+1][3],f);
        const h=lerp(knots[k][4]??knots[k][3]*aspect,knots[k+1][4]??knots[k+1][3]*aspect,f);
        for(let j=0;j<res;j++){
          const angle=tau*j/res;
          const q=o.clone().addScaledVector(sh,h*Math.sin(angle)).addScaledVector(across,r*Math.cos(angle));
          verts.push(q.x,q.y,q.z);
          if(i){const a=i*res+j,b=i*res+(j+1)%res;faces.push(a-res,b-res,b,b,a,a-res)}
        }
      }
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(faces);
      mesh(group,geo,skin);
    }
    function nail(g,x,y,z,w,h,tilt,lean){
      const q=marker(g,x,y,z);
      q.rotation.set(tilt,0,lean,'ZXY');
      oval(q,194,0,0,0,w,h,.122,14);
      line(q,117,.037,[[-w*.93,.03,.046],[-w*.73,-h*.67,.093],[0,-h*.93,.064],[w*.8,-h*.59,.072],[w*.95,.08,.04]]);
      line(q,248,.042,[[-w*.77,h*.68,.042],[0,h*.9,.085],[w*.68,h*.68,.047]]);
    }
    if(!fret){
      // A right hand holding the pick between the radial side of the curled
      // forefinger and the pad of the thumb. The other fingers fall away from it.
      flesh(palm,[[-7.81,2.26,-.92,.28,.31],[-6.21,1.7,-.38,2.41,1.92],[-4.36,1.11,-.09,2.86,2.11],[-3.72,.99,-.12,2.99,2.05],[-2.36,.39,-.06,3.53,2.11],[-.78,-.37,.16,3.98,2.04],[.74,-.98,.2,3.83,1.78],[1.88,-1.27,.14,3.22,1.67],[2.83,-1.35,.1,2.17,1.16],[3.52,-1.46,0,.1,.1]],1,26);
      // Little, ring, middle. Knuckles do not form a row parallel to the strings.
      for(let i=0;i<3;i++){
        const x=[.02,1.37,2.72][i],y=[-3.79,-2.62,-1.27][i],z=[-.08,.35,.63][i];
        const r=[.788,.91,.966][i];
        flesh(palm,[[x-2,y+1.08,.02,.56],[x-.33,y+.16,z,r*1.11],[x+.49,y-.56,z+.14,r],
          [x+1.65,y-1.53,z-.02,r*.948],[x+2.08,y-1.89,z-.71,r*.998],
          [x+2.03,y-1.61,z-1.61,r*.872],[x+1.42,y-1.06,z-2.1,r*.768],
          [x+.23,y-.15,z-2.05,r*.68],[x-.48,y+.19,z-2.01,.09]]);
        const q=x+1.52;
        line(palm,109,.046,[[q-.57,y-1.9,z+.43],[q-.29,y-1.62,z+.68],[q+.09,y-1.4,z+.79],[q+.37,y-1.19,z+.63]]);
      }
      flesh(palm,[[.15,1.08,.38,.76],[1.34,.78,.72,1.22],[2.46,.05,.81,1.07],[3.63,-1.32,.71,.94],
        [4.51,-1.72,.38,.92],[5.17,-1.49,-.34,.91],[5.24,-1.21,-1.16,.86],[4.92,-1.24,-1.79,.77],[4.25,-1.4,-1.94,.67],[3.78,-1.59,-1.83,.04]]);
      flesh(palm,[[-3.31,2.14,-.32,.45],[-1.67,2.13,-.31,1.54],[.08,2.07,.11,1.51],[1.91,2.25,.47,1.15],
        [3.06,2.17,.55,1.23],[4.16,1.46,.15,1.12],[5.18,.77,-.66,1.064],[5.81,.59,-.99,.95],[6.27,.43,-1.23,.62],[6.51,.38,-1.35,.05]]);
      nail(palm,5.85,.70,-.005,.55,.692,.49,-1.91);
      for(let x of [3.42,3.69])line(palm,104,.044,[[x-.43,1.42,1.31],[x-.1,1.78,1.56],[x+.27,2.26,1.51],[x+.44,2.55,1.25]]);
      for(let j=0;j<3;j++){
        const y=1.64-j*1.41;
        line(palm,156,.055,[[-4.52,y+.55,1.32],[-2.76,y+.08,1.76],[-1.02,y-.73,2.16-.085*j],[.78-.46*j,y-1.05,1.99-.119*j]]);
      }
    }else{
      // Fretting hand. These measurements include the width of the seven-string neck.
      flesh(palm,[[-4.88,-6.02,-.59,.19,.2],[-2.49,-4.91,-.44,2.34,2.1],[-1.6,-4.12,-.25,2.84,2.39],[-.69,-3.13,.25,3.43,2.38],
        [.32,-1.77,.87,4.22,2.54],[.43,-.35,1.56,4.24,1.74],[.32,.42,1.76,3.68,1.08],[.25,1.05,1.84,2.73,.15]],1,26);
      // Thumb crosses the back, emerges over the bass string, then comes to rest.
      flesh(palm,[[1.81,-2,-.4,1.2],[2.88,-.3,-1.41,1.68],[3.21,1.11,-3.19,1.32],[3.51,4.21,-3.59,1.1],
        [3.91,6.25,-3.38,1.2],[4.78,7.63,-2.9,1.28],[5.49,8.17,-1.44,1.26],[6,8.1,.39,1.17],[6.02,7.72,1.81,1.1],[5.94,7.27,2.44,.931],[5.85,6.99,2.71,.68],[5.82,6.8,2.84,.054]]);
      nail(palm,5.94,7.41,3.25,.696,.706,-.639,-.125);
      neckThumb=marker(palm,6,8.1,.39);
      // Individual rests, PIP bends and DIP bends. Planted pads touch z=3.13
      // in the guitar frame. Nails face towards the audience, not the palm.
      const stopsX=[-4.9,-2.17,.23,3.48], string=[0,1.5,2.25,0];
      for(let i=0;i<4;i++){
        const root=marker(palm),x=(i-1.5)*2.06+.09,y=[-.36,-.01,.18,-.25][i],r=[.8,.94,.972,.91][i];
        const a=stopsX[i],b=4.48+string[i],z=2.68+r*.77,dx=[.89,.89,.94,.88][i];
        const mid=a+dx,mh=b*.389-.34,depth=[4.39,4.79,4.89,4.54][i];
        fretting.push(root);
        flesh(root,[[x*.85,y-1.75,1.58,.7],[x,y-.75,2.46,r*1.22],[x+.34,y-.13,3.65,r*1.14],
          [mid,mh,depth-.51,r],[mid-.12,mh+.56,depth,r*1.041],
          [a+.14,b-.86,depth-.19,r*.969],[a-.05,b-.34,z+.61,r*.941],
          [a,b,z,r*.93],[a+.01,b+.18,z-.34,r*.724],[a+.06,b+.26,z-.57,.1]],.94,16);
        nail(root, a+.063,b-.28,z+1.482,r*.607,r*.68,-.709,.14);
        for(let j=0;j<2;j++){
          const v=mh+.45+j*.236;
          line(root,112,.04,[[mid-.75,v-.25,depth+.48],[mid-.43,v-.06,depth+r*.9],[mid-.08,v,depth+r*.976],[mid+.52,v+.06,depth+r*.677]]);
        }
      }
    }
    for(let i=handStart;i<parts.length;i++)parts[i].hand=true;


    const upper=marker(body,side*18.65,45.41,.21),lower=marker(body);
    // Rounded sleeve cap and a doubled hem, with the bicep narrowing into the elbow.
    loft(upper,skin,[[5,4.8,4.4],[11.7,5.04,5.35],[14.6,5.33,5.49],[16.32,5.38,5.59],[19.66,5.01,5.37,.19],[22.71,4.57,4.89,.19],[26.3,3.84,4.03],[29.22,3.71,3.84,-.17],[30.82,3.45,3.59,-.19],[32.3,2.97,3.1]],.008,30);
    loft(upper,cottonWhite,[[-6.58,1.72,2.3],[-5.82,4.82,4.61],[-4.52,6.05,5.92],[-2.09,7.17,7.23],[1.04,7.61,7.52],[4.12,7.49,7.31],[8.24,7.22,7.01,0,0,.63],[10.22,6.67,6.76,0,0,.9],[11.5,7.04,7.23,0,0,1.17],[13,6.9,6.8,0,0,.87],[14.8,6.9,6.97,0,0,.95],[15.47,6.99,7,0,0,1.0],[15.64,6.63,6.7]],.039,32);
    for(let i=0;i<7;i++){
      const a=i*tau/7;
      line(upper,i%2?107:162,.14,[[7.52*Math.cos(a),2.08,7.48*Math.sin(a)],[7.24*Math.cos(a+.035),7.49,7.25*Math.sin(a+.035)],[6.93*Math.cos(a+.09),11.6,7.02*Math.sin(a+.09)],[6.94*Math.cos(a+.13),14.3,6.87*Math.sin(a+.13)]]);
    }
    // Ulna, radius, one continuous forearm taper, gradual wrist bridge into the palm.
    loft(lower,skin,[[-2.26,2.91,3],[-1.08,3.68,3.59],[.3,3.92,3.84],[2.51,4.36,4.05,.13],[5.6,4.79,4.43,.21,.17],[7.04,4.83,4.47,.24,.16],[9.21,4.71,4.36,.22,.14],[12.73,4.11,3.92,.17,.09],[16.91,3.52,3.38,.12],[20.88,3.01,2.92,.04],[22.86,2.84,2.74,.02],[24.7,2.82,2.65],[26.21,2.96,2.54],[27.63,2.87,2.36],[28.6,2.08,1.84],[29.5,.9,.96]],.009,34);
    oval(lower,skin,0,.13,.04,3.88,3.95,3.87,22);
    for(let a of [-2.16,-.79,.49,2.36]){
      const band=[[2,4.01],[6,4.71],[11,4.23],[16,3.64],[21,2.97],[24,2.74]];
      line(lower,151,.062,band.map(([y,r],i)=>[r*Math.cos(a-.051*i),y,(r-.09)*Math.sin(a-.051*i)]));
    }
    if(!fret){
      // Ink follows the contours of the arm instead of floating blocks.
      for(let m=0;m<19;m++){
        const pts=[];
        for(let i=0;i<10;i++){
          const a=(m%5)*1.24+(m%3)*.16+i*.062;
          const y=4.2+Math.floor(m/5)*2.67+3.22*Math.sin(i*.36+.3*m)+.51*i;
          const r=4.76-.177*Math.max(0,y-7)-.103*Math.max(0,5-y);
          pts.push([r*Math.cos(a)+.12,y,(r-.29)*Math.sin(a)+.18]);
        }
        line(lower,37+m%3*14,.098+(m%3===1?.136:0),pts);
      }
      loft(lower,ink,[[20.9,3.32,3.28],[21.2,3.41,3.3],[23.51,3.2,3.18],[23.84,3.11,3.06]],.01,30);
      loft(lower,83,[[22.72,3.33,3.26],[22.92,3.31,3.24]],0,30);
    }

    arms.push({side,upper,lower,palm});
    const leg=marker(hips,9.24*side,0,0),shin=marker(leg,0,-44,0),foot=marker(shin,0,-44,0);
    loft(leg,denim,[[7,7.6,8.21],[1,9.72,11.31],[-7,10.2,11.03],[-12,9.81,10.32,0,0,2],[-22,8.61,9.19,0,0,1],[-32,7,7.92,0,0,1],[-36,6.85,7.62,0,0,1.45],[-38,7.4,7,0,0,2],[-42,6,6.83],[-46,6,6]],.053);
    oval(leg,denim,0,-44,0,6.43,7.21,6.71);
    const pocket=slab(leg,48,side*8.98,-18,-.8,1.9,14,13);
    pocket.rotation.z=-side*.085;
    slab(pocket,30,side*.65,5,0,1.58,4.41,13.02);
    oval(pocket,174,side*1.56,4.5,0,.27,.54,.54,7);
    line(leg,27,.26,[[side*8.1,-4,6],[side*7.4,-23,5],[side*5.64,-41,4]]);
    loft(shin,denim,[[2,5.8,6],[0,6.04,6.54],[-4,6.33,6.6,-.3,0,1.1],[-6,6,6.84,-1,0,1.34],[-11,6.4,7.1,-1.47],[-16,6.66,7.5,-1.66],[-29,5.3,5.72,-.3],[-32,5.68,5.4,0,0,1.9],[-34,4.95,4.9,0,0,2],[-36,5.6,5.4,0,0,1.3],[-38,5.04,5.3],[-41,4.6,4.7]],.068);
    // High tops, white side stripe, rubber soles, crossed laces.
    loft(foot,ink,[[-7,5.44,13.1,6.18],[-3,5.6,13.6,6.35],[-1.8,5.48,12.9,6.1],[.2,5.4,9.6,2.8],[4,5.07,6.62],[7.38,5.28,6.1]]);
    loft(foot,bone,[[-8,5.38,13.28,6.4],[-7.44,5.82,13.68,6.4],[-5.2,5.88,13.68,6.4]],0,20);
    loft(foot,ink,[[-6.64,5.93,13.8,6.4],[-6.28,5.93,13.8,6.4]]);
    for(let s of [-1,1]){
      line(foot,223,.48,[[s*3.7,1,-4.6],[s*5.29,-.45,1],[s*5.59,-2.92,6.6],[s*4.84,-2.7,12]]);
      for(let i=0;i<5;i++){
        let y=5.45-i*1.59,z=5.12+i*1.84;
        line(foot,229,.29,[[s*3.01,y,z],[0,y-.34,z+2],[-s*2.74,y-1.4,z+1.28]]);
      }
    }
    legs.push({side,leg,shin,foot});
  }
  // The thumb pad presses the rounded shoulder against the side of the index.
  // Units are cm. Its long axis points into the instrument, with a slight edge angle.
  const pickMount=marker(arms[0].palm,5.48,-.35,-1.50);
  const pickLength=2.06;
  const plec=new T.Shape();
  plec.moveTo(-1.21,.38);
  plec.bezierCurveTo(-1.25,1.11,1.25,1.11,1.21,.38);
  plec.bezierCurveTo(1.19,-.33,.23,-pickLength,0,-pickLength);
  plec.bezierCurveTo(-.23,-pickLength,-1.19,-.33,-1.21,.38);
  const pickGeo=new T.ExtrudeGeometry(plec,{depth:.062,bevelEnabled:true,bevelThickness:.019,bevelSize:.024,bevelSegments:2,curveSegments:12});
  pickGeo.translate(0,0,-.031);
  mesh(pickMount,pickGeo,-1);
  pickMount.rotation.set(1.22,-.065,.46);
  const pickTip=marker(pickMount,0,-pickLength,0);

  for(let i=0;i<7;i++) {
    const y=(i-3)*.8;
    slab(axe,78,-6.2,y,3.04,2.15,.61,.34);
    oval(axe,198,-6.8,y,3.19,.28,.24,.16,7);
    for(let x of [-4,1,10.5])oval(axe,198,x,y,3.14,.19,.19,.12,7)
  }
  const emblem=marker(body,-5.95,42.18,12.74);
  emblem.rotation.y=-.19;
// One pick outline and counter for the embossed laptop mark and the stage print.
function kPickShape(T){
 const stamp=new T.Shape(),letter=new T.Path();
 stamp.moveTo(32,2);stamp.bezierCurveTo(48,2,62,6,62,19);stamp.bezierCurveTo(62,33,44,62,32,62);
 stamp.bezierCurveTo(20,62,2,33,2,19);stamp.bezierCurveTo(2,6,16,2,32,2);
 letter.moveTo(23,13);
 for(const [x,y] of [[31,13],[28.6,26.5],[41,13],[51,13],[35,30],[43,43],[33.5,43],[26.9,32],[25,43],[17.6,43]])letter.lineTo(x,y);
 letter.closePath();stamp.holes.push(letter);
 return stamp
}
  // A one-colour screen print. Fill the outer shape and subtract its K counter once.
  for(const part of parts){
    const parent=part.node.parent;
    if(part.color===cottonWhite&&(parent===body||arms.some(a=>a.upper===parent)))part.tee=true;
  }
  const chest=parts.find(p=>p.tee&&p.node.parent===body),logo=kPickShape(T);
  const shirtMask=new Uint8Array(256*256);
  for(const loop of [logo,...logo.holes]){
    const points=loop.getPoints(24);
    for(let row=0;row<256;row++){
      const y=(row+.5)/4,xs=[];
      for(let i=0,j=points.length-1;i<points.length;j=i++){
        const a=points[j],b=points[i];
        if((a.y>y)!==(b.y>y))xs.push(4*(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y)));
      }
      xs.sort((a,b)=>a-b);
      for(let i=0;i<xs.length;i+=2)
        for(let x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++)shirtMask[row*256+x]^=1;
    }
  }
  chest.press=shirtMask;
  chest.printUV=chest.pos.slice();
  for(let j=0;j<chest.pos.length;j+=3){
    chest.printUV[j]=128+34*(chest.pos[j]-emblem.position.x);
    chest.printUV[j+1]=128-34*(chest.pos[j+1]-emblem.position.y);
  }

  const pins=[marker(head,0,9.81,1),marker(pickMount,0,-.83,0),marker(head,-8.12,8.74,-2.93),emblem,marker(arms[1].palm,.38,3.1,3.1)];


  function pose(phase,angle,tilt=.04,bank=0){
    const t=phase===1?0:phase;
    const u=Math.max(0,Math.min(1,(t-.087)/.826)),flight=4*u*(1-u);
    // The toes plant before the weight is absorbed. The compression at t=0 has a
    // horizontal tangent. Match the rate of extension to the ballistic arc at release.
    const b=Math.min(1,Math.min(t,1-t)/.087), bend=1-b*b;
    const spring=.685-.38*b*b*(1.385-.385*b);
    const ball=.155*b*b;
    const shoe=a=>8*Math.cos(a)+19.7*Math.sin(a);
    const tuck=flight*(.62+.38*flight), kick=flight*Math.sin(pi*smooth(.2,.77,u));
    const lift=48*flight, hip=88*Math.cos(spring)+shoe(ball)+lift;
    const wind=Math.sin(tau*t),roll=Math.cos(tau*t),bow=tuck*(.48-.52*wind);
    hips.position.set(3.9*wind*tuck,hip,-2*bend+3.2*wind*smooth(0,.32,tuck));
    const turn=smooth(.524,.604,t)*(1-smooth(.666,.89,t));
    body.rotation.set(.142+.336*bend+.302*tuck+.119*bow,.012-.103*tuck+.412*wind*tuck+.351*turn,.011+.13*wind*tuck,'YXZ');
    head.rotation.set(-.048+.23*bend-.296*tuck+.09*bow-.063*wind, .239+.118*tuck-.68*wind*tuck-.343*(smooth(.33,.427,t)-smooth(.471,.539,t)),-.102*tuck+.066*wind,'YXZ');
    axe.rotation.set(.012-.34*tuck-.085*wind,-.05-.14*tuck+.071*wind+.212*turn,.283+.451*tuck-.102*bend+.132*wind-.058*bow+.216*turn,'YZX');
    axe.position.set(-7.3-4.7*tuck+wind*1.6,9.12+9.33*tuck+2.6*turn+wind*2.1,17.83+3.74*tuck);
    ties.forEach(adjust=>adjust());
    cord.rotation.set(.18*tuck+.11*wind,.098*wind,-.23*flight+.23*Math.sin(tau*t+.47));
    // Pivot the wrist as the hand cuts across the strings. Keep the point of the pick at the string plane.
    const swing=4*tau*(t-.469)+pi+.99*Math.tanh((t-.469)*75)*smooth(.284,.414,t)*(1-smooth(.533,.697,t)), stroke=4.21*Math.sin(swing), attack=Math.cos(swing);
    const palm0=arms[0].palm,rot=.135*Math.sin(swing)+.04*attack;
    // Angle changes come from the wrist. The pick does not slip in the grip.
    palm0.rotation.set(.068*attack,.008-.021*attack,rot);
    const tip=pickTip.position.clone().applyEuler(pickMount.rotation).add(pickMount.position).applyEuler(palm0.rotation);
    palm0.position.set(5.84+.45*attack-tip.x,stroke-tip.y,3.11+.18*sq(stroke/4.21)-tip.z);
    const slide=39.8+3.8*Math.cos(tau*2*t+.63)+1.36*wind+4.8*turn+3.15*(smooth(.569,.605,t)-smooth(.643,.768,t));
    arms[1].palm.position.x=slide;arms[1].palm.rotation.y=.05*wind;
    // Ease individual fingertips off the fretboard between strokes.
    fretting.forEach((digit,i)=>{
      const arc=smooth(.548,.579,t)*(1-smooth(.641,.729,t));
      const a=arc*(i===3?.004:.18*sq(Math.sin((t-.582)*61+i*1.84)));
      digit.rotation.set(a,0,.34*a*(i-1.5));
      digit.position.set(0,1.65*Math.sin(a),.82*Math.sin(a));
    });
    for(const s of vibrato){
      const delta=stroke-s.y,energy=Math.exp(-.66*delta*delta);
      const coords=s.part.pos;
      for(let i=0;i<coords.length;i+=3){
        const d=(coords[i]-4.34)/64;
        coords[i+1]=s.base[i+1]+energy*.146*Math.sin((1-d)*pi*.45)*attack*(1-Math.min(1,Math.abs(d*2.4)));
      }
    }
    const reach=[];
    for(const {side,upper,lower,palm} of arms){
      const wrist=V(side>0?-1.72:-4.93,side>0?-4.27:1.46,side>0?-.5:-.91).applyEuler(palm.rotation).add(palm.position).applyEuler(axe.rotation).add(axe.position);
      const delta=wrist.clone().sub(upper.position),d=delta.length();
      reach.push(d);
      const dir=delta.clone().normalize(),l=(900-676+d*d)/(2*d);
      // Elbow stays outside of the rib cage. The fretting hand comes up from below the neck.
      const guide=V(side>0?.81-.24*turn:-1.46,side>0?-2.18:-.51+.36*bow,side>0?-.24+.955*turn:.52+.19*wind);
      const elbow=upper.position.clone().addScaledVector(dir,l).addScaledVector(guide.addScaledVector(dir,-guide.dot(dir)).normalize(),Math.sqrt(Math.max(0,900-l*l)));
      const orient=(group,to,len)=>{
        const v=to.clone().sub(group.position);
        group.scale.y=v.length()/len;group.quaternion.setFromUnitVectors(up,v.normalize());
      };
      if(side>0)lower.scale.x=lower.scale.z=.933;
      lower.position.copy(elbow);orient(upper,elbow,30);orient(lower,wrist,26);
    }
    const sole=[],gesture=[stroke,rot,slide,body.rotation.x,head.rotation.y,axe.rotation.z];
    for(const {side,leg,shin,foot} of legs){
      const front=side===1;
      const knee=spring*(1-tuck);
      const yaw=.138*tuck+side*(.16+.31*(1-tuck)+(front?.35:-.56)*tuck+.083*wind*tuck);
      const thigh=knee+(front?1.54+.45*wind:.205+.265*wind)*tuck;
      const calf=2*knee+(front?(2.04+.21*wind)*tuck-.65*kick:(2.32-.25*wind)*tuck);
      const toe=ball*(1-tuck)+(front?.62-.23*wind:1.14+.23*wind)*tuck;
      leg.rotation.set(-thigh,yaw,front?-.075*tuck:-(.48-.13*wind)*tuck,'YZX');shin.rotation.x=calf;
      foot.rotation.set(thigh-calf+toe,.064*wind*side*tuck,.09*wind*tuck);
      gesture.push(thigh,calf,toe);
      sole.push(hip-44*(Math.cos(thigh)+Math.cos(calf-thigh))-8*Math.cos(toe)-19.7*Math.sin(toe));
    }
    scene.rotation.set(tilt,angle,bank,'ZXY');scene.updateMatrixWorld(true);
    const size=210-15*tuck-8*sq(tuck),center=91+.75*lift+6*tuck;
    const offset=(6*Math.cos(angle)+18*Math.sin(angle))*tuck+6*Math.sin(angle);
    const project=node=>{
      const p=node.getWorldPosition(V());return [.5+(p.x-offset)/size,.5+(center-p.y)/size]
    };
    return {faceNormal:V(0,0,1).transformDirection(head.matrixWorld),hip,sole,center,offset,size,flight,bend,tuck,stroke,reach,gesture,points:pins.map(project),shadow:.5+center/size};
  }

  // Each edition has its own profile, facial planes, pattern cutting and strokes.
  // Bind them all to the same joints so changing editions never skips a frame.
  const portrait=parts.find(p=>p.node.parent===head&&p.atlas&&p.pos.length===pos.length);
  for(const part of parts){
    const parent=part.node.parent, face=part===portrait;
    const cotton=part.color===cottonWhite&&(parent===body||arms.some(a=>a.upper===parent))&&part.pos.length>830;
    const jeans=part.color===denim&&legs.some(a=>a.leg===parent||a.shin===parent);
    if(!face&&!cotton&&!jeans)continue;
    part.drawings=[part.pos];
    part.shading=[part.norm];
    for(let edition=1;edition<=4;edition++){
      const coords=part.pos.slice();
      for(let i=0;i<coords.length;i+=3){
        const x=coords[i],ax=Math.abs(x),y=coords[i+1],z=coords[i+2];
        if(face){
          const cheek=Math.exp(-sq((y-8.2)/2.4)),jaw=smooth(7,2.3,y),temple=smooth(11.8,16,y),
            nose=smooth(8.1,11,z),front=smooth(0,8,z),lash=Math.exp(-sq((ax-3.4)/2)-sq((y-10.5)/1.2));
          switch(edition){
            case 1: // Pointed lower face, high cheek and larger eyes, shorter nose.
              coords[i]*=1-.118*jaw+.035*cheek+.05*temple;
              coords[i+1]+=.17*cheek+.22*(y-10.5)*lash-.57*jaw;
              coords[i+2]+=.15*cheek*front-.61*nose+.25*lash;
              break;
            case 2: // Broad jaw with cut corners and a deep superciliary ridge.
              coords[i]*=1+.173*jaw+.032*cheek-.035*temple;
              coords[i+1]+=.3*jaw-.48*temple;
              coords[i+2]+=.37*front*Math.exp(-sq((y-12.1)/1.08))+.21*nose+.29*jaw;
              break;
            case 3: // Near life, with a stronger plane break at the temples.
              coords[i]*=1+.025*cheek-.017*temple;
              coords[i+2]+=.14*front*cheek+.07*lash;
              break;
            case 4: // Narrow, long, tapering drypoint.
              coords[i]*=1-.04*cheek-.046*temple-.046*jaw;
              coords[i+1]+=.68*temple-.3*jaw;
              coords[i+2]+=.34*nose-.29*jaw;
              break;
          }
        }else{
          const a=Math.atan2(z,x),cuff=parent===body?smooth(55,45,y):1;
          // Denim stacks, the hem and the outer contour of the sleeve follow the limb.
          const crease=Math.cos(4*a+.22*y)*Math.sin(y*.51+2*a);
          const bell=jeans?smooth(-20,-39,y):parent===body?smooth(29,0,y):smooth(6,14,y);
          let bias=[0,-.044+.11*bell,.069-.04*bell,.016,.022-.071*bell][edition];
          const width=1+cuff*(bias+[0,.079,.043,.028,.068][edition]*crease);
          coords[i]*=width;
          coords[i+2]*=1+cuff*((width-1)*.58+.014*Math.cos(6*a+edition));
          if(edition===1||edition===4)coords[i+1]+=cuff*bell*Math.cos(3*a+edition)*.75;
        }
      }
      part.drawings.push(coords);
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(coords,3));
      g.setIndex(new T.BufferAttribute(part.idx,1));g.computeVertexNormals();
      part.shading.push(g.attributes.normal.array);
    }
  }
  // Taper a ribbon across the sculpted surface, rather than painting on the screen.
  // Coordinates are landmarks in the original front drawing.
  function pen(edition,shade,width,knots){
    const surface=portrait.drawings[edition],points=[],faces=[];
    const lift=(X,Y)=>{
      let j=0;while(j<scan.length-2&&scan[j+1][0]<Y)j++;
      function row(j){
        const x=(X-371-smooth(226,473,Y)*(1-smooth(550,719,Y))*6)/.987;
        const s=Math.asin(Math.min(.998,Math.abs(x)/scan[j][1]))*count/tau;
        const u=Math.floor(s),t=s-u,base=j*count;
        const at=n=>3*(base+(x<0?(count-n)%count:n));
        let l=at(u),r=at(u+1);
        return V(...[0,1,2].map(k=>lerp(surface[l+k],surface[r+k],t)))
      }
      const q=row(j).lerp(row(j+1),(Y-scan[j][0])/(scan[j+1][0]-scan[j][0]));
      q.z+=.046;return q;
    };
    const path=new T.CatmullRomCurve3(knots.map(vec)),n=Math.max(6,Math.ceil(path.getLength()/8));
    for(let i=0;i<=n;i++){
      const t=i/n,q=path.getPoint(t),d=path.getTangent(t),r=width*(.055+.945*Math.sin(pi*t)**.68);
      for(let s of [-1,1])points.push(...lift(q.x+s*d.y*r,q.y-s*d.x*r).toArray());
      if(i){const l=i*2;faces.push(l-2,l-1,l,l,l-1,l+1)}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(faces);
    mesh(head,geo,shade);
    const p=parts.at(-1);p.only=edition;p.pen=true;
  }
  for(let s of [-1,1]){
    const trace=(ed,c,w,...points)=>pen(ed,c,w,points.map(([x,y])=>[371+s*x,y-(s===1?3:0),0]));
    // Shape the iris and leave ink-free catchlights above the pupil.
    for(const ed of [1,2,4]){
      const ring=ed===1?26:22,c=ed===4?243:9,w=ed===1?4:2.7;
      trace(ed,c,w,[117-ring,405],[117-ring*.72,426],[117,435],[117+ring*.69,428],[117+ring,404]);
      if(ed!==4)trace(ed,c,ed===1?14:11,[116,394],[117,408],[118,425]);
      trace(ed,248,4,[113,401],[118,405],[121,405]);
    }
    trace(1,8,10,[39,394],[88,368],[166,351],[219,343]);
    trace(1,8,5,[48,432],[91,401],[133,394],[166,401],[202,416]);
    trace(1,8,2.2,[65,440],[117,444],[173,431]);
    trace(1,8,1.9,[165,454],[126,467],[91,464]);
    trace(1,8,2.8,[192,498],[165,522],[131,537]);
    trace(1,8,3,[52,532],[70,580],[42,597]);
    trace(1,8,4,[12,683],[77,685],[124,694]);
    for(let i=0;i<7;i++)trace(1,8,2,[181-i*6,515+i*5],[159-i*6,547+i*5]);
    for(let i=0;i<6;i++){
      const u=i*12;
      trace(1,15,2,[56+u,660+u*.31],[45+u,625+u*.31],[34+u,614+u*.3]);
      trace(1,15,2,[61+u,805-u*.62],[69+u,777-u*.59]);
    }
    trace(1,20,2,[73,171],[120,140],[206,133]);
    trace(2,12,14,[34,393],[86,365],[153,354],[215,356]);
    trace(2,12,5,[53,427],[99,397],[152,399],[205,420]);
    trace(2,12,4,[62,450],[116,452],[171,442]);
    trace(2,12,3,[214,460],[194,496],[176,510]);
    trace(2,12,6,[25,599],[63,585],[68,551]);
    trace(2,12,4,[67,613],[116,656],[140,700]);
    trace(2,12,7,[29,721],[81,713],[128,692]);
    trace(2,235,5,[84,516],[129,503],[181,473]);
    trace(2,235,3,[138,320],[199,307],[225,280]);
    trace(2,240,4,[92,175],[167,159],[212,206]);
    trace(2,20,3.3,[176,612],[163,647],[145,682]);
    trace(3,31,3,[63,417],[118,393],[184,411]);
    trace(3,216,2,[64,440],[117,444],[169,430]);
    trace(4,246,4,[35,391],[96,344],[216,354]);
    trace(4,244,2,[51,385],[127,366],[185,364]);
    trace(4,245,4,[50,426],[114,393],[188,419]);
    trace(4,246,3,[68,441],[124,444],[173,425]);
    trace(4,240,3,[69,454],[122,468],[166,460]);
    trace(4,235,2,[31,423],[39,484],[48,512]);
    trace(4,245,3,[61,541],[68,575],[32,592],[6,592]);
    trace(4,241,3.3,[173,485],[145,514],[107,546]);
    trace(4,240,4,[0,694],[76,686],[125,696]);
    trace(4,246,2,[1,712],[58,716],[105,700]);
    trace(4,245,3,[198,640],[164,714],[69,811],[8,836]);
    for(let i=0;i<9;i++)trace(4,233,1.65,[168-i*7,651+i*10],[139-i*8,713+i*10]);
  }

  return {pose,parts,head,handLandmarks:{pick:pickTip,neckThumb,axe}};
}

// Orthographic depth raster and a two-pass pencil screen. No frame assets or network calls.
function render(model,N,atlas=null,flatten=false,H=N){
  const span=Math.min(N,H);
  const depth=new Float32Array(N*H),tone=new Uint8ClampedArray(N*H),paper=new Uint8ClampedArray(N*H*4);
  const matter=new Uint8Array(N*H);
  let tex,material,block,jersey,press;
  // A broad brush value scale for the cel cuts, shared by adjacent texels.
  // Retain the original stroke detail for the graphite and signal drawings.
  let planes;
  function planesForInk(){
    const w=1536,h=1024,d=6,n=d*2+1,tmp=new Uint8Array(w*h),m=new Uint8Array(w*h);
    for(let j=0;j<w*h;j+=w){
      let v=0;
      for(let u=-d;u<=d;u++)v+=atlas[j+Math.max(0,u)];
      for(let i=0;i<w;i++){
        tmp[j+i]=v/n;v+=atlas[j+Math.min(w-1,i+d+1)]-atlas[j+Math.max(0,i-d)];
      }
    }
    for(let i=0;i<w;i++){
      let v=0;
      for(let u=-d;u<=d;u++)v+=tmp[i+w*Math.max(0,u)];
      for(let j=0;j<h;j++){
        m[j*w+i]=v/n;v+=tmp[i+w*Math.min(h-1,j+d+1)]-tmp[i+w*Math.max(0,j-d)];
      }
    }
    return m
  }
  const grain=new Float32Array(N*H);
  let seed=2116;const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
  for(let i=0;i<grain.length;i++)grain[i]=rnd()-.5;
  function triangle(v,a,b,c){
    let x=v[a],y=v[a+1],dx=v[b]-x,dy=v[b+1]-y,ex=v[c]-x,ey=v[c+1]-y;
    let det=dx*ey-ex*dy;if(Math.abs(det)<.003)return;
    let left=Math.max(0,Math.ceil(x+Math.min(0,dx,ex))),right=Math.min(N-1,Math.floor(x+Math.max(0,dx,ex)));
    let top=Math.max(0,Math.ceil(y+Math.min(0,dy,ey))),bottom=Math.min(H-1,Math.floor(y+Math.max(0,dy,ey)));
    let ux=ey/det,uy=-ex/det,vx=-dy/det,vy=dx/det;
    let za=v[a+2],zb=v[b+2]-za,zc=v[c+2]-za;
    for(let j=top;j<=bottom;j++){
      let p=(left-x)*ux+(j-y)*uy,q=(left-x)*vx+(j-y)*vy;
      for(let i=left,k=j*N+left;i<=right;i++,k++,p+=ux,q+=vx){
        if(p<-.00005||q<-.00005||p+q>1.00005)continue;
        let z=za+p*zb+q*zc;
        if(z>=depth[k]){
          depth[k]=z;matter[k]=material;
          if(jersey){
            // Use the resting mesh as print coordinates so the ink follows the cloth.
            const aa=a*.75,bb=b*.75,cc=c*.75,w=1-p-q;
            const t=jersey[aa+1]*w+jersey[bb+1]*p+jersey[cc+1]*q;
            if(t>=0&&t<256&&jersey[aa+2]*w+jersey[bb+2]*p+jersey[cc+2]*q>0){
              const s=jersey[aa]*w+jersey[bb]*p+jersey[cc]*q;
              if(s>=0&&s<256&&press[(t|0)*256+(s|0)]){
                matter[k]=1;tone[k]=21;continue
              }
            }
          }
          if(tex){
            // Barycentric UVs for the front and side projections on the sculpted skull.
            const aa=a*1.25,bb=b*1.25,cc=c*1.25,w=1-p-q;
            const mix=tex[aa+4]*w+tex[bb+4]*p+tex[cc+4]*q;
            const fx=(tex[aa]*w+tex[bb]*p+tex[cc]*q+.5)|0;
            const fy=(tex[aa+1]*w+tex[bb+1]*p+tex[cc+1]*q+.5)|0;
            const sx=(tex[aa+2]*w+tex[bb+2]*p+tex[cc+2]*q+.5)|0;
            const sy=(tex[aa+3]*w+tex[bb+3]*p+tex[cc+3]*q+.5)|0;
            let elev=atlas[fy*1536+fx]*(1-mix)+atlas[sy*1536+sx]*mix;
            if(block){
              const flat=planes[fy*1536+fx]*(1-mix)+planes[sy*1536+sx]*mix;
              elev=flat+(elev-flat)*(block===2?.19:.27);
            }
            tone[k]=material===5?.84*elev+.16*(v[a+3]+p*(v[b+3]-v[a+3])+q*(v[c+3]-v[a+3])):elev;
          }else tone[k]=v[a+3]+p*(v[b+3]-v[a+3])+q*(v[c+3]-v[a+3]);
        }
      }
    }
  }
  return function paint(state,style=0){
    block=atlas&&(style===1||style===2)?style:0;
    if(block&&!planes)planes=planesForInk();
    const zoom=span/state.size,cy=H*.5+zoom*state.center;
    depth.fill(-500);paper.fill(0);tone.fill(0);
    for(let m of model.parts){
      if(m.only&&m.only!==style)continue;
      tex=atlas?m.atlas:null;jersey=m.printUV;press=m.press;
      material=m.tee?7:m.pen?6:m.neck?5:tex?2:m.color<0?3:m.color===211?4:m.color<120?1:0;
      const e=m.node.matrixWorld.elements,p=m.drawings?.[style]||m.pos,n=m.shading?.[style]||m.norm,v=m.vertices,ic=m.idx,c=m.color;
      for(let i=0,a=0;i<p.length;i+=3,a+=4){
        const x=p[i],y=p[i+1],z=p[i+2];
        v[a]=N*.5+zoom*(-state.offset+x*e[0]+y*e[4]+z*e[8]+e[12]);
        v[a+1]=cy-zoom*(x*e[1]+y*e[5]+z*e[9]+e[13]);
        v[a+2]=x*e[2]+y*e[6]+z*e[10]+e[14];
        const xx=n[i],yy=n[i+1],zz=n[i+2];
        let nx=xx*e[0]+yy*e[4]+zz*e[8],ny=xx*e[1]+yy*e[5]+zz*e[9],nz=xx*e[2]+yy*e[6]+zz*e[10];
        const light=(nz<0?-1:1)*(-.52*nx+.72*ny+.44*nz),rim=1-Math.abs(nz);
        if(material===7){
          // Keep the cool white jersey readable against both the rim and the strap.
          v[a+3]=Math.min(252,208+58*light-58*Math.max(0,-light)+13*rim);
        }else if(material===6)v[a+3]=c;
        else if(material===4||material===5){
          const neck=m.neck?Math.max(0,Math.min(1,(y-53)/9)):0;
          v[a+3]=Math.max(12,Math.min(250,material===5?133+76*light+7*rim-65*neck-15*Math.sin(2.14*Math.abs(x)-.82*(y-53)):136+122*light+28*rim));
        }else if(material===1){
          v[a+3]=Math.min(198,c*(.62+.95*light)+87*rim*rim+10*Math.max(0,-nx));
        }else v[a+3]=Math.min(251,c*(.726+.465*light)+29*rim);
      }
      if(ic){for(let i=0;i<ic.length;i+=3)triangle(v,ic[i]*4,ic[i+1]*4,ic[i+2]*4)}
      else for(let i=0;i<v.length;i+=12)triangle(v,i,i+4,i+8);
    }
    // Paper, edge weights and shadow blocks follow the chosen drawing.
    const rim=span>=810?2:1,rN=rim*N,R=Math.max(3,Math.min(23,Math.round(zoom*1.52))),RN=R*N;
    const pitch=Math.max(2.6,span/174);
    const bg=[[16,16,17],[242,237,222],[25,15,38],[8,16,23],[24,16,17]][style]||[16,16,17];
    const pulse=(state.phase||0)*tau,beating=Math.sin(3*pulse+.2);
    const ink=style===1,neon=style===2,scan=style===3,print=style===4;
    const cuts=scan?Math.round(37*beating+17*Math.sin(6*pulse)):0;
    const off=Math.max(1,Math.round(span/240)),band=Math.max(1,span/500);
    const shades=[[26,13,40],[83,26,67],[183,62,73],[248,134,81],[255,219,157]],
      fabric=[[19,11,35],[42,29,70],[81,46,112],[102,122,170],[62,226,220]],
      enamel=[[24,13,43],[61,36,106],[147,115,155],[247,193,170],[255,246,214]];
    for(let y=0,k=0;y<H;y++){
      // The waveform is phase locked. The last scanline and the first join, even on replay.
      const channel=scan?Math.abs((y/band+cuts+720)%80-40):100;
      const breakUp=scan?Math.abs((y/band+11*beating+460)%196-96):100;
      const slip=channel<1.3?Math.round(span*.018*Math.cos(pulse*6+y*.018)):
        breakUp<3.1?Math.round(span*.011*Math.sin(pulse*4+.9)):0;
      if(flatten&&slip){
        for(let col=slip>0?0:N+slip;col<(slip>0?slip:N);col++){
          const q=(k+col)*4;paper[q]=bg[0];paper[q+1]=bg[1];paper[q+2]=bg[2];paper[q+3]=255;
        }
      }
      const weave=(y%5===0?.79:1)*(channel<2.9?.8:1);
      for(let x=0;x<N;x++,k++){
        const z=depth[k],j=(k+slip)*4;
        if(x+slip<0||x+slip>=N)continue;
        if(z===-500){
          if(flatten||!atlas){
            paper[j]=atlas?bg[0]:255;paper[j+1]=atlas?bg[1]:255;paper[j+2]=atlas?bg[2]:255;paper[j+3]=255;
          }
          continue;
        }
        const edge=Math.min(depth[k-rim],depth[k+rim],depth[k-rN],depth[k+rN]);
        const cut=Math.min(depth[k-1],depth[k+1],depth[k-N],depth[k+N]);
        let g=grain[k],b=tone[k],m=matter[k],skin=m===4||m===5;
        const n=grain[(x+2*y+((x+y)>>5))*3]+grain[(y*9+x*4)]+.38*grain[(x+3*(H-y))*4];
        const ao=(depth[k-N*3]>z+1.6)+(depth[k+N*3]>z+1.6)+(depth[k-3]>z+1.6)+(depth[k+3]>z+1.6);
        if(m===2||m===5){
          // Keep the approved front and profile plates intact.
          b=Math.min(255,Math.max(7,(b-132)*(1+Math.min(.36,state.zoom*.05||0))+122+g*7))*(1-.052*ao);
          if(z-cut>1.5&&cut!==-500)b*=.32;
        }else if(m!==3&&m!==6){
          // Contact darkening along the jaw, sleeves, knees and finger joints.
          const occlusion=(depth[k-RN]>z+1.1)*1.65+(depth[k+RN]>z+1.3)*.25+(depth[k-R]>z+1.26)*.8+(depth[k+R]>z+1.34)*.5+
            (depth[k-RN*2-R]>z+2.56)*.8+(depth[k-R-RN]>z+1.72)*.65+(depth[k+R-RN]>z+1.9)*.54;
          const incline=x*.72+y+.212*z+grain[(y*11+x)>>3]*.32;
          const diag=(incline+N)%pitch;
          const cross=(x-y*.53+.114*z+N*4)%(pitch*1.16);
          const strokes=(diag<pitch*.27+.43*g?1:0)+(cross<pitch*.18+.37*g&&b<159?.84:0);
          const thin=grain[(x+y*2)>>2]+grain[(x*2+y)>>4];
          if(m===7){
            b=(b-10*occlusion)*(1-.115*ao)+g*13+n*7-strokes*.13*(253-b);
            if(z-cut>1.4)b=56+g*22;
            else if(z-edge>2.2)b*=.65;
          }else if(skin){
            b=(b-11*occlusion)*(1-.134*ao);
            const pressure=Math.min(1,Math.max(.08,(244-b)*.0065));
            b+=pressure*(63*g+33*n+16*thin-38*strokes+9)+10*g;
            if(z-cut>.91&&cut!==-500)b*=.26;
            else if(z-edge>1.6&&edge!==-500)b*=.63;
            if(z-cut>.45&&g<-.31)b*=.41;
          }else if(m===1){
            b=(b*.91-3.1*occlusion+g*(16+b*.32)+n*18+thin*7)*(1-.13*ao);
            if(strokes>.9&&b>28)b+=b*.38;
            if(z-cut>1.65)b=125+g*105+n*39;
            else if(z-edge>2.2)b=13;
          }else{
            b=(b-8.5*occlusion)*(1-.16*ao);
            b+=g*23+(n*32+thin*15-23*strokes)*Math.min(1,(257-b)*.007);
            if(z-cut>1.22)b=21+g*16;
            else if(z-edge>2)b=Math.min(b,55+g*48);
          }
        }
        if(edge===-500)b=(ink?28:m===1?213:200)+g*58+n*23;
        b=Math.min(255,Math.max(6,b));
        let r=b,v=b*.986,f=b*.943+1;
        if(ink){
          // Black ink and two densities of printed screentone on ivory stock.
          const u=(x+.47*y)%pitch-pitch*.5,w=(y-.47*x+N*3)%pitch-pitch*.5;
          const dot=(u*u+w*w)/(pitch*pitch);
          const line=z-cut>1.51||z-edge>2.23;
          const q=line?14:b<66?11:b>192?247:dot<.36-b*.00162?24:235;
          const h=m===2||m===5?b*.22+q*.78:q+g*8;
          r=h;v=h*.981;f=h*.922;
        }else if(neon){
          // Violet shadows, coral transitions, warm direct light and cyan contour.
          const human=m===2||skin;
          const light=human?shades:m===1?fabric:enamel;
          if(!human||m===4)b=.82*tone[k]+.18*b;
          if(m===6)b=tone[k];
          const i=b<39?0:b<90?1:b<149?2:b<207?3:4;
          const tint=light[i],mix=.145*b+9*g;
          r=tint[0]*.9+mix;v=tint[1]*.9+mix;f=tint[2]*.9+mix;
          if(z-cut>1.18||z-edge>2.5||m===6&&b<90){r=16;v=9;f=31}
          if(edge===-500){r=51;v=240;f=225}
        }else if(scan){
          const delta=((tone[k-off]||0)-(tone[k+off]||0))*(channel<4?1.5:.98);
          const h=(m===1?(b<41?b*.69:b*.94+3):b)*weave;
          r=h*.86+delta*.69+6;v=h*1.02-delta*.57+10;f=h*1.03-delta*.42+15;
          if(m===7){
            r=.986*h+delta*.57;v=1.005*h-delta*.49+2;f=1.02*h-delta*.4+5;
          }
          if(edge===-500){r=46;v=240;f=234}
        }else if(print){
          // Drypoint. Describe the form by reflected edges, tendon lines and white hatch marks.
          const inkEdge=Math.abs(tone[k-rim]-tone[k+rim])+Math.abs(tone[k-rN]-tone[k+rN]);
          const texture=Math.abs((x+.64*y+g+.32*z)%(pitch*1.7)-pitch*.85);
          const cutLine=z-cut>1.08||z-edge>2.1||edge===-500;
          let stroke=cutLine?.99:m===6?1:inkEdge>(m===2?158:95)?.8:0;
          if(texture<.56&&((m===2||m===5)?b<123&&b>37:m===1?b>74:m===4?b>173:b<176))stroke=.58;
          if(!cutLine&&m===2&&b<34)stroke=Math.max(.31,stroke);
          stroke*=.93+g*.13;
          r=26+stroke*232;v=18+stroke*221;f=19+stroke*199;
          if(m===1&&texture<.5&&b>94&&!cutLine){r=226;v=53;f=42}
        }
        if(m===6&&ink){r=tone[k];v=.97*r;f=.92*r}
        if(m===3){r=ink?205:255;v=neon?222:scan?36:61;f=scan?98:neon?55:44}
        paper[j]=r;paper[j+1]=v;paper[j+2]=f;paper[j+3]=255;
      }
    }
    return paper;
  }
}

// The viewport is the film gate. The empty space between the two bars sets
// scale, but never clips the subject when the camera moves behind the copy.
function stageLens(f,w,h,top,fold){
  const room=fold-top,phone=w<=750,detail=smooth(1.1,3.5,f.zoom);
  return {x:w*(phone?.46:.657-.02*detail),y:top+room*(.5-.013*detail),
    span:Math.min(room*(1.035+.085*detail),w*(phone?1.11:.64),h*1.16)}
}
// Deterministic points in a cylindrical volume. ZXY is also the rig's rotation
// order. Distant layers receive less of the dolly than the nearest chips do.
const flares=(()=>{
  let seed=19563;
  const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  return Array.from({length:285},(_,i)=>{
    const a=rand()*tau,r=.16+1.8*Math.sqrt(rand()),kind=i<18?2:i<60?1:0;
    return {kind,x:r*Math.cos(a),z:r*Math.sin(a),f:rand(),turn:rand()*tau,
      rate:kind===2?2:1,slip:.35+rand()*.58,radius:.42+rand()**3*.94,shade:rand()}
  });
})();
function trailField(s){
  const a=s.angle,ct=Math.cos(s.tilt),st=Math.sin(s.tilt),cy=Math.cos(a),sy=Math.sin(a),
    cb=Math.cos(s.bank),sb=Math.sin(s.bank),t=s.elapsed;
  const dolly=Math.pow(s.zoom,.31);
  return flares.map(o=>{
    const step=(o.f+o.rate*t)%1;
    const y=(.5-step)*2.7,x=o.x-y*o.slip;
    const xx=cy*x+sy*o.z,z=cy*o.z-sy*x,yy=ct*y-st*z,zz=st*y+ct*z;
    const k=dolly/(1.26-.21*zz),twist=o.turn+tau*t+a;
    const edge=smooth(0,.08,step)*(1-smooth(.88,1,step));
    const vx=cy*o.slip,vy=st*sy*o.slip-ct;
    return {x:(cb*xx-sb*yy)*k+(s.panX-s.offset/750)*k,
      y:-(sb*xx+cb*yy)*k+(s.panY+(s.center-105)/700)*k,
      dx:(cb*vx-sb*vy)*k,dy:-(sb*vx+cb*vy)*k,spin:twist,
      opacity:edge*(.22+.78*o.shade)*(o.kind===2?Math.sin(pi*step)**6:.78),
      kind:o.kind,size:o.radius*k,shade:o.shade}
  });
}
function drawSky(ctx,shot,style,lens){
  const span=lens.span;
  const tint=['#bfcad8','#40372d','#b888ff','#a4dfef','#e3b085'][style];
  const shine=['#fffaf2','#9f2c21','#49e9d9','#59eef5','#ff694f'][style];
  ctx.save();
  ctx.globalCompositeOperation='destination-over';
  const w=ctx.canvas.width,h=ctx.canvas.height;
  for(const p of trailField(shot)){
    const x=lens.x+span*p.x,y=lens.y+span*p.y;
    if(x<-.35*span||x>w+.35*span||y<-.35*span||y>h+.35*span||p.opacity<.045)continue;
    const r=Math.max(.46,p.size*span/540);
    ctx.fillStyle=p.shade>.88?shine:tint;
    if(p.kind===2){
      const tail=(.07+.15*p.shade)*span;
      const dx=tail*p.dx,dy=tail*p.dy;
      const streak=ctx.createLinearGradient(x,y,x-dx,y-dy);
      streak.addColorStop(0,shine);streak.addColorStop(.26,tint);streak.addColorStop(1,tint+'00');
      ctx.globalAlpha=p.opacity*.84;ctx.strokeStyle=streak;ctx.lineWidth=Math.min(2,r*1.43);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-dx,y-dy);ctx.stroke();
      ctx.fillRect(x-r,y-r,2*r,2*r);
    }else if(p.kind){
      const d=r*(3+5*p.shade);
      ctx.save();ctx.translate(x,y);ctx.rotate(p.spin);
      ctx.scale(.3+.7*Math.abs(Math.sin(p.spin*2)),1);
      ctx.globalAlpha=p.opacity*.33;
      ctx.beginPath();ctx.moveTo(-d*.53,0);ctx.lineTo(-d*.29,-d*.81);ctx.lineTo(d*.45,-d*.43);ctx.lineTo(d*.2,d*.87);ctx.closePath();ctx.fill();
      ctx.fillStyle=shine;ctx.globalAlpha=p.opacity*.50;
      ctx.beginPath();ctx.moveTo(-d*.29,-d*.81);ctx.lineTo(d*.45,-d*.43);ctx.lineTo(0,-d*.29);ctx.closePath();ctx.fill();ctx.restore();
    }else{
      ctx.globalAlpha=p.opacity*.76;ctx.fillRect(x,y,Math.min(3,1.5*r),Math.min(3,1.5*r));
    }
  }
  ctx.restore();
}

function mount(T,canvas,image,ui){
  const sheet=document.createElement('canvas');sheet.width=1536;sheet.height=1024;
  const paper=sheet.getContext('2d');paper.drawImage(image,0,0,sheet.width,sheet.height);
  const bytes=paper.getImageData(0,0,sheet.width,sheet.height).data,atlas=new Uint8Array(bytes.length/4);
  for(let p=0;p<atlas.length;p++)atlas[p]=bytes[4*p];
  sheet.width=sheet.height=1;
  const scene=rig(T),ctx=canvas.getContext('2d'),listeners=new AbortController();
  const on=(el,type,fn,opts={})=>el.addEventListener(type,fn,{...opts,signal:listeners.signal});
  const within=(a,x,b)=>Math.min(b,Math.max(a,x));
  const neutral=()=>({yaw:0,tilt:0,panX:0,panY:0,scale:1});
  let displayed=null;
  let view=neutral(),panMode=false,lastStop=-1,playing=false,t=0,request=0;
  let timer=0,then=0,prevPaint=0,limit=854,dead=false,hover=false,tween=null,cap=1440;
  const air=canvas.closest('.air'),caption=air.querySelector('.caption');
  let measure;
  function layout(){
    const bounds=air.getBoundingClientRect(),gate=canvas.getBoundingClientRect();
    const portable=gate.width<=750;
    measure={top:bounds.top-gate.top,fold:(portable?caption.getBoundingClientRect().top:bounds.bottom)-gate.top};
    const cam=canvas.closest('.camera');
    cam.style.setProperty('--roof',measure.top+'px');
    cam.style.setProperty('--floor',(gate.height-measure.fold)+'px');
  }
  layout();
  const buffers=new Map();
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  const pointers=new Map(),bar=ui.slider;
  // Render the paused drawing at print detail. A smaller buffer keeps live drags responsive.
  function draw(precise=false,cut=t){
    const w0=canvas.clientWidth,h0=canvas.clientHeight;
    if(!w0||!h0)return;
    const dpr=Math.min((devicePixelRatio||1)*1.35,(precise?cap:limit)/Math.sqrt(w0*h0),1680/Math.max(w0,h0));
    const n=Math.max(1,Math.round(w0*dpr)),h=Math.max(1,Math.round(h0*dpr)),key=n+'x'+h;
    if(!buffers.has(key)){
      if(buffers.size>=3)buffers.delete(buffers.keys().next().value);
      buffers.set(key,render(scene,n,atlas,false,h));
    }
    displayed={...(typeof cut==='number'?clock(cut):cut)};
    const shot=frame(scene,displayed,view);
    const lens=stageLens(shot,w0,h0,measure.top,measure.fold);
    lens.x*=n/w0;lens.y*=h/h0;lens.span*=n/w0;
    Object.assign(shot,{elapsed:displayed.elapsed,tilt:displayed.tilt+view.tilt,bank:displayed.bank,panX:view.panX,panY:view.panY});
    // Translate the orthographic projection, keeping the entire output buffer.
    const gate={...shot,size:shot.size*Math.min(n,h)/lens.span,
      offset:shot.offset+(n*.5-lens.x)*shot.size/lens.span,
      center:shot.center+(lens.y-h*.5)*shot.size/lens.span};
    const before=performance.now();
    const data=buffers.get(key)(gate,ui.style());
    if(canvas.width!==n||canvas.height!==h){canvas.width=n;canvas.height=h}
    ctx.putImageData(new ImageData(data,n,h),0,0);
    drawSky(ctx,shot,ui.style(),lens);
    if(!precise&&performance.now()-before>49&&limit>432)limit-=64;
    if(lastStop!==shot.index){lastStop=shot.index;ui.select(lastStop)}
    bar.value=Math.round(t*10000);
    ui.progress(t,duration,shot.angle-cuts[0][1],shot.zoom);
  }
  function loop(now){
    request=0;
    if(dead||document.hidden)return;
    if(tween){
      const u=within(0,(now-tween.start)/tween.length,1),k=u*u*(3-2*u);
      const {src,dst,fromView}=tween;
      const c={...dst,from:src.blend>.5?src.to:src.from,to:dst.blend>.5?dst.to:dst.from,blend:k*dst.zoom/lerp(src.zoom,dst.zoom,k)};
      for(const key of ['angle','tilt','bank','zoom','phase'])c[key]=lerp(src[key],dst[key],k);
      c.angle=src.angle+tween.travel*k;
      const progress=(dst.phase-src.phase+1)%1;
      c.elapsed=(src.elapsed+((dst.elapsed-src.elapsed+1)%1)*k)%1;
      c.phase=(src.phase+(progress>1-1e-6?0:progress)*k)%1;
      // A short pull back restores spatial context when moving between two details.
      if(tween.travel>2.2){
        const pull=1-Math.sin(pi*k)**2;
        c.zoom=lerp(1,c.zoom,pull);
        if(k<.5){c.to=0;c.blend=smooth(0,.36,k)}
        else{c.from=0;c.blend=smooth(.64,1,k)}
      }else c.zoom/=1+Math.sin(pi*k)**2*(src.zoom>2&&dst.zoom>2?1.25:.26);
      for(const key in view)view[key]=lerp(fromView[key],neutral()[key],k);
      if(u<1){draw(false,c);queue();return}
      tween=null;view=neutral();draw(true);return;
    }
    if(playing&&!hover){
      if(!then)then=now;
      if(now-prevPaint>=1000/30-1){
        t=(t+Math.min(100,now-then)/(duration*1000))%1;
        then=prevPaint=now;draw();
      }
      queue();
    }else draw();
  }
  function queue(){if(!dead&&!request)request=requestAnimationFrame(loop)}
  function refine(){
    clearTimeout(timer);timer=setTimeout(()=>{
      if(!dead&&!playing&&!tween&&!pointers.size&&!document.hidden)draw(true);
    },155);
  }
  function play(run){
    playing=run;then=0;tween=null;clearTimeout(timer);
    ui.playing(playing);
    if(run){view=neutral();hover=false;queue()}
    else refine();
  }
  function pause(){if(playing||tween)play(false)}
  function select(i,go=false){
    const src={...(displayed||clock(t))},dst=clock(stops[i]);
    const old=t;t=go?0:stops[i];play(go);
    if(!go&&!reduce.matches&&(Math.abs(t-old)>.01||Math.abs(view.yaw)>.001||Math.abs(src.angle-dst.angle)>.001)){
      const sweep=((dst.angle-src.angle-view.yaw)%tau+tau)%tau;
      const travel=sweep>tau-1e-6?0:sweep;
      src.angle+=view.yaw;
      tween={src,dst,travel,fromView:{...view,yaw:0},start:performance.now(),length:Math.min(1650,640+travel*169)};
    }else {view=neutral();refine()}
    queue();
  }
  function manual(){pause();queue();refine()}
  function zoom(factor){
    const native=clock(t).zoom;
    view.scale=within(.54/native,view.scale*factor,9.4/native);manual()
  }
  function drag(x,y,pan){
    if(pan){
      const panBound=within(.35,clock(t).zoom*view.scale*.44,2.5);
      view.panX=within(-panBound,view.panX+x,panBound);view.panY=within(-panBound,view.panY+y,panBound)
    }else{
      view.yaw+=x*5.3;view.tilt=within(-1.14,view.tilt+y*2.6,1.14)
    }
    manual()
  }
  function mode(p){panMode=p;canvas.classList.toggle('pan',p);ui.mode(p)}
  ui.steps.forEach((btn,i)=>on(btn,'click',()=>select(i)));
  on(ui.run,'click',()=>play(!playing));
  on(ui.restart,'click',()=>select(0,true));
  on(ui.next,'click',()=>{
    const i=clock(t).index;
    const next=i?i+1:stops.findIndex((s,j)=>j>0&&s>t);
    select(next>0&&next<stops.length?next:0)
  });
  on(ui.reset,'click',()=>{view=neutral();manual()});
  on(ui.orbit,'click',()=>mode(false));on(ui.pan,'click',()=>mode(true));
  ui.zoom.forEach(btn=>on(btn,'click',()=>zoom(+btn.dataset.zoom)));
  on(bar,'input',()=>{t=Number(bar.value)/10000;view=neutral();manual()});
  on(bar,'pointerdown',pause);
  on(ui.jumpLink,'pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
  on(ui.jumpLink,'pointerleave',()=>{hover=false;then=0;if(playing)queue()});
  on(ui.jumpLink,'focus',pause);
  let moved=false,wasPlaying=false;
  on(canvas,'pointerdown',e=>{
    if(e.button>1)return;
    if(!pointers.size){wasPlaying=playing;moved=false}
    else moved=true;
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('held');pause()
  });
  on(canvas,'pointermove',e=>{
    const p=pointers.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(!moved&&Math.hypot(dx,dy)<3)return;
    moved=true;
    let w=Math.min(canvas.clientWidth,canvas.clientHeight)||1;
    if(pointers.size>1){
      const q=Array.from(pointers.values()).find(v=>v!==p);
      const dist=Math.max(8,Math.hypot(q.x-p.x,q.y-p.y));
      zoom(Math.max(8,Math.hypot(q.x-e.clientX,q.y-e.clientY))/dist);
      drag(dx/(2*w),dy/(2*w),true);
    }else drag(dx/w,dy/w,panMode||e.shiftKey||e.buttons===4);
    p.x=e.clientX;p.y=e.clientY
  });
  function lift(e){
    if(!pointers.delete(e.pointerId)||pointers.size)return;
    canvas.classList.remove('held');
    if(!moved&&e.type==='pointerup')play(!wasPlaying);else refine()
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])on(canvas,type,lift);
  on(canvas,'wheel',e=>{
    e.preventDefault();zoom(Math.exp(-within(-170,e.deltaY*(e.deltaMode?15:1),170)*.0027))
  },{passive:false});
  on(canvas,'keydown',e=>{
    const p=e.shiftKey||panMode;
    switch(e.key){
      case 'ArrowRight':drag(.046,0,p);break;
      case 'ArrowLeft':drag(-.046,0,p);break;
      case 'ArrowUp':drag(0,-.055,p);break;
      case 'ArrowDown':drag(0,.055,p);break;
      case ' ':case 'Enter':play(!playing);break;
      case '=':case '+':zoom(1.24);break;
      case '-':zoom(.80);break;
      case 'Home':case '0':select(0);break;
      default:return
    }
    e.preventDefault()
  });
  on(document,'visibilitychange',()=>{then=0;if(!document.hidden){queue();refine()}});
  on(reduce,'change',()=>{if(reduce.matches)pause()});
  const resize=new ResizeObserver(()=>{layout();queue();refine()});resize.observe(canvas);resize.observe(air);resize.observe(caption);
  if(reduce.matches)t=stops[0];draw();mode(false);play(!reduce.matches);ui.ready();
  return {dispose(){dead=true;cancelAnimationFrame(request);clearTimeout(timer);resize.disconnect();listeners.abort();buffers.clear()}};
}

if(typeof module!=='undefined'&&module.exports)module.exports={rig,render,clock,frame,stops,duration,stageLens,trailField};
else root.jumpStudy={mount};
})(typeof window!=='undefined'?window:null);
