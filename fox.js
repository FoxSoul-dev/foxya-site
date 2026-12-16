// The markers are the midpoint between the fox's planted paws.
(() => {
  const perches = [...document.querySelectorAll('[data-perch]')];
  if (!perches.length) return;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.id = 'fox-companion';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `
    <style>
      #fox-companion {
        position:absolute; inset:0 0 auto; height:0; overflow-x:clip; overflow-y:visible;
        z-index:12; pointer-events:none; user-select:none;
      }
      #fox-companion svg {
        position:absolute; top:-106px; left:-81px; width:194px; height:108px; max-width:none;
        display:block; overflow:visible; transform-origin:81px 106px; stroke:none;
        filter:drop-shadow(0 2px 2px #07021cca) drop-shadow(0 0 7px #895aff70)
      }
      #fox-companion .tuft {transform-origin:26px -54px;animation:fy-swish 4.2s ease-in-out infinite}
      #fox-companion .look {transform-origin:-37px -66px;animation:fy-look 6.4s ease-in-out infinite}
      #fox-companion .ear {transform-origin:-46px -78px;animation:fy-ear 4.9s ease-in-out infinite}
      #fox-companion .chest {transform-origin:-20px -35px;animation:fy-breathe 3s ease-in-out infinite}
      #fox-companion .eye {transform-origin:-56px -72px;animation:fy-blink 5.2s linear infinite}
      @keyframes fy-swish {0%,100% {transform:rotate(0)} 50% {transform:rotate(-9deg)}}
      @keyframes fy-look {0%,48%,85%,100% {transform:rotate(0)} 58%,74% {transform:rotate(6deg)}}
      @keyframes fy-ear {0%,40%,52%,100% {transform:rotate(0)} 43%,49% {transform:rotate(11deg)}}
      @keyframes fy-breathe {50% {transform:scaleY(1.035)}}
      @keyframes fy-blink {0%,83%,86%,100% {transform:scaleY(1)} 85% {transform:scaleY(.04)}}
      #fox-companion.still * {animation:none!important}
    </style>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="-81 -106 194 108" width="194" height="108">
      <defs>
        <linearGradient id="fy-hide" x2=".28" y2="1">
          <stop stop-color="#f8f5ff"/><stop offset=".2" stop-color="#cab8ff"/>
          <stop offset=".52" stop-color="#9362ff"/><stop offset="1" stop-color="#341581"/>
        </linearGradient>
        <linearGradient id="fy-tail" x2=".9" y2=".6">
          <stop stop-color="#3a1491"/><stop offset=".5" stop-color="#9061ff"/><stop offset="1" stop-color="#dc97ff"/>
        </linearGradient>
        <linearGradient id="fy-silver" x2=".2" y2=".9">
          <stop stop-color="#fff"/><stop offset=".52" stop-color="#eae7ff"/><stop offset="1" stop-color="#a8adff"/>
        </linearGradient>
        <radialGradient id="fy-pad"><stop stop-color="#aff"/><stop offset="1" stop-color="#7c48ff" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse class="pad" cx="0" cy="0" rx="48" ry="3" fill="url(#fy-pad)"/>
      <g class="pose">
        <g class="tail"><g class="tuft">
          <path fill="url(#fy-tail)" d="M22-63 Q43-66 59-43 Q69-30 88-29 L83-27 Q94-24 106-28 Q90-6 69-8 L72-5 Q52-6 40-28 L41-21 Q33-28 32-42 Q30-51 20-50Z"/>
          <path fill="#48239f" d="M26-56 Q42-54 47-37 Q56-17 72-13 Q54-17 48-25 Q57-10 78-9 L69-8 L72-5 Q52-6 40-28 L41-21 Q33-28 31-43Z"/>
          <path fill="#c694ff" d="M29-63 Q44-62 56-46 Q66-32 78-30 Q61-32 53-44 L55-39 Q43-55 29-63"/>
          <path fill="#ff68ed" d="M48-38 L55-32 62-31 70-24 66-26 60-29 55-29Z"/>
          <path fill="url(#fy-silver)" d="M65-31 Q78-28 88-29 L83-27 Q96-25 106-28 Q93-10 71-8 L78-12 Q67-12 60-19 L72-17 65-23 75-21Z"/>
          <path fill="#fff" d="M65-31 Q82-25 106-28 Q96-22 84-22 L90-24 74-23Z"/>
        </g></g>
        <g class="far" fill="#5734a2"></g>
        <g class="torso"><g class="chest">
          <path fill="url(#fy-hide)" d="M-51-65 L-38-81 Q-28-76-18-68 C-2-64 8-69 21-66 Q35-65 36-51 L32-40 Q20-46 6-40 C-1-37-15-30-25-38 L-32-32 L-32-41 L-38-37 L-37-47 L-43-44 L-42-55Z"/>
          <path fill="#452996" d="M-26-41 Q-11-46 1-47 L-4-44 Q6-45 18-51 L22-43 Q8-43-5-36 L-23-35Z"/>
          <path fill="url(#fy-silver)" d="M-50-62 Q-30-65-25-55 L-30-56 L-17-48 L-27-48 L-32-32 L-32-42 L-38-37 L-37-47 L-43-44 L-42-55Z"/>
          <path fill="#8d75ff" d="M-41-57 L-29-53 L-36-53 L-30-47Z"/>
          <path fill="#fff" d="M-49-58 L-33-57 L-37-49Z"/>
          <path fill="#dabfff" d="M-33-76 L-16-67 Q0-65 17-67 L-1-63 L-10-63 L-6-60 L-19-63Z"/>
          <path fill="#24175d" d="M-22-61 L-8-51 8-52 15-61 8-48 -10-47Z"/>
          <path fill="none" stroke="#61f7ff" stroke-width="1.25" d="M-19-60 L-8-52 8-53 11-56"/>
          <path fill="#fb72ff" d="M-7-56 L5-57 2-55 -4-54Z"/>
          <path fill="none" stroke="#f4cbff" stroke-width="1.1" d="M-15-67 Q-5-65 14-67 Q34-69 36-52"/>
        </g></g>
        <g class="near" fill="url(#fy-hide)"></g>
        <g class="head"><g class="look">
          <path fill="#713add" d="M-57-79 Q-57-88-54-95 L-42-78Z"/>
          <path fill="url(#fy-hide)" d="M-77-64 L-64-70 Q-57-83-45-83 L-36-79 L-26-70 L-33-71 L-24-61 L-33-63 L-29-58 L-41-60 Q-50-56-60-59 L-74-60Z"/>
          <path fill="#f3edff" d="M-76-64 L-63-70 Q-57-83-46-83 L-38-76 L-46-77 L-54-72 L-62-69Z"/>
          <g class="ear">
            <path fill="#d2c1ff" d="M-50-79 Q-46-91-37-98 Q-35-84-41-76Z"/>
            <path fill="#34136f" d="M-48-80 L-38-95 L-41-78Z"/>
            <path fill="#ff6af6" d="M-46-80 L-40-90 L-43-80Z"/>
          </g>
          <path fill="#fff" d="M-73-61 L-52-68 L-44-67 L-48-69 L-35-65 L-40-65 L-32-60 L-45-61 L-42-59 L-54-60 L-49-58 L-73-60Z"/>
          <path fill="#23134e" d="M-62-71 L-53-74 L-44-73 L-51-72 L-58-69Z"/>
          <path class="eye" fill="#81ffff" d="M-59-72 L-54-72.8 L-57-70Z"/>
          <path fill="#190c3f" d="M-77-64 L-71-65 L-74-60Z M-74-61 L-58-63 L-63-61Z"/>
          <path fill="#6835c3" d="M-49-70 L-37-72 L-34-69 L-40-70Z"/>
          <path fill="#6efaff" d="M-47-72 L-40-73 -38-72Z"/>
        </g></g>
      </g>
    </svg>`;
  document.body.append(layer);
  const part = name => layer.querySelector(name);
  const fox = part('svg'), pad = part('.pad'), pose = part('.pose');
  const head = part('.head'), tail = part('.tail'), torso = part('.torso');

  // A leg has three articulated segments and a separate paw. The rear hock
  // folds the opposite way to the front carpus. Keys use local joint positions.
  const legs = [];
  for (const near of [false,true]) {
    for (const front of [false,true]) {
      const segment = (d, edge, neon) => {
        const joint = document.createElementNS(fox.namespaceURI, 'g');
        joint.innerHTML = `<path d="${d}"/><path fill="${near ? '#d9c6ff' : '#855cdc'}" d="${edge}"/>` +
          (near ? `<path fill="#60faff" d="${neon}"/>` : '');
        part(near ? '.near' : '.far').append(joint);
        return joint;
      };
      legs.push({
        front, near,
        links: [
          front
            ? segment('M-8 0 Q0-8 7 0 L6 18 2 24 -4 23Z','M-8 0 L-4 18 -2 6Z','M1 7 L3 14 1 11Z')
            : segment('M-11 0 Q-8-12 3-10 Q14-7 11 5 L5 23 -4 24 -10 12Z','M-9-4 Q1-15 9-5 L1-6 -6 2Z','M5 0 L7 2 3 12 3 5Z'),
          segment('M-4-2 L4-3 2 22 -2 22 -4 8Z','M-4 0 L-3 10 0 3Z','M-3 5 L-1 6 -2 13Z'),
          segment('M-2-1 L2-1 1.5 22 -2 22Z','M-2 0 L0 4 -1 17Z','M-2 15 L2 14 2 18 -2 19Z'),
          segment('M-2-2 L1-2 Q4 3 0 3 H-7 Q-8 0-5-1Z','M-6 0 L-2-2 1-1Z','M-7 2 L-2 2 -1 3 -7 3Z')
        ]
      });
    }
  }
  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (a,b,t) => a+(b-a)*t;
  const rotate = (node,a,x,y) => node.setAttribute('transform',`rotate(${a} ${x} ${y})`);
  function stance(stride, crouch, angle) {
    const dip = crouch*10;
    rotate(pose,angle,0,-46);
    torso.setAttribute('transform',`translate(0 ${dip})`);
    head.setAttribute('transform',`translate(0 ${dip}) rotate(${crouch*8-angle*.42} -40 -65)`);
    tail.setAttribute('transform',`translate(0 ${dip}) rotate(${-stride*25-crouch*11} 26 -54)`);
    pad.style.opacity = 1-clamp(stride*3);
    for(const {near,front,links} of legs) {
      const offset = near ? 0 : (front ? -8 : 9);
      const reach = stride*(near ? 1 : .79);
      const bent = front
        ? [-22+offset*.55,-54+dip, -18+offset+dip,-32+dip*.7, -26+offset,-11, -26+offset,-3]
        : [23+offset*.5,-54+dip, 14+offset-dip,-31+dip*.6, 31+offset,-16+dip*.38, 26+offset,-3];
      const stretched = front
        ? [-22,-54, -41,-43, -61,-46, -70,-44]
        : [23,-54, 38,-37, 59,-41, 71,-36];
      const joint = bent.map((v,i)=>mix(v,stretched[i],reach));
      for(let j=0;j<3;j++){
        const k=j*2, x=joint[k], y=joint[k+1];
        const dx=joint[k+2]-x, dy=joint[k+3]-y;
        const rotation=-Math.atan2(dx,dy)*180/Math.PI;
        links[j].setAttribute('transform',`translate(${x} ${y}) rotate(${rotation}) scale(1 ${Math.hypot(dx,dy)/21})`);
      }
      links[3].setAttribute('transform',`translate(${joint[6]} ${joint[7]}) rotate(${front ? -reach*20 : -reach*158})`);
    }
  }

  let parked=0, facing=1, flight, scale, points, thresholds, raf, still;
  const put = (x,y) => { fox.style.transform=`translate3d(${x}px,${y}px,0) scale(${scale*facing},${scale})`; };
  function measure(){
    const {left,top}=layer.getBoundingClientRect();
    scale=Math.min(1,Math.max(.605,root.clientWidth/1080));
    points=perches.filter(el=>el.getClientRects().length).map(el=>{
      const box=el.getBoundingClientRect();
      return {x:box.left-left,y:box.top-top};
    });
    layer.hidden=!points.length;
    if(!points.length) return;
    const limit=Math.max(0,root.scrollHeight-innerHeight);
    const gap=Math.min(innerHeight*.16,limit/points.length);
    thresholds=[0];
    for(let i=1;i<points.length;i++){
      const end=limit-(points.length-1-i)*gap;
      const midpoint=(points[i-1].y+points[i].y)/2+top+scrollY;
      thresholds.push(Math.min(end,Math.max(thresholds[i-1]+gap,midpoint-innerHeight*.53)));
    }
    if(!flight){
      parked=Math.min(parked,points.length-1);
      put(points[parked].x,points[parked].y);
    }
  }
  function destination(){
    if(still || scrollY<=1) return 0;
    const limit=root.scrollHeight-innerHeight;
    if(scrollY>=limit-1) return points.length-1;
    let i=flight?.target ?? parked;
    while(i>0 && (i>=points.length || scrollY<thresholds[i]-10)) i--;
    while(i+1<points.length && scrollY>=thresholds[i+1]+10) i++;
    return i;
  }
  function move(now){
    raf=0;
    if(!points.length) return;
    const target=destination(), goal=points[target];
    if(target!==(flight?.target ?? parked)){
      const from=flight?.position ?? points[parked];
      const dx=goal.x-from.x,dy=goal.y-from.y;
      facing=dx>0 ? -1 : 1;
      if(Math.abs(dx)<32) facing=goal.x>innerWidth/2 ? 1 : -1;
      const time=Math.min(690,360+Math.hypot(dx,dy)*.34);
      const lift=Math.min(175*scale,70*scale+Math.abs(dx)*.115+Math.abs(dy)*.10);
      flight={from,position:from,start:now,target,time,lift,launch:flight ? 0 : 85};
    }
    if(!flight) return;
    const {from,start,time,lift,launch}=flight;
    const dt=now-start-launch;
    const t=clamp(dt/time), arc=4*t*(1-t);
    const x=mix(from.x,goal.x,t),y=mix(from.y,goal.y,t)-lift*arc;
    flight.position={x,y};
    put(x,y);
    const stretch=Math.sin(Math.PI*t);
    const load=dt<0 ? 1+dt/launch : dt<time ? clamp(1-dt/100) : Math.sin(Math.PI*clamp((dt-time)/185))*.88;
    const tilt=Math.atan2(goal.y-from.y+4*lift*(2*t-1),Math.abs(goal.x-from.x)+1);
    stance(stretch,load,-tilt*24*stretch);
    if(dt>=time+185){
      parked=target;
      flight=null;
      stance(0,0,0);
    }else raf=requestAnimationFrame(move);
  }
  function follow(){
    if(!still && !raf) raf=requestAnimationFrame(move);
  }
  function reset(){
    cancelAnimationFrame(raf);
    raf=0;
    flight=null;
    still=root.hasAttribute('data-still') || (reduced.matches && !document.getElementById('motion'));
    layer.classList.toggle('still',still);
    measure();
    if(!points.length) return;
    parked=destination();
    facing=points[parked].x>innerWidth/2 || !parked ? 1 : -1;
    stance(0,0,0);
    put(points[parked].x,points[parked].y);
  }
  reset();
  const realign=()=>{measure();follow()};
  const resizer=new ResizeObserver(realign);
  resizer.observe(document.body);
  // Mobile address bars change innerHeight during a scroll. Keep a jump in
  // progress in that case, but reset after crossing a layout breakpoint.
  let width=root.clientWidth;
  addEventListener('resize',()=>{
    if(width===root.clientWidth) realign();
    else {width=root.clientWidth;reset()}
  });
  addEventListener('load',reset);
  addEventListener('pageshow',reset);
  for(const event of ['animationend','transitionend']){
    document.addEventListener(event,e=>{
      if(perches.some(point=>e.target.contains(point))) realign();
    });
  }
  addEventListener('scroll',follow,{passive:true});
  reduced.addEventListener('change',reset);
  new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['data-still']});
})();
