/* v24.1 — 심해 행성 탈라사 고래 재설계
   · 헤엄: 꼬리 쪽으로 커지는 상하 물결 + 머리의 반대 끄덕임, 힘껏 젓는 구간과 미끄러지듯 나아가는 구간이 번갈아 오고 그에 맞춰 속도가 달라짐
   · 꼬리지느러미: 꼬리자루 움직임보다 한 박자 늦게 꺾이고, 양 끝은 더 늦게 따라옴(물을 미는 모양)
   · 가슴지느러미: 뿌리에서 끝으로 물결이 전달되며 천천히 젓고, 내리칠 때 앞전이 숙여짐(비틀림) · 뒤쪽 작은 지느러미는 엇박
   · 외형: 혹등고래처럼 긴 가슴지느러미(앞전 혹), 가운데가 파인 넓은 꼬리, 등지느러미, 턱선, 옆구리를 따라 흐르는 발광 줄무늬, 윤곽 발광
   몸통 굵기·길이는 그대로라 '거대 고래 통과'의 충돌 판정은 바뀌지 않는다. */
'use strict';
WH.u.uEnv={value:1};
const WH_BEND2=`uniform float uT;uniform float uAmp;uniform float uW;uniform float uPh;uniform float uEnv;
float whBend(float t){float p=uT*uW+uPh;float h=(1.-min(t,1.));return uAmp*uEnv*(t*t*sin(p-t*4.4)-.15*h*h*sin(p-.7))+uAmp*.1*sin(p*.5);}`;
function whGeo2(){const L=60,R=7.2,N=72,S=26;const P=[],C=[],G=[],T=[],F=[],TE=[],CH=[],FL=[],SD=[],I=[];
 const col=new THREE.Color(),top=new THREE.Color(0x0a1c32),mid=new THREE.Color(0x17405c),belly=new THREE.Color(0x7cc0c8),groove=new THREE.Color(0x2c5868),spot=new THREE.Color(0x3c6c8c),jaw=new THREE.Color(0x06121e);
 const push=(x,y,z,c,g,t,f,te,ch,fl,sd)=>{P.push(x,y,z);C.push(c.r,c.g,c.b);G.push(g||0);T.push(t);F.push(f||0);TE.push(te||0);CH.push(ch||0);FL.push(fl||0);SD.push(sd||0);return P.length/3-1;};
 const prof=t=>t<.3?R*(.3+.7*Math.pow(Math.sin(t/.3*PI/2),.6)):R*(.1+.9*Math.pow(1-(t-.3)/.7,1.35));
 const tOf=x=>THREE.MathUtils.clamp((L/2-x)/L,0,1.15),ss=THREE.MathUtils.smoothstep;
 /* 몸통: 등은 짙은 남색 → 옆구리 청록 → 배는 밝게, 턱 주름, 턱선, 옆구리 발광 줄 두 가닥 */
 for(let i=0;i<=N;i++){const t=i/N,x=L/2-t*L,r=prof(t);for(let j=0;j<=S;j++){const a=j/S*TAU,ca=Math.cos(a),sa=Math.sin(a);let rr=r;const bel=ss(-sa,.2,.85),flank=1-Math.abs(sa);
   const gr=Math.max(0,Math.cos(a*30))*bel*(t>.06&&t<.58?1:0);rr*=1-.05*gr;
   /* 꼬리자루는 세로로 납작하게(실제 고래처럼) */const pk=ss(t,.72,.98);const y=sa*rr*(.82+.3*pk),z=ca*rr*(1-.45*pk);
   col.copy(top).lerp(mid,ss(flank,.35,.95)*.8).lerp(belly,bel);if(gr>.6)col.lerp(groove,.55);
   const sp=(Math.sin(t*90+a*7)*Math.sin(t*37-a*11))>.74&&sa>.15;if(sp)col.lerp(spot,.7);
   const jl=t<.2&&Math.abs(sa+.2-t*.5)<.05;if(jl)col.lerp(jaw,.85);
   let g=0;const l1=sa-(.08+.1*Math.sin(t*14)),l2=sa-(-.16+.07*Math.sin(t*11+1.3));
   if(t>.1&&t<.9){if(Math.abs(l1)<.035)g=.75*(1-ss(t,.7,.9));if(Math.abs(l2)<.028&&(t*46%1)<.55)g=Math.max(g,.6);}
   push(x,y,z,col,g,t);}}
 for(let i=0;i<N;i++)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;I.push(a,b,a+1,b,b+1,a+1);}
 const addG=(geo,c1,c2,glow,o={})=>{const g=geo.index?geo.toNonIndexed():geo;const p=g.attributes.position;const a=new THREE.Color(c1),b=new THREE.Color(c2??c1);
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=o.y1!==undefined?clamp((y-o.y0)/(o.y1-o.y0),0,1):0;col.copy(a).lerp(b,k);
   I.push(push(x,y,z,col,typeof glow==='function'?glow(x,y,z):glow,tOf(x),0,o.ten?o.ten(x,y,z):0));}};
 /* 격자 지느러미: (u=뿌리→끝, v=앞전→뒷전) 점을 받아 면을 만든다 — 휘어질 때 각지지 않게 촘촘히 */
 const grid=(NU,NV,fn)=>{const id=[];for(let i=0;i<=NU;i++)for(let j=0;j<=NV;j++)id.push(fn(i/NU,j/NV));for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+NV+1;I.push(id[a],id[b],id[a+1],id[b],id[b+1],id[a+1]);}};
 /* 주둥이 마감 */
 {const s=new THREE.SphereGeometry(prof(0)*1.05,16,12);s.scale(1.35,.8,1);s.translate(L/2,0,0);addG(s,0x0d2238,0x0d2238,0);}
 /* 눈: 큰 눈 한 쌍 + 뒤로 이어지는 작은 발광 기관 */
 for(const sd of[-1,1]){const e=new THREE.SphereGeometry(.55,12,10);e.translate(L/2-4.2,.6,sd*prof(.07)*.97);addG(e,0xc8fbff,0xc8fbff,1.8);
  const e2=new THREE.SphereGeometry(.8,12,10);e2.scale(1,1,.35);e2.translate(L/2-4.2,.6,sd*prof(.07)*.93);addG(e2,0x04101c,0x04101c,0);
  for(let k=0;k<4;k++){const o=new THREE.SphereGeometry(.26-k*.03,8,6);o.translate(L/2-7-k*1.7,1.5-k*.12,sd*prof(.12+k*.028)*.97);addG(o,0x9ff8ff,0x9ff8ff,1.3);}}
 /* 가슴지느러미: 앞쪽 긴 한 쌍(혹등고래형, 앞전에 혹) + 뒤쪽 작은 한 쌍 */
 const dk=new THREE.Color(0x0c2238),lt=new THREE.Color(0x3d9cc0),edge=new THREE.Color(0x8fe8ff);
 for(const[fx,fl,fw,fy]of[[L/2-16.5,23,5.6,-2.2],[L/2-31,10.5,3.3,-1.6]])for(const sd of[-1,1]){const zr=prof(tOf(fx))*.9;
  grid(18,6,(u,v)=>{const c=fw*(1-.72*Math.pow(u,1.5))*(1+.07*Math.sin(u*PI*9)*(1-v))*(u>.96?.6:1);const d=fl*u;const xo=-fl*.3*Math.pow(u,1.6)+(.5-v)*c;
   const x=fx+xo-d*.18,y=fy-d*.16+.5*c*(.25-(v-.5)*(v-.5)),z=sd*(zr+d*.95);
   col.copy(dk).lerp(lt,Math.pow(u,1.2)*.75);if(v>.86||u>.94)col.lerp(edge,.55);const gl=u>.93?1:(v<.1&&Math.sin(u*PI*9)>.6?.5:0);
   return push(x,y,z,col,gl,tOf(fx),d,0,(.5-v)*c,0,sd);});}
 /* 꼬리지느러미: 가운데가 파인 넓은 두 갈래, 양 끝이 뒤로 젖혀짐 */
 {const xr=-L/2+2.2;for(const sd of[-1,1])grid(14,5,(u,w)=>{const c=8.6*Math.pow(1-u,.75)+1.1,le=-10.5*Math.pow(u,1.35),notch=1.9*(1-u)*(1-u);const x=xr+le-w*(c-notch*w),z=sd*15.5*u,y=.25*(1-u)*(.5-w);
   col.copy(dk).lerp(lt,.25+.5*w);if(w>.85)col.lerp(edge,.5);return push(x,y,z,col,u>.9?1.1:(w>.93?.45:0),tOf(xr),0,0,0,Math.max(0,xr-x),sd);});}
 /* 등지느러미 */
 {const t0=.66,x0=L/2-t0*L,y0=prof(t0)*.86;grid(8,4,(u,w)=>{const c=4.6*(1-.8*u),x=x0-3.4*Math.pow(u,1.3)*1.2+(.5-w)*c-1,y=y0-.4+3.6*u;col.copy(top).lerp(lt,u*.5);return push(x,y,0,col,u>.9?.9:0,tOf(x));});}
 /* 등 돌기(끝이 빛남) */
 for(let k=0;k<8;k++){const t=.17+k*.058,h=1.7-Math.abs(k-3)*.14;const c=new THREE.ConeGeometry(.5,h,6);c.translate(0,h/2,0);c.rotateZ(.55);c.translate(L/2-t*L,prof(t)*.8,0);addG(c,0x0c1d30,0x70f0ff,(x,y,z)=>y>prof(t)*.8+h*.7?1.3:0,{y0:prof(t)*.8,y1:prof(t)*.8+h});}
 /* 턱 수염 촉수 */
 for(let k=0;k<8;k++){const t=.1+k*.03,sd=k%2?1:-1,len=7+((k*7)%5)*2;const c=new THREE.CylinderGeometry(.05,.17,len,4,10);c.translate(0,-len/2,0);const y0=-prof(t)*.7,z0=sd*prof(t)*.35;c.translate(L/2-t*L,y0,z0);
  addG(c,0x2a5a70,0x8ff8ff,(x,y,z)=>y<y0-len*.85?1.6:0,{ten:(x,y,z)=>Math.max(0,y0-y),y0:y0-len,y1:y0});}
 const g=new THREE.BufferGeometry();const A=(n,a,s)=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,s));A('position',P,3);A('color',C,3);A('aGlow',G,1);A('aT',T,1);A('aFin',F,1);A('aTen',TE,1);A('aCh',CH,1);A('aFl',FL,1);A('aSd',SD,1);
 g.setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();g.boundingSphere.radius+=18;return g;}
whMat=function(ph){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.12,side:THREE.DoubleSide,emissive:0x061a2a,emissiveIntensity:.55});const uPh={value:ph};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,WH.u,{uPh});
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+WH_BEND2+'\nattribute float aGlow;attribute float aT;attribute float aFin;attribute float aTen;attribute float aCh;attribute float aFl;attribute float aSd;varying float vGlow;')
   .replace('#include <begin_vertex>',`#include <begin_vertex>
    float wp=uT*uW+uPh;
    vGlow=aGlow*(.62+.38*sin(uT*2.2-aT*17.0+uPh));
    transformed.y+=whBend(aT);
    transformed.z+=uAmp*.1*uEnv*aT*sin(wp*.5-aT*2.0);
    /* 꼬리지느러미: 꼬리자루가 올라갈 때 뒤로 젖혀지고, 양 끝은 더 늦게 */
    float fa=-.6*uEnv*cos(wp-4.4-.55-abs(position.z)*.04);
    transformed.y+=aFl*fa+aFl*aFl*.014*fa;
    /* 가슴지느러미: 뿌리→끝으로 전달되는 느린 젓기 + 비틀림 */
    float ps=wp*.5+aT*7.0,lag=aFin*.085,pw=.34+.66*uEnv;
    float th=-.1+.44*pw*sin(ps-lag)+.0007*aFin*aFin*sin(ps-lag-.5)*pw;
    transformed.y+=aFin*sin(th)+aCh*.38*pw*cos(ps-lag);
    transformed.z-=aSd*aFin*(1.0-cos(th));
    transformed.x-=aFin*.15*pw*sin(ps-lag+1.1);
    transformed.x+=aTen*aTen*.02*sin(uT*1.4+aT*9.0+uPh)-aTen*.12;transformed.z+=aTen*.05*cos(uT*1.1+aT*7.0+uPh);transformed.y+=aTen*.04*sin(uT*.9+aT*5.0);`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=vec3(.35,.95,1.0)*vGlow*1.6;
    float wfr=pow(1.0-abs(dot(normalize(normal),normalize(vViewPosition))),3.0);totalEmissiveRadiance+=vec3(.08,.42,.58)*wfr*.55;`);};
 m.customProgramCacheKey=()=>'whale105';return m;};
function whPlankton2(){const n=110,P=new Float32Array(n*3),T=new Float32Array(n),Ph=new Float32Array(n);for(let i=0;i<n;i++){const t=Math.pow(Math.random(),.7);T[i]=t;Ph[i]=Math.random()*6.28;const a=Math.random()*TAU;P[i*3]=30-t*66;P[i*3+1]=Math.sin(a)*rnd(6,12);P[i*3+2]=Math.cos(a)*rnd(7,14);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aT',new THREE.BufferAttribute(T,1));g.setAttribute('aPh',new THREE.BufferAttribute(Ph,1));
 const m=new THREE.ShaderMaterial({uniforms:Object.assign({},WH.u,{uPh:{value:0}}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:WH_BEND2+`attribute float aT;attribute float aPh;varying float vA;void main(){vec3 p=position;p.y+=whBend(aT)+sin(uT*.7+aPh)*1.2;p.z+=cos(uT*.5+aPh)*1.2;p.x-=mod(uT*(1.5+uEnv*2.5)+aPh*4.0,8.0);vA=.45+.55*sin(uT*2.0+aPh*3.0);vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(260./-mv.z)*(.6+vA*.6);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.45,1.,1.,(1.-d*2.)*vA*.8);}`});return new THREE.Points(g,m);}
function whUpgrade(){if(!WH.ok||WH.v2)return;WH.v2=true;WH.geo=whGeo2();for(const o of[WH.adult,WH.calf]){o.body.geometry=WH.geo;o.body.material=whMat(o.ph);const old=o.g.children[1];if(old){o.g.remove(old);}const pk=whPlankton2();pk.material.uniforms.uPh.value=o.ph;o.g.add(pk);o.e=1;}
 try{const tmp=new THREE.Scene();for(const o of[WH.adult,WH.calf]){const c=o.g.clone();c.visible=true;tmp.add(c);}tmp.add(new THREE.DirectionalLight());tmp.fog=scene.fog;R.compile(tmp,cam);}catch(e){}}
try{whUpgrade();}catch(e){console.warn('whale105',e);}
/* 헤엄 경로: 젓기·미끄러지기 리듬에 맞춘 속도, 진행 방향으로 기수와 기울기를 맞춤, 새끼는 어미 곁을 맴돈다 */
whStart=function(){const dir=Math.random()<.5?1:-1,near=Math.random()<.45;WH.dir=dir;WH.z=near?rnd(-85,-100):rnd(-115,-135);WH.y0=near?rnd(13,17):rnd(17,24);WH.x=-dir*175;WH.sp=rnd(9,11.5);WH.t=0;WH.on=true;WH.k0=rnd(0,TAU);
 WH.adult.g.visible=WH.calf.g.visible=true;WH.called=false;WH.env=1;};
whUpdate=function(d){if(!DP.on||!WH.ok){if(WH.on){WH.on=false;WH.adult.g.visible=WH.calf.g.visible=false;}return;}if(!WH.v2)whUpgrade();WH.u.uT.value=clock;
 /* 거대 고래가 지나갈 때는 힘껏 젓는다 */
 if(typeof ST!=='undefined'&&ST.big){WH.u.uEnv.value+=(1-WH.u.uEnv.value)*Math.min(1,d*2);}
 if(!WH.on){WH.wait-=d;if(WH.wait<=0)whStart();return;}WH.t+=d;const t=WH.t,k0=WH.k0||0;
 /* 젓기(1) ↔ 미끄러지기(.3): 약 15초 주기 */
 const s=Math.sin(t*.42+k0),tg=.3+.7*THREE.MathUtils.smoothstep(s,-.35,.55);WH.env+=(tg-WH.env)*Math.min(1,d*1.2);if(!(typeof ST!=='undefined'&&ST.big))WH.u.uEnv.value=WH.env;
 const v=WH.sp*(.72+.42*WH.env);WH.x+=WH.dir*v*d;
 const path=(tt)=>[WH.y0+Math.sin(tt*.27+k0)*3.6+Math.sin(tt*.66+k0*2)*1.1,WH.z+Math.sin(tt*.19+k0*.7)*7];
 const place=(o,dx,dy,dz,lag,ph)=>{const tt=t-lag,a=path(tt),b=path(tt+.25);const x=WH.x-WH.dir*dx,y=a[0]+dy,z=a[1]+dz,vy=(b[0]-a[0])/.25,vz=(b[1]-a[1])/.25;
  const stroke=Math.sin(clock*WH.u.uW.value+ph);
  o.g.position.set(x,y+stroke*.35*WH.env,z);o.g.rotation.set(0,0,0);o.g.rotation.order='YZX';
  o.g.rotation.y=(WH.dir>0?0:PI)-WH.dir*Math.atan2(vz,v);
  o.g.rotation.z=Math.atan2(vy,v)*.9-.045*WH.env*Math.cos(clock*WH.u.uW.value+ph-.7);   /* 꼬리를 칠 때마다 머리가 살짝 끄덕임 */
  o.g.rotation.x=clamp(-vz*.045*WH.dir,-.3,.3)+Math.sin(tt*.31)*.05;};
 place(WH.adult,0,0,0,0,0);
 /* 새끼: 어미 옆구리 위쪽에서 조금씩 앞서거니 뒤서거니 */
 place(WH.calf,30+Math.sin(t*.33)*9,-3+Math.sin(t*.5+1)*3.2,9+Math.cos(t*.37)*4.5,.6,1.7);
 if(!WH.called&&Math.abs(WH.x)<90){WH.called=true;whCall(clamp(WH.x/90,-.8,.8));}
 if(Math.abs(WH.x)>182&&WH.t>4){WH.on=false;WH.adult.g.visible=WH.calf.g.visible=false;WH.wait=rnd(9,16);}};
/* 거대 고래 통과: 다가올 때 몸을 살짝 틀며 헤엄치게 */
{const _wu=stWhaleUpdate;stWhaleUpdate=function(d){const B=ST.big;_wu.apply(this,arguments);try{if(B&&ST.big===B){B.g.rotation.x=Math.sin(B.t*.6)*.06;B.g.rotation.z=Math.sin(B.t*.5)*.05+B.side*-.06;}}catch(e){}};}
window.__armada.wh=WH;
