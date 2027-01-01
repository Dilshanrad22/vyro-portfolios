// What all three developer portfolios share: menu, typing text, counters, reveal on scroll, contact form.
const WHATSAPP=''; // for example '94771234567'. Empty: nothing is sent.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// slice the name's gradient across its letters
$$('.w').forEach(w=>{const c=[...w.children],n=c.length;c.forEach((x,i)=>{x.style.backgroundSize=`${n*100}% 100%`;x.style.backgroundPosition=`${n>1?i/(n-1)*100:0}% 0`})});$$('.c').forEach((x,i)=>x.style.setProperty('--k',i));
// menu
const menu=$('.nav nav'),bur=$('.burger');bur.onclick=()=>{const o=menu.classList.toggle('open');bur.setAttribute('aria-expanded',o)};menu.onclick=()=>{menu.classList.remove('open');bur.setAttribute('aria-expanded',false)};
const links=$$('.nav nav a'),secs=links.map(a=>$(a.getAttribute('href')));
const onS=()=>{$('.nav').classList.toggle('solid',scrollY>30);let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});links.forEach((a,i)=>a.classList.toggle('on',i===k))};addEventListener('scroll',onS,{passive:true});onS();
// reveal
$$('.grid3,.skills,.stats,.line,.info').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',i%3)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const b=e.target.querySelector('[data-n]');if(b)count(b);io.unobserve(e.target)}}),{threshold:.15});$$('.rv').forEach(e=>io.observe(e));
const count=b=>{const n=+b.dataset.n;if(calm)return;const t0=performance.now();(function f(){const u=Math.min(1,(performance.now()-t0)/1400);b.textContent=Math.round(n*(1-(1-u)**3))+'+';if(u<1)requestAnimationFrame(f)})()};
// typing
const ro=$('#role'),RS=ro.dataset.roles.split('|');let ri=0,ci=0,del=0,nt=900;if(!calm){ro.textContent='';requestAnimationFrame(function f(t){if(t>nt){const w=RS[ri];if(!del){ro.textContent=w.slice(0,++ci);nt=t+70;if(ci===w.length){del=1;nt=t+1700}}else{ro.textContent=w.slice(0,--ci);nt=t+34;if(!ci){del=0;ri=(ri+1)%RS.length;nt=t+250}}}requestAnimationFrame(f)})}
// contact
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim(),m=$('#m').value.trim();if(WHATSAPP)open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi, I'm ${n}. ${m}`)}`,'_blank','noopener');else $('#ok').textContent=`Thank you, ${n}. This is a sample site, so nothing was sent.`};
// canvas helper: calls draw(ctx,w,h,t) every frame
const PT={x:-999,y:-999};addEventListener('pointermove',e=>{PT.x=e.clientX;PT.y=e.clientY});
function scene(init,draw){const c=$('#bg'),g=c.getContext('2d');let w,h,S;const fit=()=>{const d=Math.min(2,devicePixelRatio);const nw=innerWidth,nh=innerHeight;if(nw===w&&Math.abs(nh-h)<120)return;w=nw;h=nh;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);S=init(w,h)};fit();addEventListener('resize',fit);const f=t=>{g.clearRect(0,0,w,h);draw(g,w,h,t,S);if(!calm)requestAnimationFrame(f)};requestAnimationFrame(f)}
