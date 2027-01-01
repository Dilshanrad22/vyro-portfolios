const WHATSAPP=''; // for example '94771234567'. Empty: nothing is sent.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=x=>Math.max(0,Math.min(1,x)),ez=x=>1-(1-x)**3,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$$('h1 span span').forEach((s,i)=>s.style.setProperty('--i',i));
const l1=$('.l1'),l2=$('.l2'),por=$('.por'),W=$$('#words span'),ar=$$('.work article'),yr=$$('.yr'),tp=$('.tape div'),ro=$('#role'),RS=ro.dataset.r.split('|');let ri=0,rt=2800,tx=0,ly=scrollY;
requestAnimationFrame(function f(t){const H=innerHeight,y=scrollY;
 if(!calm){
  if(y<H){l1.style.transform=`translateX(${-y*.35}px)`;l2.style.transform=`translateX(${y*.35}px)`;por.style.transform=`translateX(-50%) scale(${1+y/H*.18})`}
  const r=$('#words').getBoundingClientRect(),n=cl((H*.85-r.top)/(r.height+H*.25))*W.length;W.forEach((w,i)=>w.classList.toggle('on',i<n));
  ar.forEach((a,i)=>{const b=a.getBoundingClientRect().top;a.style.setProperty('--u',(1-ez(cl((H-b)/H))).toFixed(3));const q=ar[i+1]?cl(1-ar[i+1].getBoundingClientRect().top/H):0;a.style.transform=`scale(${1-q*.09})`});
  yr.forEach(a=>a.style.setProperty('--u',(1-ez(cl((H-a.getBoundingClientRect().top)/(H*.5)))).toFixed(3)));
  const w=tp.firstElementChild.offsetWidth;tx=(tx+1.300+Math.abs(y-ly)*.5)%w;tp.style.transform=`translateX(${-tx}px)`;ly=y;
  if(t>rt){ri=(ri+1)%RS.length;ro.textContent=RS[ri];ro.animate([{transform:'rotate(-4deg) scaleY(0)'},{transform:'rotate(-4deg) scaleY(1)'}],{duration:320,easing:'cubic-bezier(.3,1.500,.5,1)'});rt=t+2300}
 }else{ar.forEach(a=>a.style.setProperty('--u',0));yr.forEach(a=>a.style.setProperty('--u',0))}
 requestAnimationFrame(f)});
/* letters jump away from the pointer */
const L=$$('.talk h2 span span');addEventListener('pointermove',e=>{if(calm)return;L.forEach(l=>{const r=l.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2),k=Math.max(0,1-d/260);l.style.transform=k?`translateY(${-k*46}px) rotate(${(k*16*(e.clientX<r.left+r.width/2?1:-1)).toFixed(1)}deg)`:''})});
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim(),m=$('#m').value.trim();if(WHATSAPP)open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Isuru, my name is ${n} and I need ${m}.`)}`,'_blank','noopener');$('#ok').textContent=`Thank you, ${n}. This is a sample site, so nothing was sent.`};
