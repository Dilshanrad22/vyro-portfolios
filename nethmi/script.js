const WHATSAPP=''; // for example '94771234567'. Empty: nothing is sent.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const P=[['Trip Mate','Plan a trip with friends, share the budget and keep every booking in one place.',['Flutter','Node.js','MongoDB']],['Hela Shop','An online store for handmade crafts, with cart, orders and a simple admin page.',['Next.js','Stripe','MySQL']],['Class Board','Teachers mark attendance and parents see results as soon as they are added.',['React','Express.js','MySQL']],['Talk Easy','A private chat app with voice notes and groups, built for slow connections.',['React Native','Firebase']],['Bus Finder','Find the right bus, the next stop and the fare in three languages.',['Next.js','Maps API']],['Kade POS','Billing and stock for small shops. Works even when the internet goes down.',['React','Node.js','SQLite']]];
/* cards fly in from all sides and land in the grid */
$$('.b').forEach((b,i)=>{b.style.setProperty('--i',i);const a=i*2.400;b.style.setProperty('--dx',Math.cos(a)*420+'px');b.style.setProperty('--dy',Math.sin(a)*420+'px');b.style.setProperty('--dr',(i%2?1:-1)*(20+i*3)+'deg')});
/* mood */
$$('[data-m]').forEach(b=>{if(b.tagName==='BUTTON')b.onclick=()=>{document.documentElement.dataset.m=b.dataset.m;$$('.mood button').forEach(x=>x.setAttribute('aria-pressed',x===b))}});
/* projects */
let cur=-1,nx=5200;const sl=$$('.stage span'),dt=$$('.dots button');const show=i=>{sl.forEach((s,k)=>{s.classList.toggle('off',k===cur&&k!==i);s.classList.toggle('on',k===i)});cur=i;dt.forEach((d,k)=>d.classList.toggle('on',k===i));$('#ptxt').innerHTML=`<h3>${P[i][0]}</h3><p>${P[i][1]}</p>`;if(!calm)$('#ptxt').animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'});nx=performance.now()+3200};show(0);dt.forEach((d,i)=>d.onclick=()=>show(i));
/* dialog */
const dg=$('#dg'),db=$('#db');$('.x').onclick=()=>dg.close();dg.onclick=e=>{if(e.target===dg)dg.close()};
$('#stage').onclick=()=>{const p=P[cur];db.innerHTML=`<div class="im">${sl[cur].innerHTML}</div><h2>${p[0]}</h2><p>${p[1]}</p><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul>`;dg.showModal()};
$('#say').onclick=()=>{db.innerHTML='';db.append($('#fm').content.cloneNode(true));dg.showModal();$('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim(),m=$('#m').value.trim();if(WHATSAPP)open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Nethmi, I'm ${n}. ${m}`)}`,'_blank','noopener');$('#ok').textContent=`Thank you, ${n}. This is a sample site, so nothing was sent.`}};
$$('.flip').forEach(f=>f.onclick=()=>f.setAttribute('aria-pressed',f.getAttribute('aria-pressed')!=='true'));
/* clock, roles, slides */
$('#ticks').innerHTML=Array.from({length:12},(_,i)=>`<path d="M60 9v5" transform="rotate(${i*30} 60 60)"/>`).join('');
const ro=$('#role'),RS=ro.dataset.r.split('|');let ri=0,rt=2600;const start=Date.now()-performance.now(),rot=(s,a)=>$(s).setAttribute('transform',`rotate(${a} 60 60)`);let last='';
requestAnimationFrame(function f(t){const s=(start+performance.now())/1000+19800,d=s%86400;rot('#ss',d%60*6);rot('#mm',d/60%60*6);rot('#hh',d/3600%12*30);const h=Math.floor(d/3600),m=Math.floor(d/60)%60,tx=`Galle, ${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'am':'pm'}`;if(tx!==last)$('#tm').textContent=last=tx;
 if(!calm){if(t>nx&&!dg.open)show((cur+1)%P.length);if(t>rt){ri=(ri+1)%RS.length;ro.textContent=RS[ri];ro.style.display='inline-block';ro.animate([{transform:'translateY(70%) rotate(6deg)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.3,1.600,.5,1)'});rt=t+2400}}requestAnimationFrame(f)});
