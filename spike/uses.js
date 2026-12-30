/* Illustrations use drawing units. Schematic timing, no engineering predictions. */
(() => {
  'use strict';
  const INK='#111419', STEEL='#ced0ce', WHITE='#faf9f5', SOFT='#e4e5e2', BRI='#ff5f28',
    IRON='#33383d', EDGE='#949895', GRAY='#797e80', PALE='#f3f2ef', NONE='none';
  const repeat=(count,make)=>Array.from({length:count},(_,i)=>make(i)).join('');
  const at=(x,y,body,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${body}</g>`;
  const obj=(key,body)=>`<g data-part="${key}">${body}</g>`;
  const rect=(x,y,w,h,f=WHITE,r=0,s=INK,sw=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const disk=(x,y,r,f=WHITE,s=INK,sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const line=(d,s=INK,w=1.5,f=NONE,dash=0)=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
  const bolt=(x,y,r=5)=>at(x,y,disk(0,0,r,SOFT,INK,1.2)+disk(0,0,r*.54,IRON,NONE)+line(`M-${r*.28} ${r*.28}l${r*.56} -${r*.56}`,STEEL,.85));
  const cut=(x,y,w,h,f)=>rect(x,y,w,h,f,0,NONE,0);
  const boltRow=(x,y,count,gap,r)=>repeat(count,i=>bolt(x+i*gap,y,r));
  const hatch=(x,y,count,step,len=8,col=INK)=>line(repeat(count,i=>`M${x+i*step} ${y}l${len} -${len}`),col,1);
  const stripes=(x,y,n,step,h,clr=INK)=>line(repeat(n,i=>`M${x+i*step} ${y}v${h}`),clr,1);
  const tread=(x,y,n,step)=>line(repeat(n,i=>`M${x+i*step} ${y}v${i%5===0?8:4}`),INK,1.1);
  const axis=(x1,y1,x2,y2)=>line(`M${x1} ${y1}L${x2} ${y2}`,EDGE,1,'none','9 5 2 5');
  const dim=(a,b,y)=>line(`M${a} ${y-10}v20M${b} ${y-10}v20M${a} ${y}H${b}m-9 -4l9 4-9 4M${a+9} ${y-4}l-9 4 9 4`,BRI,1.7);
  const tunnel=(x,y,w,h,r=2)=>rect(x,y,w,h,IRON,r)+cut(x+1,y+h*.25,w-2,h*.2,'#484e52')+cut(x+1,y+h*.82,w-2,Math.max(2,h*.1),INK);
  function rail(x,y,w) {
    return at(x,y,
      rect(0,0,w,41,SOFT,4)+cut(2,5,w-4,7,STEEL)+cut(1,31,w-2,7,STEEL)
      +line(`M0 12H${w}M0 31H${w}M0 5H${w}`,INK,1.1)
      +rect(-4,-4,19,49,IRON,3)+rect(w-15,-4,19,49,IRON,3)
      +bolt(5,6,3.1)+bolt(5,35,3.1)+bolt(w-5,6,3.1)+bolt(w-5,35,3.1)
      +tread(21,13,Math.floor((w-37)/6),6)
      +boltRow(33,25,Math.max(2,Math.floor((w-65)/86)+1),(w-66)/Math.max(1,Math.floor((w-65)/86)),2.5));
  }
  function saddle(x,y,w=126) {
    return at(x-w/2,y,rect(0,-21,w,33,BRI,3)
      +line(`M0 -2H${w}M8 -20V-3M${w-8} -20V-3`,INK,1.3)
      +cut(10,-6,w-20,3,'#c7461a')+rect(10,-14,w-20,8,'#e6531c',2,INK,1.2)
      +bolt(19,-10,2.7)+bolt(w-19,-10,2.7)+bolt(6,5,2.8)+bolt(w-6,5,2.8)
      +hatch(w/2-21,8,8,5,6,INK)+cut(1,-20,w-2,2,'#ff9c6d'));
  }

  function optics() {
    const bars=(n,w)=>repeat(n,i=>cut(0,i*2*w,20,w,INK));
    const target=at(626,191,
      rect(-7,79,14,33,STEEL,1)+rect(-34,108,68,8,IRON,1)
      +rect(-33,-79,66,158,WHITE,2)+rect(-27,-73,54,146,NONE,0,EDGE,1)
      +at(-21,-63,bars(4,3))+at(2,-63,bars(6,2))+at(-21,43,bars(3,3))+at(2,43,bars(4,2))
      +disk(0,0,21,WHITE,INK,1.2)+repeat(18,i=>at(0,0,line('M0 0L-1.8 -20.9H1.8Z',NONE,0,INK),20*i))
      +disk(0,0,5,WHITE)+line('M0 -34V-22M0 22V34M-24 0H24M0 -17V17',BRI,1.5));
    const body=rect(64,108,455,167,IRON,9)+rect(76,126,422,129,PALE,4)
      +cut(504,144,18,96,PALE)+line('M496 141h30M496 241h30',STEEL,4)
      +rect(112,146,16,90,STEEL,1)+rect(128,151,6,80,INK,1)
      +stripes(83,142,7,4,97,STEEL)+boltRow(81,117,5,104,4)+boltRow(81,265,5,104,4)
      +rect(167,239,282,9,STEEL,1)+rect(165,275,250,23,STEEL,2)
      +rect(145,298,288,9,IRON,1);
    const glass=line('M0 -43 Q-32 0 0 43 Q32 0 0 -43Z',INK,1.8,'#c1d4d3')
      +rect(-15,40,30,8,BRI,1)+rect(-41,45,82,12,IRON,2)+stripes(-31,47,13,5,8,BRI);
    return {
      draw:axis(47,191,696,191)+target+body+dim(254,383,82)
        +obj('ray',line('M0 0',BRI,1.6))+obj('lens',glass),
      move:(m,s)=>{const x=254+129*s,d=(355-x)/6;shift(m.lens,x,191);
      m.ray.firstElementChild.setAttribute('d','M593 191L'+x+' 158L135 '+(191-d)+' M593 191L'+x+' 224L135 '+(191+d));}
    };
  }
  function robot() {
    const dock=x=>at(x,318,
      rect(-75,11,150,15,STEEL,2)+rect(-61,0,122,13,WHITE,1)
      +bolt(-55,7,3)+bolt(55,7,3)+line('M-72 18H72')+hatch(-60,26,22,5,6,GRAY));
    function jaw(sign){
      return `<g transform="scale(${sign} 1)">${
        rect(14,174,53,15,STEEL,1)+line('M42 187H64L66 191V250L52 264V288H36V247L42 240Z',INK,1.6,WHITE)
        +line('M47 197H59V239L47 251Z',INK,1.2,STEEL)
        +rect(32,255,6,32,BRI,1)+bolt(54,195,3.5)+bolt(46,272,3.5)
      }</g>`;
    }
    const frame=rect(-29,104,58,56,WHITE,3)+stripes(-25,106,6,10,47,GRAY)+rect(-54,136,108,11,STEEL,2)
      +rect(-77,142,154,37,IRON,3)+rect(-70,148,140,25,WHITE,2)
      +bolt(-62,160,4)+bolt(62,160,4)+rect(-40,153,80,14,STEEL,2)
      +cut(-30,158,59,4,IRON)+disk(0,160,3,BRI,NONE);
    const part=rect(-32,239,64,79,STEEL,6)+cut(-29,244,58,9,WHITE)+cut(-29,308,58,7,EDGE)
      +disk(0,278,22,SOFT)+disk(0,278,15,IRON)+disk(0,278,11,PALE,GRAY)
      +bolt(-22,251,2.5)+bolt(22,305,2.5)+line('M-35 278H35M0 242V314',GRAY,1,NONE,4);
    return {
      draw:axis(212,83,212,344)+axis(528,83,528,344)
        +rail(59,40,622)+dim(212,528,17)+dock(212)+dock(528)
        +obj('robot',at(0,81,saddle(0,0,134),180)
        +obj('head',frame+obj('left',jaw(-1))+obj('right',jaw(1)))
        +rect(-39,100,78,20,STEEL,3)+bolt(-29,112)+bolt(29,112))
        +obj('piece',part),
      move:(m,s,f)=>{
        const progress=ease((f-.27)/.46),x=212+316*progress,grasp=ease((Math.min(f,1-f)-.04)/.11);
        const lift=23*ease((Math.min(f,1-f)-.16)/.1);
        shift(m.robot,x,0);shift(m.head,0,-lift);shift(m.piece,x,-lift);
        shift(m.left,-18*(1-grasp),0);shift(m.right,18*(1-grasp),0);
      }
    };
  }
  function tendon() {
    const stand=rect(76,342,586,14,IRON,3)+rect(91,331,351,11,STEEL,2)
      +rect(107,237,27,95,SOFT,1)+rect(376,237,27,95,SOFT,1)
      +bolt(121,316,5)+bolt(389,316,5)
      +line('M450 342V274L524 113Q544 83 563 113V342Z',INK,1.6,STEEL)
      +line('M469 316V276L531 151V316Z',INK,1.2,PALE)
      +hatch(470,340,15,5,10,GRAY)+bolt(550,325)+bolt(550,189)+bolt(468,325);
    const wheel=disk(0,0,53,WHITE)+disk(0,0,48,STEEL)+disk(0,0,40,WHITE)
      +repeat(6,i=>at(0,0,disk(0,-28,9.7,IRON,INK,1),60*i))
      +disk(0,0,13,SOFT)+disk(0,0,7,IRON)+cut(-3,-51,6,9,BRI);
    const carriage=saddle(0,196)+rect(-25,101,50,74,WHITE,3)
      +rect(-19,108,38,59,STEEL,2)+rect(-10,117,20,41,PALE,5)
      +rect(-24,86,48,21,IRON,3)+rect(-17,78,34,14,STEEL,1)+bolt(0,86,5)+rect(13,80,27,9,BRI,2);
    const weight=disk(0,0,8,PALE,INK,3)+rect(-8,7,16,13,STEEL,1)
      +rect(-30,18,60,54,WHITE,5)+cut(-22,19,8,51,SOFT)+cut(10,20,16,50,STEEL)
      +rect(-30,26,60,6,IRON,1)+rect(-30,57,60,5,IRON,1)+rect(-31,41,62,7,BRI,1);
    return {draw:stand+rail(86,196,339)+obj('slider',carriage)+at(544,138,obj('pulley',wheel))
        +`<path data-part="wire" fill="none" stroke="${BRI}" stroke-width="3"/>`+obj('weight',weight)
        +dim(215,303,53)+at(660,166,dim(0,88,0),90),
      move:(m,s)=>{
        const x=303-88*s,y=254-88*s;
        shift(m.slider,x,0);m.pulley.setAttribute('transform','rotate('+(-88*s/54*180/Math.PI)+')');
        m.wire.setAttribute('d','M'+(x+40)+' 84H544A54 54 0 0 1 598 138V'+(y-8));
        shift(m.weight,598,y);
      }
    };
  }
  function microscope(){
    const brace=line('M364 36H513Q606 36 606 129V338H528V138Q528 99 491 99H364Z',INK,1.7,STEEL)
      +line('M415 52H513Q589 52 589 129V331M549 329V138Q549 84 491 84H415',GRAY)
      +disk(565,155,33,IRON)+disk(565,155,26,WHITE)+disk(565,155,14,STEEL)+bolt(565,155)
      +repeat(24,i=>at(565,155,line('M0 -32V-28',STEEL,1.1),15*i))
      +rect(117,325,504,20,IRON,5)+hatch(136,340,24,5,9,GRAY)
      +rect(150,301,30,24,STEEL)+rect(471,301,30,24,STEEL);
    const body=rect(-24,15,48,43,WHITE,2)+rect(-35,35,70,51,SOFT,4)
      +cut(-25,36,11,49,WHITE)+cut(11,36,16,49,STEEL)
      +rect(-70,67,140,32,IRON,5)+cut(-68,71,134,4,GRAY)+rect(-61,96,122,9,STEEL,2)
      +boltRow(-54,83,4,36,3.5);
    const lens=(h,band)=>rect(-20,0,40,h-13,WHITE,3)+cut(-18,7,10,h-21,SOFT)+cut(6,7,10,h-21,STEEL)
      +rect(-21,9,42,8,IRON,1)+rect(-20,h-33,40,5,band,0,INK,1)
      +line(`M-19 ${h-13}h38l-8 10h-22Z`,INK,1.4,STEEL)+rect(-9,h-3,18,5,IRON,1);
    const stage=saddle(0,260,183)+rect(-170,216,340,23,IRON,2)+boltRow(-157,227,5,78,3.5)
      +rect(-151,207,302,9,STEEL,1)+rect(-130,192,260,15,'#d6e0de',2)
      +repeat(3,i=>at(-78+78*i,193,rect(-27,0,54,12,WHITE,3)+cut(-22,4,44,5,'#e9b697')+disk(0,6,3.2,BRI,NONE)))
      +rect(-146,184,17,24,IRON,2)+rect(129,184,17,24,IRON,2)+bolt(-137,194,3.5)+bolt(137,194,3.5);
    return {
      draw:brace+axis(344,7,344,365)+rail(91,260,521)+obj('tray',stage)
        +line('M338 170L328 202H360L350 170Z',BRI,1,'rgba(255,95,40,.17)')
        +at(344,0,at(-43,95,lens(61,GRAY),31)+at(43,95,lens(61,GRAY),-31)+at(0,100,lens(69,BRI))+body)
        +dim(266,422,368),
      move:(m,s,f)=>shift(m.tray,266+78*(ease((f-.07)/.33)+ease((f-.6)/.33)),0)
    };
  }
  function sensor(){
    const bench=rect(67,329,613,19,IRON,3)+hatch(507,343,25,5,10,GRAY)
      +rect(145,237,28,92,STEEL,2)+rect(237,237,28,92,STEEL,2)
      +bolt(159,312)+bolt(251,312)+rect(133,231,145,16,WHITE,2);
    const lamp=tunnel(104,123,166,111,4)+rect(81,133,29,91,STEEL,2)+stripes(84,136,6,4,84)
      +rect(121,135,132,86,IRON,2,GRAY)+repeat(12,i=>rect(134+i*10,146,4,64,INK,2,GRAY,.85))
      +boltRow(113,129,2,148,3)+boltRow(113,228,2,148,3)
      +rect(270,139,24,79,WHITE,2)+rect(294,132,12,92,BRI,2)
      +line('M306 136L348 102V254L306 220Z',INK,1.8,SOFT)+cut(307,168,41,21,WHITE)
      +line('M307 210L348 227M307 151L348 129',GRAY)+rect(348,96,13,164,IRON,2)
      +rect(361,108,8,140,STEEL,2);
    const moving=at(584,0,saddle(0,0,101),-90)
      +rect(512,-24,51,48,SOFT,3)+tread(518,-20,7,5)
      +rect(496,-53,24,106,STEEL,3)+bolt(508,-42,4)+bolt(508,42,4)
      +rect(451,-45,45,90,IRON,3)+cut(456,-40,34,81,INK)
      +rect(443,-43,10,86,WHITE,2)+repeat(5,i=>rect(440,-38+i*16,12,11,BRI,1,INK,1))
      +repeat(5,i=>line(`M458 ${-34+15*i}H488`,'#737b86',2))
      +rect(478,45,11,15,STEEL,1)+rect(474,54,19,7,IRON,1);
    return {
      draw:bench+lamp+at(584,329,rail(0,0,292),-90)
        +axis(378,178,578,178)+obj('unit',moving)
        +line('M370 114L440 141V215L370 242Z',NONE,0,'rgba(255,95,40,.115)')
        +repeat(7,i=>line(`M370 ${114+i*128/6}L440 ${141+i*74/6}`,BRI,1.15))
        +at(658,122,dim(0,112,0),90)
        +`<path data-part="lead" stroke="${INK}" stroke-width="5" fill="none"/>`,
      move:(m,s)=>{
        const y=122+112*s;
        shift(m.unit,0,y);
        m.lead.setAttribute('d','M483 '+(y+61)+'C483 323 384 315 384 330');
      }
    };
  }
  function factory() {
    const gear=disk(0,0,47,STEEL)+repeat(22,i=>at(0,0,line('M-6 -46L-4 -53H4L6 -46',INK,1.4,STEEL),360*i/22))
      +disk(0,0,39,WHITE)+disk(0,0,33,STEEL,EDGE)+repeat(6,i=>at(0,0,disk(0,-25,5.6,PALE),60*i))
      +disk(0,0,15,SOFT)+disk(0,0,9,PALE);
    const bed=saddle(0,286,182)+rect(-215,248,430,17,IRON,2)+boltRow(-201,256,4,134,3)
      +repeat(3,i=>at(-134+134*i,195,rect(-58,36,116,17,STEEL,2)+bolt(-47,44,4)+bolt(47,44,4)+gear));
    const gauge=rect(319,52,102,17,STEEL,3)+bolt(335,60,4)+bolt(405,60,4)
      +rect(342,67,56,53,IRON,3)+stripes(348,74,8,6,26,GRAY)
      +rect(348,110,44,16,SOFT,1)+rect(353,126,34,6,BRI,1)
      +line('M370 132V231M332 195H408',BRI,1.5)
      +disk(370,195,23,NONE,BRI,1.6)+disk(370,195,3.5,BRI,NONE)
      +line('M333 171V158H346M394 158H407V171M407 219V232H394M346 232H333V219',BRI,2);
    return {
      draw:rect(65,38,610,17,IRON,3)+hatch(80,51,39,5,9,GRAY)
        +rect(72,55,17,231,STEEL,1)+rect(651,55,17,231,STEEL,1)
        +rail(37,286,666)+obj('jig',bed)+gauge+dim(236,504,356)
        +line('M370 346V366',BRI,1.5),
      move:(m,s,f)=>shift(m.jig,236+134*(ease((f-.07)/.32)+ease((f-.61)/.32)),0)
    };
  }
  const cases = [
    ['robotics','Robotics','Carry a part between stations.',
      'A gripper picks up a small part. As the carriage slides across the rail, the gripper brings the part to the next fixture.',
      'How often does a part slip or land off-center compared with the current gripper?', 'Plan a gripper test', robot, 8.5],
    ['optics','Optics','Refocus the camera.',
      'A small carriage moves a lens inside a fixed camera. A technician can test the same two focus positions repeatedly.',
      'Does the lens return to sharp focus at both positions?', 'Plan a camera test', optics, 6],
    ['medical','Lab equipment','Scan a slide.',
      'The microscope stays still. A moving stage brings each sample beneath the same lens, one at a time.',
      'Can the stage return to the same spot on the slide?', 'Plan a slide test', microscope, 8],
    ['prosthetics','Prosthetics','Pull a tendon cable.',
      'On a bench, a cable runs over a pulley to a test weight. Pulling the cable lifts the weight, a simple way to study a finger mechanism.',
      'Does the cable maintain the same tension over repeated pulls?', 'Plan a cable test', tendon, 6.4],
    ['space','Space systems','Position a sensor.',
      'A carriage moves a light sensor through a fixed beam. The team can map how the signal changes across a bench fixture.',
      'Does the alignment hold when the temperature changes?', 'Plan a sensor test', sensor, 7.2],
    ['assembly','Assembly','Line up each gear.',
      'A fixture carries three gears past a fixed inspection point. Each stop places another gear under the same gauge.',
      'How many gears miss the center of the gauge per run?', 'Plan an assembly test', factory, 8.6]
  ];
  function ease(t) { const v=Math.min(1,Math.max(t,0));return v*v*(3-2*v); }
  function shift(node,x,y){node.setAttribute('transform','translate('+x+' '+y+')');}
  const icon=d=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
  const forward=icon('M4 12h16m-7-7 7 7-7 7'),back=icon('M20 12H4l7-7M4 12l7 7');
  function mount() {
    const host=document.getElementById('uses');
    if(!host||host.dataset.studies)return;
    host.dataset.studies='1';
    host.setAttribute('aria-labelledby','su-title');
    const q=sel=>host.querySelector(sel);
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const num=i=>String(i).padStart(2,'0');
    let index=0, drawing, parts, phase=.218, raf=0, then=0;
    let paused=reduced.matches, inView=false;
    host.innerHTML=`<div class="su-wrap">
      <header class="su-head">
        <div><div class="su-kicker"><i></i>Applications</div>
        <h2 id="su-title">What could it move?</h2></div>
        <div class="su-cycle">
          <span class="su-num"><b data-su-count>01</b> / ${num(cases.length)}</span>
          <button type="button" aria-label="Previous application" data-su-action="back">${back}</button>
          <button type="button" aria-label="Next application" data-su-action="next">${forward}</button>
        </div>
      </header>
      <div class="su-categories" role="group" aria-label="Choose a use case">
        ${cases.map((c,i)=>`<button type="button" data-su-application="${i}" aria-pressed="${!i}">${c[1]}</button>`).join('')}
      </div>
      <div class="su-main">
        <div class="su-art">
          <svg class="su-plate" viewBox="0 0 740 390" role="img" stroke-linecap="round" stroke-linejoin="round"></svg>
          <div class="su-controls">
            <button type="button" data-su-action="play" aria-label="Pause motion"></button>
            <span>Illustration · Motion exaggerated</span>
          </div>
        </div>
        <div class="su-caption">
          <div aria-live="polite" aria-atomic="true" class="su-story"></div>
          <button type="button" class="su-cta" data-su-action="brief"></button>
        </div>
      </div>
      <aside class="sp1"><b>What about medicine?</b><p>The M1 is an open motion design. The slide holder and cable above are proposed bench experiments. Spike’s separate SP1 program explores cardiovascular applications. Results from these examples cannot establish safety or patient benefit.</p><a href="https://roboticsandautomationnews.com/2025/10/15/interview-with-spike-dynamics-ceo-developing-muscle-like-piezoelectric-actuators/95535/" target="_blank" rel="noopener">Read the CEO’s explanation ↗</a></aside>
    </div>`;
    const choices=Array.from(host.querySelectorAll('[data-su-application]'));
    const svg=q('.su-plate'), play=q('[data-su-action="play"]');
    function draw() {
      const f=phase<=.5?phase*2:(1-phase)*2;
      drawing.move(parts,ease((f-.10)/.80),f);
    }
    function tick(now) {
      if(then)phase=(phase+Math.min(now-then,75)/(1000*cases[index][7]))%1;
      then=now;draw();raf=requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(raf);raf=0;then=0;
      if(!paused&&inView&&!document.hidden)raf=requestAnimationFrame(tick);
      const action=paused?'Play motion':'Pause motion';
      play.innerHTML=(paused?icon('M7 5l12 7-12 7Z'):icon('M9 5v14M15 5v14'))+action;
      play.setAttribute('aria-label',action);
    }
    function select(i) {
      index=(i+cases.length)%cases.length;
      phase=.218;
      const [,label,title,description,test,cta,build]=cases[index];
      choices.forEach((e,k)=>e.setAttribute('aria-pressed',String(k===index)));
      q('[data-su-count]').textContent=num(index+1);
      q('.su-story').innerHTML=`<h3>${title}</h3><p>${description}</p><div class="su-check"><span>What to test</span>${test}</div>`;
      q('.su-cta').innerHTML=cta+icon('M5 19L19 5M5 5h14v14');
      svg.setAttribute('aria-label',label+' concept. '+description);
      drawing=build();
      svg.innerHTML=drawing.draw;
      parts=Object.fromEntries(Array.from(svg.querySelectorAll('[data-part]'),e=>[e.dataset.part,e]));
      draw();sync();
    }
    host.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b||!host.contains(b))return;
      if(b.dataset.suApplication!=null){ select(Number(b.dataset.suApplication));return; }
      switch(b.dataset.suAction) {
        case 'next':select(index+1);break;
        case 'back':select(index-1);break;
        case 'play':paused=!paused;sync();break;
        case 'brief':
          if(typeof window.launchLab==='function')window.launchLab(cases[index][0]);
          else document.getElementById('lab')?.scrollIntoView();
          break;
      }
    });
    q('.su-categories').addEventListener('keydown',e=>{
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
      e.preventDefault();e.stopPropagation();
      const k=choices.indexOf(e.target);
      select(e.key==='Home'?0:e.key==='End'?cases.length-1:k+(e.key==='ArrowRight'?1:-1));
      choices[index].focus({preventScroll:true});
    });
    select(0);
    if('IntersectionObserver' in window) {
      new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();},{rootMargin:'40px'}).observe(svg);
    } else { inView=true;sync(); }
    document.addEventListener('visibilitychange',sync);
    const motionChange=e=>{paused=e.matches;sync();};
    if(reduced.addEventListener)reduced.addEventListener('change',motionChange);
    else if(reduced.addListener)reduced.addListener(motionChange);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();

