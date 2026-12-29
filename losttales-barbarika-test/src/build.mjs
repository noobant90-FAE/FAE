import fs from 'fs';
const L=JSON.parse(fs.readFileSync('src/script.json')),T=JSON.parse(fs.readFileSync('src/timings.json')),TAIL=[.55,1.05,1.9],LEAD=.35,f=v=>+v.toFixed(3);
let acc=0;const S=L.map((l,i)=>{const len=Math.round((LEAD+T[i].dur+TAIL[i])*30)/30,o={start:f(acc),len:f(len),words:l.split(' ').map((w,j)=>({w:w.replace(/[.,]$/,''),s:f(acc+LEAD+T[i].words[j].s),e:f(acc+LEAD+T[i].words[j].e)}))};acc+=len;return o});const TOTAL=f(acc);
const cut={0:[2,5,9],1:[3,5],2:[4,7]};const C=[];
S.forEach((s,i)=>{let a=0;cut[i].forEach((b,k)=>{let w=s.words.slice(a,b);C.push({w,a:f(w[0].s-(k?0:.08)),b:f(s.words[b]?.s??w.at(-1).e+.35)});a=b})});
const FR=fs.readFileSync('src/film.frag','utf8');
fs.writeFileSync('compositions/film.html',`<template>
<style>@font-face{font-family:'Yatra One';src:url('assets/fonts/YatraOne-Regular.ttf')}#root{position:absolute;inset:0;background:#120a1e}#film-gl{position:absolute;inset:0;width:1080px;height:1920px}.tex{position:absolute;width:4px;height:4px;left:0;top:0;opacity:.01}
#film-title{position:absolute;left:60px;width:960px;top:236px;margin:0;text-align:center;font:400 124px/1.08 'Yatra One';color:#FFE9B0;-webkit-text-stroke:20px #1c0f33;paint-order:stroke fill}</style>
<div id="root" data-composition-id="film" data-width="1080" data-height="1920">
${['s1-bg.jpg','s1-m.png','s2-bg.jpg','s2-fg.webp','s2-m.png','s3-bg.jpg','s3-fg.webp','s3-m.png'].map((x,i)=>`<img class="tex" id="tx${i}" src="assets/${x}" alt="" data-layout-ignore>`).join('')}
<canvas id="film-gl" width="1080" height="1920" data-layout-ignore></canvas>
<h1 id="film-title">One man.<br>Three arrows.</h1>
</div>
<script>
const SH=${JSON.stringify(S.map(s=>[s.start,s.len]))},FRAG=${JSON.stringify(FR)};
const cv=document.querySelector('#film-gl'),gl=cv.getContext('webgl',{preserveDrawingBuffer:true,antialias:false,premultipliedAlpha:false});
const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,mk(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),TX=[];const st={t:0};
const load=i=>{const im=document.querySelector('#tx'+i);if(TX[i]||!im.complete||!im.naturalWidth)return !!TX[i];const x=TX[i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const [p,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,p,v);return true};
const SETS=[[0,0,1],[2,3,4],[5,6,7]],SZ=[[464,907],[462,907],[937,750]];
function draw(){let k=2;while(k&&st.t<SH[k][0]-1e-4)k--;const u=st.t-SH[k][0],p=Math.min(1,u/SH[k][1]);if(!SETS[k].map(load).every(Boolean))return;
SETS[k].forEach((i,n)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,TX[i])});gl.uniform1i(U('B'),0);gl.uniform1i(U('F'),1);gl.uniform1i(U('M'),2);gl.uniform1i(U('k'),k);gl.uniform1f(U('t'),u);gl.uniform1f(U('p'),p);gl.uniform1f(U('left'),SH[k][1]-u);gl.uniform2f(U('Z'),SZ[k][0],SZ[k][1]);gl.drawArrays(gl.TRIANGLES,0,3)}
document.querySelectorAll('.tex').forEach(i=>i.addEventListener('load',draw));
const tl=gsap.timeline({paused:true});tl.to(st,{t:${TOTAL},duration:${TOTAL},ease:'none',onUpdate:draw},0);
tl.to('#film-title',{scale:1.05,duration:${f(S[0].len)},ease:'none'},0).to('#film-title',{opacity:0,duration:.12},${f(S[0].len-.14)});draw();
window.__timelines=window.__timelines||{};window.__timelines['film']=tl;</script>
</template>
`);
fs.writeFileSync('compositions/captions.html',`<template>
<style>@font-face{font-family:'Poppins Bold';src:url('assets/fonts/Poppins-Bold.ttf')}#root{position:absolute;inset:0}.cap{position:absolute;left:0;width:1080px;top:1440px;display:flex;justify-content:center}.cap div{background:rgba(0,0,0,.55);border-radius:30px;padding:14px 34px;font:700 58px/1.2 'Poppins Bold';color:#fff;white-space:nowrap}</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
${C.map((c,i)=>`<div id="cap${i}" class="clip cap" data-start="${c.a}" data-duration="${f(c.b-c.a)}" data-track-index="0"><div>${c.w.map((w,j)=>`<span id="cap${i}-${j}">${w.w}</span>`).join(' ')}</div></div>`).join('\n')}
</div><script>const tl=gsap.timeline({paused:true});${C.flatMap((c,i)=>c.w.map((w,j)=>`tl.set('#cap${i}-${j}',{color:'#FFB838'},${w.s});`+(c.w[j+1]?`tl.set('#cap${i}-${j}',{color:'#ffffff'},${c.w[j+1].s});`:''))).join('')}window.__timelines=window.__timelines||{};window.__timelines['captions']=tl;</script>
</template>
`);
fs.writeFileSync('index.html',`<!doctype html>
<html><head><meta charset="utf-8"><title>LostTales: Barbarika style test</title><script src="assets/gsap.min.js"></script><style>html,body{margin:0;background:#000}#root{position:relative;width:1080px;height:1920px;overflow:hidden}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${['film','captions'].map((n,i)=>`<div id="${n}" class="clip" data-composition-id="${n}" data-composition-src="compositions/${n}.html" data-start="0" data-duration="${TOTAL}" data-track-index="${i}" data-track-kind="${i?'captions':'graphics'}" data-width="1080" data-height="1920" style="z-index:${i+1}"></div>`).join('\n')}
<audio id="mix" src="assets/mix.wav" data-start="0" data-duration="${TOTAL}" data-track-index="2" data-volume="1"></audio>
</div><script>window.__timelines=window.__timelines||{};window.__timelines['main']=gsap.timeline({paused:true});</script></body></html>
`);
fs.writeFileSync('src/scenes.json',JSON.stringify({total:TOTAL,scenes:S}));console.log(TOTAL,S.map(s=>[s.start,s.len]),C.map(c=>c.w.map(w=>w.w).join(' ')).join(' / '));
