// Flat illustrated rig. Every movable part is <g transform=place><g id=..>, pivoting on its own 0,0.
export const at=(x,y,inner,{s=1,r=0,id='',flip=false}={})=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip?-s:s} ${s})"><g${id?` id="${id}"`:''}>${inner}</g></g>`;
export const rng=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
const n=v=>+v.toFixed(1);
export const DEFS=`<defs>
<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset=".5" stop-color="#F9BE34"/><stop offset="1" stop-color="#D98A12"/></linearGradient>
<linearGradient id="gFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8764C"/><stop offset="1" stop-color="#6F4527"/></linearGradient>
<linearGradient id="gPal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A1230"/><stop offset=".55" stop-color="#A8352F"/><stop offset="1" stop-color="#E07B32"/></linearGradient>
<linearGradient id="gDust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9602F"/><stop offset=".6" stop-color="#F0A44C"/><stop offset="1" stop-color="#F7CD83"/></linearGradient>
<linearGradient id="gHut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4B2A22"/><stop offset="1" stop-color="#9A5B38"/></linearGradient>
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F1B57"/><stop offset=".55" stop-color="#7A3F86"/><stop offset="1" stop-color="#F6A55A"/></linearGradient>
<linearGradient id="gDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171A46"/><stop offset=".6" stop-color="#4B3275"/><stop offset="1" stop-color="#C45F52"/></linearGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".95"/><stop offset=".45" stop-color="#FFC24D" stop-opacity=".45"/><stop offset="1" stop-color="#FFB030" stop-opacity="0"/></radialGradient>
</defs>`;
export const glow=(r,id)=>`<circle${id?` id="${id}"`:''} r="${r}" fill="url(#gGlow)"/>`;
export const rays=(r,c='#FFD36B',o=.16,k=16)=>{let s='';for(let i=0;i<k;i++){const a=i*2*Math.PI/k,b=a+Math.PI/k;s+=`M0 0L${n(r*Math.cos(a))} ${n(r*Math.sin(a))}L${n(r*Math.cos(b))} ${n(r*Math.sin(b))}Z`}return `<path d="${s}" fill="${c}" opacity="${o}"/>`};
export const shadow=(w,y=0)=>`<ellipse cy="${y}" rx="${w}" ry="${n(w*.16)}" fill="#2A0F14" opacity=".28"/>`;
export const sparkle=(r,c='#FFF3C4')=>`<path d="M0 ${-r}Q${n(r*.14)} ${n(-r*.14)} ${r} 0Q${n(r*.14)} ${n(r*.14)} 0 ${r}Q${n(-r*.14)} ${n(r*.14)} ${-r} 0Q${n(-r*.14)} ${n(-r*.14)} 0 ${-r}Z" fill="${c}"/>`;

const crown=`<path d="M-78 -62L-92 -150L-50 -112L0 -190L50 -112L92 -150L78 -62Q0 -88 -78 -62Z" fill="url(#gGold)"/><path d="M-80 -78Q0 -106 80 -78L78 -54Q0 -80 -78 -54Z" fill="#C97A12"/><circle cy="-128" r="13" fill="#D6304A"/><circle cx="-52" cy="-94" r="8" fill="#2BB5A6"/><circle cx="52" cy="-94" r="8" fill="#2BB5A6"/><circle cy="-194" r="11" fill="#FFF0B0"/>`;
function head(id,o){
  const hair=o.hair||'#2B1A1E',sk=o.skin;let b='',f='';
  if(o.veil)b+=`<path d="M-112 20Q-124 -124 0 -126Q124 -124 112 20L128 150Q0 190 -128 150Z" fill="${o.veil}"/>`;
  else if(o.long)b+=`<path d="M-104 -10Q-110 -112 0 -112Q110 -112 104 -10L112 92Q0 120 -112 92Z" fill="${hair}"/>`;
  if(o.knot)b+=`<ellipse cy="-118" rx="36" ry="32" fill="${hair}"/><rect x="-30" y="-100" width="60" height="14" rx="7" fill="#C9702E"/>`;
  f+=`<circle cx="-92" cy="8" r="19" fill="${sk}"/><circle cx="92" cy="8" r="19" fill="${sk}"/>`;
  f+=`<path d="M-92 -10Q-92 -98 0 -98Q92 -98 92 -10Q92 88 0 96Q-92 88 -92 -10Z" fill="${sk}"/>`;
  if(o.beard)f+=`<path d="M-92 6Q-88 ${o.beard} 0 ${o.beard+22}Q88 ${o.beard} 92 6Q74 46 40 36Q0 22 -40 36Q-74 46 -92 6Z" fill="${hair}"/>`;
  f+=`<path d="M-94 -8Q-100 -106 0 -106Q100 -106 94 -8Q72 -58 ${o.veil?'0 -76':'14 -62'}Q-66 -58 -94 -8Z" fill="${hair}"/>`;
  if(o.veil)f+=`<path d="M-110 26Q-122 -124 0 -126Q122 -124 110 26Q96 -88 0 -98Q-96 -88 -110 26Z" fill="${o.veil}"/><path d="M-110 26Q-104 -92 0 -104Q104 -92 110 26" fill="none" stroke="#FFD36B" stroke-width="7"/>`;
  const br=o.sad?[-14,14]:[8,-8];
  f+=`<g fill="none" stroke="${o.beard&&o.hair?'#8b7f7a':'#2B1A1E'}" stroke-width="8" stroke-linecap="round"><path d="M-58 ${-30-br[0]*.4}L-24 ${-34+br[0]*-.4}" transform="rotate(${br[0]} -41 -32)"/><path d="M24 -34L58 -30" transform="rotate(${br[1]} 41 -32)"/></g>`;
  f+=at(-40,0,`<ellipse rx="16" ry="20" fill="#FFF"/><circle cx="${o.look||4}" cy="2" r="12" fill="#2A1518"/><circle cx="${(o.look||4)+4}" cy="-3" r="4" fill="#FFF"/>`,{id:id+'-eL'})+at(40,0,`<ellipse rx="16" ry="20" fill="#FFF"/><circle cx="${o.look||4}" cy="2" r="12" fill="#2A1518"/><circle cx="${(o.look||4)+4}" cy="-3" r="4" fill="#FFF"/>`,{id:id+'-eR'});
  f+=`<circle cx="-62" cy="32" r="15" fill="#E8604A" opacity=".25"/><circle cx="62" cy="32" r="15" fill="#E8604A" opacity=".25"/><path d="M-4 14Q6 26 10 14" fill="none" stroke="#00000055" stroke-width="5" stroke-linecap="round"/>`;
  f+=at(0,48,o.mouth==='sad'?`<path d="M-17 6Q0 -9 17 6" fill="none" stroke="#6E2226" stroke-width="7" stroke-linecap="round"/>`:o.mouth==='o'?`<ellipse rx="11" ry="13" fill="#6E2226"/>`:`<path d="M-22 -4Q0 20 22 -4" fill="none" stroke="#6E2226" stroke-width="7" stroke-linecap="round"/>`,{id:id+'-mouth'});
  if(o.stache)f+=`<path d="M0 36Q-24 22 -50 38Q-24 50 0 40Q24 50 50 38Q24 22 0 36Z" fill="${hair}"/>`;
  f+=o.woman?`<circle cy="-42" r="8" fill="#D6304A"/>`:`<path d="M-20 -54H20M-20 -44H20" stroke="#FFF2D0" stroke-width="5" stroke-linecap="round" opacity="${o.veil?0:.8}"/>`;
  if(o.earring||o.crown)f+=`<circle cx="-94" cy="34" r="10" fill="url(#gGold)"/><circle cx="94" cy="34" r="10" fill="url(#gGold)"/>`;
  if(o.crown)f+=crown;
  return b+f;
}
/* feet at 0,0; ~500 tall. aL/aR = resting arm angles (outward positive). */
export function person(id,o){
  const arm=(side,ang,extra='')=>at(side*66,-262,`<path d="M0 0V112" stroke="${o.sleeve||o.skin}" stroke-width="40" stroke-linecap="round"/><path d="M0 74V118" stroke="${o.skin}" stroke-width="34" stroke-linecap="round"/><circle cy="132" r="23" fill="${o.skin}"/>${o.crown?`<path d="M-19 92H19" stroke="url(#gGold)" stroke-width="13"/><path d="M-19 92H19" stroke="#F9BE34" stroke-width="13"/>`:''}${extra}`,{r:-side*ang,id:id+(side<0?'-aL':'-aR')});
  let body='';
  if(o.cape)body+=`<path d="M-84 -276Q-170 -90 -150 -6H150Q170 -90 84 -276Z" fill="${o.cape}"/>`;
  if(o.woman)body+=`<path d="M-66 -286Q-88 -150 -118 0H118Q88 -150 66 -286Q0 -310 -66 -286Z" fill="${o.robe}"/><path d="M-118 0H118L113 -26H-113Z" fill="#FFD36B"/><path d="M-66 -286Q-20 -200 92 -120L104 -70Q-40 -140 -84 -190Z" fill="${o.sash}"/>`;
  else body+=`<path d="M-70 -286Q-84 -190 -66 -140H66Q84 -190 70 -286Q0 -306 -70 -286Z" fill="${o.shirt||o.skin}"/>`+(o.shirt?'':`<path d="M-46 -290Q30 -220 52 -146" fill="none" stroke="#FFF6DC" stroke-width="7"/>`)+`<path d="M-74 -160Q-98 -70 -98 0H98Q98 -70 74 -160Z" fill="${o.robe}"/><path d="M-14 -156L-26 0H26L14 -156Z" fill="#000" opacity=".12"/><path d="M-78 -170H78V-142H-78Z" fill="${o.sash}"/>`;
  if(o.crown)body+=`<path d="M-54 -288Q0 -196 54 -288" fill="none" stroke="#F9BE34" stroke-width="16"/><circle cy="-240" r="15" fill="#D6304A"/>`;
  return shadow(130)+`<g id="${id}-body">${arm(-1,o.aL??14,o.holdL||'')}${body}${arm(1,o.aR??14,o.holdR||'')}${at(0,-388,head(id+'-h',o),{id:id+'-head'})}</g>`;
}
export const King=(id,o={})=>person(id,{skin:'#D99A66',robe:'#F3E2B8',sash:'#B3202F',shirt:'#8E1F3C',sleeve:'#8E1F3C',cape:'#C8362F',crown:1,stache:1,long:1,...o});
export const Father=(id,o={})=>person(id,{skin:'#C98B5B',robe:'#E8DCC0',sash:'#C9702E',knot:1,beard:92,...o});
export const Mother=(id,o={})=>person(id,{skin:'#CF9364',robe:'#8C3B4A',sash:'#B9566A',sleeve:'#B9566A',veil:'#B9566A',woman:1,earring:1,...o});
export const Son=(id,o={})=>person(id,{skin:'#CB8D5C',robe:'#D9A646',sash:'#7A3F22',knot:1,...o});
export const Wife=(id,o={})=>person(id,{skin:'#D59C6E',robe:'#2A7C76',sash:'#49A89C',sleeve:'#49A89C',veil:'#49A89C',woman:1,earring:1,...o});
export const Guest=(id,o={})=>person(id,{skin:'#BD8157',robe:'#C67A3C',sash:'#8A4A22',shirt:'#D98F4E',sleeve:'#D98F4E',hair:'#EDE6DC',knot:1,beard:132,...o});
export const Dharma=(id,o={})=>person(id,{skin:'#F0BE84',robe:'#FFF4D6',sash:'#2B7F93',shirt:'#2B5F93',sleeve:'#2B5F93',cape:'#3B3C93',crown:1,stache:1,long:1,...o});

/* mongoose: upright (split at chest) and walking (split mid-body). gold: 0 none, 1 half */
const mEye=(x,y,id)=>at(x,y,`<ellipse rx="15" ry="18" fill="#FFF"/><circle cx="3" cy="1" r="12.5" fill="#2F8FE0"/><circle cx="4" cy="1" r="6.5" fill="#10213F"/><circle cx="8" cy="-5" r="4" fill="#FFF"/>`,{id});
function mHead(id,gold,laugh){
  const sh=(m,d,l)=>`<circle cx="-46" cy="-46" r="25" fill="${d}"/><circle cx="-44" cy="-44" r="13" fill="#E9A48A"/><circle cx="38" cy="-58" r="22" fill="${d}"/><circle cx="37" cy="-56" r="11" fill="#E9A48A"/><path d="M-78 4Q-80 -66 -4 -68Q58 -68 84 -26Q128 -14 128 8Q124 34 74 40Q10 66 -40 50Q-76 36 -78 4Z" fill="${m}"/><path d="M40 6Q84 -10 124 0Q130 18 104 28Q66 40 36 32Q22 18 40 6Z" fill="${l}"/>`;
  return `${laugh?at(62,26,`<path d="M-36 -2Q4 10 50 -6Q42 46 4 46Q-28 40 -36 -2Z" fill="#7A1F2B"/><path d="M-20 26Q6 16 32 26Q20 44 4 44Q-12 40 -20 26Z" fill="#F07C7C"/><path d="M30 0L38 14L44 -2Z" fill="#FFF"/>`,{id:id+'-jaw'}):''}<g>${sh('url(#gFur)','#6F4527','#D3A878')}</g><g id="${id}-goldhead" opacity="${gold}">${sh('url(#gGold)','#D98A12','#FFF0B8')}</g><ellipse cx="124" cy="-2" rx="14" ry="11" fill="#2A1518"/><circle cx="120" cy="-6" r="4" fill="#FFF" opacity=".7"/>${laugh?'':`<path d="M118 14Q96 32 70 24" fill="none" stroke="#5B2E1A" stroke-width="5" stroke-linecap="round"/>`}<g stroke="#5B2E1A" stroke-width="3" opacity=".5"><path d="M92 14L58 24M94 18L64 34"/></g>${mEye(2,-20,id+'-eL')}${mEye(56,-26,id+'-eR')}`;
}
const tail=(id,d,x,y,c='url(#gFur)')=>at(x,y,`<path d="${d}" fill="${c}"/>`,{id:id+'-tail'});
export function MUp(id,{gold=1,laugh=false}={}){
  const bd=(m,l)=>`<path d="M-52 -262Q-108 -120 -92 -30Q-84 4 0 4Q84 4 92 -30Q104 -120 48 -262Z" fill="${m}"/><path d="M-22 -236Q-54 -110 -44 -34Q0 -14 48 -34Q58 -110 28 -236Z" fill="${l}"/>`;
  const arm=(x,s,r)=>at(x,-216,`<path d="M0 0Q${s*16} 40 ${s*4} 78" fill="none" stroke="${gold?'#E9A524':'#80522F'}" stroke-width="30" stroke-linecap="round"/><circle cx="${s*4}" cy="84" r="17" fill="${gold?'#FFD968':'#6F4527'}"/>`,{id:id+(s<0?'-aL':'-aR'),r});
  return shadow(120)+`<g id="${id}-body">${tail(id,'M10 6Q-120 40 -190 -40Q-250 -130 -210 -220Q-190 -250 -176 -214Q-190 -130 -130 -74Q-80 -40 10 -46Z',-46,-24)}<ellipse cx="-50" cy="0" rx="46" ry="17" fill="#5E3A20"/><ellipse cx="50" cy="0" rx="46" ry="17" fill="#5E3A20"/>${bd('url(#gFur)','#D3A878')}<clipPath id="${id}-clip"><path d="M-160 -320H160V-128L130 -112L100 -130L70 -110L40 -130L10 -110L-20 -130L-50 -110L-80 -130L-110 -110L-160 -130Z"/></clipPath><g clip-path="url(#${id}-clip)" opacity="${gold}">${bd('url(#gGold)','#FFF0B8')}</g>${arm(-50,-1,18)}${arm(48,1,-18)}${at(0,-292,mHead(id,gold,laugh),{id:id+'-head'})}</g>`;
}
export function MWalk(id,{gold=1}={}){
  const bd=m=>`<path d="M-190 -96Q-190 -176 -90 -176Q30 -190 120 -176Q170 -160 160 -100Q140 -52 40 -58Q-60 -44 -140 -54Q-190 -60 -190 -96Z" fill="${m}"/>`;
  const leg=(x,k,g)=>at(x,-84,`<path d="M0 0V62" stroke="${g?'#B06C10':'#6F4527'}" stroke-width="34" stroke-linecap="round"/><ellipse cx="10" cy="74" rx="26" ry="13" fill="${g?'#D98A12':'#5E3A20'}"/>${g==='x'?`<g id="${id}-gl${k}" opacity="0"><path d="M0 0V62" stroke="#E9A524" stroke-width="34" stroke-linecap="round"/><ellipse cx="10" cy="74" rx="26" ry="13" fill="#FFD968"/></g>`:''}`,{id:`${id}-l${k}`});
  const fg=gold?1:'x';
  return shadow(200)+`<g id="${id}-body">${tail(id,'M20 24Q-90 60 -190 10Q-280 -30 -330 -10Q-300 -70 -200 -50Q-100 -30 20 -34Z',-176,-116)}${leg(-120,1,0)}${fg==='x'?leg(80,2,'x').replace('#B06C10','#6F4527').replace('#D98A12','#5E3A20'):leg(80,2,1)}${bd('url(#gFur)')}<clipPath id="${id}-clip"><rect id="${id}-cr" x="${gold?-10:200}" y="-260" width="400" height="300"/></clipPath><g clip-path="url(#${id}-clip)">${bd('url(#gGold)')}</g>${leg(-150,3,0)}${fg==='x'?leg(120,4,'x').replace('#B06C10','#6F4527').replace('#D98A12','#5E3A20'):leg(120,4,1)}${at(170,-190,mHead(id,gold,false),{id:id+'-head'})}</g>`;
}
/* props */
export const bowl=(fl=1,s=1)=>`<g transform="scale(${s})">${fl?`<path d="M-58 -34Q-30 -82 0 -84Q30 -82 58 -34Z" fill="#F7E7C2"/><path d="M-10 -78Q30 -76 58 -34H20Q18 -62 -10 -78Z" fill="#E2C893"/>`:''}<path d="M-70 -36H70Q62 22 24 28H-24Q-62 22 -70 -36Z" fill="#A6552D"/><path d="M20 -36H70Q62 22 24 28H0Q30 10 20 -36Z" fill="#7F3D1E"/><ellipse cy="-36" rx="70" ry="10" fill="${fl?'#C87443':'#5B2A15'}"/>${fl?`<path d="M-54 -36Q0 -54 54 -36Q0 -26 -54 -36Z" fill="#F7E7C2"/>`:''}</g>`;
export function goldPile(w,h,seed=7){const r=rng(seed);let s=`<path d="M${-w} 0Q${-w*.5} ${-h*.55} ${-w*.12} ${-h}Q0 ${-h*1.06} ${w*.12} ${-h}Q${w*.5} ${-h*.55} ${w} 0Z" fill="url(#gGold)"/>`;
  for(let i=0;i<w*.22;i++){const y=r()*h*.92,m=(1-Math.pow(y/h,.62))*w*.94,x=(r()*2-1)*m;s+=`<ellipse cx="${n(x)}" cy="${n(-y-4)}" rx="17" ry="9" fill="${['#FFE58A','#F9BE34','#C97A12','#FFF0B0'][i%4]}" transform="rotate(${n(r()*50-25)} ${n(x)} ${n(-y)})"/>`}
  for(let i=0;i<5;i++){const y=h*(.12+.15*i),m=(1-Math.pow(y/h,.62))*w*.7,x=(i%2?1:-1)*m*r();s+=`<path d="M${n(x)} ${n(-y-15)}l13 13l-13 17l-13 -17Z" fill="${['#D6304A','#2BB5A6','#4B6BDB'][i%3]}"/>`}return s}
export const fire=(id)=>`<path d="M-120 0H120L96 -56H-96Z" fill="#7F3D1E"/><path d="M-132 -56H132V-80H-132Z" fill="#B5633A"/><g transform="translate(0 -76)"><g id="${id}-f1"><path d="M-74 0Q-92 -90 -30 -140Q-26 -100 0 -210Q56 -140 48 -100Q70 -110 72 -130Q100 -50 74 0Z" fill="#F2662B"/></g><g id="${id}-f2"><path d="M-44 0Q-54 -60 -12 -100Q4 -80 8 -136Q46 -80 44 0Z" fill="#FFC23F"/></g><path d="M-20 0Q-22 -40 4 -62Q24 -36 20 0Z" fill="#FFF3C4"/></g>`;
export const lamp=(id,x,len)=>at(x,-10,`<path d="M0 0V${len}" stroke="#F9BE34" stroke-width="5"/><g transform="translate(0 ${len})">${glow(110)}<path d="M-34 0H34Q26 34 0 38Q-26 34 -34 0Z" fill="url(#gGold)"/><path d="M0 -40Q18 -14 0 0Q-18 -14 0 -40Z" fill="#FFF0B0"/></g>`,{id});
const scallop=(cx,w,top,base,lobes=7)=>{let d=`M${cx-w} ${base}V${top+w*.75}`;for(let i=1;i<=lobes;i++){const a=Math.PI-(i/lobes)*Math.PI,x=cx+w*Math.cos(a),y=top+w*.75-w*.75*Math.sin(a);d+=`A${n(w*.27)} ${n(w*.27)} 0 0 1 ${n(x)} ${n(y)}`}return d+`V${base}`};
export function palace(p,{floor=1240}={}){let s=`<rect x="-100" y="-100" width="1280" height="2120" fill="url(#gPal)"/>`+at(540,760,rays(1500),{id:p+'-rays'})+at(540,760,glow(620));
  s+=`<path fill-rule="evenodd" d="M-100 -100H1180V2020H-100Z ${scallop(540,440,190,2020)}Z" fill="#5A1632"/><path d="${scallop(540,440,190,1500)}" fill="none" stroke="#F9BE34" stroke-width="16"/><path d="${scallop(540,462,162,1500)}" fill="none" stroke="#C97A12" stroke-width="6"/>`;
  s+=[-1,1].map(k=>`<g transform="translate(${540+k*494} 0)"><rect x="-46" y="560" width="92" height="800" fill="#8E2740"/><rect x="-46" y="560" width="26" height="800" fill="#A8375000"/><path d="M-60 560H60V600H-60ZM-60 1200H60V1260H-60Z" fill="url(#gGold)"/></g>`).join('');
  s+=`<rect x="-100" y="${floor}" width="1280" height="900" fill="#7A2230"/><path d="M-100 ${floor}H1180V${floor+16}H-100Z" fill="#F9BE34"/>`;for(let i=-6;i<=6;i++)s+=`<path d="M${540+i*110} ${floor+16}L${540+i*330} 2020" stroke="#5A1632" stroke-width="5" opacity=".6"/>`;for(const y of [70,190,380])s+=`<path d="M-100 ${floor+y}H1180" stroke="#5A1632" stroke-width="5" opacity=".6"/>`;return s+lamp(p+'-lamp1',250,430)+lamp(p+'-lamp2',830,430)}
export const hut=`<path d="M-190 0V-190H190V0Z" fill="#A9683E"/><path d="M90 0V-190H190V0Z" fill="#8A4F2D"/><path d="M-50 0V-130Q0 -176 50 -130V0Z" fill="#3A1A16"/><path d="M-250 -170Q-120 -330 0 -360Q120 -330 250 -170Q120 -200 0 -196Q-120 -200 -250 -170Z" fill="#C99A4B"/><path d="M0 -360Q120 -330 250 -170Q120 -200 60 -198Q70 -290 0 -360Z" fill="#A67832"/>`;
export function famine(p){const r=rng(11);let s=`<rect x="-100" y="-100" width="1280" height="2120" fill="url(#gDust)"/>`+at(860,590,rays(1300,'#FFF0B0',.18)+glow(300)+`<circle r="96" fill="#FFF0C4"/>`,{id:p+'-rays'});
  s+=`<path d="M-100 900Q200 780 500 880T1180 830V1200H-100Z" fill="#B9693A"/><path d="M-100 1010Q300 930 640 1000T1180 960V2020H-100Z" fill="#D08E4E"/>`;
  s+=at(270,1010,hut,{s:1.05});s+=`<g transform="translate(900 1010)" stroke="#5B3322" stroke-linecap="round" fill="none"><path d="M0 0Q-10 -140 6 -250" stroke-width="30"/><path d="M0 -140Q-60 -190 -90 -270M4 -190Q60 -240 84 -320M6 -250Q-20 -320 -10 -380" stroke-width="14"/><path d="M-60 -200L-120 -220M52 -240L110 -250" stroke-width="8"/></g>`;
  for(let i=0;i<34;i++){const x=r()*1240-80,y=1080+r()*900,k=26+r()*50;s+=`<path d="M${n(x)} ${n(y)}l${n(k)} ${n(k*.3)}l${n(k*.6)} ${n(-k*.3)}M${n(x+k)} ${n(y+k*.3)}l${n(-k*.2)} ${n(k*.5)}" fill="none" stroke="#8C4F2A" stroke-width="6" stroke-linecap="round" opacity=".6"/>`}return s}
export function room(p,{door=true}={}){let s=`<rect x="-100" y="-100" width="1280" height="2120" fill="url(#gHut)"/>`;for(let i=0;i<9;i++)s+=`<path d="M${i*150-90} -100L${i*150-40} 300" stroke="#3A1D18" stroke-width="22"/>`;s+=`<rect x="-100" y="290" width="1280" height="30" fill="#2F1613"/>`;
  if(door)s+=`<path d="M690 1200V620Q850 470 1010 620V1200Z" fill="#F3B45C"/>`+at(850,800,glow(420),{id:p+'-doorglow'})+`<path d="M690 1200V620Q850 470 1010 620V1200" fill="none" stroke="#2F1613" stroke-width="26"/>`;
  s+=`<rect x="80" y="620" width="380" height="20" rx="6" fill="#2F1613"/>`+[150,250,360].map((x,i)=>`<g transform="translate(${x} 620)"><path d="M-34 0Q-50 -50 -16 -66H16Q50 -50 34 0Z" fill="${['#A6552D','#7F3D1E','#B5633A'][i]}"/><ellipse cy="-66" rx="20" ry="6" fill="#3A1A16"/></g>`).join('');
  return s+`<rect x="-100" y="1190" width="1280" height="900" fill="#6B3A26"/><rect x="-100" y="1190" width="1280" height="14" fill="#2F1613"/><ellipse cx="540" cy="1330" rx="500" ry="96" fill="#C08A4A"/><ellipse cx="540" cy="1330" rx="440" ry="76" fill="none" stroke="#8E2F35" stroke-width="12"/>`}
export const cloud=(c='#FFE3C2',o=1)=>`<g fill="${c}" opacity="${o}"><ellipse rx="150" ry="46"/><circle cx="-62" cy="-28" r="54"/><circle cx="16" cy="-50" r="70"/><circle cx="88" cy="-20" r="48"/></g>`;
export function sky(p,g='gSky'){const r=rng(5);let s=`<rect x="-100" y="-100" width="1280" height="2120" fill="url(#${g})"/>`;for(let i=0;i<50;i++)s+=`<circle cx="${n(r()*1080)}" cy="${n(r()*800)}" r="${n(1.5+r()*3)}" fill="#FFF3C4" opacity="${n(.3+r()*.6)}"/>`;return s+at(540,760,rays(1500,'#FFE08A',g==='gSky'?.15:.05),{id:p+'-rays'})}
export const chariot=`<path d="M-300 -30Q-330 -190 -250 -230Q-262 -120 -210 -110H210Q262 -120 250 -230Q330 -190 300 -30Q150 24 -300 -30Z" fill="url(#gGold)"/><path d="M-210 -110H210V-88H-210Z" fill="#C97A12"/><path d="M-260 -46Q0 14 270 -46" fill="none" stroke="#B3202F" stroke-width="14"/><circle cy="-52" r="22" fill="#2BB5A6"/><circle cx="-130" cy="-60" r="14" fill="#D6304A"/><circle cx="130" cy="-60" r="14" fill="#D6304A"/>`;
export const flower=c=>`<g>${[0,72,144,216,288].map(a=>`<ellipse cy="-13" rx="9" ry="14" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#FFF0B0"/></g>`;
