// moving network: dots join when they are close, and follow the mouse
scene((w,h)=>Array.from({length:Math.round(w*h/15000)+14},(_,i)=>({x:(i*137.500)%w,y:(i*89.300+i*i*3.100)%h,a:i*2.400,s:.25+(i%5)*.09})),(g,w,h,t,P)=>{
 P.forEach(p=>{p.x+=Math.cos(p.a)*p.s;p.y+=Math.sin(p.a)*p.s;if(p.x<-20)p.x=w+20;if(p.x>w+20)p.x=-20;if(p.y<-20)p.y=h+20;if(p.y>h+20)p.y=-20});
 const A=[...P,PT];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const d=Math.hypot(A[i].x-A[j].x,A[i].y-A[j].y),m=A[j]===PT?190:130;if(d<m){g.strokeStyle=`rgba(99,190,255,${(1-d/m)*.42})`;g.lineWidth=1.200;g.beginPath();g.moveTo(A[i].x,A[i].y);g.lineTo(A[j].x,A[j].y);g.stroke()}}
 g.fillStyle='#7fd0ff';P.forEach(p=>{g.beginPath();g.arc(p.x,p.y,2.200,0,7);g.fill()})});
// cards tilt towards the mouse
$$('.card').forEach(c=>{c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!c.classList.contains('in')||calm)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*12}deg) rotateX(${-y*12}deg)`});c.addEventListener('pointerleave',()=>c.style.transform='')});
