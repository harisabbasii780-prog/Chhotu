/* Birthday surprise: all content comes from config.js. Everything drawn here is vector or devicePixelRatio-aware, so it stays sharp. */
const $=s=>document.querySelector(s),S=[...document.querySelectorAll('.scr')];
const K=window.CONFIG||{},DEV=new URLSearchParams(location.search).has('dev');
const V=K.voice||{},L=K.letter||{},CE=K.certificate||{},W=K.welcome||{};
const C={name:K.name||'Anum',from:K.from||'',date:K.birthday||'',bal:K.balloons||[],cake:K.cakeHeading||'Make a wish, {name}',cakeDone:K.cakeDone||'Wish made.',
  fin:K.finalGreeting||'Happy birthday, {name}',finMsg:K.finalMessage||''};
const nm=s=>String(s==null?'':s).replace(/\{name\}/g,C.name);
const REDUCED=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rand=(a,b)=>a+Math.random()*(b-a);
const hl=t=>nm(t).replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\u2661/g,'<span class="hrt"></span>');

/* ---------- canvases (retina-sharp) ---------- */
function fit(c){const d=Math.min(devicePixelRatio||1,3),w=innerWidth,h=innerHeight;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return x}
const dustC=$('#dust'),fxC=$('#fx');let dx=fit(dustC),fx=fit(fxC);
addEventListener('resize',()=>{dx=fit(dustC);fx=fit(fxC)});

/* gold dust drifting upward */
const dust=Array.from({length:REDUCED?0:50},()=>({x:rand(0,innerWidth),y:rand(0,innerHeight),r:rand(.6,2),v:rand(.14,.45),p:rand(0,6.28),s:rand(.5,1.6),h:Math.random()<.3}));
(function loop(t){dx.clearRect(0,0,innerWidth,innerHeight);for(const p of dust){p.y-=p.v;p.x+=Math.sin(t/2600+p.p)*.18;if(p.y<-6){p.y=innerHeight+6;p.x=rand(0,innerWidth)}
  const a=.25+.45*Math.abs(Math.sin(t/1400*p.s+p.p));if(p.h){dx.save();dx.translate(p.x,p.y);dx.fillStyle=`rgba(255,214,224,${a*.8})`;heartShape(dx,p.r*6+4);dx.restore()}else{dx.fillStyle=`rgba(255,236,190,${a})`;dx.beginPath();dx.arc(p.x,p.y,p.r,0,6.283);dx.fill()}}requestAnimationFrame(loop)})(0);

/* confetti */
const COL=['#ffd25e','#fff1ec','#ffb3c6','#ffffff','#ff6b81','#ffe9a8','#ffc2cc'];let parts=[],run=false;
function confetti(x,y,n=40,spread=1){if(REDUCED)n=Math.min(n,8);for(let i=0;i<n;i++){const a=rand(0,6.283),s=rand(2,9)*spread;
  parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-rand(2,6),g:.18,r:rand(0,6.28),vr:rand(-.25,.25),w:rand(5,10),h:rand(3,6),c:COL[i%COL.length],k:i%5,life:rand(70,130)})}
  if(!run){run=true;requestAnimationFrame(step)}}
function heartShape(c,s){c.beginPath();c.moveTo(0,s*.4);c.bezierCurveTo(-s*.95,-s*.15,-s*.45,-s*.85,0,-s*.4);c.bezierCurveTo(s*.45,-s*.85,s*.95,-s*.15,0,s*.4);c.fill()}
function starShape(c,s){c.beginPath();for(let i=0;i<10;i++){const r=i%2?s*.32:s*.8,t=-Math.PI/2+i*Math.PI/5;c.lineTo(Math.cos(t)*r,Math.sin(t)*r)}c.closePath();c.fill()}
const FWC=[['#ffd25e','#fff3c4'],['#ff8fa3','#ffffff'],['#ffb347','#ffe9a8'],['#ffffff','#ffc2cc']];
function kick(){if(!run){run=true;requestAnimationFrame(step)}}
function spawnBurst(x,y){const pal=FWC[Math.floor(rand(0,FWC.length))],n=REDUCED?16:72;for(let i=0;i<n;i++){const a=rand(0,6.283),sp=rand(1.2,6.4);parts.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,g:.06,f:.965,fw:1,c:pal[i%2],life:rand(50,88)})}}
function firework(x,y){const sy=innerHeight+10;parts.push({x:x+rand(-20,20),y:sy,vx:0,vy:-(sy-y)/32,g:0,f:1,fw:1,rk:1,c:'#fff3c4',life:32});kick()}
function step(){fx.clearRect(0,0,innerWidth,innerHeight);parts=parts.filter(p=>p.life>0&&p.y<innerHeight+30);
  for(const p of parts){const ox=p.x,oy=p.y;p.vy+=p.g;p.vx*=(p.f||.985);p.x+=p.vx;p.y+=p.vy;p.life--;
    if(p.fw){fx.save();fx.globalAlpha=Math.min(1,p.life/24);fx.strokeStyle=p.c;fx.lineWidth=p.rk?3:2.2;fx.lineCap='round';fx.beginPath();fx.moveTo(ox,oy);fx.lineTo(p.x,p.y);fx.stroke();fx.restore();if(p.rk&&p.life<=0)spawnBurst(p.x,p.y);continue}
    p.r+=p.vr;fx.save();fx.translate(p.x,p.y);fx.rotate(p.r);fx.globalAlpha=Math.min(1,p.life/30);fx.fillStyle=p.c;
    if(p.k===0)heartShape(fx,p.w*1.1);else if(p.k===2)starShape(fx,p.w);else if(p.k===1){fx.beginPath();fx.arc(0,0,p.h*.7,0,6.283);fx.fill()}else fx.fillRect(-p.w/2,-p.h/2,p.w,p.h);fx.restore()}
  if(parts.length)requestAnimationFrame(step);else{run=false;fx.clearRect(0,0,innerWidth,innerHeight)}}
const center=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};

/* ---------- little synthesized sounds ---------- */
let AC;const ac=()=>AC||(AC=new(window.AudioContext||window.webkitAudioContext)());
addEventListener('pointerdown',()=>{try{ac().resume()}catch(e){}},{once:true});
function tone(f,t0,d,v=.09,type='sine'){try{const a=ac(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,a.currentTime+t0);
  g.gain.linearRampToValueAtTime(v,a.currentTime+t0+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t0+d);o.connect(g).connect(a.destination);o.start(a.currentTime+t0);o.stop(a.currentTime+t0+d+.05)}catch(e){}}
function noise(d,f0,f1,v){try{const a=ac(),n=a.createBuffer(1,a.sampleRate*d,a.sampleRate),b=n.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=(Math.random()*2-1)*(1-i/b.length);
  const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=n;fl.type='bandpass';fl.frequency.setValueAtTime(f0,a.currentTime);fl.frequency.exponentialRampToValueAtTime(f1,a.currentTime+d);
  g.gain.value=v;s.connect(fl).connect(g).connect(a.destination);s.start()}catch(e){}}
const sfx={shutter(){noise(.05,3200,1400,.55);tone(190,.03,.07,.08)},pop(){noise(.14,1800,300,.9);tone(320,0,.12,.12)},chime(){[784,988,1175,1568].forEach((f,i)=>tone(f,i*.09,.9,.07))},blow(){noise(.6,500,2200,.5)},open(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.07,.7,.06))}};

function boom(t){const b=$('#boom');b.textContent=t;b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}
function buntingSVG(){const P=[[-10,6],[200,70],[410,6]],col=['#fff1ec','#ffd25e','#ffb3c6','#ffffff'];let o='<svg viewBox="0 0 400 100" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M-10 6Q200 70 410 6" fill="none" stroke="#f1d48a" stroke-width="1.6"/>';
 for(let i=0;i<11;i++){const t=(i+.5)/11,u=1-t,x=u*u*P[0][0]+2*u*t*P[1][0]+t*t*P[2][0],y=u*u*P[0][1]+2*u*t*P[1][1]+t*t*P[2][1],dx=2*u*(P[1][0]-P[0][0])+2*t*(P[2][0]-P[1][0]),dy=2*u*(P[1][1]-P[0][1])+2*t*(P[2][1]-P[1][1]),m=Math.hypot(dx,dy),ux=dx/m,uy=dy/m;
  o+=`<path d="M${(x-ux*14).toFixed(1)} ${(y-uy*14).toFixed(1)}L${(x+ux*14).toFixed(1)} ${(y+uy*14).toFixed(1)}L${(x-uy*0).toFixed(1)} ${(y+34).toFixed(1)}Z" fill="${col[i%4]}" opacity=".92"/>`}return o+'</svg>'}
[1,11].forEach(i=>{const d=document.createElement('div');d.className='bunting';d.innerHTML=buntingSVG();S[i].prepend(d)});

/* ---------- navigation ---------- */
const I={};let cd,cur=-1,fwTimer,riseTimer,finT=[],ctr=0;
function go(i){const old=document.querySelector('.scr.on');leave();if(old)old.classList.remove('show');cur=i;
  $('#bar i').style.width=Math.max(0,(i-1)/10*100)+'%';
  setTimeout(()=>{if(old)old.classList.remove('on');const n=S[i];n.classList.add('on');n.scrollTop=0;requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add('show')));I[i]&&I[i]()},old?480:0)}
function leave(){stopMic();clearInterval(cd);au.pause();clearInterval(fwTimer);clearInterval(riseTimer);finT.forEach(clearTimeout);finT=[];const mv=$('#mv');if(mv)mv.pause();const rs=$('#rise');if(rs)rs.innerHTML='';wT.forEach(clearTimeout);clearInterval(typer)}

/* ---------- vector builders ---------- */
function giftSVG(k,c1,c2,c3){return`<svg viewBox="0 0 200 200" aria-hidden="true"><defs>
 <linearGradient id="gb${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
 <linearGradient id="gl${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c3}"/></linearGradient>
 <linearGradient id="gr${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e5b755"/><stop offset=".5" stop-color="#fff0b8"/><stop offset="1" stop-color="#d4a23f"/></linearGradient>
 <radialGradient id="gm${k}"><stop offset="0" stop-color="#fff3c0" stop-opacity=".95"/><stop offset=".5" stop-color="#f1d48a" stop-opacity=".35"/><stop offset="1" stop-color="#f1d48a" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="100" cy="188" rx="64" ry="8" fill="#000" opacity=".28"/>
 <circle class="beam" cx="100" cy="92" r="86" fill="url(#gm${k})"/>
 <rect x="42" y="94" width="116" height="90" rx="7" fill="url(#gb${k})"/><rect x="92" y="94" width="16" height="90" fill="url(#gr${k})"/>
 <rect x="42" y="94" width="116" height="10" fill="#000" opacity=".12"/>
 <g class="lid"><rect x="32" y="66" width="136" height="32" rx="7" fill="url(#gl${k})"/><rect x="92" y="66" width="16" height="32" fill="url(#gr${k})"/><rect x="32" y="66" width="136" height="6" rx="3" fill="#fff" opacity=".22"/></g>
 <g class="bow"><path d="M100 64C64 22 36 52 100 64Z" fill="url(#gr${k})" stroke="#b98528" stroke-width="1.2"/><path d="M100 64C136 22 164 52 100 64Z" fill="url(#gr${k})" stroke="#b98528" stroke-width="1.2"/><circle cx="100" cy="63" r="9" fill="url(#gr${k})" stroke="#b98528" stroke-width="1.2"/></g></svg>`}

const BAL=[{a:'#fff6ee',b:'#f6c6c0',t:'#7a0a1c',c:'#fff1ec'},{a:'#fff0b8',b:'#f4be45',t:'#5a2a00',c:'#ffd25e'},
 {a:'#ffd9e3',b:'#ff7f9f',t:'#5a0020',c:'#ffb3c6'},{a:'#f1dcff',b:'#c79cf5',t:'#2c0f4f',c:'#e3c4ff'}];
function balloonSVG(i,word,u=i){const q=BAL[i%4],fs=/^\d+$/.test(word)?(word.length>1?44:50):word.length>6?27:word.length>5?31:36;return`<svg viewBox="0 0 150 214" aria-hidden="true"><defs>
 <radialGradient id="bg${u}" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="${q.a}"/><stop offset="1" stop-color="${q.b}"/></radialGradient></defs>
 <path d="M75 6C118 6 144 40 144 82c0 46-36 78-69 86C42 160 6 128 6 82 6 40 32 6 75 6Z" fill="url(#bg${u})"/>
 <path d="M75 166l-9 12h18z" fill="${q.b}"/><path d="M75 178c-8 10 8 18 0 34" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.4"/>
 <ellipse cx="46" cy="52" rx="12" ry="24" transform="rotate(24 46 52)" fill="#fff" opacity=".34"/>
 <text x="75" y="${88+fs*.3}" font-size="${fs}" fill="${q.t}">${word}</text></svg>`}

function cakeSVG(name){const cx=180,T=[{rx:118,ry:22,top:262,bot:340},{rx:86,ry:17,top:196,bot:258},{rx:58,ry:12,top:140,bot:194}];let o=`<svg viewBox="0 0 360 372" role="img" aria-label="A three tier birthday cake with lit candles" shape-rendering="geometricPrecision"><defs>
 <linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d4bb9c"/><stop offset=".2" stop-color="#f7e8d2"/><stop offset=".5" stop-color="#fffaf0"/><stop offset=".8" stop-color="#efdcc0"/><stop offset="1" stop-color="#c9ad8a"/></linearGradient>
 <radialGradient id="ct" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#f0dcc0"/></radialGradient>
 <linearGradient id="cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbb6c8"/><stop offset="1" stop-color="#e2628a"/></linearGradient>
 <linearGradient id="cg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b98528"/><stop offset=".3" stop-color="#fff0b8"/><stop offset=".6" stop-color="#e3b455"/><stop offset="1" stop-color="#b98528"/></linearGradient>
 <radialGradient id="pl" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#c99a3c"/></radialGradient>
 <radialGradient id="rb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff7d9f"/><stop offset="1" stop-color="#b8123f"/></radialGradient>
 <radialGradient id="fg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd877" stop-opacity=".75"/><stop offset="1" stop-color="#ffd877" stop-opacity="0"/></radialGradient>
 <linearGradient id="fo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8a1f"/><stop offset=".55" stop-color="#ffc44a"/><stop offset="1" stop-color="#fff3b0"/></linearGradient>
 <pattern id="cp" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="10" height="10" fill="#fff5e6"/><rect width="5" height="10" fill="#f4a3b8"/></pattern></defs>
 <ellipse cx="${cx}" cy="338" rx="168" ry="30" fill="url(#cg)"/><ellipse cx="${cx}" cy="334" rx="158" ry="25" fill="#fff0c8" opacity=".9"/><ellipse cx="${cx}" cy="334" rx="146" ry="21" fill="url(#ct)"/>`;
 const drips=[[-1,18],[-.8,30],[-.58,14],[-.36,34],[-.12,20],[.12,30],[.36,14],[.58,32],[.8,22],[1,16]];
 T.forEach((t,k)=>{const pearls=k===0?15:k===1?11:8;
  o+=`<path d="M${cx-t.rx} ${t.top}V${t.bot}A${t.rx} ${t.ry} 0 0 0 ${cx+t.rx} ${t.bot}V${t.top}Z" fill="url(#cs)"/><ellipse cx="${cx}" cy="${t.top}" rx="${t.rx}" ry="${t.ry}" fill="url(#ct)"/>`;
  drips.forEach(([f,l])=>{const x=cx+f*(t.rx-9),y=t.top+t.ry*Math.sqrt(Math.max(0,1-Math.pow((x-cx)/t.rx,2)));o+=`<rect x="${x-6}" y="${y-3}" width="12" height="${l*(k?.8:1)+4}" rx="6" fill="url(#cr)"/>`});
  o+=`<path d="M${cx-t.rx} ${t.top}A${t.rx} ${t.ry} 0 0 0 ${cx+t.rx} ${t.top}" fill="none" stroke="url(#cr)" stroke-width="9" stroke-linecap="round"/>`;
  o+=`<path d="M${cx-t.rx+6} ${t.top-1}A${t.rx-6} ${t.ry-2} 0 0 0 ${cx+t.rx-6} ${t.top-1}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".4" stroke-linecap="round"/>`;
  for(let i=0;i<pearls;i++){const a=Math.PI*(i+.5)/pearls;o+=`<circle cx="${(cx-t.rx*Math.cos(a)).toFixed(1)}" cy="${(t.bot+t.ry*Math.sin(a)-3).toFixed(1)}" r="${k?3:3.6}" fill="url(#pl)"/>`}
  if(k===1){for(let i=0;i<7;i++){const a=Math.PI*(i+.35)/7+Math.PI;const x=cx+72*Math.cos(a)*1,y=t.top+14*Math.sin(a)*-1;o+=`<circle cx="${x.toFixed(1)}" cy="${(t.top-Math.abs(y-t.top)*.4+2).toFixed(1)}" r="6" fill="url(#rb)"/><circle cx="${(x-2).toFixed(1)}" cy="${(t.top-Math.abs(y-t.top)*.4).toFixed(1)}" r="1.7" fill="#fff" opacity=".7"/>`}}});
 o+=`<text x="${cx}" y="346" text-anchor="middle" font-family="Pinyon Script,cursive" font-size="42" fill="url(#cg)" stroke="#8a5f14" stroke-width=".5" paint-order="stroke">${name}</text>`;
 const nums=[{x:153,dy:-30},{x:199,dy:-26}],d1='M153 80V134M153 80L141 91',d9='M213 98C215 120 206 131 190 136';
 o+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#8a5f14" stroke-width="21"><path d="${d1}"/><circle cx="199" cy="96" r="14"/><path d="${d9}"/></g><g stroke="#f2cb62" stroke-width="15"><path d="${d1}"/><circle cx="199" cy="96" r="14"/><path d="${d9}"/></g><g stroke="#fff3c4" stroke-width="3.6" opacity=".85" transform="translate(-3.2 -1)"><path d="M153 82V128"/><path d="M186 92A14 14 0 0 1 199 82"/></g></g>`;
 o+=`<g class="glowg">`+nums.map(n=>`<circle class="glow" cx="${n.x}" cy="${84+n.dy}" r="30" fill="url(#fg)"/>`).join('')+`</g><g>`;
 nums.forEach(n=>{const x=n.x;o+=`<g transform="translate(0 ${n.dy})"><g class="fl"><path d="M${x} 66C${x+9} 76 ${x+8} 90 ${x} 97 ${x-8} 90 ${x-9} 76 ${x} 66Z" fill="url(#fo)"/><path d="M${x} 82C${x+3.5} 87 ${x+3} 92 ${x} 95 ${x-3} 92 ${x-3.5} 87 ${x} 82Z" fill="#fffbe0"/></g></g>`});
 o+=`</g>`+nums.map(n=>`<g>`+[0,1,2].map(()=>`<circle class="sm" cx="${n.x}" cy="${62+n.dy+28}" r="5" fill="#f1e6ee"/>`).join('')+`</g>`).join('');
 return o+`</svg>`}

/* ---------- 0 countdown ---------- */
function target(){return C.date?new Date(C.date):null}
I[0]=()=>{$('#skip').classList.toggle('hide',!DEV);const tg=target(),p=n=>String(n).padStart(2,'0');
 $('#cdn').textContent=tg?`Opens at midnight on ${tg.toLocaleDateString('en-GB',{day:'numeric',month:'long'})}. Come back then.`:'';
 const tick=()=>{const d=tg-Date.now();if(d<=0){clearInterval(cd);boom('It\u2019s time!');confetti(innerWidth/2,innerHeight*.4,90);sfx.chime();setTimeout(()=>go(1),1400);return}
  const s=Math.floor(d/1e3);$('#cdd').textContent=p(Math.floor(s/86400));$('#cdh').textContent=p(Math.floor(s%86400/3600));$('#cdm').textContent=p(Math.floor(s%3600/60));$('#cds').textContent=p(s%60)};tick();cd=setInterval(tick,1000)};
$('#skip').onclick=()=>go(1);

/* ---------- 1 welcome ---------- */
I[1]=()=>{$('#wt').innerHTML=hl(W.title||'{name}, this one is for *you*');$('#ws').textContent=nm(W.sub||'');$('#open').textContent=W.button||'Open your surprise'};
$('#open').onclick=()=>{sfx.open();go(2)};

/* ---------- 2 + 8 gifts ---------- */
function bindGift(btn,k,c1,c2,c3,after,txt='Surprise!'){btn.innerHTML=giftSVG(k,c1,c2,c3);btn.classList.remove('open');
 btn.onclick=()=>{if(btn.classList.contains('open'))return;btn.classList.add('open');sfx.open();boom(txt);const[x,y]=center(btn);confetti(x,y-20,46);setTimeout(after,1150)}}
I[2]=()=>bindGift($('#g1'),1,'#fff6ee','#f0a9b3','#ffd7d0',()=>go(3),'Ta-da!');

/* ---------- 3 balloons: pop each one to read what's inside ---------- */
I[3]=()=>{let n=0;const w=$('#bls');w.innerHTML='';$('#b2n').classList.add('hide');$('#bc').textContent='Pop each balloon to read what\u2019s inside';
 [0,1,2,3].forEach(i=>{const d=C.bal[i]||{word:'',text:''},slot=document.createElement('div');slot.className='slot';
  const b=document.createElement('button');b.className='bal';b.setAttribute('aria-label','Pop the balloon: '+d.word);b.innerHTML=balloonSVG(i,d.word);slot.append(b);w.append(slot);
  b.onclick=()=>{if(slot.classList.contains('pop'))return;slot.classList.add('pop');sfx.pop();const[x,y]=center(b);confetti(x,y-24,26,.8);
   setTimeout(()=>{slot.classList.remove('pop');slot.innerHTML=`<div class="wish" style="--c:${BAL[i].c}"><b>${d.word}</b><p>${d.text}</p></div>`;n++;
    if(n===4){$('#bc').textContent='Every word, meant.';$('#b2n').classList.remove('hide');sfx.chime()}},340)}})};
$('#b2n').onclick=()=>go(4);

/* ---------- 4 cake ---------- */
let mic;
function blow(){const w=$('#cakewrap');if(w.classList.contains('out'))return;w.classList.add('out');stopMic();sfx.blow();setTimeout(sfx.chime,450);
 $('#ct').innerHTML=hl(C.cakeDone);$('#blow').classList.add('hide');$('#c2n').classList.remove('hide');$('#micnote').textContent='';const[x,y]=center(w);confetti(x,y-60,70)}
async function startMic(){try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 const a=new(window.AudioContext||window.webkitAudioContext)(),an=a.createAnalyser();an.fftSize=512;a.createMediaStreamSource(st).connect(an);const buf=new Uint8Array(an.fftSize);let hit=0;
 const id=setInterval(()=>{an.getByteTimeDomainData(buf);let s=0;for(const v of buf){const d=(v-128)/128;s+=d*d}hit=Math.sqrt(s/buf.length)>.2?hit+1:0;if(hit>=4)blow()},60);
 mic={st,a,id};$('#micnote').textContent='A real puff near your mic works too.'}catch(e){$('#micnote').textContent=''}}
function stopMic(){if(mic){clearInterval(mic.id);mic.st.getTracks().forEach(t=>t.stop());mic.a.close();mic=null}}
I[4]=()=>{const w=$('#cakewrap');w.classList.remove('out');w.innerHTML=cakeSVG(C.name);$('#ct').innerHTML=hl(C.cake);$('#blow').classList.remove('hide');$('#c2n').classList.add('hide');$('#micnote').textContent='';
 if(navigator.mediaDevices&&window.isSecureContext)startMic()};
$('#blow').onclick=blow;$('#c2n').onclick=()=>go(5);

/* ---------- 5 voice ---------- */
const au=$('#au');let peaks=null;const lines=(V.lines||[]).map(l=>({t:l.t,text:nm(l.text)}));let li=-1;
const fmt=t=>isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'0:00';
function fakePeaks(){let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;return Array.from({length:64},(_,i)=>.28+.62*Math.abs(Math.sin(i*.42+r()*2))*(.55+.45*r()))}
function draw(){const c=$('#wf'),x=c.getContext('2d'),N=64,w=c.width/N,pr=au.duration?au.currentTime/au.duration:0;x.clearRect(0,0,c.width,c.height);
 for(let i=0;i<N;i++){const h=Math.max(8,(peaks||fakePeaks())[i]*c.height*.92),on=i/N<pr;x.fillStyle=on?'#d7122b':'rgba(215,18,43,.28)';
  const bx=i*w+w*.2,bw=w*.6,by=(c.height-h)/2,r=Math.min(bw/2,6);x.beginPath();x.roundRect?x.roundRect(bx,by,bw,h,r):x.rect(bx,by,bw,h);x.fill()}
 if(au.duration){const px=Math.max(10,Math.min(c.width-10,pr*c.width));x.fillStyle='#d7122b';x.beginPath();x.arc(px,c.height/2,10,0,6.283);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(px,c.height/2,4,0,6.283);x.fill()}}
async function loadAudio(){peaks=null;li=-1;au.removeAttribute('src');$('#tc').textContent=$('#td').textContent='0:00';$('#vkick').textContent=V.kicker||'Something just for you to hear';$('#vhead').innerHTML=hl(V.headline||'because some *wishes* sound better out loud \u2661');$('#vtitle').innerHTML=hl(V.title||'A voice just for you \u2661');$('#vsub').textContent=V.sub||'Some things are hard to put into words, so I made this for you.';
 $('#cap').innerHTML='<span>Captions will appear here</span>';if(!V.src){draw();return}au.src=V.src;draw();
 try{const b=await(await fetch(V.src)).arrayBuffer(),a=new(window.AudioContext||window.webkitAudioContext)(),d=await a.decodeAudioData(b),ch=d.getChannelData(0),N=64,k=Math.floor(ch.length/N);peaks=[];let mx=0;
  for(let i=0;i<N;i++){let m=0;for(let j=i*k;j<(i+1)*k;j+=Math.max(1,k>>6))m=Math.max(m,Math.abs(ch[j]));peaks.push(m);mx=Math.max(mx,m)}peaks=peaks.map(v=>Math.max(.12,v/(mx||1)));a.close();draw()}catch(e){}}
au.onloadedmetadata=()=>{$('#td').textContent=fmt(au.duration)};
au.ontimeupdate=()=>{$('#tc').textContent=fmt(au.currentTime);draw();let k=-1;lines.forEach((l,i)=>{if(au.currentTime>=l.t)k=i});if(k!==li&&k>=0){li=k;$('#cap').innerHTML='<span>'+lines[k].text+'</span>'}};
au.onplay=()=>{$('#pp').classList.add('playing');$('#micart').classList.add('playing')};au.onpause=()=>{$('#pp').classList.remove('playing');$('#micart').classList.remove('playing')};
au.onended=()=>{$('#pp').classList.remove('playing');$('#micart').classList.remove('playing');draw();if(cur===5){const[x,y]=center($('#pp'));confetti(x,y,50)}};
$('#pp').onclick=()=>{if(!V.src)return;if(au.paused)au.play().catch(()=>{});else au.pause()};
$('#wf').onclick=e=>{if(!au.duration)return;const r=e.currentTarget.getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*au.duration;draw()};
I[5]=()=>{loadAudio();setTimeout(()=>{if(cur===5&&V.src)au.play().catch(()=>{})},900)};$('#v2n').onclick=()=>go(6);

/* ---------- 6 photo stories: tap through, play with the slider ---------- */
const PH=K.photos||[];let pi=0,seen=new Set(),typer,slDone=false,sd=false;
const STK=['<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#ffd25e"/><circle cx="24" cy="24" r="18.5" fill="none" stroke="#fff3c4" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M24 11l3.9 8.2 9 1.2-6.6 6.2 1.7 8.9L24 30.9l-8 4.6 1.7-8.9-6.6-6.2 9-1.2z" fill="#c40d27"/></svg>',
 '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#e11d3f"/><circle cx="24" cy="24" r="18.5" fill="none" stroke="#ffc2cc" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M24 35C13 28 11 22 11 19c0-4 3-6.5 6.5-6.5 2.800 0 5.500 1.800 6.500 4.500 1-2.700 3.700-4.500 6.500-4.500 3.500 0 6.500 2.500 6.500 6.500 0 3-2 9-13 16Z" fill="#fff4ee"/></svg>',
 '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#fff4ee"/><circle cx="24" cy="24" r="18.5" fill="none" stroke="#e11d3f" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M24 8c1.500 9 5 12.500 14 14-9 1.500-12.500 5-14 14-1.500-9-5-12.500-14-14 9-1.500 12.500-5 14-14Z" fill="#ffb347"/></svg>'];
function typeText(el,t){clearInterval(typer);el.innerHTML='<span></span>';const sp=el.firstChild;let i=0;typer=setInterval(()=>{sp.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(typer)},34)}
function setSlider(v){const pct=Math.max(0,Math.min(100,v)),P=(PH[pi]||{}).slider||{};$('#sfill').style.width=pct+'%';$('#semo').style.left=pct+'%';
 $('#smsg').textContent=pct>=92?(P.end||''):'';
 if(pct>=92&&!slDone){slDone=true;const[x,y]=center($('#semo'));confetti(x,y,44,.9);sfx.chime()}}
function showStory(n){pi=n;seen.add(n);const P=PH[n],im=$('#simg'),fr=$('#sframe');slDone=false;im.classList.remove('devd');im.src=P.src;im.decoding='async';im.alt=P.cap;fr.style.setProperty('--pos',P.pos||'50% 30%');
 fr.style.animation='none';void fr.offsetWidth;fr.style.animation='';$('#schip').textContent=P.cap;$('#sstk').innerHTML=STK[n%3];
 [...$('#sbars').children].forEach((b,i)=>b.classList.toggle('done',i<=n));
 $('#slider').style.display=P.slider?'':'none';$('#slabel').textContent=(P.slider&&P.slider.label)||'';$('#semo').textContent=(P.slider&&P.slider.emoji)||'\u2728';setSlider(18);
 typeText($('#scap'),P.note||'');sfx.shutter();setTimeout(()=>{if(cur===6&&pi===n)im.classList.add('devd')},300);if(seen.size>=PH.length)$('#p2n').classList.remove('hide');const nx=$('#snx');nx.textContent=n<PH.length-1?'Next photo ('+(n+1)+'/'+PH.length+') 👉':'View from the start ↺';nx.className='btn '+(n<PH.length-1?'solid':'ghost')}
function stepStory(d){const n=pi+d;if(n<0)return;if(n>=PH.length){confetti(innerWidth/2,innerHeight*.4,40);return}showStory(n)}
I[6]=()=>{if(!PH.length){go(7);return}seen.clear();pi=0;$('#p2n').classList.add('hide');$('#ptitle').innerHTML=hl(K.photosTitle||'Some *Sweet* Moments');
 $('#sbars').innerHTML=PH.map(()=>'<i></i>').join('');PH.forEach(p=>{new Image().src=p.src});showStory(0)};
$('#snext').onclick=()=>stepStory(1);$('#snx').onclick=()=>{if(pi<PH.length-1)stepStory(1);else showStory(0)};
{const fr=$('#sframe');let x0=null,sw=false;fr.addEventListener('pointerdown',e=>{x0=e.clientX;sw=false});fr.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>40){sw=true;stepStory(d<0?1:-1)}});fr.addEventListener('click',e=>{if(sw){e.stopPropagation();sw=false}},true)}$('#sprev').onclick=()=>stepStory(-1);$('#p2n').onclick=()=>go(7);
{const tr=$('#strack'),mv=e=>{const r=tr.getBoundingClientRect();setSlider((e.clientX-r.left)/r.width*100)},se=()=>{sd=false;tr.classList.remove('drag')};
 tr.addEventListener('pointerdown',e=>{sd=true;tr.classList.add('drag');try{tr.setPointerCapture(e.pointerId)}catch(_){}mv(e)});tr.addEventListener('pointermove',e=>{if(sd)mv(e)});tr.addEventListener('pointerup',se);tr.addEventListener('pointercancel',se);
 let sx=null;$('#sframe').addEventListener('pointerdown',e=>{sx=e.clientX});$('#sframe').addEventListener('pointerup',e=>{if(sx!==null){const d=e.clientX-sx;if(Math.abs(d)>50)stepStory(d<0?1:-1)}sx=null})}

/* ---------- 7 video: clapperboard, slow-mo, reactions ---------- */
const VD=K.video||{};let vShown,slow=false;
I[7]=()=>{if(!VD.src){go(8);return}const v=$('#mv');$('#vidtitle').innerHTML=hl(VD.title||'A moment worth *replaying*');$('#vidhint').textContent=VD.hint||'';$('#vidcap').textContent=nm(VD.caption||'');
 $('#csc').textContent=VD.scene||'SCENE 1';$('#ctk').textContent=VD.take||'TAKE 1';$('#cdr').textContent=nm(VD.director||'Team {name}');
 $('#clap').classList.remove('go');$('#carm').classList.remove('snap');$('#vplay').disabled=false;$('#vnext').classList.add('hide');slow=false;$('#slow').classList.remove('on');
 v.src=VD.src;if(VD.poster)v.poster=VD.poster;v.load();clearTimeout(vShown);document.querySelectorAll('#reacts button[data-e] i').forEach(i=>i.textContent='0')};
$('#vplay').onclick=()=>{$('#vplay').disabled=true;$('#carm').classList.add('snap');setTimeout(()=>{noise(.07,2800,900,.9);tone(120,0,.08,.1)},140);setTimeout(()=>{$('#clap').classList.add('go');$('#mv').play().catch(()=>{})},650)};
$('#mv').onclick=()=>{const v=$('#mv');if(!v.paused)v.pause();else v.play().catch(()=>{})};
$('#mv').onplay=()=>{$('#mv').playbackRate=slow?.5:1;clearTimeout(vShown);vShown=setTimeout(()=>$('#vnext').classList.remove('hide'),3500)};
$('#mv').onended=()=>{$('#vnext').classList.remove('hide');const[x,y]=center($('#film'));confetti(x,y,40)};
$('#slow').onclick=()=>{slow=!slow;$('#mv').playbackRate=slow?.5:1;$('#slow').classList.toggle('on',slow)};
document.querySelectorAll('#reacts button[data-e]').forEach(b=>b.onclick=()=>{const r=b.getBoundingClientRect(),n=+b.querySelector('i').textContent+1;b.querySelector('i').textContent=n;tone(500+Math.random()*500,0,.2,.04);
 for(let i=0;i<5;i++){const e=document.createElement('div');e.className='fe';e.textContent=b.dataset.e;e.style.left=(r.left+r.width/2+rand(-26,26))+'px';e.style.top=r.top+'px';e.style.setProperty('--dx',rand(-60,60)+'px');e.style.animationDelay=(i*70)+'ms';document.body.append(e);setTimeout(()=>e.remove(),1900)}
 $('#vnext').classList.remove('hide')});
$('#vnext').onclick=()=>go(8);

/* ---------- 7 envelope + 8 letter ---------- */
$('#env').onclick=e=>{const v=e.currentTarget;if(v.classList.contains('open'))return;v.classList.add('open');sfx.open();boom('Shh...');const[x,y]=center(v);confetti(x,y,40);setTimeout(()=>go(9),2100)};
I[8]=()=>{$('#env').classList.remove('open');$('.wax').innerHTML=`<svg viewBox="0 0 40 40"><text x="20" y="28" text-anchor="middle" font-family="Pinyon Script,cursive" font-size="28" fill="#f6dba0">${C.name[0]}</text></svg>`};
let wT=[],lDone=false;
function finishLetter(){if(lDone)return;lDone=true;wT.forEach(clearTimeout);wT=[];document.querySelectorAll('#lbd .w').forEach(e=>e.classList.add('on'));$('#lps').classList.add('on');$('.hsig').classList.add('on');$('#l2n').classList.remove('hide');$('#lhint').classList.add('hide')}
I[9]=()=>{lDone=false;wT.forEach(clearTimeout);wT=[];$('#lto').textContent=nm(L.greeting||'Dear {name},');
 $('#lbd').innerHTML=nm(L.body||'').split(/\n\n+/).map(p=>'<span class="pp'+(p[0]==='#'?' lh':'')+'">'+p.replace(/^#/,'').split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ')+'</span>').join('');
 const ps=$('#lps'),sg=$('.hsig');ps.textContent=nm(L.ps||'');ps.classList.remove('on');sg.classList.remove('on');$('#lsg').textContent=nm(L.signature||'Always,');$('#lfr').textContent=C.from||'Your favourite person';$('#lpo').innerHTML=(L.poetry||[]).map(t=>'<p>'+t.replace(/\n/g,'<br>')+'</p>').join('');
 $('#l2n').classList.add('hide');$('#lhint').classList.remove('hide');const ws=[...document.querySelectorAll('#lbd .w')],sc=S[9];let t=900;
 ws.forEach((w,i)=>{wT.push(setTimeout(()=>{w.classList.add('on');if(i%4===0){const r=w.getBoundingClientRect();if(r.bottom>innerHeight-110)sc.scrollBy({top:r.bottom-innerHeight+170,behavior:'smooth'})}},t));t+=/[.!?]$/.test(w.textContent)?320:92});
 wT.push(setTimeout(()=>{ps.classList.add('on');sc.scrollTo({top:sc.scrollHeight,behavior:'smooth'})},t+200));wT.push(setTimeout(()=>sg.classList.add('on'),t+1100));wT.push(setTimeout(finishLetter,t+2800))};
$('#paper').addEventListener('click',finishLetter);$('#l2n').onclick=()=>go(10);

/* ---------- 9 last gift + certificate ---------- */
function starP(x,cx,cy,R,r){x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath()}
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
async function drawCert(){const cv=$('#certc'),W=1240,H=1754;cv.width=W;cv.height=H;const x=cv.getContext('2d'),cx=W/2;
 try{await Promise.all([document.fonts.load('italic 700 80px "Cormorant Garamond"'),document.fonts.load('700 80px "Cormorant Garamond"'),document.fonts.load('80px "Pinyon Script"'),document.fonts.load('500 30px Figtree')])}catch(e){}
 const img=window.CERT_PHOTO?await loadImg(window.CERT_PHOTO):null;
 const SER='"Cormorant Garamond","Iowan Old Style",Georgia,serif',SCR='"Pinyon Script","Snell Roundhand","Brush Script MT",cursive',SAN='Figtree,system-ui,sans-serif';
 const gold=(a,b,c,d)=>{const g=x.createLinearGradient(a,b,c,d);[[0,'#b8892f'],[.28,'#f7e5a6'],[.5,'#fff6d6'],[.75,'#e0b455'],[1,'#b8892f']].forEach(([o,k])=>g.addColorStop(o,k));return g};
 const fit=(txt,font0,max,min=20)=>{let f=parseInt(font0.match(/(\d+)px/)[1]);do{x.font=font0.replace(/\d+px/,f+'px');if(x.measureText(txt).width<=max)break;f-=2}while(f>min);x.font=font0.replace(/\d+px/,f+'px');return f};
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 if(img){const k=1.25*1086/img.width,w=img.width*k,h=img.height*k;try{x.filter='contrast(1.05) saturate(1.1)'}catch(e){}x.drawImage(img,-11,-47,w,h);x.filter='none'}else{x.fillStyle='#a30c22';x.fillRect(0,0,W,H)}
 let g=x.createLinearGradient(0,935,0,H);g.addColorStop(0,'rgba(125,6,26,0)');g.addColorStop(.07,'rgba(125,6,26,.92)');g.addColorStop(1,'rgba(60,2,14,.97)');x.fillStyle=g;x.fillRect(0,935,W,H-935);
 g=x.createLinearGradient(0,0,0,300);g.addColorStop(0,'rgba(255,244,230,.2)');g.addColorStop(1,'rgba(255,244,230,0)');x.fillStyle=g;x.fillRect(0,0,W,300);
 const spark=(px,py,r,a)=>{x.save();x.globalAlpha=a;x.fillStyle='#fff3c4';x.beginPath();x.moveTo(px,py-r);x.quadraticCurveTo(px,py,px+r,py);x.quadraticCurveTo(px,py,px,py+r);x.quadraticCurveTo(px,py,px-r,py);x.quadraticCurveTo(px,py,px,py-r);x.fill();x.restore()};
 [[190,560,20,.9],[1070,640,15,.8],[150,780,12,.8],[1100,860,18,.8],[230,300,14,.9],[1020,290,18,.9],[300,1010,12,.5],[940,1030,15,.5]].forEach(a=>spark(...a));
 x.strokeStyle=gold(0,0,W,H);x.lineWidth=12;x.strokeRect(46,46,W-92,H-92);x.lineWidth=3;x.strokeRect(76,76,W-152,H-152);
 [[76,76,1,1],[W-76,76,-1,1],[76,H-76,1,-1],[W-76,H-76,-1,-1]].forEach(([px,py,sx,sy])=>{x.save();x.translate(px,py);x.scale(sx,sy);x.strokeStyle=gold(0,0,90,90);x.fillStyle=gold(0,0,90,90);x.lineWidth=3;
  x.beginPath();x.arc(0,0,64,0,Math.PI/2);x.stroke();x.beginPath();x.arc(0,0,44,0,Math.PI/2);x.stroke();x.save();x.translate(24,24);x.rotate(Math.PI/4);x.fillRect(-10,-10,20,20);x.restore();x.restore()});
 const seal=(sx,sy,R,ribbon)=>{const path=()=>{x.beginPath();for(let i=0;i<=360;i++){const a=i*Math.PI/180,r=R+R*.06*Math.cos(a*28);x.lineTo(sx+r*Math.cos(a),sy+r*Math.sin(a))}x.closePath()};
  x.save();x.shadowColor='rgba(40,0,10,.45)';x.shadowBlur=22;x.shadowOffsetY=8;if(ribbon){x.fillStyle='#8c0a1c';[-1,1].forEach(s=>{x.beginPath();x.moveTo(sx+s*R*.7,sy+R*.2);x.lineTo(sx+s*R*.15,sy+R*.5);x.lineTo(sx+s*R*.35,sy+R*1.5);x.lineTo(sx+s*R*.6,sy+R*1.2);x.lineTo(sx+s*R*.95,sy+R*1.35);x.closePath();x.fill()})}
  path();x.fillStyle=gold(sx-R,sy-R,sx+R,sy+R);x.fill();x.restore();path();x.lineWidth=3;x.strokeStyle='#8a5f14';x.stroke();
  x.beginPath();x.arc(sx,sy,R*.78,0,6.283);x.strokeStyle='rgba(110,70,10,.6)';x.lineWidth=2.5;x.stroke();starP(x,sx,sy,R*.5,R*.21);x.fillStyle='#b3122a';x.fill()};
 seal(cx,182,72,true);
 /* ribbon banner with the title */
 const bx1=150,bx2=W-150,by1=318,by2=462;x.save();x.shadowColor='rgba(40,0,10,.5)';x.shadowBlur=24;x.shadowOffsetY=10;
 [-1,1].forEach(sd=>{const ex=sd<0?84:W-84,ix=sd<0?bx1+40:bx2-40;x.fillStyle='#5e0618';x.beginPath();x.moveTo(ex,344);x.lineTo(ix,344);x.lineTo(ix,488);x.lineTo(ex,488);x.lineTo(ex+(sd<0?46:-46),416);x.closePath();x.fill()});
 g=x.createLinearGradient(0,by1,0,by2);g.addColorStop(0,'#d4152f');g.addColorStop(1,'#8c0a1c');x.fillStyle=g;x.fillRect(bx1,by1,bx2-bx1,by2-by1);x.restore();
 x.fillStyle='#3d0410';[[bx1,1],[bx2,-1]].forEach(([fx0,sd])=>{x.beginPath();x.moveTo(fx0,by2);x.lineTo(fx0+sd*40,by2);x.lineTo(fx0+sd*40,by2+26);x.closePath();x.fill()});
 x.strokeStyle='#ffd25e';x.lineWidth=2.5;[by1+11,by2-11].forEach(yy=>{x.beginPath();x.moveTo(bx1+30,yy);x.lineTo(bx2-30,yy);x.stroke()});
 x.textAlign='center';const T=(CE.title||'Certificate of Best Friendship').split(' '),w1=T[0],rest=T.slice(1).join(' ');
 x.fillStyle='#ffd25e';x.font=`700 42px ${SAN}`;try{x.letterSpacing='14px'}catch(e){}x.fillText(w1.toUpperCase(),cx+7,376);try{x.letterSpacing='0px'}catch(e){}
 x.save();x.shadowColor='rgba(40,0,10,.55)';x.shadowBlur=8;x.fillStyle='#fff4ee';fit(rest,`italic 700 84px ${SER}`,800);x.fillText(rest,cx,444);x.restore();
 /* name block */
 x.fillStyle='rgba(255,244,238,.95)';x.font=`600 46px ${SAN}`;try{x.letterSpacing='2px'}catch(e){}x.fillText(CE.awarded||'Proudly awarded to',cx,1006);try{x.letterSpacing='0px'}catch(e){}
 const fs=fit(C.name,`400 250px ${SCR}`,940,90);
 x.save();x.shadowColor='rgba(40,0,10,.7)';x.shadowBlur=26;x.shadowOffsetY=6;x.fillStyle='#fff3c4';x.fillText(C.name,cx,1200);x.restore();
 x.strokeStyle=gold(cx-400,0,cx+400,0);x.lineWidth=3.5;x.beginPath();x.moveTo(cx-400,1240);x.lineTo(cx+400,1240);x.stroke();
 x.fillStyle=gold(cx-12,1228,cx+12,1252);x.save();x.translate(cx,1240);x.rotate(Math.PI/4);x.fillRect(-12,-12,24,24);x.restore();
 [-432,432].forEach(dx=>{x.save();x.translate(cx+dx,1240);x.fillStyle='#ffd25e';starShape(x,26);x.restore()});
 const wrap=(t,w,f,y,lh,col)=>{x.font=f;x.fillStyle=col;const ws=t.split(' ');let l='',yy=y;ws.forEach(q=>{const tt=l?l+' '+q:q;if(x.measureText(tt).width>w&&l){x.fillText(l,cx,yy);l=q;yy+=lh}else l=tt});x.fillText(l,cx,yy);return yy};
 wrap(nm(CE.reason||''),1020,`italic 600 54px ${SER}`,1328,62,'#fff4ee');
 if(CE.stats){x.fillStyle='#ffd25e';fit(CE.stats,`italic 700 48px ${SER}`,1000);x.fillText(CE.stats,cx,1522)}
 x.fillStyle='rgba(255,244,238,.9)';x.font=`500 32px ${SAN}`;x.fillText(CE.fine||'',cx,1560);
 /* signature row */
 const by=1638,date=CE.date||(target()||new Date()).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
 x.strokeStyle='rgba(255,226,150,.95)';x.lineWidth=2.5;[300,940].forEach(px=>{x.beginPath();x.moveTo(px-175,by);x.lineTo(px+175,by);x.stroke()});
 x.fillStyle='#fff3c4';fit(C.from||'Your best friend',`400 66px ${SCR}`,330,30);x.fillText(C.from||'Your best friend',300,by-14);
 x.fillStyle='#fff4ee';fit(date,`600 50px ${SER}`,340,30);x.fillText(date,940,by-16);
 x.fillStyle='rgba(255,244,238,.9)';x.font=`500 30px ${SAN}`;x.fillText(CE.signLabel||'Signed by',300,by+32);x.fillText(CE.dateLabel||'Date',940,by+32);
 seal(cx,by-20,52,false)}
async function downloadCert(){await drawCert();$('#certc').toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=C.name+'-Certificate-of-Best-Friendship.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
const cw=document.querySelector('.certwrap');
cw.addEventListener('pointermove',e=>{const r=cw.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;$('#certc').style.transform=`rotateY(${px*10}deg) rotateX(${-py*10}deg)`});
cw.addEventListener('pointerleave',()=>{$('#certc').style.transform=''});
I[10]=()=>{drawCert();$('#cert').classList.add('hide');$('#g2').classList.remove('hide');$('#g2h').classList.remove('hide');$('#o2n').classList.add('hide');$('#dl').classList.add('hide');$('#g2t').innerHTML='Something to <em>frame</em>';
 bindGift($('#g2'),2,'#b3142f','#5e0618','#85091f',()=>{$('#g2').classList.add('hide');$('#g2h').classList.add('hide');$('#g2t').innerHTML='It is <em>official</em>';$('#cert').classList.remove('hide');$('#o2n').classList.remove('hide');$('#dl').classList.remove('hide');sfx.chime();confetti(innerWidth/2,innerHeight*.35,60)},'Ta-da!')};
$('#dl').onclick=downloadCert;$('#dl2').onclick=downloadCert;
$('#o2n').onclick=()=>go(11);

/* ---------- 11 finale: scratch card first, then the celebration ---------- */
const FIN=K.finale||{};let scrDone=false,scrT=0;
function spawnRise(){const r=$('#rise');if(!r||cur!==11)return;const w=rand(38,62),d=document.createElement('div'),side=Math.random()<.5?rand(0,10):rand(82,92);d.className='rb';d.style.cssText=`left:${side}%;width:${w}px;--t:${rand(9,14).toFixed(1)}s;--sw:${rand(-30,30).toFixed(0)}px`;d.innerHTML=balloonSVG(Math.floor(rand(0,4)),'','r'+(++ctr));r.append(d);d.addEventListener('animationend',()=>d.remove())}
function startCelebration(){const box=$('#fnote');$('#mnum').textContent=FIN.number||'19';$('#fk').textContent=nm(FIN.kicker||'Happy Birthday');$('#fh').textContent=C.name;
 box.innerHTML=(FIN.lines||[]).map(t=>`<p>${nm(t)}</p>`).join('');const sg=$('#fsig');sg.textContent=C.from||nm(FIN.signature||'Your best friend');sg.classList.remove('on');sfx.chime();firework(innerWidth*.5,innerHeight*.28);
 [...box.children].forEach((p,i)=>finT.push(setTimeout(()=>{if(cur===11)p.classList.add('on')},1200+i*1500)));finT.push(setTimeout(()=>{if(cur===11)sg.classList.add('on')},1200+box.children.length*1500));
 fwTimer=setInterval(()=>{if(cur===11)firework(rand(.12,.88)*innerWidth,rand(.1,.42)*innerHeight)},1300);riseTimer=setInterval(spawnRise,1400);for(let i=0;i<3;i++)setTimeout(spawnRise,i*450)}
function revealScratch(cv){if(scrDone)return;scrDone=true;cv.classList.add('gone');sfx.chime();sfx.open();const[x,y]=center($('#scard'));confetti(x,y,90,1.1);boom('Hooray!');
 finT.push(setTimeout(()=>{if(cur!==11)return;$('#scratchwrap').classList.add('hide');$('#finbody').classList.remove('hide');startCelebration()},3400))}
function initScratch(){const cv=$('#scv'),card=$('#scard'),d=Math.min(devicePixelRatio||1,3),w=card.clientWidth||300,h=card.clientHeight||200;cv.classList.remove('gone');cv.width=w*d;cv.height=h*d;
 const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';
 const g=x.createLinearGradient(0,0,w,h);[[0,'#b8892f'],[.25,'#f7e5a6'],[.5,'#fff6d6'],[.75,'#e0b455'],[1,'#a8741f']].forEach(([o,c])=>g.addColorStop(o,c));x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle='rgba(255,255,255,.28)';for(let i=-h;i<w;i+=24){x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.lineTo(i+h+9,0);x.lineTo(i+9,h);x.fill()}
 x.fillStyle='rgba(125,74,10,.9)';x.font='700 26px Figtree,sans-serif';x.textAlign='center';x.fillText('✦ ✦ ✦',w/2,h/2+8);starP(x,w/2,h/2-34,16,6);x.fillStyle='rgba(125,74,10,.9)';x.fill();
 let drawing=false,last=null;
 const scratch=e=>{const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineJoin='round';x.lineWidth=44;x.beginPath();x.moveTo(...(last||[px,py]));x.lineTo(px,py);x.stroke();last=[px,py];
  const now=Date.now();if(now-scrT<160||scrDone)return;scrT=now;const data=x.getImageData(0,0,cv.width,cv.height).data,st=Math.max(8,Math.floor(10*d));let clear=0,tot=0;
  for(let yy=0;yy<cv.height;yy+=st)for(let xx=0;xx<cv.width;xx+=st){tot++;if(data[(yy*cv.width+xx)*4+3]<40)clear++}if(clear/tot>.45)revealScratch(cv)};
 cv.onpointerdown=e=>{drawing=true;last=null;try{cv.setPointerCapture(e.pointerId)}catch(_){}scratch(e)};cv.onpointermove=e=>{if(drawing)scratch(e)};cv.onpointerup=cv.onpointercancel=()=>{drawing=false;last=null}}
I[11]=()=>{scrDone=false;$('#scratchwrap').classList.remove('hide');$('#finbody').classList.add('hide');$('#sct').innerHTML=hl(FIN.scratchTitle||'One last *surprise*');$('#sch').textContent=FIN.scratchHint||'Scratch the card';
 $('#cpl').textContent=FIN.couponLabel||'Birthday coupon';$('#cpt').textContent=nm(FIN.couponTitle||'');$('#cpd').textContent=nm(FIN.couponText||'');initScratch()};
$('#sf').addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.target.closest('#scratchwrap'))return;firework(e.clientX,e.clientY)});
$('#rv').onclick=()=>{if(!V.src)return;au.currentTime=0;au.play().catch(()=>{})};
$('#rp').onclick=()=>go(2);

/* certificate lightbox */
$('#certc').addEventListener('click',()=>{$('#certc').toBlob(b=>{const u=URL.createObjectURL(b),im=$('#lbimg');im.src=u;im.dataset.u=u;$('#lb').classList.remove('hide')},'image/png')});
$('#lb').addEventListener('click',()=>{$('#lb').classList.add('hide');const u=$('#lbimg').dataset.u;if(u)URL.revokeObjectURL(u)});

/* ---------- start ---------- */
const t0=target(),PREVIEW=new URLSearchParams(location.search).has('preview');go(t0&&t0>Date.now()&&!PREVIEW?0:1);
