const WHATSAPP=''; // for example '94771234567'. Empty: nothing is sent.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cl=x=>Math.max(0,Math.min(1,x)),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#th').onclick=()=>document.documentElement.classList.toggle('light');
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});$$('.rv').forEach(x=>io.observe(x));
$$('.fc').forEach((f,i)=>f.style.setProperty('--i',i));
/* project cards: a deck you can flick through */
const D=$$('#deck article');let cur=0,auto=0;const lay=()=>{D.forEach((d,i)=>{const k=(i-cur+D.length)%D.length,w=innerWidth<821;const s=k===0?0:k<=D.length/2?k:k-D.length,a=Math.abs(s);d.style.zIndex=10-a;d.style.opacity=a>2?0:1;d.style.transform=`translateX(${s*(w?26:150)}px) translateY(${a*(w?14:26)}px) rotate(${s*(w?4:7)}deg) scale(${1-a*.08})`});$('#cn').textContent=`0${cur+1} / 0${D.length}`};const go=n=>{cur=(cur+n+D.length)%D.length;lay();auto=performance.now()+3600};
$('#nx').onclick=()=>go(1);$('#pv').onclick=()=>go(-1);D.forEach((d,i)=>d.onclick=()=>{if(i!==cur)go(i-cur)});let x0=null;$('#deck').addEventListener('pointerdown',e=>x0=e.clientX);addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)go(e.clientX<x0?1:-1);x0=null});lay();addEventListener('resize',lay);
/* string between pinned cards */
const bd=$('.board'),s1=$('#s1'),pcs=$$('.pc');let SL=0;const str=()=>{const p=pcs.map(c=>[c.offsetLeft+c.offsetWidth/2,c.offsetTop-8]);let d=`M${p[0]}`;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[x,y]=p[i];d+=`C${a+(x-a)*.5} ${b+120} ${a+(x-a)*.5} ${y+90} ${x} ${y}`}s1.setAttribute('d',d);SL=s1.getTotalLength()};str();document.fonts.ready.then(str);addEventListener('resize',str);
/* stars, typing, parallax */
const c=$('#sky'),g=c.getContext('2d');let W,H,ST=[];const fit=()=>{W=innerWidth;H=innerHeight;c.width=W*2;c.height=H*2;g.setTransform(2,0,0,2,0,0);ST=Array.from({length:Math.round(W*H/11000)},(_,i)=>[(i*157.300)%W,(i*91.700+i*i*3.700)%H,.6+(i%4)*.35,i])};fit();addEventListener('resize',fit);
const ro=$('#role'),RS=ro.dataset.r.split('|');let ri=0,ci=0,del=0,nt=900,mx=0,my=0,sx=0,sy=0;if(!calm)ro.textContent='';addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}});
const fcs=$$('.fc span'),por=$('.por'),tl=$('.tl'),max=()=>document.documentElement.scrollHeight-innerHeight;
requestAnimationFrame(function f(t){
 if(!calm){if(t>nt){const w=RS[ri];if(!del){ro.textContent=w.slice(0,++ci);nt=t+70;if(ci===w.length){del=1;nt=t+1700}}else{ro.textContent=w.slice(0,--ci);nt=t+32;if(!ci){del=0;ri=(ri+1)%RS.length;nt=t+250}}}
  sx+=(mx-sx)*.06;sy+=(my-sy)*.06;fcs.forEach((s,i)=>{const k=i%2?1:-1;s.style.transform=`translate(${(-sx*(26+i*9)).toFixed(1)}px,${(Math.sin(t/1300+i*1.300)*7-sy*30).toFixed(1)}px) rotate(${(k*2+Math.sin(t/1700+i)*1.200).toFixed(2)}deg)`});por.style.transform=`translate(${(sx*18).toFixed(1)}px,${(scrollY*.18).toFixed(1)}px)`;
  const r=$('#deck').getBoundingClientRect();if(r.top<H*.7&&r.bottom>0){if(!auto)auto=t+3200;if(t>auto)go(1)}}
 $('#bar').style.transform=`scaleX(${cl(scrollY/max())})`;const q=tl.getBoundingClientRect();$('#fill').style.transform=`scaleY(${cl((H*.6-q.top)/q.height)})`;
 g.clearRect(0,0,W,H);g.fillStyle=getComputedStyle(document.body).color;ST.forEach(s=>{g.globalAlpha=.25+.45*Math.abs(Math.sin(t/1500+s[3]));g.fillRect(s[0],(s[1]-scrollY*.06*s[2]+H*40)%H,s[2],s[2])});
 if(!calm)requestAnimationFrame(f)});
if(calm)addEventListener('scroll',()=>$('#bar').style.transform=`scaleX(${cl(scrollY/max())})`);
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim(),m=$('#m').value.trim();if(WHATSAPP)open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Kavindu, I'm ${n}. ${m}`)}`,'_blank','noopener');$('#ok').textContent=`Thank you, ${n}. This is a sample site, so nothing was sent.`};
