// aurora: soft ribbons of light
const RB=[['79,240,168',.30,0],['255,224,102',.16,2.100],['40,190,200',.26,4]];
scene(()=>0,(g,w,h,t)=>{g.globalCompositeOperation='lighter';RB.forEach(([c,a,o],k)=>{const y0=h*(.24+k*.2),H=h*.34;for(let x=-20;x<w+20;x+=14){const y=y0+Math.sin(x/w*5+t/2600+o)*h*.1+Math.sin(x/w*11-t/1900+o)*h*.035,b=a*(.55+.45*Math.sin(x/w*8+t/1500+o*2)),q=g.createLinearGradient(0,y-H*.7,0,y+H*.3);q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(.72,`rgba(${c},${b})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x,y-H*.7,14,H)}});g.globalCompositeOperation='source-over'});
// drag the projects with the mouse
const pj=$('.proj');let dn=0,sx=0,sl=0;pj.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){dn=1;sx=e.clientX;sl=pj.scrollLeft;pj.style.scrollSnapType='none'}});addEventListener('pointermove',e=>{if(dn)pj.scrollLeft=sl-(e.clientX-sx)});addEventListener('pointerup',()=>{dn=0;pj.style.scrollSnapType=''});
