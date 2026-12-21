/* v24.0 — 새 스테이지 2개 · 보스 2기 · 중간 보스 2기
   [사건의 지평선] 공허의 관문이 놓인 블랙홀 가장자리. 검은 하늘에 주황빛 강착 원반이 돌고, 빨려 드는 잔해가 소용돌이친다.
     · 중력 조석: 주기적으로 기체가 블랙홀 쪽으로 끌려감(화면 가장자리 화살표로 방향 표시)
     · 중간 보스: 중력 예인함 「닻」 — 중력 사슬로 끌어당기며 고리 탄막
     · 보스: 제1함대 기함 「등불」 — 등대 빗살 광선 · 점호 사격
   [오로라 빙하] 얼음 위성의 극야. 짙은 청록 하늘, 어둡게 빛나는 얼음 평원과 빙탑, 하늘을 덮은 초록·보라 오로라 커튼, 흩날리는 눈.
     · 빙탑이 솟아오르는 구간(기존 솟아오르는 구조물 규칙 사용)
     · 중간 보스: 쇄빙함 「서리」 — 얼음 파편 부채 사격 · 얼음 창
     · 보스: 빙하 요새 「북극성」 — 얼음 창 연속 낙하 · 오로라 장막(움직이는 틈) */
'use strict';
const S101={hz:{on:false,tide:0,tideT:16,dir:1},au:{on:false}};
SECTORS.horizon={name:'사건의 지평선',desc:'공허의 관문이 놓인 블랙홀 가장자리 · 중력 조석이 기체를 끌어당긴다 · 섹터 보스: 기함 「등불」',risk:3,reward:'점수 ×1.7 · 코어 +2',spd:1.05,music:'mid',fog:0x07050a,bg:0x020103,neb:[0xff7a20,0xffb060,0x802010],pl:[0x201008,0xffb060],dens:.004,bossKey:'lantern',midKey:'anchor'};
SECTORS.aurora={name:'오로라 빙하',desc:'얼음 위성의 극야 · 빙탑 사이를 낮게 비행 · 하늘을 덮은 오로라 · 섹터 보스: 빙하 요새 「북극성」',risk:2,reward:'크레딧 ×1.5 · 코어 +1',spd:1,music:'stage',fog:0x06202e,bg:0x06202e,neb:[0x40ffb0,0x9060ff,0xffffff],pl:[0xd0f0ff,0xffffff],dens:.006,bossKey:'polaris',midKey:'frost'};
for(const k of['horizon','aurora']){LAYOUT[k]={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K[k]=[.5,.3];if(typeof SCN_HIDE!=='undefined')SCN_HIDE[k]=1;}
if(typeof DUST_C!=='undefined'){DUST_C.horizon=[1,.6,.3];DUST_C.aurora=[.7,1,.95];}
if(typeof MV_PLAN!=='undefined'){MV_PLAN.horizon=[[18,'left'],[40,'roll'],[55,'right']];MV_PLAN.aurora=[[15,'climb'],[34,'left'],[52,'dive']];}
try{CM_GRP.horizon='dark';CM_GRP.aurora='ice';CM_GL.ice=['luna',['하늘 좀 봐요, 온통 오로라예요! …아, 앞! 어두워서 빙탑이 늦게 보여요, 조심해요!','Look at that sky, it is all aurora! ...Ah, ahead! The ice spires show up late in the dark, careful!'],'surprise'];
 CM_BOSS.lantern=['제1함대 기함 「등불」입니다. 세로 광선 사이의 칸을 따라 함께 움직이세요.','The First Fleet flagship Lantern. Move along with the lanes between its vertical beams.'];
 CM_BOSS.polaris=['빙하 요새 「북극성」입니다. 얼음 창이 꽂힐 원을 벗어나고, 장막은 움직이는 틈을 따라가세요.','The glacier fortress Polaris. Leave the circles where lances land, and follow the moving gap in the veil.'];}catch(e){}
/* ================= 환경: 사건의 지평선 ================= */
(function(){const g=new THREE.Group();g.visible=false;scene.add(g);S101.hz.g=g;
 const fs=`varying vec2 vUv;uniform float uT;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=(vUv-.5)*2.;float r=length(p);
 /* 기울어진 강착 원반 */vec2 q=vec2(p.x,p.y*3.4+p.x*.35);float rd=length(q);float a=atan(q.y,q.x);
 float sw=n(vec2(a*3.+uT*.5/(rd+.2),rd*9.-uT*.3))*.6+n(vec2(a*9.-uT*.9,rd*22.))*.4;
 float disk=smoothstep(.2,.3,rd)*smoothstep(1.,.55,rd)*(.35+.9*sw);float dop=.55+.45*(-q.x/(rd+.001));/* 다가오는 쪽이 더 밝음 */
 vec3 col=mix(vec3(1.,.32,.06),vec3(1.,.86,.55),smoothstep(.75,.3,rd))*disk*dop*1.5;
 /* 광자 고리 · 렌즈에 휜 원반의 위쪽 호 */float ring=exp(-pow((r-.235)*60.,2.));col+=vec3(1.,.85,.6)*ring*1.3;float arc=exp(-pow((length(vec2(p.x,p.y*1.15-.02))-.3)*26.,2.))*smoothstep(-.05,.2,p.y);col+=vec3(1.,.55,.2)*arc*.55*(.6+.4*sw);
 /* 그림자 */float hole=smoothstep(.215,.195,r);col*=1.-hole;float halo=exp(-r*3.2)*.22;col+=vec3(1.,.5,.2)*halo*(1.-hole);
 float al=clamp(max(max(col.r,col.g),col.b)+hole,0.,1.);gl_FragColor=vec4(col,al);}`;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:fs,transparent:true,depthWrite:false,fog:false}));
 m.scale.set(760,760,1);m.position.set(120,150,-900);m.renderOrder=-5;g.add(m);S101.hz.bh=m;
 /* 빨려 드는 잔해 */const N=170,im=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.5,7),new THREE.MeshBasicMaterial({color:0xffa050,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),N);im.frustumCulled=false;g.add(im);
 S101.hz.im=im;S101.hz.P=[];for(let i=0;i<N;i++)S101.hz.P.push({a:Math.random()*TAU,r:rnd(120,520),w:rnd(.6,1.4),y:rnd(-14,14)});S101.hz.o=new THREE.Object3D();
 const st=document.createElement('style');st.textContent=`#hzT{position:fixed;top:50%;z-index:6;pointer-events:none;font:900 46px "Chakra Petch",sans-serif;color:#ffb060;text-shadow:0 0 18px #ff7a20;opacity:0;transition:opacity .3s;transform:translateY(-50%)}#hzT.on{opacity:.85;animation:hzP .5s ease-in-out infinite alternate}@keyframes hzP{to{opacity:.35}}
#hzT small{display:block;font:700 11px "Noto Sans KR",sans-serif;letter-spacing:.12em;text-align:center;color:#ffd0a0}`;document.head.appendChild(st);const t=document.createElement('div');t.id='hzT';document.body.appendChild(t);})();
function hzUpdate(d,play){const H=S101.hz;if(!H.on)return;H.bh.material.uniforms.uT.value=clock;const o=H.o,c=H.bh.position;
 for(let i=0;i<H.P.length;i++){const p=H.P[i];p.a+=d*p.w*26/Math.pow(p.r,.9);p.r-=d*(9+2600/p.r)*.35;if(p.r<95){p.r=rnd(380,540);p.a=Math.random()*TAU;}
  o.position.set(c.x+Math.cos(p.a)*p.r*1.5,c.y+Math.sin(p.a)*p.r*.42+p.y,c.z+60+Math.sin(p.a)*p.r*.5);o.rotation.set(0,-p.a+PI/2,Math.sin(p.a)*.3);const s=.5+p.r/300;o.scale.set(s,s,s*(1+260/p.r));o.updateMatrix();H.im.setMatrixAt(i,o.matrix);}H.im.instanceMatrix.needsUpdate=true;
 /* 중력 조석 */const el=$('hzT');if(!play||!run||boss&&boss.st!=='fight'||(typeof TURN!=='undefined'&&TURN)||(typeof FK!=='undefined'&&FK.on)){el.classList.remove('on');return;}
 if(H.tide>0){H.tide-=d;const k=Math.min(1,H.tide,(3.6-H.tide)*2);if(P.alive)P.x=clamp(P.x+H.dir*3.4*k*d,-BX,BX);if(Math.random()<.5)sparks.spawn(P.x-H.dir*1.2,P.y+rnd(-.6,.6),rnd(-1,1),H.dir*14,0,0,1.6,.8,.3,.25,.4,1);if(H.tide<=0)el.classList.remove('on');}
 else{H.tideT-=d;if(H.tideT<=0){H.tideT=rnd(13,18);H.tide=3.6;H.dir=1;el.style.left='';el.style.right='5vw';el.innerHTML='▶▶<small>'+tr('중력 조석')+'</small>';el.classList.add('on');try{SFX.charge&&SFX.charge(1.2,0,.06);}catch(e){}
   if(typeof cmSay==='function')cmSay('tide','sera',['중력 조석이에요! 오른쪽으로 끌려가요, 반대로 버티세요!','Gravity tide! It pulls right — hold against it!'],{pri:5,dur:2.6,ex:'alert',cat:'event',cd:40});}}}
/* ================= 환경: 오로라 빙하 ================= */
(function(){const g=new THREE.Group();g.visible=false;scene.add(g);S101.au.g=g;
 /* 얼음 평원 */const gf=`varying vec2 vUv;uniform float uT;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=vec2(vUv.x*60.,vUv.y*220.+uT);float a=n(p*.35)*.6+n(p*1.3)*.3+n(p*4.)*.1;float cr=smoothstep(.02,.0,abs(n(p*.8+7.)-.5))*.5;
 vec3 c=mix(vec3(.05,.16,.24),vec3(.22,.42,.52),a);c=mix(c,vec3(.25,.85,.9),cr*.8);c+=vec3(.05,.3,.2)*(.5+.5*sin(uT*.02+p.x*.1))*a*.5;float fogk=smoothstep(.0,.55,vUv.y);c=mix(vec3(.024,.125,.18),c,fogk);gl_FragColor=vec4(c,1.);}`;
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:gf,fog:false}));
 fl.rotation.x=-PI/2;fl.scale.set(520,900,1);fl.position.set(0,-11,-380);g.add(fl);S101.au.fl=fl;
 /* 빙탑 */const N=130,geo=new THREE.ConeGeometry(1,1,5,1);geo.translate(0,.5,0);const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:0xcfeeff,emissive:0x5aa8d0,emissiveIntensity:.35,roughness:.25,metalness:.1,flatShading:true}),N);im.frustumCulled=false;g.add(im);
 S101.au.im=im;S101.au.S=[];for(let i=0;i<N;i++){const side=Math.random()<.5?-1:1;S101.au.S.push({x:side*rnd(16,120),z:rnd(-820,30),h:rnd(8,46),w:rnd(2.5,9),t:rnd(-.25,.25)});}S101.au.o=new THREE.Object3D();
 /* 오로라 */const af=`varying vec2 vUv;uniform float uT,uS;float h(float x){return fract(sin(x*91.7)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float x=vUv.x*9.+uS;float wave=sin(x*1.3+uT*.35)*.12+sin(x*3.1-uT*.5)*.05;float y=vUv.y+wave;float rays=n(x*7.+uT*.6)*.6+n(x*19.-uT*.9)*.4;
 float band=smoothstep(.12,.3,y)*smoothstep(1.,.45,y);vec3 c=mix(vec3(.15,1.,.6),vec3(.62,.3,1.),smoothstep(.35,.95,y));float al=band*(.25+.75*rays)*smoothstep(0.,.08,vUv.x)*smoothstep(1.,.92,vUv.x)*.95;gl_FragColor=vec4(c*al,al);}`;
 S101.au.A=[];for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0},uS:{value:k*3.7}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:af,transparent:true,depthWrite:false,fog:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,side:THREE.DoubleSide}));
  m.scale.set(900,230,1);m.position.set((k-1)*220,150+k*26,-640-k*90);m.rotation.set(.25,(k-1)*-.28,0);m.renderOrder=-4;g.add(m);S101.au.A.push(m);}
 /* 눈 */const SN=260,sg=new THREE.InstancedMesh(new THREE.BoxGeometry(.07,.07,1.6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8,fog:false}),SN);sg.frustumCulled=false;g.add(sg);S101.au.sn=sg;S101.au.F=[];for(let i=0;i<SN;i++)S101.au.F.push({x:rnd(-40,40),y:rnd(-8,26),z:rnd(-160,20),v:rnd(50,110)});})();
function auUpdate(d,spd){const A=S101.au;if(!A.on)return;const f=42*(sector.spd||1)*(typeof boostMul==='number'?boostMul:1)*(boss?.35:1);A.fl.material.uniforms.uT.value+=d*f*.245;for(const m of A.A)m.material.uniforms.uT.value=clock;
 const o=A.o;for(let i=0;i<A.S.length;i++){const s=A.S[i];s.z+=f*d;if(s.z>40){s.z=rnd(-860,-760);s.x=(Math.random()<.5?-1:1)*rnd(16,120);s.h=rnd(8,46);}o.position.set(s.x,-11,s.z);o.rotation.set(0,s.z*.01,s.t);o.scale.set(s.w,s.h,s.w);o.updateMatrix();A.im.setMatrixAt(i,o.matrix);}A.im.instanceMatrix.needsUpdate=true;
 for(let i=0;i<A.F.length;i++){const p=A.F[i];p.z+=p.v*d;p.x-=6*d;p.y-=3*d;if(p.z>22){p.z=rnd(-170,-120);p.x=rnd(-40,40);p.y=rnd(-8,26);}o.position.set(p.x,p.y,p.z);o.rotation.set(.03,.06,0);o.scale.set(1,1,1);o.updateMatrix();A.sn.setMatrixAt(i,o.matrix);}A.sn.instanceMatrix.needsUpdate=true;}
{const _as=applySector;applySector=function(sc){_as.apply(this,arguments);const H=S101.hz,A=S101.au,was=H.on||A.on;H.on=sc===SECTORS.horizon;A.on=sc===SECTORS.aurora;H.g.visible=H.on;A.g.visible=A.on;$('hzT').classList.remove('on');
  if(H.on){bgG.visible=false;scenery.forEach(m=>m.visible=false);stars.visible=true;scene.fog.color.setHex(0x07050a);scene.fog.density=.0038;S101.hi=hemi.intensity;sun.color.setHex(0xffb070);sun.intensity=2.4;hemi.color.setHex(0x402040);hemi.intensity=.45;rimL.color.setHex(0xff8a30);H.tide=0;H.tideT=16;}
  else if(A.on){bgG.visible=false;stars.visible=false;scenery.forEach(m=>m.visible=false);scene.fog.color.setHex(0x06202e);scene.fog.density=.0044;if(scene.background&&scene.background.setHex)scene.background.setHex(0x06202e);S101.hi=hemi.intensity;sun.color.setHex(0xbfe8ff);sun.intensity=1.7;hemi.color.setHex(0x2a8a80);hemi.intensity=.75;rimL.color.setHex(0x50ffc0);stars.visible=true;}
  else if(was||S101.was){stars.visible=true;bgG.visible=true;sun.intensity=2.1;sun.color.setHex(0xfff2e0);hemi.color.setHex(0x9ab4ff);if(S101.hi!==undefined)hemi.intensity=S101.hi;}S101.was=H.on||A.on;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);hzUpdate(d,play);auUpdate(d,spd);};}
/* 빙하에서는 솟아오르는 구조물(빙탑) 규칙 사용 */
try{if(typeof PF!=='undefined'){const _pw=pfWave;/* PF_ON은 상수 함수라 바꿀 수 없으므로, 빙하에서는 직접 주기적으로 호출 */let t=12;const _e2=extUpdate;extUpdate=function(d,spd,play){_e2(d,spd,play);if(!play||!S101.au.on||boss||mid||bossDelay>0)return;t-=d;if(t<=0){t=rnd(11,15);try{_pw();}catch(e){}}};}}catch(e){}
/* ================= 중간 보스 ================= */
MIDS.anchor={name:'중력 예인함 「닻」',hp:300,sector:1,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x3a3038,0xff8a30);
 g.add(B(3.2,1.6,9,Mt.H,0,0,0));g.add(B(5.4,.5,3.2,Mt.D,0,.2,-2.4));g.add(mesh(GEO.cone,Mt.H,0,0,5.6,PI/2,0,0,[1.6,2.6,1.6]));
 const rot=new THREE.Group();rot.position.z=1.5;rot.add(mesh(GEO.torT,Mt.G,0,0,0,0,0,0,3.4));for(let k=0;k<4;k++){const a=k/4*TAU;rot.add(B(.3,3.2,.3,Mt.D,Math.cos(a)*1.7,Math.sin(a)*1.7,0,0,0,a-PI/2));}g.add(rot);g.userData.rot=rot;
 for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*3.4,-.4,1.2);h.add(B(1.2,1,3.4,Mt.D,0,0,0));h.add(mesh(GEO.cone,Mt.G,0,-.9,1.2,PI,0,0,[.5,1.4,.5]));const e=glow(0xff8a30,2.2,.8,true);e.position.set(0,-1.6,1.2);h.add(e);g.add(h);parts.push({kind:'gun',obj:h,r:2,hp:130});}
 const core=mesh(GEO.sph,glowM(0xffb060,3),0,0,1.5,0,0,0,1);g.add(core);const e=glow(0xff7020,3.4);e.position.set(0,0,-5);g.add(e);parts.push({kind:'core',obj:core,r:1.9,hp:1});return{g,parts};}};
MIDS.frost={name:'쇄빙함 「서리」',hp:290,sector:1,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x8fb4c8,0x9fe8ff);const ice=new THREE.MeshStandardMaterial({color:0x7fc4e0,emissive:0x0e4a6a,emissiveIntensity:.7,roughness:.2,flatShading:true});
 g.add(mesh(prismG([[6,0],[3,1.4],[-5,1.5],[-6,.4],[-6,-.8],[3,-1.2]],3.6,.15,4),Mt.H,0,0,0,0,PI/2,0));g.add(B(2.2,1.3,2.6,Mt.D,0,1.7,-1.6));
 /* 쇄빙 충각 */g.add(mesh(GEO.cone,ice,0,-.2,7.2,PI/2,0,0,[1.9,4.2,1.2]));for(const s of[-1,1]){g.add(mesh(GEO.cone,ice,s*1.8,-.4,5.2,PI/2,0,s*-.4,[.8,3,.6]));
  const h=new THREE.Group();h.position.set(s*2.6,.9,.6);h.add(B(1,.7,1.2,Mt.D,0,0,0));h.add(Cz(.14,.14,2,M.metal,0,.1,1.4,8));const c=glow(0x9fe8ff,1.6,.6,true);c.position.set(0,.1,2.5);h.add(c);g.add(h);parts.push({kind:'gun',obj:h,r:1.9,hp:120});}
 for(let k=0;k<5;k++)g.add(mesh(GEO.cone,ice,rnd(-1.4,1.4),1.6+Math.random()*.4,-3+k*1.4,0,0,rnd(-.4,.4),[.35,1+Math.random(),.35]));
 const core=mesh(GEO.oct,glowM(0x9fe8ff,3),0,.3,3.2,0,0,0,.95);g.add(core);const e=glow(0x7fd8ff,3);e.position.set(0,0,-6.4);g.add(e);parts.push({kind:'core',obj:core,r:1.8,hp:1});return{g,parts};}};
/* ================= 보스 ================= */
const LANTERN={key:'lantern',name:'제1함대 기함 「등불」',sub:'31년째 관문을 지키는 기함 · 등대 빗살 광선 · 점호 사격',hp:1750,build(){const g=new THREE.Group(),i=new THREE.Group(),parts=[];g.add(i);const Mt=bossMat(0x4a4038,0xffb050),old=hullMat(0x6a5a48,TX_CAP,{m:.6,r:.55});
 i.add(B(4.2,2.6,20,Mt.H,0,0,-1));i.add(mesh(GEO.cone,Mt.H,0,0,11.5,PI/2,PI/4,0,[3,5,1.9]));i.add(B(9,1,10,old,0,-.9,-3));i.add(B(2.4,1.6,7,Mt.D,0,2,-3));
 for(const s of[-1,1]){i.add(B(2.2,1.8,14,old,s*5.4,-.4,-3));i.add(mesh(GEO.cone,old,s*5.4,-.4,5.6,PI/2,0,0,[1.5,3.4,1.2]));i.add(B(3.4,.3,1.2,Mt.D,s*2.8,0,2));
  for(const z of[3,-4]){const h=new THREE.Group();h.position.set(s*5.4,.9,z);h.add(Cy(.9,1,.6,Mt.D,0,0,0,10));h.add(Cz(.16,.16,2.4,M.metal,.3,.3,1.5,8));h.add(Cz(.16,.16,2.4,M.metal,-.3,.3,1.5,8));const c=glow(0xffb050,1.6,.5,true);c.position.set(0,.3,2.8);h.add(c);i.add(h);parts.push({kind:'gun',obj:h,r:1.7,hp:110});}
  const e=glow(0xff9030,4.5);e.position.set(s*5.4,-.4,-10.4);i.add(e);}
 /* 등대 탑 */const tw=new THREE.Group();tw.position.set(0,3,1);tw.add(Cy(.7,1.1,3.2,Mt.D,0,1.6,0,10));tw.add(Cy(1.2,1.2,.3,Mt.H,0,3.3,0,12));const lamp=mesh(GEO.sph,glowM(0xffe2a0,4),0,4.2,0,0,0,0,1.05);tw.add(lamp);
 const beam=new THREE.Group();beam.position.y=4.2;for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(2.2,16,16,1,true),new THREE.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));c.rotation.z=s*PI/2;c.position.x=s*8;beam.add(c);}tw.add(beam);
 const lg=glow(0xffd080,9,.7,true);lg.position.y=4.2;tw.add(lg);i.add(tw);const e=glow(0xff9030,6);e.position.set(0,0,-11.6);i.add(e);
 parts.push({kind:'core',obj:lamp,r:2.4,hp:1});g.userData={i,beam,lg,cg:lg};lg.userData.base=9;return{g,parts,front:14};}};
const POLARIS={key:'polaris',name:'빙하 요새 「북극성」',sub:'얼음 속에 잠든 제1함대 보급 요새 · 얼음 창 · 오로라 장막',hp:1700,build(){const g=new THREE.Group(),i=new THREE.Group(),parts=[];g.add(i);const Mt=bossMat(0x7890a8,0x9fe8ff);
 const ice=new THREE.MeshStandardMaterial({color:0xdaf4ff,emissive:0x5ab0e0,emissiveIntensity:.45,roughness:.15,metalness:.05,flatShading:true,transparent:true,opacity:.86});
 const shell=new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),ice);shell.scale.set(7,6,6);i.add(shell);i.add(mesh(GEO.oct,Mt.H,0,0,0,0,PI/4,0,[4.4,4.4,4.4]));
 const ring=new THREE.Group();ring.add(mesh(GEO.torT,Mt.G,0,0,0,0,0,0,8.6));for(let k=0;k<8;k++){const a=k/8*TAU;ring.add(mesh(GEO.cone,ice,Math.cos(a)*8.6,Math.sin(a)*8.6,0,0,0,a-PI/2,[.7,2.6,.7]));}i.add(ring);
 for(let k=0;k<6;k++){const a=k/6*TAU+.3,h=new THREE.Group();h.position.set(Math.cos(a)*6.2,Math.sin(a)*5.2,1.5);h.rotation.z=a-PI/2;h.add(mesh(GEO.cone,ice,0,1.4,0,0,0,0,[1.1,4.6,1.1]));h.add(Cy(.9,1.1,.8,Mt.D,0,-.6,0,8));const c=glow(0x9fe8ff,2,.6,true);c.position.set(0,3.8,0);h.add(c);i.add(h);parts.push({kind:'gun',obj:h,r:1.8,hp:105});}
 const core=mesh(GEO.oct,glowM(0xe8fbff,4),0,0,5.2,0,0,0,1.5);i.add(core);const lg=glow(0x9fe8ff,11,.6,true);lg.position.z=5.2;i.add(lg);parts.push({kind:'core',obj:core,r:2.6,hp:1});g.userData={i,r1:ring,r2:shell,cg:lg};lg.userData.base=11;return{g,parts,front:7};}};
SPECIAL_BOSSES.lantern=LANTERN;POSE.lantern={s:1.9,y:1.6,yaw:0,front:-46};ENG.lantern='FIRST FLEET FLAGSHIP LANTERN';SPECIAL_BOSSES.polaris=POLARIS;POSE.polaris={s:1.9,y:2,yaw:0,front:-46};ENG.polaris='GLACIER FORTRESS POLARIS';
if(typeof STYLE!=='undefined'){STYLE.lantern={tag:'제1함대 기함',sig:[],amb:.8};STYLE.polaris={tag:'빙하 요새',sig:[],amb:.9};}if(typeof ULT_KIND!=='undefined'){ULT_KIND.lantern='cleave';ULT_KIND.polaris='annihilate';}
const s1Dk=()=>Math.min(1.3,diff())*(1+(loop||0)*.1);
Object.assign(PAT,{
 /* 등대 빗살: 세로 광선 3줄이 나란히 옆으로 쓸고 지나감 — 광선 사이 칸을 따라 함께 이동 */
 beaconComb(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.dir=P.x>0?-1:1;banner(tr('등대 빗살'),tr('세로 광선 사이의 칸을 따라 함께 움직여라'),'#ffd080');try{SFX.charge&&SFX.charge(1.5,0,.08);}catch(e){}}
  const pass=ph?2:1;if(b.k<pass&&b.ct>b.k*4.4+.2){const dir=b.dir*(b.k%2?-1:1),sp=4.6*s1Dk();for(let j=0;j<3;j++){const x0=dir>0?-17+j*8:17-j*8;beamLine(b.core.wp,x0,1,PI/2,{tele:1.5,fire:2.5,w:.42,vx:dir*sp,color:0xffd080,len:14});}b.k++;}
  return b.ct>pass*4.4+.6;},
 /* 점호: 위쪽 여덟 자리에서 차례로 조준 사격, 네 번째마다 고리 탄 */
 rollCall(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.tt=0;banner(tr('점호'),tr('차례로 날아오는 조준탄 — 멈추지 말고 계속 움직여라'),'#ffb050');}
  b.tt+=d;const N=ph?24:16;if(b.k<N&&b.ct>.8&&b.tt>.21/s1Dk()){b.tt=0;const j=b.k%8,x=-10.5+j*3,y=BYH+2.5;aimAt(V3(x,y,-2),P.x,P.y,21*s1Dk(),'e');try{muzzleFlash&&muzzleFlash(V3(x,y,-2),0xffc070,2.2);}catch(e){}
   if(b.k%4===3){const w=b.core.wp,g0=Math.random()*TAU;for(let q=0;q<14;q++){const a=g0+q/14*TAU;if(q%7===0)continue;fireEB(w.x,w.y,0,Math.cos(a)*9,Math.sin(a)*9,0,'e');}}b.k++;}
  return b.k>=N&&b.tt>1.2;},
 /* 얼음 창: 조종사 주변에 원이 차례로 찍히고 그 자리에 창이 꽂힘 */
 iceLance(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.tt=9;banner(tr('얼음 창'),tr('원이 찍힌 자리를 벗어나라 — 차례로 꽂힌다'),'#9fe8ff');}
  b.tt+=d;const N=ph?8:6;if(b.k<N&&b.tt>.42/s1Dk()){b.tt=0;const x=clamp(P.x+rnd(-1.6,1.6)+(P.vx||0)*.25,-9.5,9.5),y=clamp(P.y+rnd(-1.2,1.2),BYL+.5,BYH-.5),src=b.core.wp.clone();teleCircle(x,y,1.75,.95,()=>bigBeam(src,x,y,1.45,.42,0x9fe8ff),null,0x9fe8ff);b.k++;}
  return b.k>=N&&b.tt>1.7;},
 /* 오로라 장막: 가로로 가득 찬 탄 줄이 내려오고, 틈이 좌우로 흘러감 */
 auroraVeil(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.tt=0;b.g0=clamp(P.x,-6,6);b.ph0=Math.random()*TAU;banner(tr('오로라 장막'),tr('움직이는 틈을 따라가라'),'#7dffb0');}
  b.tt+=d;if(b.ct>.7&&b.ct<(ph?4.6:3.8)&&b.tt>.2/s1Dk()){b.tt=0;const gx=clamp(b.g0+Math.sin(b.ct*1.25+b.ph0)*5.5,-8,8);for(let x=-10.5;x<=10.6;x+=1.5){if(Math.abs(x-gx)<2.5)continue;fireEB(x,BYH+3.2,0,0,-10.5*s1Dk(),0,'e');}}
  return b.ct>(ph?5.8:5);},
 /* 중력 사슬(닻): 기체를 끌어당기며 틈이 있는 고리 탄 */
 tetherPull(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;toast(tr('중력 사슬 — 끌려가는 반대쪽으로 버텨라!'),true);}
  if(P.alive&&b.ct<3.2){const dx=b.g.position.x-P.x;P.x=clamp(P.x+Math.sign(dx||1)*3.6*d,-BX,BX);if(Math.random()<.4)sparks.spawn(P.x,P.y,0,Math.sign(dx)*10,rnd(-2,2),-6,1.6,.8,.3,.25,.4,1);}
  if(b.k<(ph?4:3)&&b.ct>.5+b.k*.85){const w=b.core.wp,g0=Math.atan2(P.y-w.y,P.x-w.x)+PI;for(let q=0;q<18;q++){const a=g0+(q/18-.5)*TAU*.86;fireEB(w.x,w.y,0,Math.cos(a)*10,Math.sin(a)*10,0,'e');}b.k++;}
  return b.ct>3.8;},
 /* 얼음 파편 부채(서리) */
 shardFan(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;}const N=ph?5:4;if(b.k<N&&b.ct>.4+b.k*.5){const w=b.core.wp,base=Math.atan2(P.y-w.y,P.x-w.x)+(b.k%2?.12:-.12);for(let q=-3;q<=3;q++){const a=base+q*.2;fireEB(w.x,w.y,w.z+2,Math.cos(a)*5.5,Math.sin(a)*5.5,24*s1Dk(),'e');}try{SFX.shot&&SFX.shot();}catch(e){}b.k++;}
  return b.ct>N*.5+1.1;}});
Object.assign(WNAME,{beaconComb:'등대 빗살',rollCall:'점호',iceLance:'얼음 창',auroraVeil:'오로라 장막',tetherPull:'중력 사슬',shardFan:'얼음 파편'});
PATLIST.lantern=['beaconComb','fan','rollCall','spokes','needles','beaconComb','sweep'];PATLIST.polaris=['iceLance','fan','auroraVeil','needles','iceLance','spokes','auroraVeil'];
PATLIST.anchor=['tetherPull','fan','needles'];PATLIST.frost=['shardFan','iceLance','fan'];
/* 등대 불빛 회전 */
{const _ub=updateBoss;updateBoss=function(d){const r=_ub.apply(this,arguments);try{if(boss&&boss.def===LANTERN&&boss.g.userData.beam)boss.g.userData.beam.rotation.y+=d*1.5;}catch(e){}return r;};}
window.__armada.s101=S101;
