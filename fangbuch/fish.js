// Fangbuch – original fish illustrations, generated as SVG
const FISH = {
  hecht:   { name:'Hecht',   color:'#6fae45', nx:6,  tx:180, ht:14, hb:14, peak:.45, sn:16, snT:.15, noseY:2, eye:[.10,.35,3.2],
             c:{back:'#2f4c26',side:'#6e8f3c',belly:'#ece9c9',fin:'#9c7a3e',spot:'#e3e4a8'},
             dorsal:[{x:.78,w:.10,h:13}], anal:[{x:.76,w:.10,h:11}], ventral:{x:.5,w:.07,h:9}, tail:{t:'fork',h:20}, pattern:'spots' },
  zander:  { name:'Zander',  color:'#8fb3c4', nx:12, tx:176, ht:18, hb:16, peak:.38, sn:12, snT:.25, noseY:2, eye:[.10,.36,5,'glass'],
             c:{back:'#3b4a47',side:'#93a39a',belly:'#f0f2ec',fin:'#7d8a84'},
             dorsal:[{x:.33,w:.24,h:20,spiny:1},{x:.60,w:.18,h:15}], anal:[{x:.66,w:.13,h:12}], ventral:{x:.33,w:.07,h:10}, tail:{t:'fork',h:20},
             pattern:'bars', bars:[.30,.42,.54,.66,.78] },
  aitel:   { name:'Aitel',   color:'#e0873a', nx:14, tx:174, ht:20, hb:18, peak:.40, sn:4,  snT:.55, noseY:0, eye:[.10,.30,4],
             c:{back:'#3e4a56',side:'#bdb9a6',belly:'#f3f1e8',fin:'#7b8590',red:'#e0683a'},
             dorsal:[{x:.47,w:.13,h:15}], anal:[{x:.66,w:.10,h:12,red:1}], ventral:{x:.45,w:.07,h:11,red:1}, tail:{t:'fork',h:22}, pattern:'scales' },
  barsch:  { name:'Barsch',  color:'#c9d24a', nx:16, tx:172, ht:25, hb:19, peak:.38, sn:10, snT:.30, noseY:2, eye:[.11,.30,4.2],
             c:{back:'#3a5620',side:'#b4c25c',belly:'#f3eecf',fin:'#8a8d50',red:'#e5532c'},
             dorsal:[{x:.30,w:.24,h:20,spiny:1,spot:1},{x:.58,w:.17,h:15}], anal:[{x:.66,w:.10,h:12,red:1}], ventral:{x:.33,w:.07,h:12,red:1},
             tail:{t:'fork',h:21,red:1}, pattern:'bars', bars:[.28,.40,.52,.63,.74,.84] },
  wels:    { name:'Wels',    color:'#8a7a5c', nx:10, tx:172, ht:17, hb:15, peak:.30, sn:0,  snT:.70, noseY:3, eye:[.12,.35,2.2],
             c:{back:'#262a24',side:'#55594a',belly:'#d3ccb4',fin:'#3a3c34'},
             dorsal:[{x:.32,w:.06,h:9}], anal:[{x:.48,w:.50,h:11,long:1}], ventral:{x:.42,w:.06,h:8}, tail:{t:'round',h:16},
             pattern:'mottle', barbels:'wels' },
  brachse: { name:'Brachse', color:'#c4a86a', nx:22, tx:168, ht:34, hb:30, peak:.42, sn:6,  snT:.45, noseY:3, eye:[.10,.28,3.8],
             c:{back:'#45443a',side:'#b6a46c',belly:'#ebe2c3',fin:'#58585a'},
             dorsal:[{x:.45,w:.13,h:22}], anal:[{x:.55,w:.33,h:14,long:1}], ventral:{x:.40,w:.07,h:12}, tail:{t:'fork',h:30}, pattern:'scales' },
  karpfen: { name:'Karpfen', color:'#e2b44a', nx:16, tx:172, ht:27, hb:22, peak:.42, sn:3,  snT:.60, noseY:3, eye:[.10,.30,3.8],
             c:{back:'#5a4520',side:'#c99a38',belly:'#f0dba0',fin:'#9a5e2a'},
             dorsal:[{x:.42,w:.38,h:16,long:1}], anal:[{x:.72,w:.08,h:12}], ventral:{x:.44,w:.07,h:12}, tail:{t:'fork',h:24},
             pattern:'scales', barbels:'carp' },
  sonstige:{ name:'Sonstige',color:'#9aa7a0', nx:14, tx:174, ht:20, hb:17, peak:.40, sn:8,  snT:.40, noseY:1, eye:[.10,.32,4],
             c:{back:'#4a5560',side:'#a9b2b5',belly:'#eef0ee',fin:'#7d8890'},
             dorsal:[{x:.45,w:.14,h:14}], anal:[{x:.66,w:.10,h:11}], ventral:{x:.45,w:.07,h:10}, tail:{t:'fork',h:20}, pattern:'none' },
};
const SPECIES_ORDER = ['hecht','zander','aitel','barsch','wels','brachse','karpfen','sonstige'];

function fishSVG(id){
  const p = FISH[id] || FISH.sonstige, u = 'f_'+id, cy = 55, nx = p.nx, tx = p.tx, ht = p.ht, hb = p.hb, L = tx - nx;
  const hx = nx + L*p.peak;
  // body curves
  const T1=[[nx,cy+p.noseY],[nx+p.sn,cy-ht*p.snT],[hx-L*.18,cy-ht],[hx,cy-ht]];
  const T2=[[hx,cy-ht],[hx+L*.25,cy-ht],[tx-L*.1,cy-ht*.3],[tx,cy-ht*.24]];
  const B1=[[nx,cy+p.noseY],[nx+p.sn*.6,cy+hb*p.snT],[hx-L*.2,cy+hb],[hx,cy+hb]];
  const B2=[[hx,cy+hb],[hx+L*.25,cy+hb],[tx-L*.1,cy+hb*.3],[tx,cy+hb*.24]];
  const cub=(P,t)=>{const m=1-t;return[0,1].map(k=>m*m*m*P[0][k]+3*m*m*t*P[1][k]+3*m*t*t*P[2][k]+t*t*t*P[3][k]);};
  const sample=(A,B)=>{const pts=[];for(let i=0;i<=30;i++)pts.push(cub(A,i/30));for(let i=1;i<=30;i++)pts.push(cub(B,i/30));return pts;};
  const tp=sample(T1,T2), bp=sample(B1,B2);
  const yAt=(pts,x)=>{for(let i=1;i<pts.length;i++){if(pts[i][0]>=x){const a=pts[i-1],b=pts[i];const f=(x-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*f;}}return pts[pts.length-1][1];};
  const yT=x=>yAt(tp,x), yB=x=>yAt(bp,x);
  const f=n=>n.toFixed(1);
  const P=a=>a.map(q=>f(q[0])+','+f(q[1]));
  const body=`M${P([T1[0]])} C${P(T1.slice(1)).join(' ')} C${P(T2.slice(1)).join(' ')} L${P([B2[3]])} C${P([B2[2],B2[1],B2[0]]).join(' ')} C${P([B1[2],B1[1],B1[0]]).join(' ')} Z`;
  let seed=id.length*97+7; const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};

  const finCol = (o)=> o&&o.red ? p.c.red : p.c.fin;
  const fin=(spec,up)=>{
    const x0=nx+L*spec.x, w=L*spec.w, x1=x0+w, h=spec.h, e=up?yT:yB, s=up?-1:1, inset=up?5:-5;
    const b0=e(x0)+inset, b1=e(x1)+inset;
    let d;
    if(spec.spiny){
      const n=Math.max(4,Math.round(w/5)); d=`M${f(x0)},${f(b0)}`;
      for(let i=0;i<=n;i++){const x=x0+w*i/n, hh=h*(1-.45*Math.abs(i/n-.22)); d+=` L${f(x)},${f(e(x)+s*hh)}`; if(i<n){const xm=x+w/n/2; d+=` L${f(xm)},${f(e(xm)+s*hh*.55)}`;}}
      d+=` L${f(x1)},${f(b1)} Z`;
    } else if(spec.long){
      d=`M${f(x0)},${f(b0)} L${f(x0+w*.08)},${f(e(x0+w*.08)+s*h)} Q${f(x0+w*.6)},${f(e(x0+w*.6)+s*h*.9)} ${f(x1)},${f(e(x1)+s*h*.45)} L${f(x1)},${f(b1)} Z`;
    } else {
      d=`M${f(x0)},${f(b0)} L${f(x0+w*.25)},${f(e(x0+w*.25)+s*h)} Q${f(x0+w*.75)},${f(e(x0+w*.75)+s*h*.75)} ${f(x1+w*.15)},${f(e(x1)+s*h*.2)} L${f(x1)},${f(b1)} Z`;
    }
    let out=`<path d="${d}" fill="${finCol(spec)}" fill-opacity=".9" stroke="${p.c.back}" stroke-opacity=".5" stroke-width=".8" stroke-linejoin="round"/>`;
    if(spec.spot){const xs=x0+w*.82; out+=`<ellipse cx="${f(xs)}" cy="${f(e(xs)+s*h*.4)}" rx="3" ry="3.5" fill="#111"/>`;}
    return out;
  };
  // tail
  const tH=p.tail.h, ty0=cy-ht*.24, ty1=cy+hb*.24, tcol=p.tail.red?p.c.red:p.c.fin;
  const tail = p.tail.t==='round'
    ? `<path d="M${tx-4},${f(ty0)} Q${tx+34},${cy-tH} ${tx+30},${cy} Q${tx+34},${cy+tH} ${tx-4},${f(ty1)} Z" fill="${tcol}" stroke="${p.c.back}" stroke-opacity=".5" stroke-width=".8"/>`
    : `<path d="M${tx-4},${f(ty0)} Q${tx+12},${f(cy-tH*.5)} ${tx+32},${cy-tH} Q${tx+20},${cy} ${tx+32},${cy+tH*(id==='brachse'?1.15:1)} Q${tx+12},${f(cy+tH*.5)} ${tx-4},${f(ty1)} Z" fill="${tcol}" stroke="${p.c.back}" stroke-opacity=".5" stroke-width=".8" stroke-linejoin="round"/>`;
  // pattern
  let pat='';
  if(p.pattern==='spots'){for(let i=0;i<60;i++){const x=nx+L*(.14+rnd()*.84), y=cy-ht*.9+rnd()*(ht+hb*.5); pat+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(1.6+rnd()*1.8)}" ry="${f(1+rnd()*1.1)}" fill="${p.c.spot}" opacity=".75"/>`;}}
  if(p.pattern==='bars'){for(const b of p.bars){const x=nx+L*b; pat+=`<path d="M${f(x-4)},${cy-ht-2} L${f(x+4)},${cy-ht-2} L${f(x+2.5)},${f(cy+hb*.35)} L${f(x-2.5)},${f(cy+hb*.35)} Z" fill="#1b2416" opacity=".42"/>`;}}
  if(p.pattern==='mottle'){for(let i=0;i<34;i++){const x=nx+L*(.08+rnd()*.9), y=cy-ht*.8+rnd()*(ht+hb*.4); pat+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(2+rnd()*4)}" ry="${f(1.5+rnd()*2.5)}" fill="#14160f" opacity=".5"/>`;}}
  if(p.pattern==='scales'){pat+=`<rect x="0" y="0" width="220" height="110" fill="url(#sc${u})"/>`;}
  // barbels
  let barb='';
  const mx=nx+2, my=cy+p.noseY;
  if(p.barbels==='wels'){barb=`<path d="M${mx+4},${my-3} Q${mx-10},${my-10} ${mx-6},${my+22} M${mx+5},${my-2} Q${mx-6},${my-4} ${mx+2},${my+24}" stroke="${p.c.back}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M${mx+6},${my+3} q-3,6 -1,9 M${mx+9},${my+4} q-2,6 0,8" stroke="${p.c.back}" stroke-width="1" fill="none"/>`;}
  if(p.barbels==='carp'){barb=`<path d="M${mx+2},${my+1} q-5,5 -3,9 M${mx+6},${my+2} q-3,5 -1,8" stroke="${p.c.fin}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;}
  // eye
  const ex=nx+L*p.eye[0], ey=cy-ht*p.eye[1], er=p.eye[2];
  const eye = p.eye[3]==='glass'
    ? `<circle cx="${f(ex)}" cy="${f(ey)}" r="${er}" fill="#d9e6cf" stroke="#2a332f" stroke-width=".8"/><circle cx="${f(ex)}" cy="${f(ey)}" r="${er*.5}" fill="#28302c"/><circle cx="${f(ex-er*.3)}" cy="${f(ey-er*.3)}" r="${er*.22}" fill="#fff"/>`
    : `<circle cx="${f(ex)}" cy="${f(ey)}" r="${er}" fill="#e8c860" stroke="#2a2a20" stroke-width=".6"/><circle cx="${f(ex)}" cy="${f(ey)}" r="${er*.58}" fill="#111"/><circle cx="${f(ex-er*.3)}" cy="${f(ey-er*.3)}" r="${er*.22}" fill="#fff"/>`;
  const gx=nx+L*(p.eye[0]+.09);
  const gill=`<path d="M${f(gx)},${f(yT(gx)+3)} Q${f(gx+7)},${cy} ${f(gx)},${f(yB(gx)-3)}" stroke="${p.c.back}" stroke-opacity=".45" stroke-width="1.2" fill="none"/>`;
  const pec=`<path d="M${f(gx+4)},${f(cy+hb*.3)} q10,-2 16,6 q-10,4 -16,-6 Z" fill="${finCol(p.ventral)}" fill-opacity=".85"/>`;
  const lat=`<path d="M${f(gx+3)},${f(cy-ht*.25)} Q${f(nx+L*.6)},${f(cy-ht*.05)} ${tx},${cy}" stroke="${p.c.back}" stroke-opacity=".3" stroke-width=".8" fill="none"/>`;
  const mouth=`<path d="M${nx+1},${f(my)} l${f(L*.05)},${p.sn>8?0:1.5}" stroke="${p.c.back}" stroke-width="1" stroke-opacity=".7"/>`;

  return `<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg" class="fish">
  <defs>
    <linearGradient id="g${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.c.back}"/><stop offset=".48" stop-color="${p.c.side}"/><stop offset="1" stop-color="${p.c.belly}"/></linearGradient>
    <clipPath id="c${u}"><path d="${body}"/></clipPath>
    <pattern id="sc${u}" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M0,6 Q3.5,0 7,6" fill="none" stroke="${p.c.back}" stroke-opacity=".28" stroke-width=".7"/></pattern>
  </defs>
  ${p.dorsal.map(d=>fin(d,true)).join('')}
  ${p.anal.map(d=>fin(d,false)).join('')}
  ${fin(p.ventral,false)}
  ${tail}
  <path d="${body}" fill="url(#g${u})"/>
  <g clip-path="url(#c${u})">${pat}<ellipse cx="${f(nx+L*.45)}" cy="${f(cy-ht*.55)}" rx="${f(L*.32)}" ry="${f(ht*.22)}" fill="#fff" opacity=".12"/></g>
  ${lat}${gill}${pec}${mouth}${barb}${eye}
</svg>`;
}
