precision highp float;
uniform sampler2D B,F,M;uniform int k;uniform float t,p,left;uniform vec2 Z;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){return .55*n(q)+.3*n(q*2.1+7.)+.15*n(q*4.3+3.);}
float ez(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
float fl(float a){float d=t-a;return d<0.?0.:exp(-d*9.)+.65*step(.13,d)*exp(-max(d-.13,0.)*7.);}
float rain(vec2 v,float s,float sp,float a){v.x+=v.y*a;v*=vec2(s,s*.07);v.y+=t*sp;float c=floor(v.x);v.y+=h(vec2(c,s))*17.;vec2 q=vec2(fract(v.x)-.5,fract(v.y));float r=h(vec2(c,floor(v.y)));return smoothstep(.09,.0,abs(q.x+(r-.5)*.6))*smoothstep(0.,.25,q.y)*smoothstep(.55,.25,q.y)*step(.55,r);}
vec4 T(sampler2D s,vec2 q){return texture2D(s,clamp(q/Z,vec2(.001),vec2(.999)));}
float glo(vec2 q,vec2 c,float r){float d=length(q-c)/r;return exp(-d*d*2.2);}
void main(){
 vec2 v=vec2(gl_FragCoord.x/1080.-.5,(960.-gl_FragCoord.y)/1080.);
 vec2 sh=vec2(sin(t*1.7)+.5*sin(t*3.1+1.),cos(t*1.3)+.5*sin(t*2.7))*.0022;
 vec3 c;float e;
 if(k==0){
  e=ez(p);float W=mix(438.,318.,e);vec2 C=mix(vec2(232.,393.),vec2(268.,342.),e);float f=fl(.02)*.0+fl(2.62);
  vec2 q=C+(v+sh+f*.006*vec2(sin(t*70.),cos(t*83.)))*W;float w=T(M,q).r;
  q+=w*vec2(5.5*sin(t*2.6+q.y*.022+q.x*.01)+2.2*sin(t*5.3+q.y*.05),2.5*sin(t*3.1+q.x*.03));
  c=T(B,q).rgb;float lum=dot(c,vec3(.3,.6,.1));
  // light sweep across the irises
  float gx=mix(-60.,60.,ez((t-1.6)/1.4));for(int i=0;i<2;i++){vec2 ec=i==0?vec2(180.,374.):vec2(371.,374.);float m=smoothstep(17.,11.,length((q-ec)*vec2(1.,1.15)));c+=m*vec3(.35,.45,.9)*smoothstep(9.,0.,abs(q.x-ec.x-gx*.35+(q.y-ec.y)*.5))*.7;}
  c*=.95+.05*sin(t*1.1);c+=f*(vec3(.42,.38,.62)*(.25+lum));
  c+=vec3(.75,.75,1.)*(rain(v,26.,3.4,.16)*.22+rain(v+3.,13.,2.6,.16)*.17);
 }else if(k==1){
  e=1.-pow(1.-clamp(p,0.,1.),2.2);float f=fl(.0)*.8+fl(1.95);
  vec2 o=sh+f*.004*vec2(sin(t*71.),cos(t*87.));
  vec2 q=mix(vec2(231.,500.),vec2(231.,436.),e)+(v+o)*mix(440.,416.,e),b=mix(vec2(231.,474.),vec2(231.,452.),e)+(v+o*.4)*mix(434.,428.,e);
  b+=vec2(t*3.-4.,0.)+5.*(vec2(fb(b*.018+t*.22),fb(b*.018-t*.2+9.))-.5);
  c=T(B,b).rgb;float lum=dot(c,vec3(.3,.6,.1));c+=c*f*1.5+f*vec3(.16,.13,.28);
  c+=vec3(.7,.7,1.)*rain(v,30.,3.,.22)*.13;
  float w=T(M,q).r;vec2 g=q+w*vec2(4.*sin(t*4.2+q.x*.04+q.y*.015),7.*sin(t*3.4+q.x*.045)+2.5*sin(t*7.1+q.x*.09));
  vec4 a=T(F,g);a.rgb*=1.+f*.55;c=mix(c,a.rgb/max(a.a,.001),a.a);
  float pu=.45+.35*sin(t*4.5)+1.3*exp(-pow((t-1.55)*3.2,2.));
  float G=glo(q,vec2(109.,187.),30.)+glo(q,vec2(127.,174.),30.)+glo(q,vec2(149.,172.),30.);c+=vec3(.12,.55,1.)*G*pu*.62+vec3(.1,.35,.8)*glo(q,vec2(128.,180.),95.)*pu*.35;
  c+=vec3(.8,.8,1.)*rain(v+5.,15.,2.5,.22)*.17;
 }else{
  e=ez(p*1.02);vec2 q=mix(vec2(232.,372.),vec2(572.,374.),e)+(v+sh)*mix(392.,416.,e),b=mix(vec2(262.,373.),vec2(552.,374.),e)+(v+sh*.5)*mix(398.,412.,e);
  float sk=smoothstep(215.,120.,b.y);b+=sk*(vec2(t*1.6,0.)+4.5*(vec2(fb(b*.016+t*.2),fb(b*.02-t*.17+4.))-.5));
  float m=T(M,b).g;b+=m*vec2(1.2*sin(t*6.+b.y*.2),2.4*sin(t*7.5+b.x*.16));
  c=T(B,b).rgb;
  vec2 r=b-vec2(478.,70.);float an=atan(r.x,r.y);float ry=smoothstep(.45,.85,n(vec2(an*9.+t*.12,1.))*.6+n(vec2(an*21.-t*.17,4.))*.45);c+=vec3(1.,.72,.34)*ry*smoothstep(520.,60.,length(r))*smoothstep(35.,150.,length(r))*smoothstep(1.25,.8,abs(an))*.3;
  c+=vec3(1.,.75,.4)*glo(b,vec2(478.,80.),190.)*(.16+.05*sin(t*1.4));
  float du=fb(vec2(b.x*.011-t*.32,b.y*.028+t*.05));c=mix(c,vec3(.93,.62,.34),smoothstep(.42,.85,du)*smoothstep(260.,520.,b.y)*.5);
  float w=T(M,q).r;vec2 g=q-w*vec2(4.*sin(t*4.-q.x*.04),7.*sin(t*3.5-q.x*.045)+2.5*sin(t*7.-q.x*.09));
  vec4 a=T(F,g);c=mix(c,a.rgb/max(a.a,.001),a.a);
  float pu=.5+.3*sin(t*4.5);c+=vec3(.12,.55,1.)*(glo(q,vec2(514.,342.),20.)+glo(q,vec2(524.,343.),20.)+glo(q,vec2(533.,349.),20.))*pu*.5;
  for(int i=0;i<16;i++){float s=float(i);vec2 z=vec2(fract(h(vec2(s,2.))+t*(.05+.07*h(vec2(s,5.))))-.5,(fract(h(vec2(s,9.))-t*(.05+.06*h(vec2(s,3.))))-.5)*1.78);z.x+=.02*sin(t*2.+s);c+=vec3(1.,.7,.3)*smoothstep(.006,0.,length(v-z))*(.45+.4*sin(t*5.+s*2.));}
 }
 c*=1.-.42*smoothstep(.45,1.05,length(v*vec2(1.05,.92)));
 c+=(h(gl_FragCoord.xy+floor(t*30.))-.5)*.022;
 if(k==0)c+=vec3(.95,.93,1.)*smoothstep(.1,0.,left);
 if(k==1){c+=vec3(.95,.93,1.)*exp(-t*13.);c=mix(vec3(.97,.75,.42),c,smoothstep(0.,.16,left));}
 if(k==2){c=mix(vec3(.97,.75,.42),c,smoothstep(0.,.35,t));c*=smoothstep(.03,.5,left);}
 gl_FragColor=vec4(clamp(c,0.,1.),1.);
}
