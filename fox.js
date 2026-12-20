// Local coordinates are relative to the midpoint of the planted paws.
// All joints share one animation clock. No CSS keyframes compete for their poses.
(() => {
  const perches = [...document.querySelectorAll('[data-perch]')];
  if (!perches.length) return;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.id = 'fox-companion';
  layer.innerHTML = `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="-81 -106 194 108" width="194" height="108">
      <defs>
        <linearGradient id="fy-hide" x2=".28" y2="1">
          <stop stop-color="#f8f5ff"/><stop offset=".2" stop-color="#cab8ff"/>
          <stop offset=".54" stop-color="#a072ff"/><stop offset="1" stop-color="#341581"/>
        </linearGradient>
        <linearGradient id="fy-tail" x2=".9" y2=".6">
          <stop stop-color="#3a1491"/><stop offset=".5" stop-color="#af71ff"/><stop offset="1" stop-color="#dc97ff"/>
        </linearGradient>
        <linearGradient id="fy-silver" x2=".2" y2=".9">
          <stop stop-color="#fff"/><stop offset=".52" stop-color="#eae7ff"/><stop offset="1" stop-color="#a8adff"/>
        </linearGradient>
        <radialGradient id="fy-pad"><stop stop-color="#aff"/><stop offset="1" stop-color="#7c48ff" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="0" cy="-1" rx="40" ry="3" class="shade" fill="#0b041f" opacity=".7"/><ellipse class="pad" cx="0" cy="0" rx="48" ry="3" fill="url(#fy-pad)"/>
      <g class="sparks"></g><g class="pose">
        <g class="tail"><g class="tuft">
          <path fill="url(#fy-tail)" d="M22-63 Q43-66 59-43 Q69-30 88-29 L83-27 Q94-24 106-28 Q90-6 69-8 L72-5 Q52-6 40-28 L41-21 Q33-28 32-42 Q30-51 20-50Z"/>
          <path fill="#5127a0" d="M26-56 Q42-54 47-37 Q56-17 72-13 Q54-17 48-25 Q57-10 78-9 L69-8 L72-5 Q52-6 40-28 L41-21 Q33-28 31-43Z"/>
          <path fill="#c694ff" d="M29-63 Q44-62 56-46 Q66-32 78-30 Q61-32 53-44 L55-39 Q43-55 29-63"/>
          <path fill="#ff68ed" d="M48-38 L55-32 62-31 70-24 66-26 60-29 55-29Z"/>
          <path fill="url(#fy-silver)" d="M65-31 Q78-28 88-29 L83-27 Q96-25 106-28 Q93-10 71-8 L78-12 Q67-12 60-19 L72-17 65-23 75-21Z"/>
          <path fill="#fff" d="M65-31 Q82-25 106-28 Q96-22 84-22 L90-24 74-23Z"/>
        </g></g>
        <g class="far" fill="#5330a2"></g>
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
          <path class="far-ear" fill="#713add" d="M-57-79 Q-57-88-54-95 L-42-78Z"/>
          <path fill="url(#fy-hide)" d="M-77-64 L-64-70 Q-57-83-45-83 L-36-79 L-26-70 L-33-71 L-24-61 L-33-63 L-29-58 L-41-60 Q-50-56-60-59 L-74-60Z"/>
          <path fill="#f3edff" d="M-76-64 L-63-70 Q-57-83-46-83 L-38-76 L-46-77 L-54-72 L-62-69Z"/>
          <g class="ear">
            <path fill="#d2c1ff" d="M-50-79 Q-47-92-36-100 Q-34-84-41-76Z"/>
            <path fill="#34136f" d="M-48-80 L-38-95 L-41-78Z"/>
            <path fill="#ff6af6" d="M-46-80 L-40-90 L-43-80Z"/>
          </g>
          <path stroke="#b073fa" fill="none" stroke-width="1" d="M-77-64L-64-70M-56-82Q-57-88-54-95"/><path fill="#fff" d="M-73-61 L-52-68 L-44-67 L-48-69 L-35-65 L-40-65 L-32-60 L-45-61 L-42-59 L-54-60 L-49-58 L-73-60Z"/>
          <path fill="#23134e" d="M-62-71 L-53-74 L-44-73 L-51-72 L-58-69Z"/>
          <g class="eye"><path fill="#47eefe" d="M-60-71 L-52-73 L-54-69 Q-58-68-60-71Z"/><path fill="#251049" d="M-58-71.5 L-56-72 L-56.6-69Z"/><circle fill="#fff" cx="-57.3" cy="-71" r=".69"/></g>
          <path fill="#190c3f" d="M-77-64 Q-76-66-71-65 L-74-60Z M-74-61 L-58-63 L-63-61Z"/>
          <path fill="#6835c3" d="M-49-70 L-37-72 L-34-69 L-40-70Z"/>
          <path fill="#6efaff" d="M-47-72 L-40-73 -38-72Z"/>
        </g></g>
      </g>
    </svg><button class="fox-play" type="button" aria-label="Поиграть с лисичкой" title="Поиграть с лисичкой"></button>`;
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
          segment('M-2-2 L1-2 Q4 3 0 3 H-8 Q-9 0-5-1Z','M-6 0 L-2-2 1-1Z','M-7 2 L-2 2 -1 3 -7 3Z')
        ]
      });
    }
  }
  const clamp = value => Math.max(0, Math.min(1, value));
  const mix = (a,b,t) => a+(b-a)*t;
  const rotate = (node,a,x,y) => node.setAttribute('transform',`rotate(${a} ${x} ${y})`);

  const play = part('.fox-play'), eye = part('.eye'), ear = part('.ear');
  const otherEar = part('.far-ear'), shade = part('.shade');
  const pi = Math.PI, sin = Math.sin;
  const smooth = t => {t=clamp(t); return t*t*(3-2*t)};
  const round = x => Math.round(x*100)/100;
  const transform = (el,value) => el.setAttribute('transform',value);
  const position = (x,y) => `translate(${round(x)} ${round(y)})`;

  // Tail: bend all layers around the same flexible spine. Delay grows towards the tip.
  const fur = [...part('.tuft').querySelectorAll('path')].map(path => {
    const tokens = path.getAttribute('d').match(/[MLQZ]|-?\d+(?:\.\d+)?/g);
    const points=[];
    for(let i=0; i<tokens.length;) {
      if(isNaN(tokens[i])) {i++; continue;}
      const x=+tokens[i], y=+tokens[i+1];
      points.push({i,x,y,w:clamp((x-25)/81)});
      i+=2;
    }
    return {path,tokens,points};
  });
  const sparks = [];
  for(let i=0;i<11;i++){
    const dot = document.createElementNS(fox.namespaceURI,'path');
    dot.setAttribute('d','M0 -3 1 -1 3 0 1 1 0 3 -1 1 -3 0 -1 -1Z');
    dot.setAttribute('fill',['#87ffff','#ffe4fd','#e384ff'][i%3]);
    part('.sparks').append(dot);
    sparks.push(dot);
  }
  let sparkling=false;
  function impact(t,joy){
    if(t>=1 || t<0){
      if(sparkling)part('.sparks').setAttribute('opacity','0');
      sparkling=false;
      return;
    }
    part('.sparks').setAttribute('opacity','1');
    sparkling=true;
    sparks.forEach((star,i)=>{
      const p=clamp((t-(i%3)*.035)*1.12);
      const x=(i%2 ? -1:1)*(18+(28+i*3)*p);
      const y=-2-(joy?1.65:1)*(54+27*sin(i*7))*p*(1.55-p);
      transform(star,position(x,y)+` rotate(${round(p*140)}) scale(${round((1-p*p)*(.85+.4*sin(i*8)))})`);
      star.setAttribute('opacity',round((1-p*p)*smooth(p*10)));
    });
  }
  part('.sparks').setAttribute('opacity','0');

  // Shoulder/hip, elbow/knee, wrist/hock, toes. The four paws reach and land
  // at slightly different times. Grounded paws never move with the chest.
  function legsAt(bend,air,angle,step,cycle,leap){
    for(const {front,near,links} of legs){
      const offset=near?0:front?-9:9;
      const dip=bend*(front?1:.87);
      const joints=front
        ? [-22+offset*.55,-54+dip, -18+offset+dip*.76,-32+dip*.68, -26+offset,-11, -26+offset,-3]
        : [23+offset*.5,-54+dip, 14+offset-dip*.89,-31+dip*.64, 31+offset,-16+dip*.34, 26+offset,-3];
      const lift=front ? .025 : .115, down=front ? .955 : .999;
      const t=clamp((air-lift-(near?0:.026))/(down-lift));
      const reach=sin(t*pi)*(near?1:.81);
      const tuck=sin(2*pi*t);
      const goal=front
        ? [-22,-54, -37,-41, -56,-41, -67,-39]
        : [23,-54, 38,-36, 57,-41, 70,-36];
      if(leap){
        goal.splice(2,6,...(front?[-14,-36,-29,-24,-39,-28]:[6,-37,26,-25,18,-16]));
      }
      const phase=cycle+(near?0:pi)+(front?0:pi*.72);
      const walk=step*13*sin(phase), knee=step*Math.max(0,Math.cos(phase))*9;
      for(let j=0;j<8;j++)joints[j]=mix(joints[j],goal[j],reach);
      joints[2]+=walk*.4;
      joints[4]+=walk*.87+tuck*(front?8:-6);
      joints[6]+=walk+tuck*(front?10:-8);
      joints[5]-=knee*.8+tuck*(front?1:-2);
      joints[7]-=knee;
      for(let j=0;j<3;j++){
        const k=j*2,x=joints[k],y=joints[k+1];
        const dx=joints[k+2]-x,dy=joints[k+3]-y;
        const deg=-Math.atan2(dx,dy)*180/pi;
        transform(links[j],position(x,y)+` rotate(${round(deg)}) scale(1 ${round(Math.hypot(dx,dy)/21)})`);
      }
      const paw=front?reach*11-tuck*22:-reach*(leap?43:153);
      transform(links[3],position(joints[6],joints[7])+` rotate(${round(paw-angle*.18-knee*1.35)})`);
    }
  }

  let gaze=0,interest=0,mouse=null,blinkAt=1.75,blinkTime=0;
  function drawFox({now,dt,p,air=0,load=0,angle=0,step=0,cycle=0,joy=false,land=2}){
    const t=now/1000, flying=sin(pi*air), stillTime=still?0:t;
    let desired=0,nearby=0;
    if(mouse && !still && t-mouse.time<3.2) {
      const dx=mouse.x-p.x,dy=mouse.y+scrollY-p.y+66*p.s;
      nearby=1-smooth((Math.hypot(dx,dy)-95*p.s)/340);
      desired=clamp(-dy/(115*p.s)+.5)*2-1;
    }
    const damp=1-Math.exp(-dt/120);
    gaze=mix(gaze,desired*nearby,damp);
    interest=mix(interest,nearby,damp);
    const b=still?0:sin(t*2.35)*.86+sin(t*1.16)*.36;
    const dip=load*12+b*(1-flying)+step*2.7*sin(cycle*2);
    const twitch=still?0:Math.pow(Math.max(0,sin(t*1.44)),17)*sin(21*t);
    const tilt=still?0:2.4*sin(t*1.4)+gaze*12+interest*5+4*Math.pow(Math.max(0,sin(t*.9)),8);
    rotate(pose,round(angle),0,-46);
    transform(torso,position(0,dip));
    transform(head,position(-interest*2,dip-2*interest+b*.55)+` rotate(${round(tilt+load*9-angle*.37-flying*4)} -39 -64)`);
    rotate(ear,round(twitch*14+flying*29+interest*4+b*2),-46,-78);
    rotate(otherEar,round(-twitch*9+flying*24-interest*7),-54,-80);
    if(!still && t>blinkAt){
      blinkTime=t;
      blinkAt=t+(Math.random()<.13?.34:2.4+Math.random()*3.8);
    }
    const blink=still||!blinkTime?0:sin(pi*clamp((t-blinkTime)/.146));
    transform(eye,`translate(0 -71) scale(1 ${round(1-.98*blink)}) translate(0 71)`);
    const wag=still?0:8*sin(t*1.91)+interest*8*sin(t*7.7)+sin(t*3);
    const sweep=-9+wag-flying*20-load*9;
    transform(tail,position(0,dip)+` rotate(${round(sweep)} 26 -54)`);
    for(const {tokens,path,points} of fur){
      for(const {i,x,y,w} of points){
        const wave=sin(stillTime*2.32-w*2.35)+interest*sin(t*7.7-w*2.7)*.5;
        tokens[i]=round(x-w*w*(2*wave+load*4));
        tokens[i+1]=round(y+w*w*(wave*12-6+flying*6));
      }
      path.setAttribute('d',tokens.join(' '));
    }
    const visibility=round(1-clamp(flying*4));
    pad.setAttribute('opacity',visibility);
    shade.setAttribute('opacity',visibility*.75);
    transform(pad,`scale(${round(1+load*.34)} 1)`);
    legsAt(dip,air,angle,step,cycle,joy);
    impact(land,joy);
  }


  let points=[],cuts=[],current=0,facing=1,flight=null,raf=0,previous=-100;
  let still=false,dirty=true,firstRun=0,entrance=false,lastPos=null;
  function endFlight(){
    flight=null;
    layer.classList.toggle('flying',false);
  }
  function measure(){
    // A hidden layer has no layout box, even if its perches just reappeared.
    if(layer.hidden)layer.hidden=false;
    const area=layer.getBoundingClientRect();
    const limit=Math.max(0,root.scrollHeight-innerHeight);
    const fallback=Math.min(1,Math.max(.605,root.clientWidth/1080));
    points=perches.filter(el=>el.getClientRects().length).map(el=>{
      const r=el.getBoundingClientRect();
      return {x:r.left+r.width/2-area.left, y:r.top-area.top, s:r.width>10?r.width/194:fallback};
    });
    layer.hidden=!points.length;
    dirty=false;
    const spacing=Math.min(innerHeight*.13,limit/Math.max(1,points.length));
    cuts=[0];
    for(let i=1;i<points.length;i++){
      const middle=.5*(points[i-1].y+points[i].y)-innerHeight*.51;
      cuts[i]=Math.min(limit-(points.length-i-1)*spacing,Math.max(cuts[i-1]+spacing,middle));
    }
    current=Math.max(0,Math.min(current,points.length-1));
    if(flight && !points[flight.to])endFlight();
  }
  function destination(){
    if(scrollY<=1)return 0;
    if(scrollY>=root.scrollHeight-innerHeight-2)return points.length-1;
    let i=flight?.to??current;
    while(i>0 && scrollY<cuts[i]-16)i--;
    while(i+1<points.length && scrollY>cuts[i+1]+16)i++;
    return i;
  }
  function put(p){
    lastPos=p;
    fox.style.transform=`translate3d(${round(p.x)}px,${round(p.y)}px,0) scale(${p.s*facing},${p.s})`;
    play.style.transform=`translate3d(${round(p.x)}px,${round(p.y)}px,0) scale(${p.s})`;
  }
  function jump(to,now,joy=false){
    const from=lastPos||points[current],goal=points[to];
    const dx=goal.x-from.x,dy=goal.y-from.y;
    const dist=Math.hypot(dx,dy),scale=Math.min(goal.s,from.s);
    if(!joy)facing=Math.abs(dx)<40?(goal.x>innerWidth/2?1:-1):(dx<0?1:-1);
    const drift=flight?.air||0;
    const height=joy?Math.min(126,65*scale):Math.min(156*scale,48*scale+Math.abs(dx)*.105);
    const lift=(Math.sqrt(height)+Math.sqrt(height+Math.abs(dy)))**2;
    flight={from,to,started:now,load:drift?0:joy?172:118,joy,drift,lift,
      duration:joy?530:Math.min(810,370+dist*.38)};
    entrance=false;
    // Keep keyboard focus while the fox is airborne. The click handler guards repeats.
    layer.classList.toggle('flying',true);
  }
  function request(){
    if(!raf && !document.hidden)raf=requestAnimationFrame(frame);
  }
  function frame(now){
    raf=0;
    if(document.hidden)return;
    const moved=dirty;
    if(dirty)measure();
    if(!points.length)return;
    if(!still){
      const target=destination();
      if(target!==(flight?.to??current))jump(target,now);
    }
    const dt=Math.max(0,Math.min(100,now-previous));
    let p=points[current];
    if(!flight && !entrance && !moved && !still && dt<1000/32){request();return;}
    const frameData={now,dt};
    if(flight){
      const f=flight,goal=points[f.to],elapsed=now-f.started-f.load;
      const t=clamp(elapsed/f.duration),arc=4*t*(1-t);
      const u=clamp((elapsed-f.duration)/440);
      const dy=goal.y-f.from.y,dx=goal.x-f.from.x;
      // Leave both feet on the ledge during anticipation. A ballistic arc
      // produces a continuous tangent at the apex, even for taller ledges.
      p={x:mix(f.from.x,goal.x,t),y:mix(f.from.y,goal.y,t)-f.lift*t*(1-t),s:mix(f.from.s,goal.s,smooth(t))};
      const slope=Math.atan2(dy+f.lift*(2*t-1),Math.abs(dx)+70);
      const settle=sin(2.8*pi*u)*Math.exp(-u*4.2)*(1-u);
      f.air=t+(f.drift*(1-smooth(t*3)));
      Object.assign(frameData,{
        air:f.air,joy:f.joy,land:elapsed<f.duration?-1:u,
        angle:!f.joy?-slope*20*sin(pi*f.air):8*sin(t*pi*2),
        load:elapsed<0?smooth((elapsed+f.load)/f.load):u>0?1.54*settle:(f.drift?0:1-smooth(t*6))
      });
      if(u>=1){current=f.to;endFlight();}
    }else if(entrance){
      // One short trot along the roof. Stride frequency follows travel distance.
      const k=clamp((now-firstRun)/780),stride=1-(1-k)**1.4;
      const advance=76*(1-stride);
      p={...p,x:p.x+advance*p.s};
      frameData.cycle=stride*4*pi;
      frameData.step=(1-smooth((k-.76)/.24))*.88;
      if(k===1)entrance=false;
    }
    put(p);
    const visible=p.y-scrollY>-10 && p.y-scrollY<innerHeight+130*p.s;
    if(visible||moved||still)drawFox({...frameData,p});
    previous=now;
    if(!still && (flight||entrance||visible)) request();
  }
  function reset(initial=false){
    cancelAnimationFrame(raf);raf=0;endFlight();
    const wasStill=still;
    still=root.hasAttribute('data-still') || (reduced.matches&&!document.getElementById('motion'));
    layer.classList.toggle('still',still);
    entrance=false;
    if(still){interest=0;gaze=0;mouse=null}
    play.disabled=still;
    measure();
    if(!points.length)return;
    if(!still||!wasStill)current=destination();
    facing=points[current].x>=innerWidth/2||current===0?1:-1;
    firstRun=performance.now();
    entrance=initial&&!still&&!current;
    previous=firstRun-100;
    lastPos=null;
    frame(firstRun);
  }
  play.addEventListener('click',()=>{
    if(!still && !flight && points.length){
      jump(current,performance.now(),true);
      request();
    }
  });
  const realign=()=>{dirty=true;request()};
  const resize=new ResizeObserver(realign);
  resize.observe(document.body);
  perches.forEach(p=>{resize.observe(p);resize.observe(p.parentElement)});
  window.addEventListener('pointermove',ev=>{
    if(still||ev.pointerType==='touch')return;
    mouse={x:ev.clientX,y:ev.clientY,time:performance.now()/1000};
  },{passive:true});
  document.addEventListener('pointerleave',()=>{mouse=null});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){cancelAnimationFrame(raf);raf=0;}
    else reset();
  });
  window.addEventListener('resize',realign);
  window.addEventListener('pageshow',ev=>ev.persisted?reset():realign());
  window.addEventListener('scroll',()=>{if(!still)request()},{passive:true});
  document.addEventListener('toggle',realign,true);
  document.fonts?.ready.then(realign);
  reduced.addEventListener('change',()=>reset());
  new MutationObserver(()=>reset()).observe(root,{attributes:true,attributeFilter:['data-still']});
  reset(true);
})();

