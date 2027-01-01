// Bride illustration. Centre x = 0. viewBox around -330..330 / -400..470
function face(o={}){
 const id=o.id||'f',st=o.style||'paint',mk=o.makeup!==false,jw=o.jewel!==false,fl=o.flowers!==false;
 const sk=o.skin||'#b9784f',sd=o.skinDark||'#8f5636',sl=o.skinLight||'#d79a6e',hr=o.hair||'#1d1210',lip=mk?(o.lip||'#a8192e'):(o.bareLip||'#a5604a'),eye=o.eye||'#8a4a2c',gold=o.gold||'#d9a441',cloth=o.cloth||'#f3e6cf',ink=o.ink||'#111';
 const P=st==='paint',L=st==='line',F=st==='flat';
 const S=L?`fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"`:'';
 const half=(s)=>`<g>${s}</g><g transform="scale(-1,1)">${s}</g>`;
 const FACE='M0 -236C112 -236 166 -150 164 -30C162 62 140 128 88 186C56 220 26 240 0 240C-26 240 -56 220 -88 186C-140 128 -162 62 -164 -30C-166 -150 -112 -236 0 -236Z';
 const NECK='M-74 150C-72 230 -82 276 -128 302C-214 340 -300 356 -340 470L340 470C300 356 214 340 128 302C82 276 72 230 74 150Z';
 const LID='M34 -2C50 -40 98 -52 136 -16C122 12 64 22 34 -2Z',LASH='M34 -2C64 22 122 12 136 -16';
 const SHW='M28 -6C40 -62 112 -76 152 -24C140 -10 136 -14 134 -14C98 -50 50 -40 34 -2Z';
 const BROW='M30 -66C62 -96 112 -102 152 -68C114 -88 70 -80 34 -52Z';
 const UP='M0 133C10 120 24 117 36 125C50 133 62 140 70 146C46 146 22 152 0 150C-22 152 -46 146 -70 146C-62 140 -50 133 -36 125C-24 117 -10 120 0 133Z';
 const LO='M-70 146C-46 146 -22 152 0 150C22 152 46 146 70 146C52 178 26 192 0 192C-26 192 -52 178 -70 146Z';
 const HB='M0 -318C-150 -322 -214 -220 -206 -84C-202 -10 -196 40 -176 74L-150 40L150 40L176 74C196 40 202 -10 206 -84C214 -220 150 -322 0 -318Z';
 const HF='M0 -262C40 -236 128 -196 160 -62C168 -22 168 20 172 52C196 20 206 -40 204 -96C200 -232 120 -312 0 -314Z';
 const lashes=[[48,8,44,22],[64,13,61,30],[82,14,83,33],[100,11,105,30],[116,4,125,21],[128,-5,142,8]].map(a=>`M${a[0]} ${a[1]}Q${(a[0]+a[2])/2+1} ${a[3]-4} ${a[2]} ${a[3]}`).join('');
 const petal=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${(x*7+y*3)%70})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="${-r*.62}" rx="${r*.36}" ry="${r*.6}" transform="rotate(${a})" ${L?S.replace('3.2','2').replace('fill="none"','fill="#fff"'):`fill="${c}"`}/>`).join('')}<circle r="${r*.17}" fill="${L?ink:gold}"/></g>`;
 const flowers=[[-196,-118,30],[-214,-62,32],[-214,0,31],[-202,58,29],[196,-118,30],[214,-62,32],[214,0,31],[202,58,29],[-168,-176,28],[168,-176,28]];
 let d='';
 if(P) d=`<defs>
 <radialGradient id="${id}sk" cx="0.42" cy="0.36" r="0.72"><stop offset="0" stop-color="${sl}"/><stop offset=".55" stop-color="${sk}"/><stop offset="1" stop-color="${sd}"/></radialGradient>
 <linearGradient id="${id}nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sd}"/><stop offset=".34" stop-color="${sd}"/><stop offset=".62" stop-color="${sk}"/><stop offset="1" stop-color="${sl}"/></linearGradient>
 <linearGradient id="${id}hr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a2f27"/><stop offset=".35" stop-color="${hr}"/><stop offset="1" stop-color="#090505"/></linearGradient>
 <linearGradient id="${id}gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset=".45" stop-color="${gold}"/><stop offset="1" stop-color="#8a5a16"/></linearGradient>
 <filter id="${id}b6" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="6"/></filter><filter id="${id}b16" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="17"/></filter><filter id="${id}b3" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.4"/></filter>
 <clipPath id="${id}cf"><path d="${FACE}"/></clipPath></defs>`;
 const fh=L?'#fff':P?`url(#${id}hr)`:hr, fs=L?'#fff':P?`url(#${id}sk)`:sk, fn=L?'#fff':P?`url(#${id}nk)`:sd, fg=L?'#fff':P?`url(#${id}gd)`:gold;
 const ls=L?`stroke="${ink}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`:'';
 let g='';
 g+=`<path d="${HB}" fill="${L?ink:fh}"/>`;
 if(fl) g+=flowers.map(f=>petal(...f,'#fffaf0')).join('');
 g+=`<path d="${NECK}" fill="${fn}" ${ls}/>`;
 g+=`<path d="M-340 470C-312 372 -240 348 -176 326C-150 400 -70 446 0 452C70 446 150 400 176 326C240 348 312 372 340 470Z" fill="${L?'#fff':cloth}" ${ls}/>`;
 if(P) g+=`<path d="M-150 306C-60 336 60 336 150 306" stroke="${sd}" stroke-width="5" fill="none" opacity=".35" filter="url(#${id}b6)"/>`;
 if(!F&&!L) g+='';
 g+=half(`<path d="M160 -8C188 -24 196 8 186 36C180 56 166 62 158 50Z" fill="${L?'#fff':P?sk:sd}" ${ls}/>`);
 g+=`<path d="${FACE}" fill="${fs}" ${ls}/>`;
 if(P) g+=`<g clip-path="url(#${id}cf)"><path d="M70 -240C190 -120 170 80 60 250L220 250L220 -240Z" fill="${sd}" opacity=".34" filter="url(#${id}b16)"/>
  <ellipse cx="0" cy="222" rx="70" ry="20" fill="${sd}" opacity=".35" filter="url(#${id}b6)"/>
  <ellipse cx="-34" cy="-130" rx="62" ry="40" fill="#ffe2c2" opacity=".3" filter="url(#${id}b16)"/>
  ${half(`<path d="M22 -34C14 0 22 46 30 66L10 84L0 20Z" fill="${sd}" opacity=".3" filter="url(#${id}b6)"/>`)}
  <path d="M-5 -60L5 -60L8 62L-8 62Z" fill="#ffe7cd" opacity="${mk?.5:.26}" filter="url(#${id}b6)"/>
  <ellipse cx="0" cy="78" rx="15" ry="10" fill="#ffe7cd" opacity=".42" filter="url(#${id}b6)"/>
  ${mk?half(`<ellipse cx="104" cy="66" rx="52" ry="26" transform="rotate(-28 104 66)" fill="${o.blush||'#c04a42'}" opacity=".36" filter="url(#${id}b16)"/><path d="M84 42C110 30 132 14 144 -2" stroke="#fff0d8" stroke-width="12" opacity=".5" fill="none" filter="url(#${id}b6)"/>`):half(`<ellipse cx="82" cy="30" rx="34" ry="9" fill="${sd}" opacity=".42" filter="url(#${id}b6)"/>`)+`<circle cx="-96" cy="96" r="3" fill="${sd}" opacity=".6"/><circle cx="58" cy="100" r="2.4" fill="${sd}" opacity=".5"/><ellipse cx="92" cy="80" rx="30" ry="18" fill="#a4533e" opacity=".22" filter="url(#${id}b6)"/>`}</g>`;
 if(F&&mk) g+=half(`<ellipse cx="108" cy="72" rx="34" ry="20" fill="${o.blush||lip}" opacity=".38"/>`);
 // eyes
 if(!L&&mk) g+=half(`<path d="${SHW}" fill="${eye}" opacity="${P?.9:1}" ${P?`filter="url(#${id}b3)"`:''}/><path d="${LID}" fill="${P?gold:o.lid||gold}" opacity="${P?.8:1}"/>`+(P?`<path d="M34 -2C64 22 122 12 136 -16C120 0 70 6 34 -2Z" fill="${eye}" opacity=".85" filter="url(#${id}b3)"/><ellipse cx="82" cy="-18" rx="20" ry="7" fill="#fff6da" opacity=".7" filter="url(#${id}b3)"/>`:''));
 if(!L&&!mk) g+=half(`<path d="${LID}" fill="${P?sl:sd}" opacity="${P?.55:.35}" ${P?`filter="url(#${id}b3)"`:''}/><path d="M34 -14C54 -42 100 -48 132 -22" stroke="${sd}" stroke-width="3" fill="none" opacity=".7"/>`);
 if(L) g+=half(`${o.spot&&mk?`<path d="${SHW}" fill="${o.spot}"/>`:''}<path d="M34 -14C54 -46 104 -52 138 -22" ${S}/>`);
 const lc=L?ink:'#140a08';
 g+=half(`<path d="${LASH}${mk?'L156 -30':''}" stroke="${lc}" stroke-width="${mk?6:3.4}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${lashes}" stroke="${lc}" stroke-width="${mk?3.2:1.7}" fill="none" stroke-linecap="round" ${mk?'':'opacity=".7" transform="translate(0 -2)"'}/>`);
 g+=half(`<path d="${BROW}" fill="${L?ink:'#20120d'}" opacity="${mk?.94:.6}" ${!mk&&P?`filter="url(#${id}b3)"`:''}/>`);
 // nose
 g+=`<path d="M-30 78C-30 92 -18 94 -10 90C-4 96 4 96 10 90C18 94 30 92 30 78" fill="none" stroke="${L?ink:sd}" stroke-width="${L?3.2:F?6:4}" stroke-linecap="round" ${P?`filter="url(#${id}b3)"`:''}/>`;
 if(P) g+=half(`<ellipse cx="15" cy="88" rx="6" ry="3" fill="#4a2414" opacity=".75"/>`);
 // lips
 g+=`<path d="${UP}" fill="${L?(mk?o.spot||ink:'#fff'):lip}" ${L?ls:''}/><path d="${LO}" fill="${L?(mk?o.spot||ink:'#fff'):lip}" ${L?ls:''}/>`;
 if(!L) g+=`<path d="${UP}" fill="#000" opacity=".2"/><path d="M-70 146C-46 146 -22 152 0 150C22 152 46 146 70 146" stroke="#3a0a10" stroke-width="3" fill="none" opacity=".65"/>`;
 if(!L) g+=`<path d="M-26 168C-12 174 10 174 24 167" stroke="#fff" stroke-width="${P?7:8}" stroke-linecap="round" fill="none" opacity="${mk?(P?.42:.6):.15}" ${P?`filter="url(#${id}b3)"`:''}/>`;
 // front hair
 g+=half(`<path d="${HF}" fill="${L?ink:fh}"/>`);
 if(P) g+=half(`<path d="M20 -270C90 -250 160 -190 182 -70M40 -288C130 -262 184 -180 194 -90M14 -256C80 -226 140 -160 166 -60" stroke="#8a5c46" stroke-width="2.6" fill="none" opacity=".34"/>`);
 if(L) g+=half(`<path d="M20 -272C90 -250 160 -190 182 -70M40 -290C130 -264 184 -180 194 -90" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`);
 if(jw){
  const bead=(p,w,gap)=>`<path d="${p}" fill="none" stroke="${L?ink:fg==='none'?gold:P?gold:gold}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="0.1 ${gap}"/>`;
  g+=bead('M0 -312L0 -214',9,12)+half(bead('M0 -262C40 -236 126 -196 158 -70',11,14));
  g+=half(`<path d="M0 -262C40 -236 126 -196 158 -70" fill="none" stroke="${L?ink:gold}" stroke-width="2.5" transform="translate(5 -9)"/>`);
  g+=`<path d="M0 -214C17 -198 20 -178 0 -160C-20 -178 -17 -198 0 -214Z" fill="${fg}" ${ls}/><circle cx="0" cy="-184" r="7" fill="${L?(o.spot||ink):o.stone||'#9c1630'}"/><circle cx="0" cy="-150" r="5" fill="${L?ink:'#fff4dc'}"/>`;
  g+=half(`<circle cx="176" cy="64" r="11" fill="${fg}" ${ls}/><path d="M154 104C156 78 196 78 198 104Z" fill="${fg}" ${ls}/>${bead('M156 112L197 112',8,10)}<circle cx="176" cy="92" r="5" fill="${L?(o.spot||ink):o.stone||'#9c1630'}"/>`);
  g+=bead('M-96 290C-70 352 70 352 96 290',13,16)+bead('M-122 300C-90 398 90 398 122 300',11,15);
  g+=`<path d="M0 352C26 370 26 398 0 420C-26 398 -26 370 0 352Z" fill="${fg}" ${ls}/><circle cx="0" cy="384" r="10" fill="${L?(o.spot||ink):o.stone||'#9c1630'}"/>`;
 }
 const vb=o.vb||'-340 -350 680 820';
 return `<svg class="${o.cls||''}" viewBox="${vb}" preserveAspectRatio="${o.par||'xMidYMid slice'}" role="img" aria-label="${o.alt||'Illustrated bride'}" xmlns="http://www.w3.org/2000/svg">${d}${g}</svg>`;
}
