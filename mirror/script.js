{
// ---------- Change these for a real client ----------
const WHATSAPP=''; // e.g. '94771234567'. Empty = sample mode, nothing is sent
// -----------------------------------------------------
const $=s=>document.querySelector(s),red=matchMedia('(prefers-reduced-motion:reduce)').matches;
// 1. steamed mirror
const done=face({id:'h',vb:'-250 -345 500 690',cloth:'#f7ecd6',alt:'Bride with finished makeup'}),bare=face({id:'hb',vb:'-250 -345 500 690',makeup:false,jewel:false,flowers:false,cloth:'#8fa39b'});
$('#glass').insertAdjacentHTML('afterbegin',done);
const cv=$('#fog'),c=cv.getContext('2d');let W,H,img=new Image(),ready=0,cleared=0,last;
img.onload=()=>{ready=1;size()};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(bare.replace('<svg','<svg width="500" height="690"'));
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;cv.width=r.width*d;cv.height=r.height*d;W=cv.width;H=cv.height;c.globalCompositeOperation='source-over';
 c.fillStyle='#3d6e62';c.fillRect(0,0,W,H);c.save();if('filter'in c)c.filter=`blur(${W*.022}px)`;const s=Math.max(W/500,H/690);c.drawImage(img,(W-500*s)/2,(H-690*s)/2,500*s,690*s);c.restore();
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(226,238,232,.5)');g.addColorStop(1,'rgba(214,230,223,.42)');c.fillStyle=g;c.fillRect(0,0,W,H);
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<900;i++){c.fillStyle=`rgba(255,255,255,${rnd()*.28})`;c.beginPath();c.arc(rnd()*W,rnd()*H,rnd()*W*.006+.4,0,7);c.fill()}
 c.globalCompositeOperation='destination-out'}
function wipe(x,y){const R=W*.115;const p=last||[x,y],n=Math.max(1,Math.ceil(Math.hypot(x-p[0],y-p[1])/(R*.25)));
 for(let i=1;i<=n;i++){const X=p[0]+(x-p[0])*i/n,Y=p[1]+(y-p[1])*i/n,g=c.createRadialGradient(X,Y,R*.45,X,Y,R);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(X-R,Y-R,R*2,R*2)}
 last=[x,y]}
function check(){const d=c.getImageData(0,0,W,H).data;let n=0,t=0;for(let y=.12;y<.9;y+=.04)for(let x=.14;x<.88;x+=.05){t++;if(d[((y*H|0)*W+(x*W|0))*4+3]<90)n++}cleared=n/t;$('#hero').classList.toggle('clear',cleared>.4)}
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};let busy=0;
cv.addEventListener('pointermove',e=>{if(!ready||(e.pointerType!=='mouse'&&!e.pressure&&!e.buttons))return;demo=99;wipe(...pt(e));if(!(busy++%6))check()});
cv.addEventListener('pointerdown',e=>{demo=99;last=null;wipe(...pt(e))});cv.addEventListener('pointerup',()=>{last=null;check()});cv.addEventListener('pointerleave',()=>last=null);cv.addEventListener('pointercancel',()=>{last=null;check()});
let demo=0;const T0=performance.now();
function tick(t){if(ready){if(demo<1&&!red){const u=(t-T0-900)/1100;if(u>0){demo=Math.min(1,u);const a=demo;wipe(W*(.24+.52*a),H*(.47-.03*Math.sin(a*6.3)));if(demo>=1)last=null}}}
 requestAnimationFrame(tick)}requestAnimationFrame(tick);
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;size();check()}});
// 2. vanity
const L=[['Kandyan bride','Deep red lip, gold lid, and a base one shade calmer because the jewellery throws so much light.',{lip:'#a8192e',skin:'#b9784f'}],
['Homecoming','Soft copper eyes and a rose lip for evening lights. No headpiece, so the brows do more work.',{lip:'#b84a5e',eye:'#9a5230',gold:'#d98d5c',jewel:true,flowers:false,skin:'#c98f66',skinLight:'#e6b48c',skinDark:'#9c6440',cloth:'#7a2238'}],
['Registration','Ten minutes of signing, two hundred close-up photos. Barely there, and it takes the longest.',{lip:'#a95a4c',eye:'#8b5a42',gold:'#c9946a',jewel:false,flowers:true,skin:'#8f5636',skinLight:'#b87a52',skinDark:'#633620',cloth:'#dfe8e0'}]];
const fr=$('#frame'),rg=$('#rg');
const bulbs=[];for(let i=0;i<6;i++)bulbs.push([0,i/5]);for(let i=1;i<5;i++)bulbs.push([i/5,0]);for(let i=1;i<5;i++)bulbs.push([i/5,1]);for(let i=0;i<6;i++)bulbs.push([1,i/5]);
bulbs.forEach(b=>{const e=document.createElement('i');e.className='bulb';e.style.left=`calc(19px + (100% - 38px)*${b[0]})`;e.style.top=`calc(19px + (100% - 38px)*${b[1]})`;e.dataset.x=b[0];fr.append(e)});
const setV=v=>{fr.style.setProperty('--v',v);rg.value=v*100;fr.querySelectorAll('.bulb').forEach(e=>e.classList.toggle('on',+e.dataset.x<=v*1.02-.01||v>.97))};
function look(i){const o=L[i][2];$('.bare').innerHTML=face({id:'vb'+i,vb:'-262 -345 524 624',...o,makeup:false,jewel:false,flowers:false,cloth:'#6f8a80'});$('.done').innerHTML=face({id:'vd'+i,vb:'-262 -345 524 624',...o});$('#about').textContent=L[i][1];[...$('#tabs').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
$('#tabs').innerHTML=L.map(l=>`<button>${l[0]}</button>`).join('');[...$('#tabs').children].forEach((b,i)=>b.onclick=()=>look(i));look(0);setV(.5);rg.oninput=()=>setV(rg.value/100);window.__v=setV;
// 3. hand mirrors
$('#row').innerHTML=[['Skin first','Cleanse, moisturise, wait. Most of the glow happens here.',{makeup:false,jewel:false,flowers:false,vb:'-175 -150 350 350',cloth:'#8fa39b'}],['Then eyes','Thin layers of colour, blended until you cannot find an edge.',{vb:'6 -112 160 160'}],['Flowers and gold','Everything that reflects goes on before we judge the blush.',{vb:'100 -60 190 190'}],['Lips, last','Pressed in with a fingertip, blotted, pressed in again.',{vb:'-85 70 170 170'}]].map((r,i)=>`<div class="hm"><div class="o">${face({id:'s'+i,...r[2]})}</div><div class="h"></div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('');
$('#two').innerHTML=[['Ishara, faces','Nine years of brides, most of them in hill-country weather. She does the skin and eyes, and talks very little before six in the morning.',{lip:'#9c3040',jewel:false,flowers:false,skin:'#a8693f',cloth:'#d6a553'}],['Dilki, hair and draping','Can pleat an osariya in eleven minutes and has never lost a hair pin inside a bun. She also carries the biscuits.',{lip:'#b85a4a',jewel:false,flowers:true,skin:'#8f5636',skinLight:'#b87a52',skinDark:'#633620',cloth:'#6b1426',eye:'#6d4030',gold:'#b98a5a'}]].map((r,i)=>`<div class="per"><div class="o">${face({id:'p'+i,vb:'-262 -345 524 690',...r[2]})}</div><div><h3>${r[0]}</h3><p>${r[1]}</p></div></div>`).join('');
// 4. lipstick date
const d=$('#d'),write=t=>{let k=0;$('#wr').innerHTML=t.split('\n').map(l=>`<div>${[...l].map(x=>`<span class="ch" style="animation-delay:${(k++)*55}ms;transform:none">${x===' '?'&ensp;':x}</span>`).join('')}</div>`).join('')};
const show=()=>{const v=d.value;write(v?new Date(v+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'})+'\nsave it!':'your day\ngoes here')};window.__write=write;
try{d.value=localStorage.kannadiDate||''}catch{}show();d.oninput=()=>{show();try{localStorage.kannadiDate=d.value}catch{}};
$('#f').onsubmit=e=>{e.preventDefault();if(WHATSAPP){location.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello Kannadi, are you free on '+new Date(d.value+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+'?')}`;return}$('#ok').textContent='On a real site this opens WhatsApp with your date already written.'};
}
