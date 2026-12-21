/* v21.3 — 심해 행성 탈라사: 외계 고래 '탈라시안 리바이어던'
   멀리 지나가던 검은 그림자를 가까이서 헤엄치는 생물로 교체.
   · 몸통: 머리→꼬리로 가늘어지는 유선형, 등은 짙은 남색 · 배는 연한 청록 + 배 주름(홈), 등 반점
   · 발광: 옆줄을 따라 이어지는 발광점, 3쌍의 눈, 등지느러미 가시 끝, 배에서 늘어진 발광 촉수
   · 지느러미: 두 쌍의 긴 가슴지느러미(반투명 막) + 넓은 꼬리지느러미
   · 애니메이션(셰이더): 꼬리 쪽으로 커지는 상하 물결 · 지느러미 날갯짓 · 촉수 흔들림 · 발광점 맥동
   · 경로: 화면 가까이(깊이 ≈80~130)를 가로지르며 방향에 맞춰 기울고, 새끼 고래가 뒤따름 · 등장할 때 고래 울음 */
'use strict';
const WH={u:{uT:{value:0},uAmp:{value:2.2},uW:{value:1.25}},list:[],t:0,wait:3};
const WH_BEND=`uniform float uT;uniform float uAmp;uniform float uW;uniform float uPh;
float whBend(float t){return uAmp*t*t*sin(uT*uW+uPh-t*5.2)+uAmp*.18*sin(uT*uW*.5+uPh);}`;
function whGeo(){const L=60,R=7.2,N=64,S=22;const P=[],C=[],G=[],T=[],F=[],TE=[],I=[];let base=0;
 const col=new THREE.Color(),top=new THREE.Color(0x0c1f36),belly=new THREE.Color(0x6fb2bc),groove=new THREE.Color(0x2c5868),spot=new THREE.Color(0x3c6c8c);
 const push=(x,y,z,c,g,t,f,te)=>{P.push(x,y,z);C.push(c.r,c.g,c.b);G.push(g);T.push(t);F.push(f);TE.push(te);};
 const prof=t=>t<.3?R*(.3+.7*Math.pow(Math.sin(t/.3*PI/2),.6)):R*(.1+.9*Math.pow(1-(t-.3)/.7,1.35));
 /* 몸통 */
 for(let i=0;i<=N;i++){const t=i/N,x=L/2-t*L,r=prof(t);for(let j=0;j<=S;j++){const a=j/S*TAU,ca=Math.cos(a),sa=Math.sin(a);let rr=r;const bel=THREE.MathUtils.smoothstep(-sa,.25,.85);
   const gr=Math.max(0,Math.cos(a*28))*bel*(t>.08&&t<.62?1:0);rr*=1-.045*gr;const y=sa*rr*.82,z=ca*rr;
   col.copy(top).lerp(belly,bel);if(gr>.6)col.lerp(groove,.5);const sp=(Math.sin(t*90+a*7)*Math.sin(t*37-a*11))>.72&&sa>.2;if(sp)col.lerp(spot,.8);
   let g=0;if(Math.abs(sa)<.12&&t>.1&&t<.8&&(t*30%1)<.24)g=.6;push(x,y,z,col,g,t,0,0);}}
 for(let i=0;i<N;i++)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;I.push(a,b,a+1,b,b+1,a+1);}base=P.length/3;
 const addG=(geo,c1,c2,glow,tFn,fFn,teFn,yMin,yMax)=>{const g=geo.index?geo.toNonIndexed():geo;const p=g.attributes.position;const o=P.length/3;const a=new THREE.Color(c1),b=new THREE.Color(c2??c1);
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=yMax!==undefined?THREE.MathUtils.clamp((y-yMin)/(yMax-yMin),0,1):0;col.copy(a).lerp(b,k);
   push(x,y,z,col,typeof glow==='function'?glow(x,y,z):glow,tFn(x,y,z),fFn?fFn(x,y,z):0,teFn?teFn(x,y,z):0);I.push(o+i);}};
 const tOf=x=>THREE.MathUtils.clamp((L/2-x)/L,0,1.1);
 /* 주둥이 마감 */
 {const s=new THREE.SphereGeometry(prof(0)*1.05,14,10);s.scale(1.25,.82,1);s.translate(L/2,0,0);addG(s,0x0f2640,0x0f2640,0,tOf);}
 /* 눈 3쌍 */
 for(const sd of[-1,1])for(let k=0;k<3;k++){const e=new THREE.SphereGeometry(.42-k*.08,10,8);e.translate(L/2-3-k*2.1,1.2-k*.3,sd*(prof(.06+k*.035)*.95));addG(e,0x9ff8ff,0x9ff8ff,1.6,tOf);}
 /* 꼬리지느러미 */
 {const sh=new THREE.Shape();sh.moveTo(0,0);sh.bezierCurveTo(-4,4,-9,11,-15,13);sh.bezierCurveTo(-11,7,-10,2,-12,0);sh.bezierCurveTo(-10,-2,-11,-7,-15,-13);sh.bezierCurveTo(-9,-11,-4,-4,0,0);
  const g=new THREE.ShapeGeometry(sh,12);g.rotateX(-PI/2);g.translate(-L/2+1,0,0);addG(g,0x0e2a44,0x3aa0c0,(x,y,z)=>Math.abs(z)>11?1.1:0,tOf);}
 /* 세로 꼬리지느러미(외계종 특징) */
 {const sh=new THREE.Shape();sh.moveTo(0,0);sh.bezierCurveTo(-3,3,-7,8,-11,10);sh.bezierCurveTo(-9,5,-9,1,-10,0);sh.lineTo(0,0);const g=new THREE.ShapeGeometry(sh,10);g.translate(-L/2+2,.2,0);addG(g,0x0e2a44,0x40b8d8,(x,y,z)=>y>8.6?1.2:0,tOf);
  const g2=new THREE.ShapeGeometry(sh,10);g2.scale(.8,-.55,1);g2.translate(-L/2+2,-.2,0);addG(g2,0x0e2a44,0x40b8d8,0,tOf);}
 /* 가슴지느러미 2쌍 (반투명 막 느낌: 끝으로 갈수록 밝게) */
 for(const[fx,fl,fw]of[[L/2-17,20,4.6],[L/2-27,13,3.2]])for(const sd of[-1,1]){const sh=new THREE.Shape();sh.moveTo(0,0);sh.bezierCurveTo(fw*.6,fl*.3,fw*.3,fl*.8,-fw*.2,fl);sh.bezierCurveTo(-fw*.8,fl*.75,-fw,fl*.3,-fw*.9,0);sh.lineTo(0,0);
  const g=new THREE.ShapeGeometry(sh,10);g.rotateX(sd*PI/2);g.rotateY(sd>0?.35:-.35);const zr=prof(tOf(fx))*.92;g.translate(fx,-1.6,sd*zr);
  addG(g,0x0c2238,0x2a7ea8,(x,y,z)=>Math.abs(Math.abs(z)-zr)>fl*.88?1.0:0,tOf,(x,y,z)=>Math.max(0,Math.abs(z)-zr),null);
  /* 지느러미 뼈대 줄 */
  for(let q=0;q<4;q++){const c=new THREE.CylinderGeometry(.07,.12,fl*.92,4);c.translate(0,fl*.46,0);c.rotateZ(-(q-1.5)*.12);c.rotateX(sd*PI/2);c.rotateY(sd>0?.35:-.35);c.translate(fx-q*fw*.22,-1.5,sd*zr);addG(c,0x2a6a8a,0x9ff0ff,0,tOf,(x,y,z)=>Math.max(0,Math.abs(z)-zr),null);}}
 /* 등 가시 */
 for(let k=0;k<11;k++){const t=.16+k*.055,h=2.6-Math.abs(k-4)*.22;const c=new THREE.ConeGeometry(.42,h,5);c.translate(0,h/2,0);c.rotateZ(.5);c.translate(L/2-t*L,prof(t)*.8,0);addG(c,0x0c1d30,0x70f0ff,(x,y,z)=>y>prof(t)*.8+h*.75?1.4:0,tOf,null,null,prof(t)*.8,prof(t)*.8+h);}
 /* 배 촉수 */
 for(let k=0;k<10;k++){const t=.2+k*.035,sd=k%2?1:-1,len=10+((k*7)%5)*2.2;const c=new THREE.CylinderGeometry(.05,.16,len,4,8);c.translate(0,-len/2,0);const y0=-prof(t)*.7,z0=sd*prof(t)*.35;c.translate(L/2-t*L,y0,z0);
  addG(c,0x2a5a70,0x8ff8ff,(x,y,z)=>y<y0-len*.85?1.6:0,tOf,null,(x,y,z)=>Math.max(0,y0-y),y0-len,y0);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
 g.setAttribute('aGlow',new THREE.Float32BufferAttribute(G,1));g.setAttribute('aT',new THREE.Float32BufferAttribute(T,1));g.setAttribute('aFin',new THREE.Float32BufferAttribute(F,1));g.setAttribute('aTen',new THREE.Float32BufferAttribute(TE,1));
 g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();g.boundingSphere.radius+=14;return g;}
function whMat(ph){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.1,side:THREE.DoubleSide,emissive:0x061a2a,emissiveIntensity:.5});const uPh={value:ph};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,WH.u,{uPh});
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+WH_BEND+'\nattribute float aGlow;attribute float aT;attribute float aFin;attribute float aTen;varying float vGlow;')
   .replace('#include <begin_vertex>',`#include <begin_vertex>
    vGlow=aGlow*(.75+.25*sin(uT*3.0+aT*40.0));
    transformed.y+=whBend(aT);
    float fl=sin(uT*uW*1.3+uPh+.6);transformed.y+=aFin*fl*.55;transformed.x-=aFin*aFin*.006*(1.0+fl);
    transformed.x+=aTen*aTen*.018*sin(uT*1.4+aT*9.0+uPh);transformed.z+=aTen*.05*cos(uT*1.1+aT*7.0+uPh);transformed.y+=aTen*.04*sin(uT*.9+aT*5.0);`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(.35,.95,1.0)*vGlow*1.6;');};
 m.customProgramCacheKey=()=>'whale81';return m;}
/* 몸 주변 발광 입자(헤엄칠 때 흩날리는 플랑크톤) */
function whPlankton(){const n=90,P=new Float32Array(n*3),T=new Float32Array(n),Ph=new Float32Array(n);for(let i=0;i<n;i++){const t=Math.random();T[i]=t;Ph[i]=Math.random()*6.28;const a=Math.random()*TAU;P[i*3]=30-t*60;P[i*3+1]=Math.sin(a)*rnd(7,12);P[i*3+2]=Math.cos(a)*rnd(8,13);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aT',new THREE.BufferAttribute(T,1));g.setAttribute('aPh',new THREE.BufferAttribute(Ph,1));
 const m=new THREE.ShaderMaterial({uniforms:Object.assign({},WH.u,{uPh:{value:0}}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:WH_BEND+`attribute float aT;attribute float aPh;varying float vA;void main(){vec3 p=position;p.y+=whBend(aT)+sin(uT*.7+aPh)*1.2;p.z+=cos(uT*.5+aPh)*1.2;vA=.45+.55*sin(uT*2.0+aPh*3.0);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(260./-mv.z)*(.6+vA*.6);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.45,1.,1.,(1.-d*2.)*vA*.8);}`});return new THREE.Points(g,m);}
function whMake(scale,ph){const g=new THREE.Group();const body=new THREE.Mesh(WH.geo,whMat(ph));g.add(body);const pk=whPlankton();pk.material.uniforms.uPh.value=ph;g.add(pk);g.scale.setScalar(scale);g.visible=false;DP.g.add(g);return{g,body,ph,scale};}
function whInit(){if(typeof DP==='undefined'||WH.ok)return;WH.ok=true;WH.geo=whGeo();if(DP.whale){DP.g.remove(DP.whale);DP.whale=new THREE.Group();}
 WH.adult=whMake(1,0);WH.calf=whMake(.36,1.7);
 /* 셰이더 미리 컴파일 — 첫 등장 순간 끊김 방지 */
 try{const tmp=new THREE.Scene();for(const o of[WH.adult,WH.calf]){const c=o.g.clone();c.visible=true;tmp.add(c);}tmp.add(new THREE.DirectionalLight());tmp.fog=scene.fog;R.compile(tmp,cam);}catch(e){}}
/* 경로: 화면을 가로질러 헤엄 */
function whStart(){const dir=Math.random()<.5?1:-1,near=Math.random()<.45;WH.dir=dir;WH.z=near?rnd(-85,-100):rnd(-115,-135);WH.y0=near?rnd(13,17):rnd(17,24);WH.x=-dir*170;WH.sp=rnd(10,13);WH.t=0;WH.on=true;
 WH.adult.g.visible=WH.calf.g.visible=true;WH.called=false;}
function whCall(pan){if(!AU.ctx||AU.muted)return;const t=AU.ctx.currentTime,f=150+Math.random()*60;vo('sine',f,f*1.7,1.6,.045,{at:t,atk:.6,rev:1,pan,must:true});vo('sine',f*1.7,f*.85,2.2,.035,{at:t+1.4,atk:.3,rev:1,pan,must:true});vo('triangle',f*.5,f*.45,2.6,.02,{at:t+.2,atk:.8,lp:400,rev:1,pan,must:true});}
function whUpdate(d){if(!DP.on||!WH.ok){if(WH.on){WH.on=false;WH.adult.g.visible=WH.calf.g.visible=false;}return;}WH.u.uT.value=clock;
 if(!WH.on){WH.wait-=d;if(WH.wait<=0)whStart();return;}WH.t+=d;WH.x+=WH.dir*WH.sp*d;
 const place=(o,dx,dy,dz,lag)=>{const x=WH.x-WH.dir*dx,t=WH.t-lag;const y=WH.y0+dy+Math.sin(t*.35)*3.2,z=WH.z+dz+Math.sin(t*.22)*6;const vy=Math.cos(t*.35)*3.2*.35,vz=Math.cos(t*.22)*6*.22;
  o.g.position.set(x,y,z);o.g.rotation.set(0,0,0);o.g.rotation.y=WH.dir>0?0:PI;o.g.rotation.y+=-WH.dir*Math.atan2(vz,WH.sp);o.g.rotation.z=Math.atan2(vy,WH.sp)*(WH.dir>0?1:1);o.g.rotation.x=Math.sin(t*.4)*.12;};
 place(WH.adult,0,0,0,0);place(WH.calf,38,-5,10,.8);
 if(!WH.called&&Math.abs(WH.x)<90){WH.called=true;whCall(clamp(WH.x/90,-.8,.8));}
 if(Math.abs(WH.x)>175&&WH.t>4){WH.on=false;WH.adult.g.visible=WH.calf.g.visible=false;WH.wait=rnd(9,16);}}
whInit();
{const _as=applySector;applySector=function(sc){_as.apply(this,arguments);if(sc===SECTORS.deep){whInit();WH.wait=rnd(2,4);WH.on=false;}else if(WH.ok){WH.on=false;WH.adult.g.visible=WH.calf.g.visible=false;}};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{whUpdate(d);}catch(e){}};}
window.__armada.wh=WH;
