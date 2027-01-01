const WHATSAPP=''; // for example '94771234567'. Empty: nothing is sent.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const files={home:'home.jsx',services:'services.ts',projects:'projects.json',resume:'resume.md',contact:'contact.sh'},say={home:'Hello! Ready.',services:'3 services loaded.',projects:'6 projects found.',resume:'Loaded. 3+ years, 12+ tools.',contact:'Waiting for your message.'};
const out=$('#out'),main=$('#code'),gut=document.createElement('div');gut.id='gut';gut.setAttribute('aria-hidden','true');main.prepend(gut);
const lines=()=>{gut.textContent='';gut.textContent=Array.from({length:Math.max(8,Math.floor((main.scrollHeight-80)/28))},(_,i)=>i+1).join('\n')};
/* terminal types one command at a time */
let job=null;const esc=t=>t.replace(/[<&]/g,c=>({'<':'&lt;','&':'&amp;'}[c]));let hist=[];const draw=x=>{out.innerHTML=[...hist,...(x?[x]:[])].slice(innerWidth<821?-2:-4).join('\n')};
const run=(cmd,res)=>{if(job)hist.push(`<b>$ ${esc(job.cmd)}</b>`,esc(job.res));job={cmd,res,t:null};if(calm){hist.push(`<b>$ ${esc(cmd)}</b>`,esc(res));job=null;draw()}};
function go(v,quiet){$$('.view').forEach(s=>s.classList.toggle('on',s.id===v));$$('.file').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));$('#tab').textContent=files[v];main.scrollTop=0;[...$('#'+v).children].forEach((c,i)=>c.style.setProperty('--i',i));lines();if(!quiet)run('open '+files[v],say[v])}
document.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)go(b.dataset.v);const p=e.target.closest('[data-p]');if(p){$$('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===p));$$('.pv article').forEach((a,i)=>a.classList.toggle('on',i==p.dataset.p));run('preview '+p.firstChild.textContent.toLowerCase().replace(' ','-'),'Done.')}});
$('#t').onsubmit=e=>{e.preventDefault();const c=$('#cmd').value.trim().toLowerCase();$('#cmd').value='';if(!c)return;const v=Object.keys(files).find(k=>c.includes(k));if(v){go(v,1);run(c,say[v])}else if(c==='help')run(c,'try: home, services, projects, resume, contact');else if(c==='clear'){hist=[];job=null;draw()}else run(c,'not found. try: help')};
/* typing role */
const ro=$('#role'),RS=ro.dataset.r.split('|');let ri=0,ci=RS[0].length,del=0,nt=3200;
requestAnimationFrame(function f(t){if(!calm&&t>nt){const w=RS[ri];if(!del){ro.textContent=w.slice(0,++ci)||'\u200b';nt=t+65;if(ci>=w.length){del=1;nt=t+1700}}else{ro.textContent=w.slice(0,--ci)||'\u200b';nt=t+30;if(ci<1){del=0;ri=(ri+1)%RS.length;nt=t+250}}}
 if(job){job.t??=t;const n=Math.floor((t-job.t)/45);if(n<=job.cmd.length)draw(`<b>$ ${esc(job.cmd.slice(0,n))}▌</b>`);else if(t-job.t>job.cmd.length*45+260){hist.push(`<b>$ ${esc(job.cmd)}</b>`,esc(job.res));job=null;draw()}}
 requestAnimationFrame(f)});
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim(),m=$('#m').value.trim();if(WHATSAPP)open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Kavindu, I'm ${n}. ${m}`)}`,'_blank','noopener');run('send --name '+n,`Thank you, ${n}. Sample site, nothing was sent.`)};
go('home',1);run('npm start','Hello! Ready.');addEventListener('resize',lines);document.fonts.ready.then(lines);
