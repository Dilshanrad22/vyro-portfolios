{
// ---------- Change these for a real client ----------
const WHATSAPP=''; // e.g. '94771234567'. Empty = sample mode, nothing is sent
// -----------------------------------------------------
const $=s=>document.querySelector(s),red=matchMedia('(prefers-reduced-motion:reduce)').matches;
// name, sinhala, colour, light, dark, text, line, skin, cloth, lid
const S=[['Rathu','රතු','#e3132c','#ffc9cf','#4a0410','#fff','The red you own one of, and then own six of.','#a8643c','#ffc9cf','#ffb000'],
['Dodam','දොඩම්','#ff6a13','#ffe08a','#4b1700','#fff','Orange peel. Wakes up tired skin in one swipe.','#8a4d2c','#ffe08a','#ffe08a'],
['Jambu','ජම්බු','#ff4d8d','#ffd9ec','#54002a','#fff','Roadside fruit pink, salt and chilli included.','#b9784f','#8be0c0','#8be0c0'],
['Kurundu','කුරුඳු','#a5502c','#f6c79a','#3a1505','#fff','Warm cinnamon. Looks expensive, behaves in meetings.','#c98f66','#f6c79a','#f0a860'],
['Nelum','නෙළුම්','#8e3bd0','#ffc4f2','#2b0650','#fff','Lotus at night. For when the lights are also purple.','#8f5636','#ffc4f2','#ffc4f2'],
['Katarolu','කටරොළු','#2442e8','#bfe3ff','#070f52','#fff','Nobody needs a blue lip. Exactly.','#a8643c','#ffe14d','#ffe14d']];
const Q=[['A wedding, not mine',0,'Red, blotted twice. It survives the buffet line and every aunty who kisses both cheeks.'],['Birthday, loud music',2,'Jambu pink with a mint lid. Reads from across the room, photographs well with flash.'],['Office farewell',3,'Kurundu. You will look awake and nobody will ask why.'],['Beach, late afternoon',1,'Dodam and waterproof everything. Lunch first, lipstick after.'],['Photo shoot',5,'Katarolu. The camera loves it more than your mother will.']];
let cur=0;const root=document.documentElement;
const fc=(i,x={})=>face({style:'flat',id:'g',lip:S[i][2],eye:S[i][2],lid:S[i][9],skin:S[i][7],skinDark:'#5d2f1a',hair:S[i][4],cloth:S[i][8],flowers:i%2===0,jewel:i!==5&&i!==2,vb:'-340 -350 680 820',par:'xMidYMax meet',alt:`Face wearing ${S[i][0]} lipstick`,...x});
$('#tubes').innerHTML=S.map((s,i)=>`<button class="tube" style="--s:${s[2]}" aria-label="${s[0]}" aria-pressed="false"><i></i><s></s><u></u></button>`).join('');
const sw=i=>`<svg viewBox="0 0 190 44" preserveAspectRatio="none" aria-hidden="true"><path d="M14 26C50 12 92 34 176 18" stroke="${S[i][2]}" stroke-width="24" stroke-linecap="round" fill="none"/><path d="M22 20C60 10 100 26 168 12" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".5"/></svg>`;
$('#q').innerHTML=Q.map(q=>`<button aria-pressed="false"><span>${q[0]}</span>${sw(q[1])}</button>`).join('');
$('#sh').innerHTML=[['Party face','Rs 7,500','One hour, lashes included.',2],['Bride','Rs 55,000','Trial, big day, and a mini of your shade.',0],['Your friends','Rs 6,000','Each, three or more, same room, much laughing.',1],['Lesson','Rs 9,000','Two hours with your own makeup bag.',3]].map(r=>`<div style="--b:${S[r[3]][2]};--f:${S[r[3]][5]}"><h3>${r[0]}</h3><b>${r[1]}</b><p>${r[2]}</p></div>`).join('');
const msg=()=>{const n=$('#nm').value.trim(),d=$('#dt').value;$('#bub').textContent=`Hi Rathu! ${n?`I'm ${n}. `:''}I want the ${S[cur][0]} look${d?' on '+new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long'}):''}. Are you free?`};
function paint(i){cur=i;const s=S[i];[['--c',s[2]],['--l',s[3]],['--d',s[4]],['--t',s[5]]].forEach(a=>root.style.setProperty(...a));
 $('#big').textContent=s[0];$('#big').style.fontSize=`min(${Math.min(36,(innerWidth<900?158:128)/s[0].length)}vw,${innerWidth<900?38:56}svh)`;$('#si').textContent=s[1];$('#ds').textContent=s[6];$('#girl').innerHTML=fc(i);$('#bh').textContent=`Book in ${s[0]}`;
 [...$('#tubes').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));msg()}
let anim;function smear(i){if(i===cur)return;if(red)return paint(i);const sm=$('#sm'),p=sm.firstElementChild;sm.style.display='block';p.setAttribute('stroke',S[i][2]);const L=p.getTotalLength();p.style.strokeDasharray=`${L} ${L}`;anim&&anim.cancel();
 const a=anim=p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'});
 a.onfinish=()=>{paint(i);$('#girl').animate([{transform:'translateX(-50%) translateY(9%) scale(.96)'},{transform:'translateX(-50%)'}],{duration:620,easing:'cubic-bezier(.2,1.5,.4,1)'});$('#big').animate([{transform:'translateX(-50%) translateY(30%)'},{transform:'translateX(-50%)'}],{duration:560,easing:'cubic-bezier(.2,1.3,.4,1)'});
  const b=anim=p.animate([{strokeDashoffset:0},{strokeDashoffset:-L}],{duration:560,easing:'cubic-bezier(.6,0,.4,1)',fill:'forwards'});b.onfinish=()=>{sm.style.display='none'}}}
[...$('#tubes').children].forEach((b,i)=>b.onclick=()=>smear(i));
[...$('#q').children].forEach((b,i)=>b.onclick=()=>{[...$('#q').children].forEach((x,k)=>x.setAttribute('aria-pressed',k===i));$('#ans').textContent=Q[i][2];smear(Q[i][1])});$('#ans').textContent='Pick one. We will pick the lipstick.';
try{$('#nm').value=localStorage.rathuName||''}catch{}$('#nm').oninput=()=>{msg();try{localStorage.rathuName=$('#nm').value}catch{}};$('#dt').oninput=msg;
$('#f').onsubmit=e=>{e.preventDefault();if(WHATSAPP){location.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent($('#bub').textContent)}`;return}$('#ok').textContent='On a real site this opens WhatsApp with that message.'};addEventListener('resize',()=>paint(cur));
$('#g6').innerHTML=S.map((s,i)=>`<button style="--b:${s[2]}" aria-label="Wear ${s[0]}"><span>${s[0]}</span>${fc(i,{id:'x'+i,cls:'s'})}</button>`).join('');[...$('#g6').children].forEach((b,i)=>b.onclick=()=>smear(i));
paint(0);window.__smear=smear;
}
