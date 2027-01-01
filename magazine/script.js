{
// ---------- Change these for a real client ----------
const WHATSAPP=''; // e.g. '94771234567'. Empty = sample mode, nothing is sent
// -----------------------------------------------------
const R='#e2231a',$=s=>document.querySelector(s),red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bars=[3,1,1,2,1,3,1,1,2,2,1,1,3,1,2,1,1,2,3,1,1,1,2,1,3].map((w,i)=>`<i style="width:${w*1.55}%;margin-right:${[1,2,1.5][i%3]}%"></i>`).join('');
const L=(o)=>face({style:'line',spot:R,...o});
const fo=n=>`<div class="fo"><span>Sarani</span><span>${n}</span></div>`;
const pages=[
`<div class="art">${L({id:'c',vb:'-300 -345 600 815',par:'xMidYMax slice'})}</div><h1>Sarani</h1>
 <p class="ln" style="left:5cqw"><b>The bridal issue</b>Faces for the poruwa</p>
 <p class="ln" style="right:5cqw;text-align:right"><b>3.40 a.m.</b>Who is awake, and why</p>
 <div style="position:absolute;left:5cqw;bottom:4cqh"><div class="bar">${bars}</div></div>`,
`<div class="full">${face({style:'line',spot:'#111',ink:'#111',id:'e',vb:'18 -125 170 190'}).replaceAll('fill="#fff"','fill="#e2231a"')}</div><p class="cap" style="color:#fff">Six hours later this eyeliner had been through a speech, two aunties and a rain shower.</p>`,
`<div class="in con"><h2>Inside</h2><ol>${[[4,'From the chair'],[6,'The poruwa face'],[7,'One morning, by the clock'],[8,'Four faces'],[9,'Who is holding the brush'],[10,'What is in the kit'],[11,'The week before'],[12,'Letters'],[13,'What it costs'],[15,'Ask for your date']].map(c=>`<li><button data-go="${c[0]}"><b>${c[0]}</b><span>${c[1]}</span></button></li>`).join('')}</ol></div>${fo(3)}`,
`<div class="in"><h2>From the chair</h2><p>I begin with clean hands and your bare skin, in daylight, next to a window. Foundation comes much later than people expect.</p><p>A bride should still look like the girl her grandmother knows. So we talk first: what you wear on an ordinary Tuesday, which photo of yourself you like, what you never want to see on your face.</p><p>Then I work quietly, and you drink your tea.</p><p class="sig"><i>Sarani</i></p></div>${fo(4)}`,
`<div class="full">${L({id:'l',vb:'-92 103 184 300',par:'xMidYMin slice',jewel:false})}</div><p class="cap" style="max-width:52cqw;bottom:9cqh">Red, pressed with tissue, then red again. It stays through lunch.</p>`,
`<div class="in"><h2>The poruwa face</h2><div class="two"><p>Gold does strange things to skin. The nalalpata throws yellow light down on the forehead, and the pendants throw more of it up under the chin.</p><p>So the base goes on one shade calmer than it would for a party, and the eyes carry the weight.</p><p>White flowers sit beside the cheek all morning. Blush that looks right in my mirror looks pale next to jasmine, so I check it with the flowers already in.</p></div><p class="pull">Look down. That is how most of your photographs will see you.</p></div>${fo(6)}`,
`<div class="in"><h2>One morning, by the clock</h2><ul>${[['3.40','Kettle on. Brushes out, window open.'],['4.10','Skin. Twenty minutes of nothing but moisturiser and talking.'],['4.50','Eyes, while the house is still quiet.'],['5.45','Hair, then the osariya, pleat by pleat.'],['6.30','Jewellery. Everybody comes in to look.'],['6.52','Lips, last. Go.']].map(r=>`<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul></div>${fo(7)}`,
`<div class="in"><h2>Four faces</h2><div class="grid">${[['Kandyan bride',{}],['Going away',{jewel:false}],['Homecoming',{flowers:false}],['Registration',{jewel:false,flowers:false}]].map((a,i)=>`<button class="look" aria-pressed="false"><div>${L({id:'k'+i,vb:'-250 -340 500 600',...a[1]})}</div><strong>${a[0]}</strong></button>`).join('')}</div></div>${fo(8)}`,
`<div class="in txt"><h2>Who is holding the brush</h2><p>Sarani learned on her cousins, then on a cruise ship where the lights changed colour every hour, then for six years in a busy salon where nobody had time to sit still. She works alone now, with one assistant for hair pins and tea.</p><dl>${[['Works in','Sinhala, English and a little Tamil'],['Known for','Skin that looks like skin'],['Studio','Nawala Road, first floor, above the florist'],['Open','Tuesday to Sunday, 9 until 5. Weddings from any hour'],['Will not do','Two brides on one day, or a face three shades lighter']].map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div>${fo(9)}`,
`<div class="in txt"><h2>What is in the kit</h2><p>Everything is cleaned the night before. You get a written list of what touched your face.</p><dl>${[['Skin','Three moisturisers, one for each kind of weather'],['Base','Twenty-two shades, mixed on a steel plate, never on your hand'],['Eyes','Individual lashes, so you can still feel your own'],['Lips','Your red in a small pot, to carry in your handbag'],['Hair','Two hundred pins. We count them out again'],['And','Safety pins, a sewing needle, paracetamol, biscuits']].map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div>${fo(10)}`,
`<div class="in txt"><h2>The week before</h2><div class="stk">${[['Seven days','Stop trying new products. All of them.'],['Four days','Threading and waxing, so any redness has time to leave.'],['Two days','Drink water. Sleep with your hair tied loosely.'],['The night before','Wash your hair, skip the conditioner at the roots. Put the jewellery in one box.'],['That morning','Eat something. Wear a shirt that opens at the front.']].map(r=>`<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div></div>${fo(11)}`,
`<div class="in txt"><h2>Letters</h2><div class="stk">${[['Will I look like myself?','Yes. If your mother has to look twice, we start again.'],['My skin breaks out. Should I tell you?','Please. Send a photo without a filter and we plan around it.'],['Can you do my mother and four bridesmaids?','Up to six faces in one morning. After that I bring a second artist.'],['What if it rains?','Then it rains. The base is sealed and I carry blotting paper.'],['What if the date moves?','Your booking moves with it, once, if I am free.']].map(r=>`<div><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join('')}</div></div>${fo(12)}`,
`<div class="in rate"><h2>What it costs</h2><dl>${[['Bride','Face, hair, draping, and I stay until the poruwa','Rs 65,000'],['Homecoming','Face and hair','Rs 48,000'],['Bridesmaids, mothers','Each, same morning','Rs 9,500'],['Trial','Taken off the final bill','Rs 12,000']].map(r=>`<div><dt>${r[0]}<small>${r[1]}</small></dt><dd>${r[2]}</dd></div>`).join('')}</dl></div>${fo('Sample prices')}`,
`<div class="in txt"><h2>The small print, in normal size</h2><dl>${[['To book','A quarter of the total holds the date. The rest on the day'],['Included','Lashes, draping pins, hair accessories, touch-up pot'],['Travel','Colombo and suburbs free. Kandy, Galle, Negombo at fuel cost'],['Early start','Before 4 a.m. adds Rs 5,000'],['Staying on','Rs 4,000 an hour for touch-ups after the poruwa'],['If you cancel','Sixty days before, you get everything back']].map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div>${fo(14)}`,
`<div class="in"><h2>One bride a day</h2><form id="f"><label for="d">Your wedding date</label><input id="d" type="date" required><button class="go">Ask if it is free</button><p class="note" id="n" role="status">I answer in the evenings, once the brushes are washed.</p></form></div>`,
`<div class="in"><h2>Made to last until the last baila</h2><div class="ft"><p>Sarani Bridal<br>A sample design by VYRO TEC.<br>Not a real business.</p><div class="bar" style="flex:none;height:7cqh;width:30cqw">${bars}</div></div></div>`];
const cls=['cover','red','','let','','fea','am','looks','','','','','','','book2','bc'],TOT=pages.length;
const art=(i,b)=>`<section class="pg ${cls[i]} ${b?'back':''}" aria-label="Page ${i+1}">${pages[i]}</section>`;
let wide,N,leaves=[],cur=0;
function build(){
 wide=innerWidth>=900;let h='';const n=wide?TOT/2:TOT;
 for(let k=0;k<n;k++)h+=`<div class="leaf">${wide?art(2*k)+art(2*k+1,1):art(k)}</div>`;
 $('#book').innerHTML=h;leaves=[...document.querySelectorAll('.leaf')];N=wide?n+1:n;
 document.querySelectorAll('.snap').forEach(e=>e.remove());
 const t=$('#track');t.style.height=N*100+'svh';t.style.position='relative';
 for(let k=0;k<N;k++){const s=document.createElement('div');s.className='snap';s.style.cssText=`position:absolute;top:${k*100}svh;width:1px;pointer-events:none`;t.append(s)}
 document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const k=+b.dataset.go-1;scrollTo({top:(wide?Math.ceil(k/2):k)*innerHeight,behavior:red?'auto':'smooth'})});
 document.querySelectorAll('.look').forEach(b=>b.onclick=()=>{const o=b.classList.toggle('on');b.setAttribute('aria-pressed',o)});
 const f=$('#f');if(f){const d=$('#d');try{d.value=localStorage.saraniDate||''}catch{}d.oninput=()=>{try{localStorage.saraniDate=d.value}catch{}};
 f.onsubmit=e=>{e.preventDefault();const q=new Date(d.value+'T12:00');const day=q.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});if(WHATSAPP){location.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello Sarani, are you free on '+day+'?')}`;return}$('#n').textContent=`${q.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}. On a real site this opens WhatsApp with the message already written.`}}
 draw();
}
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function draw(){
 const H=innerHeight,p=Math.max(0,Math.min(N-1,scrollY/H));cur=Math.round(p);
 leaves.forEach((l,i)=>{const r=Math.max(0,Math.min(1,p-i)),e=red?Math.round(r):ease(r),a=-180*e,edge=Math.sin(Math.PI*e);
  const z=e<.5?leaves.length-i:i+1;
  l.style.transform=`translateZ(${(e<.5?-i:-(leaves.length-i))*.6}px) rotateY(${a}deg) skewY(${-edge*1.6}deg)`;l.style.zIndex=z;
  l.style.visibility=(!wide&&(r>=1||i>p+1.01))?'hidden':'visible';
  const ps=l.children;ps[0].style.setProperty('--sh',edge*.9+(i>0&&p-i>-1&&p-i<0?Math.sin(Math.PI*(1+(p-i)))*.45:0));if(ps[1])ps[1].style.setProperty('--sh',edge);
 });
 if(wide){const w=$('#book').offsetWidth,a=Math.min(1,p),b=Math.max(0,p-(N-2));$('#book').style.transform=`translateX(${-w/2*(1-ease(a))+w/2*ease(b)}px)`}else $('#book').style.transform='';
 $('.desk').style.opacity=p>.1?0:1;$('#num').textContent=cur===0?'Cover':wide?(cur===N-1?'Back':`${cur*2}-${cur*2+1}`):`${cur+1}/${TOT}`;
}
const go=d=>scrollTo({top:Math.max(0,Math.min(N-1,cur+d))*innerHeight,behavior:red?'auto':'smooth'});
$('#next').onclick=()=>go(1);$('#prev').onclick=()=>go(-1);
addEventListener('keydown',e=>{if(e.target.matches('input'))return;if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
addEventListener('scroll',()=>requestAnimationFrame(draw),{passive:true});
addEventListener('resize',()=>{const w=innerWidth>=900;w!==wide?build():draw()});
build();
}
