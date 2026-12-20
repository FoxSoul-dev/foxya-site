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
        <g class="haunch" opacity="0">
          <path fill="url(#fy-hide)" d="M5-11 Q19-2 12 13 Q9 21 3 21 H-15 Q-27 21-24 10 Q-21 1-13-3 Q-8-12 5-11Z"/>
          <path fill="#422082" d="M-23 13 Q-15 18-3 15 L-7 18 Q2 18 10 14 L5 20 H-15 Q-21 20-23 13Z"/>
          <path fill="#d9c6ff" d="M-14-2 Q-6-15 4-10 L9-5 L0-7 L-4-5 L-3-7Z"/>
          <path fill="#61f7ff" d="M4-4 L7-1 1 7 2 2Z"/>
        </g>
        <g class="tail-front" opacity="0"></g>
        <g class="head"><g class="look">
          <g class="far-ear"><path fill="#713add" d="M-57-79 Q-57-88-54-95 L-42-78Z"/><path stroke="#b073fa" fill="none" stroke-width="1" d="M-56-82Q-57-88-54-95"/></g>
          <path fill="url(#fy-hide)" d="M-77-64 L-64-70 Q-57-83-45-83 L-36-79 L-26-70 L-33-71 L-24-61 L-33-63 L-29-58 L-41-60 Q-50-56-60-59 L-74-60Z"/>
          <path fill="#f3edff" d="M-76-64 L-63-70 Q-57-83-46-83 L-38-76 L-46-77 L-54-72 L-62-69Z"/>
          <g class="ear">
            <path fill="#d2c1ff" d="M-50-79 Q-47-92-36-100 Q-34-84-41-76Z"/>
            <path fill="#34136f" d="M-48-80 L-38-95 L-41-78Z"/>
            <path fill="#ff6af6" d="M-46-80 L-40-90 L-43-80Z"/>
          </g>
          <path stroke="#b073fa" fill="none" stroke-width="1" d="M-77-64L-64-70"/><path fill="#fff" d="M-73-61 L-52-68 L-44-67 L-48-69 L-35-65 L-40-65 L-32-60 L-45-61 L-42-59 L-54-60 L-49-58 L-73-60Z"/>
          <path class="brow" fill="#23134e" d="M-62-71 L-53-74 L-44-73 L-51-72 L-58-69Z"/>
          <path class="lid" opacity="0" fill="#311650" d="M-62-72 Q-57-67-49-72 Q-56-64-62-72Z"/>
          <g class="eye"><path fill="#47eefe" d="M-60-71 L-52-73 L-54-69 Q-58-68-60-71Z"/><path fill="#251049" d="M-58-71.5 L-56-72 L-56.6-69Z"/><circle fill="#fff" cx="-57.3" cy="-71" r=".69"/></g>
          <path fill="#190c3f" d="M-77-64 Q-76-66-71-65 L-74-60Z M-74-61 L-58-63 L-63-61Z"/>
          <path fill="#6835c3" d="M-49-70 L-37-72 L-34-69 L-40-70Z"/>
          <path fill="#6efaff" d="M-47-72 L-40-73 -38-72Z"/>
        </g></g>
      </g>
      <g class="dream" opacity="0" fill="none" stroke="#f8e6ff" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
        <path d="M-3-3H3L-3 3H3"/><path d="M-3-3H3L-3 3H3"/>
      </g>
    </svg><button class="fox-play" type="button" aria-label="Поиграть с лисичкой"></button>`;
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

  // Number of milliseconds spent settling into each pose. A new transition
  // always starts at the last displayed joint angles, even after a short hover.
  const SIT_MS=1020, LIE_MS=1700, RISE_MS=1120;
  const neutral=()=>({sit:0,lie:0,chin:0,curl:0,lids:0,perk:0});
  const rest=neutral();
  let started=0,until=0,wakeFrom,hovered=false,keyboardFocus=false;
  let napNext=true;
  const between=(a,b)=>mix(a,b,Math.random());
  const ramp=(t,start,end)=>smooth((t-start)/(end-start));
  const state=()=>layer.dataset.pose;
  function setPose(pose,now,delay=0){
    layer.dataset.pose=pose;
    started=now;
    until=now+delay;
    const label=pose==='sleeping'?'Разбудить лисичку':pose==='sitting'?'Позвать лисичку':'Поиграть с лисичкой';
    play.setAttribute('aria-label',label);
  }
  function stand(now,first=false){
    Object.assign(rest,neutral());
    setPose('awake',now,first?between(4200,5600):between(7000,12500));
  }
  function wake(now){
    if(still||flight||!['sitting','sleeping'].includes(state()))return;
    wakeFrom={...rest};
    setPose('waking',now,wakeFrom.lie>.1?RISE_MS:620);
    blinkAt=now/1000+between(1.4,2.4);
    request();
  }
  function rise(t,from){
    // Eyes and ears react before the chin lifts. Front paws then push up,
    // followed by the hind legs. The tail uncurls independently.
    const lead=from.lie>.1;
    rest.lids=from.lids*(1-ramp(t,0,.13));
    rest.chin=from.chin*(1-ramp(t,.025,.32));
    rest.curl=from.curl*(1-ramp(t,.055,.59));
    rest.lie=from.lie*(1-ramp(t,.14,.67));
    rest.sit=from.sit*(1-ramp(t,lead?.54:.04,.95));
    rest.perk=sin(pi*ramp(t,0,.57))*Math.max(from.lids,from.sit*.48);
  }
  function updatePosture(now){
    if(still||entrance)return;
    if(flight){
      if(flight.rest)rise((now-flight.started)/flight.rise,flight.rest);
      return;
    }
    const age=now-started;
    if(state()==='awake'){
      if(now<until||hovered||keyboardFocus)return;
      setPose('sitting',now,SIT_MS+between(3400,5000));
    }else if(state()==='sitting'){
      rest.sit=smooth(age/SIT_MS);
      if(now>=until){
        if(!napNext){napNext=true;wake(now);return}
        setPose('sleeping',now,LIE_MS+between(13500,21200));
        napNext=Math.random()>.43;
      }
    }else if(state()==='sleeping'){
      const t=age/LIE_MS;
      rest.lie=ramp(t,0,.68);
      rest.curl=ramp(t,.12,.87);
      rest.chin=ramp(t,.36,.95);
      rest.lids=ramp(t,.64,.98);
      if(now>=until)wake(now);
    }else if(state()==='waking'){
      if(now>=until)stand(now);
      else rise(age/(until-started),wakeFrom);
    }
  }


  // Four profiles of the brush. The tip swings towards the viewer before
  // coming around to the front paws. Preserve the same silhouette and markings.
  const tailKeys=[
    [
      'M15-31 Q34-33 48-21 Q62-11 78-16 L74-13 Q84-12 94-22 Q89-3 66-2 L70-1 Q48 2 33-9 L36-4 Q24-6 21-14 Q18-19 13-16Z',
      'M19-24 Q35-24 46-14 Q59-6 74-8 Q57-5 47-10 Q56-5 72-4 L66-2 L70-1 Q48 2 33-9 L36-4 Q24-6 21-14Z',
      'M21-31 Q33-31 45-23 Q59-11 68-15 Q56-13 48-19 L51-16 Q41-24 21-31',
      'M39-22 L46-18 52-17 58-14 54-14 49-16 43-17Z',
      'M54-17 Q66-12 78-16 L74-13 Q84-12 94-22 Q89-5 66-2 L71-5 Q60-4 55-8 L65-9 58-12 67-12Z',
      'M67-15 Q86-14 94-22 Q89-13 76-11 L81-13 72-12Z'
    ],[
      'M23-30 Q46-33 59-24 Q73-18 77-11 L74-13 Q75-8 71-4 Q60-1 48-5 L51-2 Q43-4 34-12 L36-8 Q29-12 29-19 Q29-22 23-22Z',
      'M33-24 Q51-22 57-13 Q62-8 74-11 Q66-6 55-12 Q60-7 64-5 L48-5 L51-2 Q43-4 34-12 L36-8 Q29-12 29-19Z',
      'M30-30 Q45-30 56-24 Q64-23 70-19 Q60-19 55-21 L58-18 Q46-26 30-30',
      'M48-22 L54-19 60-19 62-16 58-17 55-17 52-18Z',
      'M58-20 Q70-20 77-11 L74-13 Q75-7 71-4 Q56 0 48-5 L54-5 Q50-7 47-13 L55-10 52-17 59-14Z',
      'M74-11 Q75-7 71-4 Q64-2 59-4 L62-5 61-6Z'
    ],[
      'M26-30 Q45-34 56-23 Q66-13 58-7 L60-8 Q55-1 35-2 Q30-4 34-14 L31-11 Q28-21 39-21 L35-23 Q40-23 36-25 Q34-27 26-25Z',
      'M46-29 Q57-23 58-18 Q60-12 54-9 Q58-13 51-18 Q56-9 46-5 L40-3 L36-3 Q30-7 35-14 L32-12 Q32-20 40-21Z',
      'M30-30 Q44-32 52-26 Q59-19 59-13 Q60-19 54-24 L56-19 Q50-27 30-30',
      'M48-26 L55-22 55-20 58-15 56-18 53-22 50-23Z',
      'M57-17 Q63-12 58-7 L60-8 Q55-1 35-2 Q30-4 34-14 L31-11 Q28-21 39-21 L36-17 48-20 45-15Z',
      'M51-9 Q44-3 35-2 Q39-6 42-9 L42-7 47-10Z'
    ],[
      'M26-32 Q48-33 53-17 Q58-2 12-1 L16 0 Q-19 0 -45-8 Q-36-8 -21-16 L-25-16 Q-11-21 18-18 L15-21 Q26-19 31-22 Q35-26 25-26Z',
      'M49-22 Q54-11 42-8 Q29-5 8-7 Q27-4 39-7 Q29-3 -2-3 L7-1 L-3-1 Q-26-2 -40-7 L-29-6 Q-21-9 16-11Z',
      'M33-31 Q53-31 52-15 Q49-6 32-7 Q48-7 48-16 L45-13 Q48-25 33-31',
      'M47-20 L46-16 40-13 32-12 38-15 41-15 45-20Z',
      'M0-1 Q-6-2 -17-2 L-12-2 Q-24-2 -45-8 Q-36-8 -21-16 L-25-16 Q-14-20 -2-18 L-11-13 0-14 -7-9Z',
      'M-19-3 Q-37-4 -45-8 Q-37-5 -24-6 L-28-5 -22-6Z'
    ]
  ];
  const tailFront=part('.tail-front');
  const fur = [...part('.tuft').querySelectorAll('path')].map((path,index) => {
    const tokens = path.getAttribute('d').match(/[MLQZ]|-?\d+(?:\.\d+)?/g);
    const keys=tailKeys.map(profile=>profile[index].match(/-?\d+(?:\.\d+)?/g).map(Number));
    const overlay=document.createElementNS(fox.namespaceURI,'path');
    overlay.setAttribute('fill',path.getAttribute('fill'));
    tailFront.append(overlay);
    const points=[];
    for(let i=0; i<tokens.length;) {
      if(isNaN(tokens[i])) {i++; continue;}
      const x=+tokens[i], y=+tokens[i+1];
      points.push({i,x,y,w:clamp((x-25)/81)});
      i+=2;
    }
    return {path,overlay,tokens,points,keys};
  });
  function tailAt(t,dip,load,flying,breath){
    const {sit,curl,lie}=rest;
    const wag=still?0:8*sin(t*1.91)+interest*8*sin(t*7.7)+sin(t*3);
    const sweep=(-9+wag-flying*20-load*9)*pi/180;
    const ca=Math.cos(sweep),sa=sin(sweep);
    const first=ramp(curl,0,.53),last=ramp(curl,.50,1);
    const turn=4*first*(1-first);
    const front=ramp(curl,.33,.51);
    tail.setAttribute('opacity',front<1?1:0);
    tailFront.setAttribute('opacity',round(front));
    for(const {tokens,path,overlay,points,keys:[a,mid,b,c]} of fur){
      let j=0;
      for(const {i,x,y,w} of points){
        const wave=sin(t*2.32-w*2.35)+interest*sin(t*7.7-w*2.7)*.5;
        const dx=x-26-w*w*(2*wave+load*4);
        const dy=y+54+w*w*(wave*12-6+flying*6);
        const baseX=26+dx*ca-dy*sa,baseY=dip-54+dx*sa+dy*ca;
        if(!sit){
          tokens[i]=round(baseX);
          tokens[i+1]=round(baseY);
          continue;
        }
        // Keep the underside on the ledge. Only the free end sways.
        const wagTip=w*w*w*(1-first);
        const lift=(.5+.5*sin(t*2.43-w*1.6))*6+interest*4;
        const tx=mix(mix(mix(a[j]+10*lie,b[j],first),mid[j],turn),c[j],last);
        const ty=mix(mix(mix(a[j+1],b[j+1],first),mid[j+1],turn),c[j+1],last);
        tokens[i]=round(mix(baseX,tx-wagTip*lift*.37,sit));
        tokens[i+1]=round(mix(baseY,ty-wagTip*lift+breath*last*.38*clamp(-ty/18),sit));
        j+=2;
      }
      const d=tokens.join(' ');
      if(front<1)path.setAttribute('d',d);
      if(front>0)overlay.setAttribute('d',d);
    }
  }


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
  function legsAt(bend,air,angle,step,cycle,leap,body){
    for(const {front,near,links} of legs){
      const offset=near?0:front?-9:9;
      const dip=bend*(front?1:.87);
      const joints=front
        ? [-22+offset*.55,-54+dip, -18+offset+dip*.76,-32+dip*.68, -26+offset,-11, -26+offset,-3]
        : [23+offset*.5,-54+dip, 14+offset-dip*.89,-31+dip*.64, 31+offset,-16+dip*.34, 26+offset,-3];
      const {sit,lie}=rest;
      if(sit){
        const {hipX,hipY,shoulderX,shoulderY}=body;
        if(front){
          // Relax the wrists, extend each paw in turn, then lower the chin.
          const extend=ramp(lie,near?.46:0,near?.98:.49);
          joints[0]=shoulderX+offset*.55;
          joints[1]=shoulderY;
          joints[2]=mix(joints[2],mix(-21,-12,lie)+offset*.56,sit);
          joints[3]=mix(joints[3],mix(-30,-6,lie),sit);
          joints[4]=mix(-26,-47,extend)+offset;
          joints[5]=mix(-11,-4,extend)-3*sin(extend*pi);
          joints[6]=mix(-26,-61,extend)+offset;
          joints[7]=-3-3*sin(extend*pi);
        }else{
          joints[0]=hipX+offset*.5;
          joints[1]=hipY;
          const fold=[hipX-19+offset*.3,-13,hipX+5+offset*.4,-5,hipX-20-offset*.38,-3];
          for(let j=2;j<8;j++)joints[j]=mix(joints[j],fold[j-2],sit);
        }
      }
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

  // Rotate the spine around the hindquarters. During a sit the shoulders
  // stay high, then pivot down as the elbows bend to lie on the ledge.
  const haunch=part('.haunch'),lid=part('.lid'),brow=part('.brow');
  const dream=part('.dream'),marks=[...dream.querySelectorAll('path')];
  function spine(dip,breath){
    const {sit,lie}=rest;
    const hipX=mix(23,15+10*lie,sit);
    const hipY=mix(-54+dip,-21-lie+breath*.35,sit);
    const angle=(44-47*lie)*sit;
    const width=1-.145*lie;
    const c=Math.cos(angle*pi/180),s=sin(angle*pi/180);
    transform(torso,position(hipX,hipY)+` rotate(${round(angle)}) scale(1 ${round(width)}) translate(-23 54)`);
    const fold=ramp(sit,.16,.99);
    transform(haunch,position(hipX,hipY)+` scale(${round(.38+fold*.62)} ${round(.75+fold*.25)})`);
    haunch.setAttribute('opacity',round(ramp(sit,.14,.42)));
    return {
      hipX,hipY,
      shoulderX:hipX-45*c,shoulderY:hipY-45*s,
      neckX:hipX-62*c+10*width*s,neckY:hipY-62*s-10*width*c
    };
  }
  function dreaming(t,amount){
    dream.setAttribute('opacity',amount);
    if(!amount)return;
    marks.forEach((mark,i)=>{
      const phase=(t/3.3+i/2)%1;
      const x=-65+6*sin(phase*pi*1.4),y=-36-28*phase;
      transform(mark,position(x,y)+` rotate(${round(-10-9*sin(phase*pi*2))}) scale(${round(.54+phase*.6)})`);
      mark.setAttribute('opacity',round(.9*sin(phase*pi)**1.4));
    });
  }
  let gaze=0,interest=0,mouse=null,blinkAt=1.75,blinkTime=0;
  function drawFox({now,dt,p,air=0,load=0,angle=0,step=0,cycle=0,joy=false,land=2}){
    const t=still?0:now/1000, flying=sin(pi*air);
    const {sit,lie,chin,lids,perk}=rest;
    let desired=0,nearby=0;
    if(mouse && !still && t-mouse.time<3.2) {
      const dx=mouse.x-p.x,dy=mouse.y+scrollY-p.y+66*p.s;
      nearby=1-smooth((Math.hypot(dx,dy)-95*p.s)/340);
      desired=clamp(-dy/(115*p.s)+.5)*2-1;
    }
    const damp=1-Math.exp(-dt/120);
    gaze=mix(gaze,desired*nearby,damp);
    interest=mix(interest,nearby,damp);
    const breath=still?0:mix(sin(t*2.35)*.86+sin(t*1.16)*.36,sin(t*1.9)*1.6-sin(t*3.8)*.21,lie);
    const dip=load*12+breath*(1-flying)+step*2.7*sin(cycle*2);
    const twitch=still?0:Math.pow(Math.max(0,sin(t*1.44)),17)*sin(21*t);
    const tilt=still?0:2.4*sin(t*1.4)+gaze*12+interest*5+4*Math.pow(Math.max(0,sin(t*.9)),8);
    rotate(pose,round(angle),0,-46);
    const body=spine(dip,breath);
    const headX=body.neckX+39-2*interest*(1-chin)+chin*2;
    const headY=body.neckY+64+(breath*.55-2*interest)*(1-chin)+15.4*chin-2.2*perk;
    const nod=mix(tilt+load*9-angle*.37-flying*4+sit*4, -2.6+breath*.18,chin)+5*perk;
    transform(head,position(headX,headY)+` rotate(${round(nod)} -39 -64)`);
    const droop=chin*(1-perk);
    rotate(ear,round(twitch*(14-8*lids)+flying*29+interest*4+breath*1.5+44*droop-15*perk),-46,-78);
    rotate(otherEar,round(-twitch*(9-6*lids)+flying*24-interest*7+27*droop-10*perk),-54,-80);
    if(!still && t>blinkAt && !lids){
      blinkTime=t;
      blinkAt=t+(Math.random()<.13?.34:2.4+Math.random()*3.8);
    }
    const blink=still||!blinkTime?0:sin(pi*clamp((t-blinkTime)/.146));
    const closed=Math.max(blink,lids);
    transform(eye,`translate(0 -71) scale(1 ${round(1-.98*closed)}) translate(0 71)`);
    eye.setAttribute('opacity',round(1-closed));
    brow.setAttribute('opacity',round(1-closed));
    lid.setAttribute('opacity',round(closed));
    dreaming(t,ramp(lids,.5,1));
    tailAt(t,dip,load,flying,breath);
    const visibility=round(1-clamp(flying*4));
    pad.setAttribute('opacity',visibility);
    shade.setAttribute('opacity',visibility*.75);
    transform(pad,`scale(${round(1+load*.34+lie*.6+sit*.15)} 1)`);
    transform(shade,`scale(${round(1+lie*.6+sit*.2)} 1)`);
    legsAt(dip,air,angle,step,cycle,joy,body);
    impact(land,joy);
  }


  let points=[],cuts=[],current=0,facing=1,flight=null,raf=0,previous=-100;
  let still=false,dirty=true,firstRun=0,entrance=false,lastPos=null;
  function endFlight(){
    flight=null;
    stand(performance.now());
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
    // Fit the interactive area to the current silhouette, including the tail.
    const sx=(1.26-.16*rest.sit-.17*rest.lie)*p.s;
    const sy=(1.05+.03*rest.sit-.64*rest.lie)*p.s;
    const shift=(14-23*rest.lie)*facing*p.s;
    play.style.transform=`translate3d(${round(p.x+shift)}px,${round(p.y)}px,0) scale(${sx},${sy})`;
  }
  function jump(to,now,joy=false){
    const from=lastPos||points[current],goal=points[to];
    const dx=goal.x-from.x,dy=goal.y-from.y;
    const dist=Math.hypot(dx,dy),scale=Math.min(goal.s,from.s);
    if(!joy)facing=Math.abs(dx)<40?(goal.x>innerWidth/2?1:-1):(dx<0?1:-1);
    const drift=flight?.air||0;
    const height=joy?Math.min(126,65*scale):Math.min(156*scale,48*scale+Math.abs(dx)*.105);
    const lift=(Math.sqrt(height)+Math.sqrt(height+Math.abs(dy)))**2;
    const rise=rest.sit?160+rest.lie*160:0;
    setPose('jumping',now);
    flight={from,to,started:now,load:rise+(drift?0:joy?172:118),joy,drift,lift,
      rest:rise?{...rest}:null,rise,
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
    const moving=now-started<(state()==='sleeping'?LIE_MS:RISE_MS);
    if(!flight && !entrance && !moving && !moved && !still && dt<1000/32){request();return;}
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
    updatePosture(now);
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
    stand(firstRun,initial);
    entrance=initial&&!still&&!current;
    previous=firstRun-100;
    lastPos=null;
    frame(firstRun);
  }
  play.addEventListener('pointerenter',ev=>{
    if(ev.pointerType==='touch'||still)return;
    hovered=true;
    wake(performance.now());
  });
  function releaseAttention(){
    if(state()==='awake')until=Math.max(until,performance.now()+3600);
  }
  play.addEventListener('pointerleave',()=>{
    hovered=false;
    releaseAttention();
  });
  play.addEventListener('focus',()=>{
    keyboardFocus=play.matches(':focus-visible');
    if(keyboardFocus)wake(performance.now());
  });
  play.addEventListener('blur',()=>{keyboardFocus=false;releaseAttention()});
  play.addEventListener('click',()=>{
    if(!still && !flight && points.length){
      if(state()!=='awake'){wake(performance.now());return}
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
    if(document.hidden){cancelAnimationFrame(raf);raf=0;hovered=false;mouse=null;}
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

