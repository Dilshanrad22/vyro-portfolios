const WHATSAPP=''; // for example '94771234567'. Empty: nothing is sent.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});$$('.rv').forEach(x=>io.observe(x));
$$('h1 span span').forEach((s,i)=>s.style.setProperty('--i',i));
const nl=$$('nav a:not(.cb)'),sec=nl.map(a=>$(a.getAttribute('href')));const on=()=>{let k=0;sec.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});nl.forEach((a,i)=>a.classList.toggle('on',i===k))};addEventListener('scroll',on,{passive:true});on();
/* carousels */
const CR=$$('.car').map(c=>{const t=c.querySelector('.tr'),d=c.querySelector('.dt'),n=t.children.length;d.innerHTML='<i></i>'.repeat(n);const o={c,t,n,i:0,next:0,from:0,to:0,t0:-1};const pos=i=>{const a=t.children[i];return Math.max(0,Math.min(t.scrollWidth-t.clientWidth,a.offsetLeft-t.offsetLeft-(t.clientWidth-a.offsetWidth)/2))};const mark=()=>[...d.children].forEach((x,k)=>x.classList.toggle('on',k===o.i));o.go=i=>{o.i=(i+n)%n;o.from=t.scrollLeft;o.to=pos(o.i);o.t0=performance.now();t.style.scrollSnapType='none';o.next=o.t0+3200;mark()};c.querySelector('.l').onclick=()=>o.go(o.i-1);c.querySelector('.r').onclick=()=>o.go(o.i+1);t.addEventListener('pointerdown',()=>{o.next=performance.now()+9000;o.t0=-1;t.style.scrollSnapType=''});mark();return o});
/* canvases */
const cv=s=>{const c=$(s),g=c.getContext('2d'),o={c,g,w:0,h:0};const fit=()=>{const r=c.parentElement;o.w=r.clientWidth;o.h=r.clientHeight;c.width=o.w;c.height=o.h};fit();new ResizeObserver(fit).observe(c.parentElement);return o};const nt=cv('#net'),bk=cv('#bok');
const ND=Array.from({length:46},(_,i)=>[i*.618034%1,(i*.414+.1)%1,i*2.400]),BK=Array.from({length:40},(_,i)=>[(i*.618)%1,(i*.377)%1,6+(i*7)%34,i]);
const g1=$('.g1'),g2=$('.g2'),por=$('.por');
requestAnimationFrame(function f(t){const y=scrollY,H=innerHeight;
 if(!calm){if(y<H){g1.style.transform=`translateY(${y*.35}px)`;g2.style.transform=`translateY(${-y*.12}px)`;por.style.transform=`translateX(-50%) translateY(${y*.16}px)`}
  CR.forEach(o=>{const r=o.c.getBoundingClientRect(),v=r.top<H*.85&&r.bottom>0;if(v&&!o.next)o.next=t+2600;if(v&&o.next&&t>o.next)o.go(o.i+1);if(o.t0>=0){const u=Math.min(1,(performance.now()-o.t0)/700),e=1-(1-u)**3;o.t.scrollLeft=o.from+(o.to-o.from)*e;if(u===1)o.t0=-1}})}
 const vis=o=>{const r=o.c.getBoundingClientRect();return r.top<H&&r.bottom>0};
 if(vis(nt)){const{g,w,h}=nt;g.clearRect(0,0,w,h);const p=ND.map(n=>[(n[0]+Math.sin(t/5200+n[2])*.04)*w,(n[1]+Math.cos(t/4700+n[2])*.05)*h]);for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){const d=Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1]);if(d<200){g.strokeStyle=`rgba(255,122,168,${(1-d/200)*.5})`;g.lineWidth=1.500;g.beginPath();g.moveTo(...p[i]);g.lineTo(...p[j]);g.stroke()}}g.fillStyle='#ff9dbf';p.forEach(q=>{g.beginPath();g.arc(q[0],q[1],3,0,7);g.fill()})}
 if(vis(bk)){const{g,w,h}=bk;g.clearRect(0,0,w,h);BK.forEach(b=>{const yy=((b[1]-t/24000*(1+b[3]%3)*.6)%1+1)%1;g.fillStyle=`rgba(255,190,215,${.1+.12*(b[3]%4)/3})`;g.beginPath();g.arc(b[0]*w+Math.sin(t/2200+b[3])*18,yy*h,b[2],0,7);g.fill()})}
 if(!calm)requestAnimationFrame(f)});
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim(),m=$('#m').value.trim();if(WHATSAPP)open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Nethmi, I'm ${n}. ${m}`)}`,'_blank','noopener');$('#ok').textContent=`Thank you, ${n}. This is a sample site, so nothing was sent.`};
