import fs from 'fs';import * as A from './art.mjs';
const {at}=A,L=JSON.parse(fs.readFileSync('src/script.json'));
const LEAD=.35,TAIL=.55,END=1.2;
let T;try{T=JSON.parse(fs.readFileSync('src/timings.json'))}catch{T=L.map(l=>{let t=0;const words=l.split(' ').map(w=>{const d=.16+w.length*.045,o={s:t,e:t+d};t+=d+(/[.,]$/.test(w)?.3:.04);return o});return{dur:t,words}})}
const f=v=>+v.toFixed(3);let acc=0;
const S=L.map((l,i)=>{const len=Math.round((LEAD+T[i].dur+TAIL+(i==L.length-1?END:0))*30)/30,o={start:f(acc),len:f(len),words:l.split(' ').map((w,j)=>({w,s:f(LEAD+T[i].words[j].s),e:f(LEAD+T[i].words[j].e)}))};acc+=len;return o});
const TOTAL=f(acc);
const cue=(i,w,k=1)=>{const h=S[i].words.filter(x=>x.w.toLowerCase().replace(/[^a-z']/g,'')===w);if(h.length<k)throw Error(`cue ${i} ${w}`);return h[k-1].s};
const g=(id,s)=>`<g id="${id}">${s}</g>`;
const name=(id,x,y,t)=>`<div id="${id}" class="label" style="left:${x-450}px;top:${y}px"><span>${t}</span></div>`;
const petals=(p,n,seed)=>{const r=A.rng(seed);let s='';for(let i=0;i<n;i++)s+=at(Math.round(60+r()*960),-60,A.flower(['#FF9A3C','#F2559A','#FFD65C','#FFFFFF'][i%4]),{id:`${p}-p${i}`,s:1.3});return s};
const petalJs=(p,n,t0)=>`for(let i=0;i<${n};i++)tl.fromTo('#${p}-p'+i,{y:0,x:0,rotation:0,svgOrigin:'0 0'},{y:1700,x:(i%2?1:-1)*(30+i*4%70),rotation:(i%2?1:-1)*300,duration:2.6+(i%5)*.35,ease:'none'},${t0}+i*.11);`;
const stars=(p,pts)=>pts.map(([x,y,r],i)=>at(x,y,A.sparkle(r),{id:`${p}-s${i}`})).join('');
const starJs=(p,n,t)=>`for(let i=0;i<${n};i++)tl.fromTo('#${p}-s'+i,{scale:0,rotation:0,svgOrigin:'0 0'},{scale:1,rotation:45,duration:.35,repeat:5,yoyo:true,ease:'sine.inOut'},${t}+i*.13);`;
const laugh=(id,t,n=5)=>`tl.to('#${id}-body',{y:-16,duration:.13,repeat:${n*2-1},yoyo:true,ease:'sine.out'},${t}).to('#${id}-head',{rotation:-9,svgOrigin:'0 0',duration:.2,ease:'back.out(2)'},${t}).fromTo('#${id}-jaw',{scaleY:.55,svgOrigin:'0 0'},{scaleY:1.05,duration:.13,repeat:${n*2-1},yoyo:true},${t}).to('#${id}-head',{rotation:0,svgOrigin:'0 0',duration:.4},${f(t+n*.26)});`;
const pop=(id,t)=>`P('#${id}',${f(t)});`;
const breathe=(ids,i)=>ids.map((id,k)=>`tl.to('#${id}-body',{scaleY:1.014,svgOrigin:'0 0',duration:${1.1+k*.13},repeat:${Math.ceil(S[i].len/1.1)},yoyo:true,ease:'sine.inOut'},${k*.17});`).join('');
const blink=(pre,ts)=>ts.map(t=>`tl.to(['#${pre}-eL','#${pre}-eR'],{scaleY:.08,svgOrigin:'0 0',duration:.07,repeat:1,yoyo:true},${t});`).join('');
const scale=(p)=>at(540,1230,`<path d="M-90 0H90L50 -34H-50Z" fill="#C97A12"/><path d="M0 -30V-560" stroke="url(#gGold)" stroke-width="22"/><path d="M0 -30V-560" stroke="#F9BE34" stroke-width="20"/><circle cy="-574" r="26" fill="url(#gGold)"/>`)+at(540,680,`<path d="M-310 0H310" stroke="#F9BE34" stroke-width="20" stroke-linecap="round"/>`,{id:p+'-beam'})+
  [-1,1].map(k=>at(540+k*300,680,`<path d="M0 0L-125 250M0 0L125 250" stroke="#F9BE34" stroke-width="6"/>${k<0?`<g transform="translate(0 252)">${A.goldPile(112,150,9)}</g>`:`<g transform="translate(0 222)">${A.bowl(1,1.15)}</g>`}<path d="M-140 248H140Q110 300 0 304Q-110 300 -140 248Z" fill="url(#gGold)"/>`,{id:p+(k<0?'-panL':'-panR')})).join('');
const scaleJs=(p,t,d)=>`tl.fromTo('#${p}-beam',{rotation:-10,svgOrigin:'0 0'},{rotation:12,duration:${d},ease:'back.out(1.3)'},${t}).fromTo('#${p}-panL',{y:52},{y:-64,duration:${d},ease:'back.out(1.3)'},${t}).fromTo('#${p}-panR',{y:-52},{y:64,duration:${d},ease:'back.out(1.3)'},${t});`;
const give=(id,arm,t,x,y,dx,dy,ang)=>({art:at(x,y,A.bowl(1,.62),{id}),js:`P('#${id}',${f(t-.45)});tl.to('#${arm}',{rotation:${ang},svgOrigin:'0 0',duration:.4,ease:'power2.out'},${f(t-.4)}).to('#${id}',{x:${dx},duration:.75,ease:'power2.inOut'},${f(t+.1)}).to('#${id}',{y:${dy},duration:.375,ease:'power2.out',yoyo:true,repeat:1},${f(t+.1)}).to('#${arm}',{rotation:0,svgOrigin:'0 0',duration:.5},${f(t+.75)});`});
const sc=[];
// 1 hook
sc.push({bg:A.palace('s1'),art:at(540,800,A.glow(430))+at(205,1190,A.goldPile(210,250,3))+at(880,1190,A.goldPile(210,290,4))+at(815,1190,A.King('s1-king',{aL:26,aR:20,mouth:'o',look:-6}),{s:.98})+at(400,1365,A.MUp('s1-m',{laugh:true}),{s:1.55}),
 html:`<h1 id="s1-title" class="title" style="top:255px">He laughed at<br>the king’s gold</h1>`,
 js:laugh('s1-m',.35,4)+laugh('s1-m',cue(0,'laughed'),6).replace('duration:.13,repeat:11,yoyo:true},','immediateRender:false,duration:.13,repeat:11,yoyo:true},')+`tl.to('#s1-m-aR',{rotation:-120,svgOrigin:'0 0',duration:.35,ease:'back.out(2)'},${cue(0,'laughed')});tl.to('#s1-king-head',{rotation:-7,svgOrigin:'0 0',duration:.5},${cue(0,'king')});`+blink('s1-king-h',[1.2,3.6])+breathe(['s1-king'],0)});
// 2 king
sc.push({bg:A.palace('s2'),art:at(200,1220,A.goldPile(300,470,12),{id:'s2-g1'})+at(880,1220,A.goldPile(300,410,13),{id:'s2-g2'})+at(540,1215,A.King('s2-king',{aL:30,aR:30}),{s:1.3})+at(540,1400,A.fire('s2-fire'),{id:'s2-altar',s:.95}),
 html:name('s2-name',540,300,'King Yudhishthira'),
 js:pop('s2-name',cue(1,'yudhishthira'))+pop('s2-altar',cue(1,'royal'))+pop('s2-g1',cue(1,'gave'))+pop('s2-g2',cue(1,'mountains'))+`tl.to('#s2-king-aL',{rotation:55,svgOrigin:'0 0',duration:.6,ease:'back.out(1.5)'},${cue(1,'gave')}).to('#s2-king-aR',{rotation:-55,svgOrigin:'0 0',duration:.6,ease:'back.out(1.5)'},${f(cue(1,'gave')+.12)});FIRE('s2-fire');`+blink('s2-king-h',[1.4,4.2,6.5])+breathe(['s2-king'],1)});
// 3 half gold + scales
sc.push({bg:A.palace('s3'),art:g('s3-a',at(540,850,A.glow(520))+at(540,1370,A.MUp('s3-m'),{s:2.05})+stars('s3',[[360,640,46],[770,700,38],[720,980,34],[330,930,30],[560,560,30]]))+`<g transform="translate(0 -130)"><g id="s3-b">${scale('s3')}</g></g>`,
 html:name('s3-lab',540,330,'Half gold')+name('s3-l1',240,880,'A king’s gold').replace('class="label"','class="label sm"')+name('s3-l2',800,1005,'One family’s flour').replace('class="label"','class="label sm"'),
 js:pop('s3-lab',cue(2,'half'))+starJs('s3',5,cue(2,'shining'))+`tl.to('#s3-m-head',{rotation:8,svgOrigin:'0 0',duration:.5},.9).to('#s3-m-head',{rotation:-4,svgOrigin:'0 0',duration:.5},2.4);tl.to(['#s3-a','#s3-lab'],{opacity:0,duration:.3},${cue(2,'all')-.3});tl.fromTo('#s3-b',{opacity:0},{opacity:1,duration:.3},${cue(2,'all')-.2});`+scaleJs('s3',cue(2,'worth'),1.1)+pop('s3-l1',cue(2,'all')+.1)+pop('s3-l2',cue(2,'poor'))+blink('s3-m',[1.3,3.4])+breathe(['s3-m'],2)});
// 4 famine
const gr=(()=>{const r=A.rng(3);let s='';for(let i=0;i<16;i++)s+=`<path d="M${(r()*900+80).toFixed(0)} ${(1300+r()*110).toFixed(0)}q8 -26 18 -30q0 22 -18 30" fill="#F7E2A0" stroke="#A8762E" stroke-width="2"/>`;return s})();
const fam=(p,i,extra={})=>[A.Father(`${p}-fa`,{mouth:'sad',sad:1,...extra}),A.Mother(`${p}-mo`,{mouth:'sad',sad:1,...extra}),A.Son(`${p}-so`,{mouth:'sad',sad:1,...extra}),A.Wife(`${p}-wi`,{mouth:'sad',sad:1,...extra})];
{const F=fam('s4');sc.push({bg:A.famine('s4'),art:gr+[[165,.86],[415,.82],[665,.84],[915,.8]].map(([x,s],k)=>at(x,1290,F[k],{s,id:'s4-w'+k})).join('')+at(540,1395,A.glow(230)+A.bowl(1,1.25),{id:'s4-bowl'}),
 html:name('s4-lab',540,300,'A time of famine'),
 js:pop('s4-lab',cue(3,'famine'))+`for(let i=0;i<4;i++)tl.fromTo('#s4-w'+i,{x:-900,y:0},{x:0,duration:1.5,ease:'power1.out'},${f(cue(3,'family')-.9)}+(3-i)*.12).to('#s4-w'+i,{y:-14,duration:.17,repeat:7,yoyo:true,ease:'sine.out'},${f(cue(3,'family')-.9)}+(3-i)*.12);`+pop('s4-bowl',cue(3,'gathered'))+['fa','mo','so','wi'].map((k,j)=>`tl.to('#s4-${k}-head',{rotation:${j<2?7:-7},y:8,svgOrigin:'0 0',duration:.5},${f(cue(3,'gathered')+j*.1)});`+blink(`s4-${k}-h`,[4.6+j*.35])).join('')+breathe(['s4-fa','s4-mo','s4-so','s4-wi'],3)})}
// 5 guest
{const F=fam('s5',4,{look:6});sc.push({bg:A.room('s5'),art:at(850,1235,A.Guest('s5-gu',{look:-5,mouth:'sad',sad:1,holdR:`<path d="M0 -190V190" stroke="#5B3322" stroke-width="15" stroke-linecap="round"/>`,aR:6}),{s:1.02,id:'s5-gw'})+[[110,.8],[275,.76],[440,.78],[600,.72]].map(([x,s],k)=>at(x,1370,F[k],{s})).join('')+[110,275,440,600].map((x,k)=>at(x,1408,A.bowl(1,.6),{id:'s5-b'+k})).join(''),
 html:'',js:`tl.fromTo('#s5-gw',{x:420},{x:0,duration:1.3,ease:'power2.out'},${f(cue(4,'hungry')-.5)}).to('#s5-gu-body',{y:-12,duration:.2,repeat:5,yoyo:true},${f(cue(4,'hungry')-.5)});`+['fa','mo','so','wi'].map((k,j)=>`tl.fromTo('#s5-${k}-head',{rotation:-7,y:8,svgOrigin:'0 0'},{rotation:7,y:0,duration:.35,ease:'back.out(2)'},${f(cue(4,'guest')+j*.09)});`).join('')+`tl.to('#s5-gu-head',{rotation:-8,y:6,svgOrigin:'0 0',duration:.6},${f(cue(4,'door'))});`+blink('s5-gu-h',[cue(4,'door')])+breathe(['s5-fa','s5-mo','s5-so','s5-wi'],4)})}
// 6,7 giving
const giveScene=(p,i,X,Y,cx,cy,bot)=>{const a=give(p+'-g1',p+'-x-aR',cx,320,1035,365,-60,-60),b=give(p+'-g2',p+'-y-aR',cy,560,1035,125,-60,-60);
 sc.push({bg:A.room(p),art:at(860,1300,A.Guest(p+'-gu',{look:-5,aL:58,mouth:'sad'}),{s:1.12})+at(200,1335,X,{s:1.05})+at(450,1335,Y,{s:.98})+a.art+b.art+[0,1,2,3].map(k=>at(210+k*220,1420,A.bowl(0,.62),{id:`${p}-e${k}`})+(k>=(i==5?0:2)?at(210+k*220,1420,A.bowl(1,.62),{id:`${p}-f${k}`}):'')).join(''),html:'',
 js:a.js+b.js+[0,1].map(k=>`tl.to('#${p}-f${k+(i==5?0:2)}',{scale:0,svgOrigin:'0 0',duration:.2},${f([cx,cy][k]-.5)});`).join('')+bot+`tl.to('#${p}-g1',{opacity:0,duration:.2},${f(cx+.95)}).to('#${p}-g2',{opacity:0,duration:.2},${f(cy+.95)}).to('#${p}-gu-head',{rotation:6,svgOrigin:'0 0',duration:.3,yoyo:true,repeat:1},${f(cx+.9)}).to('#${p}-gu-head',{rotation:6,svgOrigin:'0 0',duration:.3,yoyo:true,repeat:1},${f(cy+.9)});`+blink(p+'-gu-h',[.9,3.6])+blink(p+'-x-h',[2.2])+blink(p+'-y-h',[2.9])+breathe([p+'-x',p+'-y',p+'-gu'],i)})};
giveScene('s6',5,A.Father('s6-x',{look:7}),A.Mother('s6-y',{look:7}),cue(5,'share')-.3,cue(5,'gave',2)+.15,`tl.to('#s6-gu-head',{rotation:-9,svgOrigin:'0 0',duration:.22,repeat:3,yoyo:true},${cue(5,'not')});`);
giveScene('s7',6,A.Son('s7-x',{look:7}),A.Wife('s7-y',{look:7}),cue(6,'gave')+.15,cue(6,'gave',2)+.15,`for(let i=0;i<4;i++)tl.to('#s7-e'+i,{rotation:i%2?12:-12,svgOrigin:'0 0',duration:.12,repeat:3,yoyo:true},${cue(6,'nothing')}+i*.06);`);
// 8 Dharma
{const F=fam('s8',7,{mouth:'',sad:0,look:0});const D=cue(7,'dharma');sc.push({bg:A.sky('s8')+[[150,1180,1.5],[900,1230,1.7],[540,1330,2.1],[60,1420,1.6],[1000,1430,1.6]].map(([x,y,s],k)=>at(x,y,A.cloud(['#F7B98A','#FFD3A6','#FFE3C2'][k%3]),{s,id:'s8-c'+k})).join(''),
 art:g('s8-a',at(540,800,A.glow(560),{id:'s8-gl'})+at(540,820,A.rays(640,'#FFE9A8',.4,20),{id:'s8-halo'})+at(540,1310,A.Guest('s8-gu',{aL:18}),{s:1.55,id:'s8-gw'})+at(540,1310,A.Dharma('s8-dh',{aL:34,aR:34}),{s:1.55,id:'s8-dw'}))+at(540,1230,at(0,-20,A.glow(520))+[[-195,.72],[-65,.68],[65,.7],[195,.66]].map(([x,s],k)=>at(x,-60,F[k],{s})).join('')+at(0,20,A.chariot,{s:1.05})+at(-150,95,A.cloud('#FFF0DC'),{s:.9})+at(160,95,A.cloud('#FFF0DC'),{s:1}),{id:'s8-ch'})+petals('s8',22,8),
 html:name('s8-lab',540,255,'Dharma, god of righteousness'),
 js:`tl.fromTo('#s8-gw',{opacity:1},{opacity:0,duration:.35},${f(D-.15)}).fromTo('#s8-dw',{opacity:0,scale:.9,svgOrigin:'0 0'},{opacity:1,scale:1,duration:.5,ease:'back.out(1.6)'},${f(D-.15)}).fromTo('#s8-gl',{scale:.5,opacity:.4,svgOrigin:'0 0'},{scale:1.25,opacity:1,duration:.7},${f(D-.2)}).fromTo('#s8-halo',{scale:0,rotation:0,svgOrigin:'0 0'},{scale:1,duration:.8,ease:'power2.out'},${f(D-.15)}).to('#s8-halo',{rotation:40,svgOrigin:'0 0',duration:5,ease:'none'},${f(D+.65)});`+pop('s8-lab',D+.2)+petalJs('s8',22,cue(7,'flowers'))+`tl.to(['#s8-a','#s8-lab'],{opacity:0,duration:.35},${f(cue(7,'chariot')-.35)});tl.fromTo('#s8-ch',{y:700,opacity:0},{y:-60,opacity:1,duration:1.1,ease:'power2.out'},${f(cue(7,'chariot')-.3)}).to('#s8-ch',{y:-190,duration:2.6,ease:'sine.inOut'},${f(cue(7,'chariot')+.8)});for(let k=0;k<5;k++)tl.fromTo('#s8-c'+k,{x:0},{x:k%2?50:-50,duration:${S[7].len},ease:'none'},0);`+blink('s8-gu-h',[.8])+blink('s8-dh-h',[f(D+1.3)])+breathe(['s8-gu','s8-dh'],7)})}
// 9 gold
{const G=cue(8,'turned');const r=A.rng(21);let fl='';for(let i=0;i<70;i++)fl+=`<circle cx="${(560+r()*420).toFixed(0)}" cy="${(1318+r()*70).toFixed(0)}" r="${(3+r()*7).toFixed(1)}" fill="${i%3?'#FFF3D0':'#E2C893'}"/>`;
 sc.push({bg:A.room('s9',{door:false})+`<path d="M-20 1200V1010Q90 860 200 1010V1200Z" fill="#1E0D0D"/>`+at(700,900,A.glow(520)),art:`<ellipse cx="770" cy="1354" rx="230" ry="40" fill="#F7E7C2" opacity=".55"/>`+fl+at(890,1300,`<g transform="rotate(-62)">${A.bowl(0,1)}</g>`)+at(560,1080,A.glow(480),{id:'s9-gl'})+at(500,1360,A.MWalk('s9-m',{gold:0}),{s:1.55,id:'s9-mw'})+stars('s9',[[640,760,52],[820,860,40],[470,900,36],[760,1060,32],[560,690,28]]),
 html:name('s9-lab',540,360,'Half of him turned to gold'),
 js:`tl.fromTo('#s9-mw',{x:-820},{x:0,duration:1.8,ease:'power1.out'},.2);for(let i=1;i<5;i++)tl.fromTo('#s9-m-l'+i,{rotation:i%2?22:-22,svgOrigin:'0 0'},{rotation:i%2?-22:22,duration:.18,repeat:9,yoyo:true,ease:'sine.inOut'},.2).to('#s9-m-l'+i,{rotation:0,svgOrigin:'0 0',duration:.15},2.05);tl.to('#s9-m-head',{y:78,x:10,rotation:22,svgOrigin:'0 0',duration:.6,ease:'power2.inOut'},${f(cue(8,'touched')-.2)}).to('#s9-m-head',{y:0,x:0,rotation:-6,svgOrigin:'0 0',duration:.5,ease:'back.out(1.8)'},${f(G-.1)});tl.fromTo('#s9-gl',{opacity:0,scale:.5,svgOrigin:'0 0'},{opacity:1,scale:1.2,duration:.7},${f(G-.1)});tl.to('#s9-m-goldhead',{opacity:1,duration:.45},${f(G)}).to('#s9-m-cr',{attr:{x:-10},duration:.8,ease:'power1.inOut'},${f(G+.2)}).to(['#s9-m-gl2','#s9-m-gl4'],{opacity:1,duration:.4},${f(G+.4)});`+starJs('s9',5,f(G+.2))+pop('s9-lab',cue(8,'half'))+`tl.to('#s9-m-tail',{rotation:7,svgOrigin:'0 0',duration:.4,repeat:${Math.ceil(S[8].len/.4)},yoyo:true,ease:'sine.inOut'},0);`+blink('s9-m',[2.3,f(G+.9)])})}
// 10 wandering
{const N=cue(9,'even');sc.push({bg:A.sky('s10','gDusk')+`<path d="M-100 1010Q200 840 460 960T1180 900V2020H-100Z" fill="#3A2358"/><path d="M-100 1180H1180V2020H-100Z" fill="#6A3A50"/><path d="M-100 1180H1180V1194H-100Z" fill="#F9BE34" opacity=".5"/>`,
 art:g('s10-road',[0,1,2,3].map(k=>`<g transform="translate(${760+k*760} 1200)"><g transform="translate(0 -190)">${A.glow(330)}</g><path d="M-215 0V-430H-180V0ZM180 0V-430H215V0Z" fill="#8E2740"/><path d="M-260 -430H260L190 -500H-190Z" fill="url(#gGold)"/><path d="M-150 -500Q0 -640 150 -500Z" fill="#C8362F"/>${A.fire('s10-fi'+k)}</g>`).join(''))+at(430,1385,A.MWalk('s10-m'),{s:1.35}),
 html:name('s10-lab',540,360,'Still only half gold'),
 js:`tl.fromTo('#s10-road',{x:0},{x:-2160,duration:${f(N-.2)},ease:'sine.inOut'},.2);for(let i=1;i<5;i++)tl.fromTo('#s10-m-l'+i,{rotation:i%2?22:-22,svgOrigin:'0 0'},{rotation:i%2?-22:22,duration:.2,repeat:${Math.floor(N/.2)-1},yoyo:true,ease:'sine.inOut'},.2).to('#s10-m-l'+i,{rotation:0,svgOrigin:'0 0',duration:.2},${f(N+.15)});for(let k=0;k<4;k++)FIRE('s10-fi'+k);tl.to('#s10-m-body',{y:-8,duration:.2,repeat:${2*Math.floor(N/.4)-1},yoyo:true},.2).to('#s10-m-head',{rotation:18,y:16,svgOrigin:'0 0',duration:.8},${f(cue(9,'not'))});tl.to('#s10-m-tail',{rotation:7,svgOrigin:'0 0',duration:.45,repeat:${Math.ceil(S[9].len/.45)},yoyo:true,ease:'sine.inOut'},0);`+pop('s10-lab',N)+blink('s10-m',[1.7,4.1,f(N+.7)])})}
// 11 moral
sc.push({bg:A.sky('s11'),art:at(840,900,A.glow(420),{id:'s11-gl'})+scale('s11'),html:`<h1 id="s11-t" class="title" style="top:275px">What did it<br>cost the giver?</h1>`,
 js:scaleJs('s11',cue(10,'costs')-.5,1.3)+`tl.fromTo('#s11-gl',{opacity:.2},{opacity:1,duration:1},${cue(10,'costs')});`+pop('s11-t',cue(10,'what'))});
// 12 outro
{const k=cue(11,'like'),s=cue(11,'subscribe');sc.push({bg:A.palace('s12'),art:at(540,640,A.glow(420))+at(540,960,A.MUp('s12-m',{laugh:false}),{s:1.25}),
 html:`<h1 class="title" style="top:240px">Lost Tales</h1><div id="s12-like" class="btn like" style="left:290px;top:1010px"><svg width="70" height="70" viewBox="0 0 24 24"><path fill="#1565D8" d="M2 10h4v11H2zM8 21h9.2c.9 0 1.600-.5 1.900-1.300l2.700-6.500c.1-.2.2-.5.2-.8V10.500c0-1.100-.9-2-2-2h-5.900l.9-4.300v-.3c0-.4-.2-.8-.4-1.100L13.500 2 7.600 8.100C7.200 8.500 7 9 7 9.500V20c0 .6.400 1 1 1z"/></svg>LIKE</div><div id="s12-sub" class="btn sub" style="left:190px;top:1190px">SUBSCRIBE</div><div id="s12-subd" class="btn sub done" style="left:190px;top:1190px">SUBSCRIBED</div><svg id="s12-cur" width="100" height="120" viewBox="0 0 24 28" style="position:absolute;left:640px;top:1260px"><path d="M4 2v20l5-5 3.500 8 3.500-1.500-3.500-8H20z" fill="#fff" stroke="#111" stroke-width="1.500"/></svg>`,
 js:`P('#s12-like',${k});P('#s12-sub',${s});tl.fromTo('#s12-cur',{x:260,y:260,opacity:0},{x:0,y:0,opacity:1,duration:.6,ease:'power2.out'},${f(s+.35)}).to('#s12-cur',{scale:.8,duration:.1,repeat:1,yoyo:true},${f(s+1)}).to('#s12-sub',{scale:.94,duration:.1,repeat:1,yoyo:true},${f(s+1)}).set('#s12-sub',{opacity:0},${f(s+1.12)}).fromTo('#s12-subd',{opacity:0},{opacity:1,duration:.01},${f(s+1.12)});tl.to('#s12-m-aR',{rotation:-130,svgOrigin:'0 0',duration:.4,ease:'back.out(2)'},${k}).to('#s12-m-aR',{rotation:-105,svgOrigin:'0 0',duration:.2,repeat:7,yoyo:true},${f(k+.45)});`+blink('s12-m',[1.4,3])+breathe(['s12-m'],11)})}

const FONT=`@font-face{font-family:'Yatra One';src:url('assets/fonts/YatraOne-Regular.ttf')}@font-face{font-family:'Poppins Bold';src:url('assets/fonts/Poppins-Bold.ttf')}`;
const CSS=`${FONT}#root{position:absolute;inset:0;overflow:hidden;background:#2A0F14}#root>svg.art{position:absolute;inset:0;width:1080px;height:1920px}
.title{position:absolute;left:60px;width:960px;margin:0;text-align:center;font:400 118px/1.12 'Yatra One';color:#FFE9B0;-webkit-text-stroke:18px #4A1230;paint-order:stroke fill}
.label{position:absolute;width:900px;white-space:nowrap;text-align:center;font:400 52px/1.15 'Yatra One';color:#4A1230}.label span{display:inline-block;background:#FFE3A0;border:5px solid #C97A12;border-radius:22px;padding:12px 28px}.label.sm{font-size:38px}
.btn{position:absolute;display:flex;align-items:center;justify-content:center;gap:22px;height:140px;border-radius:70px;font:700 64px/1 'Poppins Bold';box-shadow:0 12px 0 #0004}.like{width:500px;background:#fff;color:#1565D8}.sub{width:700px;background:#E5202B;color:#fff}.done{background:#707070}`;
const pre=d=>`const tl=gsap.timeline({paused:true});const P=(s,t)=>tl.fromTo(s,{scale:0,opacity:0,...(document.querySelector(s).ownerSVGElement?{svgOrigin:'0 0'}:{})},{scale:1,opacity:1,duration:.42,ease:'back.out(1.7)'},Math.max(0,t));const FIRE=id=>{tl.fromTo('#'+id+'-f1',{scaleY:.92,skewX:-3,svgOrigin:'0 0'},{scaleY:1.08,skewX:4,duration:.23,repeat:${Math.ceil(d/.23)},yoyo:true,ease:'sine.inOut'},0);tl.fromTo('#'+id+'-f2',{scaleY:1.1,skewX:4,svgOrigin:'0 0'},{scaleY:.86,skewX:-4,duration:.17,repeat:${Math.ceil(d/.17)},yoyo:true,ease:'sine.inOut'},0)};`;
sc.forEach((s,i)=>{const id='s'+(i+1),d=S[i].len,last=i==11;
fs.writeFileSync(`compositions/${id}.html`,`<template>
<style>${CSS}</style>
<div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
<svg class="art" viewBox="0 0 1080 1920" data-layout-ignore>${A.DEFS}<g id="${id}-bg">${s.bg}</g><g id="${id}-stage">${s.art}</g></svg>
${s.html}
<div id="${id}-fade" data-layout-ignore style="position:absolute;inset:0;background:#1A0A12;opacity:0"></div>
</div>
<script>${pre(d)}
tl.fromTo('#${id}-bg',{scale:1,svgOrigin:'540 900'},{scale:1.05,duration:${d},ease:'none'},0);
tl.fromTo('#${id}-stage',{scale:1,svgOrigin:'540 1200'},{scale:1.025,duration:${d},ease:'none'},0);
if(document.querySelector('#${id}-rays'))tl.fromTo('#${id}-rays',{rotation:0,svgOrigin:'0 0'},{rotation:${i%2?-14:14},duration:${d},ease:'none'},0);
${s.js}
${i?`tl.fromTo('#${id}-fade',{opacity:1},{opacity:0,duration:.125,ease:'none'},0);`:''}tl.to('#${id}-fade',{opacity:1,duration:${last?.5:.125},ease:'none'},${f(d-(last?.533:.158))});
window.__timelines=window.__timelines||{};window.__timelines['${id}']=tl;</script>
</template>
`)});
// captions
const chunks=[];S.forEach((s,i)=>{let line=[],cur=[];s.words.forEach((w,j)=>{cur.push(w);if(/[.,]$/.test(w.w)||cur.length==4){line.push(cur);cur=[]}});if(cur.length)line.push(cur);
 for(let k=line.length-1;k>0;k--)if(line[k].length==1){const p=line[k-1];if(p.length<4||(p.length==4&&!/[.,]$/.test(p[3].w)))line[k-1]=p.concat(line.splice(k,1)[0]);else if(p.length>=3)line[k].unshift(p.pop())}
 line.forEach((c,k)=>chunks.push({a:f(s.start+c[0].s-(k?0:.1)),b:f(s.start+(line[k+1]?line[k+1][0].s:c.at(-1).e+.3)),w:c.map(x=>({w:x.w.replace(/[.,]$/,'').replace("'",'’'),s:f(s.start+x.s)}))}))});
fs.writeFileSync('compositions/captions.html',`<template>
<style>${FONT}#root{position:absolute;inset:0}.cap{position:absolute;left:0;width:1080px;top:1440px;display:flex;justify-content:center}.cap div{background:rgba(0,0,0,.55);border-radius:30px;padding:14px 34px;font:700 58px/1.2 'Poppins Bold';color:#fff;white-space:nowrap}#src{position:absolute;left:0;width:1080px;top:1580px;text-align:center;font:700 27px/1.2 'Poppins Bold';color:#FFF3D6;text-shadow:0 2px 6px #000}</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
${chunks.map((c,i)=>`<div id="cap${i}" class="clip cap" data-start="${c.a}" data-duration="${f(c.b-c.a)}" data-track-index="0"><div>${c.w.map((w,j)=>`<span id="cap${i}-${j}">${w.w}</span>`).join(' ')}</div></div>`).join('\n')}
<div id="src">Story: Mahabharata, Ashvamedhika Parva</div>
</div>
<script>const tl=gsap.timeline({paused:true});
${chunks.flatMap((c,i)=>c.w.map((w,j)=>`tl.set('#cap${i}-${j}',{color:'#FFB838'},${w.s});`+(c.w[j+1]?`tl.set('#cap${i}-${j}',{color:'#ffffff'},${c.w[j+1].s});`:''))).join('\n')}
window.__timelines=window.__timelines||{};window.__timelines['captions']=tl;</script>
</template>
`);
const audio=fs.existsSync('assets/mix.wav')?`<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-volume="1"></audio>`:'';
fs.writeFileSync('index.html',`<!doctype html>
<html><head><meta charset="utf-8"><title>LostTales: The Half-Golden Mongoose</title><script src="assets/gsap.min.js"></script>
<style>html,body{margin:0;background:#000}#root{position:relative;width:1080px;height:1920px;overflow:hidden}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${S.map((s,i)=>`<div id="s${i+1}" class="clip" data-composition-id="s${i+1}" data-composition-src="compositions/s${i+1}.html" data-start="${s.start}" data-duration="${s.len}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`).join('\n')}
<div id="captions" class="clip" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${TOTAL}" data-track-index="1" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:5"></div>
${audio}
</div>
<script>window.__timelines=window.__timelines||{};window.__timelines['main']=gsap.timeline({paused:true});</script>
</body></html>
`);
fs.writeFileSync('src/scenes.json',JSON.stringify({total:TOTAL,scenes:S,cues:{gold:S[8].start+cue(8,'turned'),dharma:S[7].start+cue(7,'dharma'),like:S[11].start+cue(11,'like'),sub:S[11].start+cue(11,'subscribe'),flowers:S[7].start+cue(7,'flowers'),scale:S[2].start+cue(2,'worth'),moral:S[10].start+cue(10,'costs'),bowls:[S[5].start+cue(5,'share')+.5,S[5].start+cue(5,'gave',2)+.95,S[6].start+cue(6,'gave')+.95,S[6].start+cue(6,'gave',2)+.95]}}));
console.log(TOTAL,'s |',chunks.map(c=>c.w.map(w=>w.w).join(' ')).join(' / '));
