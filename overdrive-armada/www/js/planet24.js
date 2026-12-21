/* 오버드라이브 아마다 — v17.3 '행성 궤도 강하' 외계 행성 리디자인
   [주 행성 — 자전하는 외계 대양 행성 (반경 900)]
   · 절차적 셰이더: 도메인 워핑 대륙 · 청록 대양(얕은 바다 → 심해) · 보랏빛 저지대 · 녹슨 고원 · 창백한 산정 · 극관 빙하
   · 외계 생물 군락(발광 청록 지대), 해안선 포말, 근접 디테일 노이즈 + 범프 음영
   · 낮/밤 경계(터미네이터)와 황혼 산란, 밤쪽 도시·생물 발광, 대양 태양 반사광, 대기 프레넬 림
   · 구름층: 별도 셸, 사이클론 소용돌이, 지표보다 빠르게 흐름
   · 자전: 기울어진 자전축을 따라 지표와 구름이 서로 다른 속도로 회전 (궤도 비행에 맞춰 발아래로 흘러감)
   [하늘의 외계 가스 행성]
   · 띠 무늬 + 난류 + 대적점 폭풍, 고리(그림자 포함), 공전하는 위성, 눈에 보이는 속도로 자전
   [연출] 태양을 행성 지평선 쪽으로 낮춰 일출 / 황혼이 화면을 가로지름 */
'use strict';
const PL24={on:false,t:0};
const PL_NOISE=`
float h31(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat3 RM=mat3(.00,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
float fbm(vec3 p,int o){float a=.5,s=0.;for(int i=0;i<7;i++){if(i>=o)break;s+=a*vn(p);p=RM*p*2.03;a*=.5;}return s;}
float ridge(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){float n=1.-abs(vn(p)*2.-1.);s+=a*n*n;p=RM*p*2.1;a*=.5;}return s;}`;
const PL_VS=`varying vec3 vP;varying vec3 vN;varying vec3 vW;
void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
/* 주 행성 지표 */
const PL_SURF=`uniform vec3 uSun;uniform float uOct;uniform float uK;varying vec3 vP;varying vec3 vN;varying vec3 vW;${PL_NOISE}
void main(){vec3 p=normalize(vP);int O=int(uOct);
 vec3 q=p*2.1;float w=fbm(q*1.6+3.1,4);float h=fbm(q+vec3(w*1.1,w*.7,-w*.9),O);
 float det=vn(p*48.)*.6+vn(p*120.)*.4;float hh=h+(det-.5)*.07;
 const float SEA=.505;float land=smoothstep(SEA-.004,SEA+.004,hh);
 float depth=clamp((SEA-hh)/.16,0.,1.);
 vec3 ocean=mix(vec3(.03,.34,.40),vec3(.006,.045,.11),pow(depth,.55));
 ocean+=vec3(.0,.08,.07)*(vn(p*22.)-.5);
 float e=clamp((hh-SEA)/.3,0.,1.);float rg=ridge(p*7.5);
 vec3 lowc=vec3(.24,.07,.30),midc=vec3(.52,.20,.10),hic=vec3(.78,.70,.84);
 vec3 lnd=mix(lowc,midc,smoothstep(.05,.5,e+rg*.18));lnd=mix(lnd,hic,smoothstep(.55,.95,e+rg*.25));
 float bio=smoothstep(.58,.7,fbm(p*9.+7.,4))*(1.-smoothstep(.15,.45,e));lnd=mix(lnd,vec3(.06,.42,.36),bio*.85);
 lnd*=.82+det*.36;lnd*=1.-rg*.25*smoothstep(.2,.6,e);
 float coast=1.-smoothstep(0.,.012,abs(hh-SEA));
 vec3 col=mix(ocean,lnd,land);col=mix(col,vec3(.55,.95,.95),coast*.35);
 float lat=abs(p.y)+(fbm(p*6.,3)-.5)*.12;float ice=smoothstep(.8,.86,lat);col=mix(col,vec3(.80,.88,.98)*(.9+det*.2),ice);
 vec3 N=normalize(vN);vec3 V=normalize(cameraPosition-vW);vec3 L=normalize(uSun);
 float ndl=dot(N,L);float bump=(vn(p*48.+1.7)-vn(p*48.))*land*(1.-ice);
 float dif=max(ndl+bump*.35,0.);float day=smoothstep(-.06,.22,ndl);
 vec3 lit=col*(dif*1.05+.035);
 float ocm=(1.-land)*(1.-ice);vec3 H=normalize(L+V);lit+=vec3(1.,.86,.65)*pow(max(dot(N,H),0.),70.)*ocm*day*.9;
 lit+=vec3(1.,.42,.2)*exp(-abs(ndl)*10.)*.22;
 float night=1.-smoothstep(-.12,.06,ndl);
 float city=step(.7,vn(p*90.))*smoothstep(.45,.6,fbm(p*7.+11.,3))*land*(1.-ice)*(1.-bio);
 lit+=night*(vec3(1.,.62,.3)*city*1.6+vec3(.2,1.,.85)*bio*land*.18+vec3(.2,.9,1.)*coast*.25);
 float fr=pow(1.-max(dot(N,V),0.),3.2);vec3 atm=mix(vec3(.2,.7,1.),vec3(.45,.55,1.),fr);lit+=atm*fr*(day*.8+.06)*.55;
 lit=pow(lit,vec3(1.12));gl_FragColor=vec4(lit*uK,1.);}`;
/* 구름층 */
const PL_CLOUD=`uniform vec3 uSun;uniform float uT;uniform float uK;varying vec3 vP;varying vec3 vN;varying vec3 vW;${PL_NOISE}
vec3 swirl(vec3 p,vec3 c,float r,float k){float d=distance(p,c);float a=k*pow(max(0.,1.-d/r),2.);vec3 ax=normalize(c);float ca=cos(a),sa=sin(a);return p*ca+cross(ax,p)*sa+ax*dot(ax,p)*(1.-ca);}
void main(){vec3 p=normalize(vP);
 p=swirl(p,normalize(vec3(.3,.92,.25)),.35,5.5);p=swirl(p,normalize(vec3(-.5,.7,.5)),.25,-4.);
 float b=fbm(p*vec3(3.,6.,3.)+vec3(uT*.01,0.,0.),5);float c=smoothstep(.53,.66,b+(vn(p*30.)-.5)*.1);
 float streak=smoothstep(.55,.8,fbm(p*vec3(2.,14.,2.)+5.,4))*.5;c=max(c,streak*smoothstep(.3,.5,b));
 vec3 N=normalize(vN);vec3 L=normalize(uSun);float ndl=dot(N,L);float day=smoothstep(-.05,.3,ndl);
 vec3 col=mix(vec3(.03,.035,.06),vec3(1.,1.,1.)*(max(ndl,0.)*1.1+.04),day);col+=vec3(1.,.5,.3)*exp(-abs(ndl)*9.)*.3;
 vec3 V=normalize(cameraPosition-vW);float edge=max(dot(N,V),0.);
 gl_FragColor=vec4(col*uK,c*.82*smoothstep(0.,.25,edge));}`;
/* 대기 후광 (뒷면 가산) */
const PL_ATM_VS=`varying vec3 vN;varying vec3 vW;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const PL_ATM=`uniform vec3 uSun;uniform vec3 uC;uniform float uI;varying vec3 vN;varying vec3 vW;
void main(){vec3 V=normalize(cameraPosition-vW);float r=dot(normalize(vN),V);float g=pow(clamp(.62+r,0.,1.),5.);float s=.25+.75*smoothstep(-.3,.6,dot(normalize(vN),normalize(uSun)));gl_FragColor=vec4(uC*g*s*uI,1.);}`;
/* 가스 행성 */
const PL_GAS=`uniform vec3 uSun;uniform float uT;uniform float uK;varying vec3 vP;varying vec3 vN;varying vec3 vW;${PL_NOISE}
void main(){vec3 p=normalize(vP);float lat=p.y;
 float tb=fbm(p*vec3(2.,9.,2.)+vec3(uT*.02,0.,0.),5);
 float band=sin(lat*20.+tb*4.5)*.5+.5;float band2=sin(lat*47.+tb*7.)*.5+.5;
 vec3 c1=vec3(.92,.66,.48),c2=vec3(.62,.24,.42),c3=vec3(.20,.52,.58),c4=vec3(.98,.88,.76);
 vec3 col=mix(c2,c1,band);col=mix(col,c3,smoothstep(.62,.9,band2)*.55);col=mix(col,c4,smoothstep(.75,1.,band)*.35);
 vec2 sp=vec2(atan(p.z,p.x)-.6,(lat+.28)*3.2);float sd=length(sp*vec2(1.,1.9));
 float spot=1.-smoothstep(.12,.2,sd);float ring=smoothstep(.1,.2,sd)*(1.-smoothstep(.2,.3,sd));
 col=mix(col,vec3(.85,.30,.22),spot*.85);col=mix(col,vec3(.98,.9,.8),ring*.4);
 col*=.85+vn(p*40.)*.3;
 vec3 N=normalize(vN);vec3 L=normalize(uSun);float ndl=dot(N,L);vec3 V=normalize(cameraPosition-vW);
 vec3 lit=col*(max(ndl,0.)*1.05+.02)+vec3(1.,.5,.35)*exp(-abs(ndl)*8.)*.12*col;
 float fr=pow(1.-max(dot(N,V),0.),3.);lit+=vec3(1.,.7,.6)*fr*max(ndl+.3,0.)*.5;
 gl_FragColor=vec4(lit*uK,1.);}`;
const PL_RING=`uniform vec3 uSun;uniform vec3 uPc;uniform float uR;uniform float uK;varying vec3 vP;varying vec3 vN;varying vec3 vW;${PL_NOISE}
void main(){float r=length(vP.xy);float k=(r-1.35)/(2.35-1.35);if(k<0.||k>1.)discard;
 float b=vn(vec3(k*90.,0.,0.))*.6+vn(vec3(k*260.,3.,0.))*.4;float gap=smoothstep(.43,.46,k)*(1.-smoothstep(.5,.53,k));
 float a=(.35+.6*b)*(1.-gap*.9)*smoothstep(0.,.06,k)*(1.-smoothstep(.92,1.,k));
 vec3 col=mix(vec3(.75,.62,.55),vec3(.95,.9,.85),b);
 vec3 L=normalize(uSun);vec3 toP=uPc-vW;float tca=dot(toP,L);float d2=dot(toP,toP)-tca*tca;float sh=(tca>0.&&d2<uR*uR)?.18:1.;
 gl_FragColor=vec4(col*sh*uK,a*.8);}`;
/* 위성 */
const PL_MOON=`uniform vec3 uSun;uniform float uK;varying vec3 vP;varying vec3 vN;varying vec3 vW;${PL_NOISE}
void main(){vec3 p=normalize(vP);float n=fbm(p*4.,5);float cr=0.;for(int i=0;i<3;i++){float c=vn(p*(8.+float(i)*9.));cr+=smoothstep(.72,.8,c)*(1.-smoothstep(.8,.86,c))*.5;}
 vec3 col=mix(vec3(.42,.40,.46),vec3(.72,.70,.76),n)-cr*.25;vec3 N=normalize(vN);float ndl=max(dot(N,normalize(uSun)),0.);gl_FragColor=vec4(col*(ndl*1.1+.02)*uK,1.);}`;
function pl24Mat(fs,u,o={}){return new THREE.ShaderMaterial({uniforms:u,vertexShader:o.vs||PL_VS,fragmentShader:fs,transparent:!!o.tr,depthWrite:!o.tr,side:o.side||THREE.FrontSide,blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending,fog:false});}
const PL24W=new THREE.Group();PL24W.visible=false;SKY.add(PL24W);
const PL_SUN=new THREE.Vector3(-.55,.62,-.55).normalize();
const plU={uSun:{value:PL_SUN},uOct:{value:6},uK:{value:.62},uT:{value:0}};
/* 주 행성 */
const PL24M={};
{const tilt=new THREE.Group();tilt.rotation.set(0,0,.32);PL24W.add(tilt);PL24M.tilt=tilt;
 const spin=new THREE.Group();spin.rotation.x=-1.25;tilt.add(spin);PL24M.spin=spin;
 const surf=new THREE.Mesh(new THREE.SphereGeometry(900,128,90),pl24Mat(PL_SURF,{uSun:plU.uSun,uOct:plU.uOct,uK:plU.uK}));spin.add(surf);PL24M.surf=surf;
 const cspin=new THREE.Group();cspin.rotation.x=-1.25;tilt.add(cspin);PL24M.cspin=cspin;
 const cl=new THREE.Mesh(new THREE.SphereGeometry(909,96,64),pl24Mat(PL_CLOUD,{uSun:plU.uSun,uT:plU.uT,uK:plU.uK},{tr:true}));cspin.add(cl);PL24M.cloud=cl;
 const atm=new THREE.Mesh(new THREE.SphereGeometry(960,64,48),pl24Mat(PL_ATM,{uSun:plU.uSun,uC:{value:new THREE.Color(.35,.7,1.)},uI:{value:.85}},{vs:PL_ATM_VS,tr:true,add:true,side:THREE.BackSide}));PL24W.add(atm);PL24M.atm=atm;}
/* 가스 행성 + 고리 + 위성 */
const PL24G={};
{const g=new THREE.Group();PL24W.add(g);PL24G.g=g;
 const tilt=new THREE.Group();tilt.rotation.set(.38,0,-.42);g.add(tilt);PL24G.tilt=tilt;
 const R=120;const body=new THREE.Mesh(new THREE.SphereGeometry(R,96,64),pl24Mat(PL_GAS,{uSun:plU.uSun,uT:plU.uT,uK:plU.uK}));tilt.add(body);PL24G.body=body;
 const ru={uSun:plU.uSun,uPc:{value:new THREE.Vector3()},uR:{value:R},uK:plU.uK};
 const ring=new THREE.Mesh(new THREE.RingGeometry(R*1.35,R*2.35,160,1),pl24Mat(PL_RING,ru,{tr:true,side:THREE.DoubleSide,vs:`varying vec3 vP;varying vec3 vN;varying vec3 vW;void main(){vP=position/${R}.;vN=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`}));
 ring.rotation.x=-Math.PI/2;tilt.add(ring);PL24G.ring=ring;PL24G.ru=ru;
 const halo=new THREE.Mesh(new THREE.SphereGeometry(R*1.07,64,48),pl24Mat(PL_ATM,{uSun:plU.uSun,uC:{value:new THREE.Color(1.,.7,.55)},uI:{value:.5}},{vs:PL_ATM_VS,tr:true,add:true,side:THREE.BackSide}));g.add(halo);
 const moon=new THREE.Mesh(new THREE.SphereGeometry(16,48,32),pl24Mat(PL_MOON,{uSun:plU.uSun,uK:plU.uK}));g.add(moon);PL24G.moon=moon;}
PL24W.renderOrder=-5;
/* 배치 */
const PL_LAYOUT={main:[0,-1000,-430],gas:[470,190,-1500]};
function plPlace(){PL24W.position.set(0,0,0);PL24M.tilt.position.set(...PL_LAYOUT.main);PL24M.atm.position.set(...PL_LAYOUT.main);PL24G.g.position.set(...PL_LAYOUT.gas);}
plPlace();
/* 섹터 적용: 기존 단색 행성 대신 */
LAYOUT.orbit.sun=[-1150,-260,-1150];LAYOUT.orbit.andro=[-60,330,-1350];
{const _sa=skyApply;skyApply=function(key){_sa(key);const on=key==='orbit';PL24.on=on;PL24W.visible=on;if(on){orbitP.visible=false;PL_SUN.set(-.86,.45,-.24).normalize();}};}
/* 자전 · 공전 */
{const _su=skyUpdate;skyUpdate=function(d,spd,camP){_su(d,spd,camP);if(!PL24.on)return;PL24.t+=d;plU.uT.value=PL24.t;const f=Math.max(.6,(spd||42)/42);
 PL24M.spin.rotation.x+=d*.0105*f;PL24M.spin.rotation.y+=d*.0022;            /* 지표: 궤도 비행 방향 + 자전 */
 PL24M.cspin.rotation.x+=d*.0135*f;PL24M.cspin.rotation.y+=d*.004;            /* 구름: 더 빠르게 */
 PL24G.body.rotation.y+=d*.045;                                              /* 가스 행성 자전 */
 const a=PL24.t*.06;PL24G.moon.position.set(Math.cos(a)*245,Math.sin(a)*60,Math.sin(a)*245);PL24G.moon.rotation.y+=d*.1;
 PL24G.body.getWorldPosition(PL24G.ru.uPc.value);
};}
/* 성능 프리셋: 저사양은 옥타브 축소 */
setInterval(()=>{const k=typeof OPT!=='undefined'?OPT.perf:'high';plU.uOct.value=k==='low'?4:k==='mid'?5:6;},1500);
window.__armada.PL24=PL24;window.__armada.PL24M=PL24M;
