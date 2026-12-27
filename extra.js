// Second envelope: an English birthday letter shown after the first one. Edit the text here.
(()=>{
const next=document.querySelector('#l2n'),go=next.onclick;
const lines=["Some days deserve more than a passing greeting, and today is certainly one of them.",
"There is a rare grace in the way you carry yourself: gentle without being fragile, confident without ever needing to be loud. People feel at ease in your company, which is a truly special quality.",
"May this year bring you good health, a peaceful mind and opportunities worthy of your talent. May you choose yourself without apology, and may your efforts be rewarded generously.",
"Wherever life takes you, I hope you never lose the warmth that makes you, unmistakably, Anum."];
const o=document.createElement('div');o.id='e2';o.className='hide';
next.onclick=()=>{
 o.className='';o.innerHTML=`<div class="e2in"><h2>A formal occasion calls for a <em>formal letter</em></h2>
 <button class="e2env" aria-label="Open the second envelope"><i class="bk"></i><i class="pg"></i><i class="fr"></i><i class="fl"></i><b>A</b></button><p class="e2h">Tap the seal to open</p></div>`;
 const env=o.querySelector('.e2env');
 env.onclick=()=>{env.onclick=null;env.classList.add('open');setTimeout(()=>{
  o.innerHTML=`<div class="e2in"><article><small>28 December 2026</small><h3>Dear Anum,</h3>
  ${lines.map((t,i)=>`<p style="--d:${.6+i*1.1}s">${t}</p>`).join('')}
  <p class="w" style="--d:5s">Many happy returns of the day.</p>
  <p class="s" style="--d:5.8s">With sincere respect and warm regards,<span>Haris</span></p></article>
  <button class="btn solid" style="--d:6.4s">One last secret 🎁</button></div>`+Array.from({length:14},(_,i)=>`<u style="left:${i*7+3}%;--d:${(i%7)*.9}s;--t:${7+i%5}s"></u>`).join('');
  o.scrollTop=0;o.querySelector('.btn').onclick=()=>{o.className='hide';go()}},1700)};
};
document.body.append(o);
// finale joke: the Refund Department
const r=document.querySelector('#refund'),m=document.createElement('div');m.id='rf';m.className='hide';
m.onclick=ev=>ev.stopPropagation();
r.onclick=ev=>{ev.stopPropagation();m.className='';m.innerHTML=`<div class="rfc" role="dialog" aria-label="Refund Department">
<h3>Refund Department 🧾</h3><p class="rfs">Department of Nice Try, Window No. 19</p>
<dl><dt>Item</dt><dd>One slightly dramatic, highly annoying best friend</dd>
<dt>Condition</dt><dd>Unboxed, overused, still talking</dd>
<dt>Warranty</dt><dd>Expired the moment you laughed at my jokes</dd>
<dt>Refund value</dt><dd>0 rupees and 1 dramatic sigh</dd></dl>
<b class="rfx">DENIED</b><p class="rfv"></p>
<button class="rfb">Submit request 📮</button><button class="rfk">Fine, I’ll keep him 🙄</button></div>`;
 let k=0;const say=['Application rejected. Reason: you are stuck with me. 😎','Appeal rejected. The judge is also me. 👨‍⚖️','Manager is busy eating ice cream. Try again never. 🍦','Congratulations! Your complaint won a free extra dose of teasing. 🎉'];
 const c=m.querySelector('.rfc'),sb=m.querySelector('.rfb');
 sb.onclick=()=>{c.classList.remove('no');void c.offsetWidth;c.classList.add('no');m.querySelector('.rfv').textContent=say[k%4];k++;sb.textContent='Try again, bestie 🥲'};
 m.querySelector('.rfk').onclick=()=>m.className='hide'};
document.body.append(m);
})();
