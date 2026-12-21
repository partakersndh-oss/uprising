/* v32.4 — 새 스테이지 2개 · 중간 보스 2기 · 보스 2기 · 새 공격 패턴 9종
   [잠든 별의 서고] 돌아오지 못한 조종사들의 이름이 금빛 글자로 새겨진 석판이 끝없이 떠 있는 곳. 먼 하늘에는 거대한 천구의가 천천히 돈다.
     · 석판이 항로 위로 솟아오르는 구간(솟아오르는 구조물 규칙)
     · 중간 보스: 필경사 「깃펜」 — 글줄(틈이 엇갈리는 탄 줄)
     · 보스: 침묵의 신탁 「아스트롤라베」 — 별자리 잇기(별 다섯 개를 광선이 별 모양으로 잇는다) · 예언(찍힌 자리에서 탄이 퍼진다) · 천구 회전(나선 팔)
   [달빛 수면] 거울처럼 잔잔한 밤바다. 큰 달과 그 그림자, 물 위를 떠다니는 등불 해파리.
     · 중간 보스: 월광 해파리 「루나리아」 — 촉수 비(세로 탄 줄기) · 꽃 파문(틈이 도는 고리)
     · 보스: 쌍둥이 달 「셀레네와 닉스」 — 밀물(옆에서 밀려오는 탄 벽) · 월식(따라오는 원 → 광선 → 파문) · 거울 비(좌우가 똑같이 내리는 탄) */
'use strict';
const S161={ar:{on:false},mi:{on:false},was:false};
SECTORS.archive={name:'잠든 별의 서고',desc:'이름이 새겨진 석판의 바다 · 솟아오르는 석판 · 섹터 보스: 침묵의 신탁',risk:3,reward:'경험치 ×1.5 · 코어 +2',spd:1,music:'mid',fog:0x0b0920,bg:0x05040f,neb:[0xffd070,0x7060ff,0xfff0c0],pl:[0x2a2450,0xffe0a0],dens:.0042,bossKey:'oracle',midKey:'scribe'};
SECTORS.mirror={name:'달빛 수면',desc:'거울 같은 밤바다 · 등불 해파리 · 섹터 보스: 쌍둥이 달',risk:3,reward:'크레딧 ×1.5 · 코어 +2',spd:1.05,music:'stage',fog:0x0a1634,bg:0x060c20,neb:[0x9fc8ff,0xc0a0ff,0xffffff],pl:[0xd8e4ff,0xffffff],dens:.0048,bossKey:'selene',midKey:'medusa'};
for(const k of['archive','mirror']){LAYOUT[k]={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K[k]=[.5,.3];if(typeof SCN_HIDE!=='undefined')SCN_HIDE[k]=1;}
if(typeof DUST_C!=='undefined'){DUST_C.archive=[1,.85,.5];DUST_C.mirror=[.7,.85,1];}
if(typeof MV_PLAN!=='undefined'){MV_PLAN.archive=[[16,'right'],[36,'climb'],[54,'left']];MV_PLAN.mirror=[[15,'left'],[35,'roll'],[53,'right']];}
if(typeof SAT_OK!=='undefined'){try{SAT_OK.archive=1;}catch(e){}}
try{CM_GRP.archive='arch';CM_GRP.mirror='moon';
 CM_GL.arch=['sera',['석판마다 이름이 새겨져 있어요. …전부 돌아오지 못한 조종사들이에요. 부딪히지 않게, 조용히 지나가요.','Every slab carries a name. ...All pilots who never came home. Let us pass quietly, and touch nothing.'],'worry'];
 CM_GL.moon=['luna',['와, 바다가 거울 같아요! 달이 두 개로 보여요. …잠깐, 저거 진짜 두 개 아니에요?','Wow, the sea is a mirror! I can see two moons. ...Wait, are there really two?'],'surprise'];
 CM_BOSS.oracle=['침묵의 신탁 「아스트롤라베」입니다. 별이 찍히면 곧 광선이 별 모양으로 이어집니다. 선 위가 아니라 꼭짓점 사이 바깥에 계세요.','The Silent Oracle, Astrolabe. Once stars are marked, beams join them into a star. Stay outside, between the points, never on a line.'];
 CM_BOSS.selene=['쌍둥이 달 「셀레네와 닉스」입니다. 밀물은 벽의 틈으로, 월식은 원 밖으로 피하세요. 거울 비는 좌우가 똑같이 내립니다.','The Twin Moons, Selene and Nyx. Slip through the gap in the tide, leave the circle of the eclipse. The mirror rain falls the same on both sides.'];}catch(e){}
const VS161='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const NZ161='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}';
/* ================= 환경: 잠든 별의 서고 ================= */
(function(){const g=new THREE.Group();g.visible=false;scene.add(g);const A=S161.ar;A.g=g;
 /* 석판 글자 무늬 */const cv=document.createElement('canvas');cv.width=128;cv.height=256;const c=cv.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,128,256);c.strokeStyle='#fff';c.lineCap='round';
 for(let row=0;row<15;row++){const y=18+row*15;let x=14+(row%4===0?10:0);const end=row%5===4?70:112;while(x<end){const w=4+Math.random()*9;c.lineWidth=1.6+Math.random()*1.2;c.globalAlpha=.55+Math.random()*.45;c.beginPath();c.moveTo(x,y+Math.random()*3);
   if(Math.random()<.5)c.lineTo(x+w,y+Math.random()*4-2);else{c.lineTo(x+w*.5,y-4-Math.random()*3);c.lineTo(x+w,y+2);}c.stroke();if(Math.random()<.3){c.beginPath();c.arc(x+w*.5,y-6,1.2,0,7);c.fillStyle='#fff';c.fill();}x+=w+3+Math.random()*4;}}
 c.globalAlpha=1;c.lineWidth=2;c.strokeRect(6,6,116,244);const tx=new THREE.CanvasTexture(cv);tx.anisotropy=4;
 const N=110,geo=new THREE.BoxGeometry(1,1,.16);const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:0x17142c,emissive:0xffd070,emissiveMap:tx,emissiveIntensity:1.7,roughness:.35,metalness:.7}),N);im.frustumCulled=false;g.add(im);
 A.im=im;A.S=[];for(let i=0;i<N;i++){const side=Math.random()<.5?-1:1;A.S.push({x:side*rnd(17,110),y:rnd(-34,52),z:rnd(-840,30),h:rnd(9,30),w:rnd(4,11),ry:rnd(-.9,.9),sp:rnd(-.12,.12),ph:Math.random()*TAU});}A.o=new THREE.Object3D();
 /* 천구의 */const ast=new THREE.Group();ast.position.set(-150,170,-900);const rm=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
 A.R=[];for(let k=0;k<4;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(150-k*26,1.1+(k===0?.9:0),6,90),rm(k%2?0x9a8cff:0xffd890));r.rotation.set(k*.7+.3,k*1.1,0);ast.add(r);A.R.push(r);}
 for(let k=0;k<12;k++){const a=k/12*TAU,t=new THREE.Mesh(new THREE.BoxGeometry(2.4,9,1),rm(0xffe2a0));t.position.set(Math.cos(a)*150,Math.sin(a)*150,0);t.rotation.z=a-PI/2;A.R[0].add(t);}
 const star=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:VS161,fragmentShader:`varying vec2 vUv;uniform float uT;void main(){vec2 p=(vUv-.5)*2.;float r=length(p);float a=atan(p.y,p.x);float ray=pow(abs(cos(a*4.+uT*.2)),40.)*.6+pow(abs(cos(a*2.-uT*.13)),90.);float c=exp(-r*9.)*2.2+exp(-r*3.)*.45+ray*exp(-r*3.2)*.9;vec3 col=vec3(1.,.9,.66)*c;gl_FragColor=vec4(col,clamp(c,0.,1.));}`,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));
 star.scale.set(420,420,1);ast.add(star);A.star=star;ast.renderOrder=-5;g.add(ast);A.ast=ast;
 /* 별자리 바닥 */const fl=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0}},vertexShader:VS161,fragmentShader:`varying vec2 vUv;uniform float uT;${NZ161}
void main(){vec2 p=vec2(vUv.x*26.,vUv.y*90.+uT);vec2 i=floor(p),f=fract(p)-.5;float hh=h(i);vec2 o=vec2(h(i+3.1),h(i+7.7))*.6-.3;float d=length(f-o);float st=smoothstep(.09,.0,d)*step(.55,hh)*(.6+.4*sin(uT*.6+hh*40.));
 float gl=smoothstep(.035,.0,abs(f.x-o.x))*step(.8,hh)*smoothstep(.5,.0,abs(f.y))*.35+smoothstep(.03,.0,abs(f.y-o.y))*step(.86,h(i+1.3))*.3;
 vec3 c=vec3(1.,.84,.5)*st+vec3(.55,.5,1.)*gl;float fogk=smoothstep(.0,.5,vUv.y)*smoothstep(0.,.12,vUv.x)*smoothstep(1.,.88,vUv.x);float al=(st+gl)*fogk;gl_FragColor=vec4(c*fogk,al);}`,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));
 fl.rotation.x=-PI/2;fl.scale.set(560,900,1);fl.position.set(0,-26,-380);g.add(fl);A.fl=fl;
 /* 떠다니는 쪽지 */const PN=220,pg=new THREE.InstancedMesh(new THREE.PlaneGeometry(.5,.7),new THREE.MeshBasicMaterial({color:0xffe6b0,transparent:true,opacity:.75,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),PN);pg.frustumCulled=false;g.add(pg);A.pg=pg;A.F=[];
 for(let i=0;i<PN;i++)A.F.push({x:rnd(-46,46),y:rnd(-12,26),z:rnd(-170,20),v:rnd(26,60),r:Math.random()*TAU,w:rnd(.6,2.4)});})();
function arUpdate(d){const A=S161.ar;if(!A.on)return;const f=42*(sector.spd||1)*(typeof boostMul==='number'?boostMul:1)*(boss?.35:1);A.fl.material.uniforms.uT.value+=d*f*.1;A.star.material.uniforms.uT.value=clock;
 for(let k=0;k<A.R.length;k++){const r=A.R[k];r.rotation.x+=d*(.05+k*.022);r.rotation.y+=d*(.035-k*.02);}
 const o=A.o;for(let i=0;i<A.S.length;i++){const s=A.S[i];s.z+=f*d;if(s.z>40){s.z=rnd(-860,-770);s.x=(Math.random()<.5?-1:1)*rnd(17,110);s.y=rnd(-34,52);}s.ry+=s.sp*d;o.position.set(s.x,s.y+Math.sin(clock*.5+s.ph)*1.6,s.z);o.rotation.set(0,s.ry,Math.sin(s.ph)*.08);o.scale.set(s.w,s.h,s.w*.5);o.updateMatrix();A.im.setMatrixAt(i,o.matrix);}A.im.instanceMatrix.needsUpdate=true;
 for(let i=0;i<A.F.length;i++){const p=A.F[i];p.z+=p.v*d;p.r+=p.w*d;p.y+=Math.sin(p.r)*.6*d;if(p.z>22){p.z=rnd(-175,-130);p.x=rnd(-46,46);p.y=rnd(-12,26);}o.position.set(p.x,p.y,p.z);o.rotation.set(p.r,p.r*.7,p.r*.3);o.scale.set(1,1,1);o.updateMatrix();A.pg.setMatrixAt(i,o.matrix);}A.pg.instanceMatrix.needsUpdate=true;}
/* ================= 환경: 달빛 수면 ================= */
(function(){const g=new THREE.Group();g.visible=false;scene.add(g);const M=S161.mi;M.g=g;
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0},uS:{value:0}},vertexShader:VS161,fragmentShader:`varying vec2 vUv;uniform float uT,uS;${NZ161}
void main(){vec2 p=vec2(vUv.x*70.,vUv.y*260.+uS);float w=n(p*vec2(.5,.16)+vec2(uT*.2,0.))*.55+n(p*vec2(1.6,.5)-vec2(0.,uT*.5))*.3+n(p*vec2(5.,1.6)+uT)*.15;
 vec3 deep=vec3(.008,.018,.055),sky=vec3(.05,.085,.2);vec3 c=mix(deep,sky,w*.75);float sst=step(.992,h(floor(p*vec2(1.,.35))))*(.5+.5*sin(uT*3.+p.x));c+=vec3(.7,.75,1.)*sst*.35*smoothstep(.15,.6,vUv.y);
 /* 달 그림자 길 */float x=(vUv.x-.5)*2.;float lane=exp(-pow((x-.1+(w-.5)*.07)*(4.5+vUv.y*9.),2.));float glit=smoothstep(.56,.8,n(p*vec2(3.,.5)+vec2(0.,-uT*1.6)));c+=vec3(.85,.92,1.)*lane*(.22+.95*glit)*smoothstep(.02,.4,vUv.y);
 float lane2=exp(-pow((x+.42+(w-.5)*.05)*(9.+vUv.y*14.),2.));c+=vec3(.6,.45,1.)*lane2*(.1+.5*glit)*smoothstep(.1,.5,vUv.y);
 float fogk=smoothstep(.0,.42,vUv.y);c=mix(vec3(.03,.06,.15),c,fogk);gl_FragColor=vec4(c,1.);}`,fog:false}));
 sea.rotation.x=-PI/2;sea.scale.set(700,900,1);sea.position.set(0,-9.5,-380);g.add(sea);M.sea=sea;
 const moonF=`varying vec2 vUv;uniform float uT,uK;${NZ161}
void main(){vec2 p=(vUv-.5)*2.;float r=length(p);float disc=smoothstep(.5,.485,r);float cr=n(p*5.+3.)*.5+n(p*12.)*.3+n(p*30.)*.2;float lim=sqrt(max(0.,1.-(r/.5)*(r/.5)));
 vec3 lit=mix(vec3(.72,.78,.92),vec3(1.,.99,.95),cr)*(.55+.45*lim);vec3 dark=mix(vec3(.12,.07,.24),vec3(.3,.2,.5),cr)*(.5+.5*lim);vec3 body=mix(lit,dark,uK);
 float halo=exp(-max(0.,r-.5)*6.)*(1.-disc)*.75;vec3 hc=mix(vec3(.75,.85,1.),vec3(.7,.45,1.),uK);float rim=uK*smoothstep(.44,.5,r)*disc*1.6;
 vec3 c=body*disc+hc*halo+vec3(.8,.6,1.)*rim;gl_FragColor=vec4(c,clamp(disc+halo,0.,1.));}`;
 const mk=(k,s,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{uT:{value:0},uK:{value:k}},vertexShader:VS161,fragmentShader:moonF,transparent:true,depthWrite:false,fog:false}));m.scale.set(s,s,1);m.position.set(x,y,z);m.renderOrder=-5;g.add(m);return m;};
 M.m1=mk(0,520,70,132,-900);M.m2=mk(1,250,-230,96,-880);
 /* 등불 해파리 */const N=90,jg=new THREE.SphereGeometry(1,12,8,0,TAU,0,PI*.62);const jm=new THREE.InstancedMesh(jg,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}),N);jm.frustumCulled=false;g.add(jm);M.jm=jm;
 const tg=new THREE.CylinderGeometry(.5,.08,1,6,1,true);tg.translate(0,-.5,0);const tm=new THREE.InstancedMesh(tg,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.26,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide}),N);tm.frustumCulled=false;g.add(tm);M.tm=tm;
 M.J=[];const cols=[0x7fe8ff,0xc79bff,0xff9fd6,0xbfffe0],cc=new THREE.Color();for(let i=0;i<N;i++){const side=Math.random()<.5?-1:1;const j={x:side*rnd(15,100),y:rnd(-6,34),z:rnd(-820,30),s:rnd(1.6,5.5),ph:Math.random()*TAU,v:rnd(.5,1.3)};M.J.push(j);cc.setHex(cols[i%4]);jm.setColorAt(i,cc);tm.setColorAt(i,cc);}
 jm.instanceColor.needsUpdate=true;tm.instanceColor.needsUpdate=true;M.o=new THREE.Object3D();
 /* 반딧불 */const PN=200,pg=new THREE.InstancedMesh(new THREE.SphereGeometry(.09,5,4),new THREE.MeshBasicMaterial({color:0xdfeaff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),PN);pg.frustumCulled=false;g.add(pg);M.pg=pg;M.F=[];
 for(let i=0;i<PN;i++)M.F.push({x:rnd(-44,44),y:rnd(-8,24),z:rnd(-170,20),v:rnd(30,70),ph:Math.random()*TAU});})();
function miUpdate(d){const M=S161.mi;if(!M.on)return;const f=42*(sector.spd||1)*(typeof boostMul==='number'?boostMul:1)*(boss?.35:1);const u=M.sea.material.uniforms;u.uT.value=clock;u.uS.value+=d*f*.29;
 const o=M.o;for(let i=0;i<M.J.length;i++){const j=M.J[i];j.z+=f*d;if(j.z>40){j.z=rnd(-860,-770);j.x=(Math.random()<.5?-1:1)*rnd(15,100);j.y=rnd(-6,34);}const pu=Math.sin(clock*j.v*2+j.ph),y=j.y+Math.sin(clock*j.v*.6+j.ph)*2.2;
  o.position.set(j.x,y,j.z);o.rotation.set(0,j.ph,Math.sin(clock*.4+j.ph)*.15);o.scale.set(j.s*(1+pu*.12),j.s*(.8-pu*.14),j.s*(1+pu*.12));o.updateMatrix();M.jm.setMatrixAt(i,o.matrix);
  o.scale.set(j.s*.7,j.s*(2.6+pu*.5),j.s*.7);o.updateMatrix();M.tm.setMatrixAt(i,o.matrix);}M.jm.instanceMatrix.needsUpdate=true;M.tm.instanceMatrix.needsUpdate=true;
 for(let i=0;i<M.F.length;i++){const p=M.F[i];p.z+=p.v*d;if(p.z>22){p.z=rnd(-175,-130);p.x=rnd(-44,44);p.y=rnd(-8,24);}o.position.set(p.x+Math.sin(clock+p.ph)*.6,p.y+Math.cos(clock*.8+p.ph)*.6,p.z);o.rotation.set(0,0,0);const s=.7+.6*Math.sin(clock*3+p.ph);o.scale.set(s,s,s);o.updateMatrix();M.pg.setMatrixAt(i,o.matrix);}M.pg.instanceMatrix.needsUpdate=true;}
{const _as=applySector;applySector=function(sc){const A=S161.ar,M=S161.mi,mine=sc===SECTORS.archive||sc===SECTORS.mirror;
  if(S161.was&&!mine){stars.visible=true;bgG.visible=true;sun.intensity=2.1;sun.color.setHex(0xfff2e0);hemi.color.setHex(0x9ab4ff);if(S161.hi!==undefined)hemi.intensity=S161.hi;if(S161.rim!==undefined)rimL.color.setHex(S161.rim);}
  _as.apply(this,arguments);A.on=sc===SECTORS.archive;M.on=sc===SECTORS.mirror;A.g.visible=A.on;M.g.visible=M.on;
  if(mine){if(!S161.was){S161.hi=hemi.intensity;S161.rim=rimL.color.getHex();}bgG.visible=false;scenery.forEach(m=>m.visible=false);stars.visible=true;}
  if(A.on){scene.fog.color.setHex(0x0b0920);scene.fog.density=.0036;sun.color.setHex(0xffe2b0);sun.intensity=2;hemi.color.setHex(0x4a3c90);hemi.intensity=.6;rimL.color.setHex(0xffc860);}
  else if(M.on){scene.fog.color.setHex(0x071026);scene.fog.density=.0036;if(scene.background&&scene.background.setHex)scene.background.setHex(0x060c20);sun.color.setHex(0xd8e6ff);sun.intensity=1.9;hemi.color.setHex(0x3050a0);hemi.intensity=.7;rimL.color.setHex(0xb090ff);}
  S161.was=mine;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);arUpdate(d);miUpdate(d);};}
/* 서고에서는 석판이 항로 위로 솟아오름 */
try{if(typeof pfWave==='function'){let t=13;const _e2=extUpdate;extUpdate=function(d,spd,play){_e2(d,spd,play);if(!play||!S161.ar.on||boss||mid||bossDelay>0)return;t-=d;if(t<=0){t=rnd(12,16);try{pfWave();}catch(e){}}};}}catch(e){}
/* ================= 중간 보스 ================= */
MIDS.scribe={name:'필경사 「깃펜」',hp:300,sector:1,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x2a2648,0xffd070);
 g.add(mesh(GEO.oct,Mt.H,0,0,0,0,PI/4,0,[2.2,3,2.2]));g.add(mesh(GEO.torT,Mt.G,0,0,0,PI/2,0,0,3.3));
 /* 깃펜 */g.add(mesh(GEO.cone,Mt.D,0,-.2,4.6,PI/2,0,0,[.5,4.4,.5]));const nib=glow(0xffe2a0,2.4,.9,true);nib.position.set(0,-.2,7);g.add(nib);
 const rot=new THREE.Group();for(let k=0;k<3;k++){const a=k/3*TAU;const s=B(1.5,2.6,.22,Mt.D,Math.cos(a)*4.4,Math.sin(a)*4.4,.6,0,0,a);rot.add(s);const e=glow(0xffd070,1.6,.5,true);e.position.set(Math.cos(a)*4.4,Math.sin(a)*4.4,.9);rot.add(e);}g.add(rot);g.userData.rot=rot;
 for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*3,1.3,1.4);h.add(B(1.3,2.2,.3,Mt.H,0,0,0,0,0,s*.25));const c=glow(0xffd070,1.9,.7,true);c.position.set(0,0,.5);h.add(c);g.add(h);parts.push({kind:'gun',obj:h,r:1.9,hp:125});}
 const core=mesh(GEO.sph,glowM(0xfff0c0,3.2),0,0,2.3,0,0,0,.95);g.add(core);const e=glow(0xffb040,3);e.position.set(0,0,-3.6);g.add(e);parts.push({kind:'core',obj:core,r:1.9,hp:1});return{g,parts};}};
MIDS.medusa={name:'월광 해파리 「루나리아」',hp:300,sector:1,build(){const g=new THREE.Group(),parts=[];const Mt=bossMat(0x5060a8,0xbfd0ff);
 const bellM=new THREE.MeshStandardMaterial({color:0xcfe0ff,emissive:0x6a78ff,emissiveIntensity:1.1,roughness:.2,metalness:.1,transparent:true,opacity:.78,side:THREE.DoubleSide});
 const bell=new THREE.Mesh(new THREE.SphereGeometry(1,20,12,0,TAU,0,PI*.58),bellM);bell.scale.set(4.2,3.2,4.2);bell.rotation.x=PI/2;g.add(bell);g.add(mesh(GEO.torT,Mt.G,0,0,-.4,0,0,0,4));
 const tent=new THREE.Group();for(let k=0;k<10;k++){const a=k/10*TAU;const c=new THREE.Mesh(new THREE.CylinderGeometry(.16,.04,7,6),new THREE.MeshBasicMaterial({color:k%2?0xc79bff:0x9fe0ff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));c.rotation.x=PI/2;c.position.set(Math.cos(a)*2.9,Math.sin(a)*2.9,-4);tent.add(c);}g.add(tent);g.userData.rot=tent;
 for(const s of[-1,1]){const h=new THREE.Group();h.position.set(s*2.2,-.6,1.6);h.add(mesh(GEO.sph,Mt.H,0,0,0,0,0,0,[.9,.9,1.3]));const c=glow(0xc79bff,2,.7,true);c.position.set(0,0,1);h.add(c);g.add(h);parts.push({kind:'gun',obj:h,r:1.8,hp:120});}
 const core=mesh(GEO.sph,glowM(0xf0f4ff,3.2),0,0,1.2,0,0,0,1);g.add(core);const lg=glow(0x9fb4ff,7,.5,true);lg.position.z=1.2;g.add(lg);parts.push({kind:'core',obj:core,r:1.9,hp:1});return{g,parts};}};
/* ================= 보스 ================= */
const ORACLE={key:'oracle',name:'침묵의 신탁 「아스트롤라베」',sub:'이름을 기록하는 천구의 · 별자리 잇기 · 예언 · 천구 회전',hp:1800,build(){const g=new THREE.Group(),i=new THREE.Group(),parts=[];g.add(i);const Mt=bossMat(0x2c2850,0xffd070);
 const gold=new THREE.MeshStandardMaterial({color:0xd9b060,emissive:0xffb840,emissiveIntensity:.9,roughness:.25,metalness:.9});
 const r1=new THREE.Group();r1.add(mesh(GEO.torT,gold,0,0,0,0,0,0,8.4));for(let k=0;k<12;k++){const a=k/12*TAU;r1.add(B(.5,1.5,.3,Mt.G,Math.cos(a)*8.4,Math.sin(a)*8.4,0,0,0,a));}i.add(r1);
 const r2=new THREE.Group();r2.add(mesh(GEO.torT,gold,0,0,0,0,0,0,6.3));for(let k=0;k<4;k++){const a=k/4*TAU+.4;r2.add(mesh(GEO.oct,Mt.G,Math.cos(a)*6.3,Math.sin(a)*6.3,0,0,0,0,.55));}i.add(r2);
 const r3=new THREE.Group();r3.add(mesh(GEO.torT,gold,0,0,0,0,0,0,4.3));r3.rotation.set(1.1,.5,0);i.add(r3);const r4=new THREE.Group();r4.add(mesh(GEO.torT,gold,0,0,0,0,0,0,3.1));r4.rotation.set(.4,1.2,0);i.add(r4);
 i.add(mesh(GEO.oct,Mt.H,0,0,0,0,PI/4,0,[2,2.6,2]));
 for(let k=0;k<4;k++){const a=k/4*TAU+PI/4,h=new THREE.Group();h.position.set(Math.cos(a)*10.6,Math.sin(a)*7.6,1);h.add(B(1.7,3.2,.4,Mt.D,0,0,0));h.add(B(1.2,2.6,.1,Mt.G,0,0,.26));const c=glow(0xffd070,2.2,.6,true);c.position.set(0,0,.8);h.add(c);i.add(h);parts.push({kind:'gun',obj:h,r:1.8,hp:110});}
 const core=mesh(GEO.sph,glowM(0xfff4d0,4.2),0,0,3,0,0,0,1.5);i.add(core);const lg=glow(0xffd880,12,.6,true);lg.position.z=3;i.add(lg);parts.push({kind:'core',obj:core,r:2.6,hp:1});
 g.userData={i,r1,r2,r3,r4,cg:lg};lg.userData.base=12;return{g,parts,front:7};}};
const SELENE={key:'selene',name:'쌍둥이 달 「셀레네와 닉스」',sub:'서로를 도는 빛의 달과 그림자 달 · 밀물 · 월식 · 거울 비',hp:1750,build(){const g=new THREE.Group(),i=new THREE.Group(),parts=[];g.add(i);const Mt=bossMat(0x5a6090,0xcfd8ff);
 const lit=new THREE.MeshStandardMaterial({color:0xf2f6ff,emissive:0x8fa8ff,emissiveIntensity:.8,roughness:.5,metalness:.1,flatShading:true}),dark=new THREE.MeshStandardMaterial({color:0x231640,emissive:0x7a40ff,emissiveIntensity:.9,roughness:.4,metalness:.3,flatShading:true});
 const orb=new THREE.Group();i.add(orb);orb.add(mesh(GEO.torT,Mt.G,0,0,0,0,0,0,7.4));
 const mk=(s,mat,col)=>{const h=new THREE.Group();h.position.set(s*7.4,0,0);const b=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),mat);b.scale.setScalar(2.9);h.add(b);const c=glow(col,9,.45,true);h.add(c);for(let k=0;k<3;k++)h.add(mesh(GEO.torT,Mt.G,0,0,0,k*1.05,k*.6,0,3.5+k*.12));orb.add(h);parts.push({kind:'gun',obj:h,r:3,hp:230});return h;};
 const a=mk(1,lit,0xcfe0ff),b=mk(-1,dark,0xa060ff);
 /* 가운데: 초승달 고리 + 핵 */i.add(mesh(GEO.torT,Mt.H,0,0,0,0,0,0,2.6));for(let k=0;k<6;k++){const q=k/6*TAU;i.add(mesh(GEO.cone,Mt.D,Math.cos(q)*3.3,Math.sin(q)*3.3,0,0,0,q-PI/2,[.4,1.5,.4]));}
 const core=mesh(GEO.oct,glowM(0xeef2ff,4),0,0,1.6,0,0,0,1.4);i.add(core);const lg=glow(0xb8c8ff,10,.6,true);lg.position.z=1.6;i.add(lg);parts.push({kind:'core',obj:core,r:2.5,hp:1});
 g.userData={i,orb,ma:a,mb:b,cg:lg};lg.userData.base=10;return{g,parts,front:6};}};
SPECIAL_BOSSES.oracle=ORACLE;POSE.oracle={s:1.9,y:2,yaw:0,front:-46};ENG.oracle='THE SILENT ORACLE ASTROLABE';SPECIAL_BOSSES.selene=SELENE;POSE.selene={s:1.9,y:2,yaw:0,front:-46};ENG.selene='THE TWIN MOONS SELENE AND NYX';
if(typeof STYLE!=='undefined'){STYLE.oracle={tag:'침묵의 신탁',sig:[],amb:.9};STYLE.selene={tag:'쌍둥이 달',sig:[],amb:.9};}if(typeof ULT_KIND!=='undefined'){ULT_KIND.oracle='annihilate';ULT_KIND.selene='cleave';}
const s6Dk=()=>Math.min(1.3,diff())*(1+(loop||0)*.1);
const s6Ring=(x,y,n,sp,skipA,skipW)=>{for(let q=0;q<n;q++){const a=q/n*TAU;if(skipW){let da=Math.abs(((a-skipA)%TAU+TAU+PI)%TAU-PI);if(da<skipW)continue;}fireEB(x,y,0,Math.cos(a)*sp,Math.sin(a)*sp,0,'e');}};
Object.assign(PAT,{
 /* 별자리 잇기: 별 다섯(여섯) 개가 찍히고, 한 칸씩 건너 광선이 이어져 별 모양이 된다 — 꼭짓점 사이 바깥이 안전 */
 constellation(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;const N=ph?6:5,a0=Math.random()*TAU;b.pts=[];for(let k=0;k<N;k++){const a=a0+k/N*TAU;b.pts.push([clamp(Math.cos(a)*8.6,-9.6,9.6),clamp(1.1+Math.sin(a)*4.4,BYL+.4,BYH-.3)]);}
   for(const p of b.pts)teleCircle(p[0],p[1],.75,1.1,()=>{try{flare(p[0],p[1],0,5,0xffe08a,.4);}catch(e){}},null,0xffe08a);banner(tr('별자리 잇기'),tr('별과 별이 광선으로 이어진다. 선을 피해 꼭짓점 사이로'),'#ffe08a');try{SFX.charge&&SFX.charge(1.4,0,.08);}catch(e){}}
  const N=b.pts.length,step=N===6?2:2;if(b.k<N&&b.ct>.95+b.k*.3){const p=b.pts[b.k],q=b.pts[(b.k+step)%N]||p,q2=N===6&&b.k%2?b.pts[(b.k+3)%N]:q;const t=q2,dx=t[0]-p[0],dy=t[1]-p[1],L=Math.hypot(dx,dy);
   beamLine(b.core.wp,(p[0]+t[0])/2,(p[1]+t[1])/2,Math.atan2(dy,dx),{tele:1.2,fire:.75,w:.3,color:0xffe08a,len:L*1.12});b.k++;}
  return b.ct>.95+N*.3+2.5;},
 /* 예언: 조종사가 갈 자리에 원이 찍히고, 그 자리에서 탄이 고리로 퍼진다 */
 prophecy(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.tt=9;banner(tr('예언'),tr('찍힌 자리에서 탄이 퍼진다. 멀리 벗어나라'),'#ffd070');}
  b.tt+=d;const N=ph?6:4;if(b.k<N&&b.tt>.62/s6Dk()){b.tt=0;const x=clamp(P.x+(P.vx||0)*.55+rnd(-1.2,1.2),-9.3,9.3),y=clamp(P.y+(P.vy||0)*.4+rnd(-1,1),BYL+.6,BYH-.6),sk=Math.random()*TAU;
   teleCircle(x,y,1.5,.9,()=>{try{flare(x,y,0,6,0xffd070,.35);ring(x,y,0,2.4,0xffd070,.4);}catch(e){}s6Ring(x,y,ph?12:10,7.2*s6Dk(),sk,.5);},null,0xffd070);b.k++;}
  return b.k>=N&&b.tt>1.9;},
 /* 천구 회전: 핵에서 나선 팔이 돌며 퍼진다 — 도는 방향으로 함께 돌아라 */
 orrery(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.tt=0;b.a0=Math.random()*TAU;b.dir=Math.random()<.5?-1:1;banner(tr('천구 회전'),tr('나선 팔 사이에서 도는 방향으로 함께 움직여라'),'#c8b8ff');}
  b.tt+=d;const dur=ph?4.6:3.8,arms=ph?4:3;if(b.ct>.7&&b.ct<dur&&b.tt>.11/s6Dk()){b.tt=0;const w=b.core.wp;for(let k=0;k<arms;k++){const a=b.a0+b.dir*b.ct*1.25+k/arms*TAU;fireEB(w.x,w.y,0,Math.cos(a)*8*s6Dk(),Math.sin(a)*8*s6Dk(),0,'e');}}
  return b.ct>dur+1.3;},
 /* 밀물: 옆에서 탄 벽이 밀려온다 — 벽마다 틈의 높이가 다르다 */
 tideWall(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.gy=clamp(P.y,BYL+1.8,BYH-1.8);b.sd=P.x>0?-1:1;banner(tr('밀물'),tr('옆에서 밀려오는 벽. 틈의 높이를 보고 미리 맞춰라'),'#cfd8ff');}
  const N=ph?4:3;if(b.k<N&&b.ct>.6+b.k*1.3){const side=b.sd*(b.k%2?-1:1);b.gy=clamp(b.gy+(Math.random()<.5?-1:1)*rnd(2.2,3.4),BYL+1.8,BYH-1.8);if(b.k===0)b.gy=clamp(P.y,BYL+1.8,BYH-1.8);
   try{teleLine(V3(side*-BX,b.gy,0),V3(side*BX,b.gy,0),.9,0x9fe0ff,.12);}catch(e){}
   for(let y=BYL-1;y<=BYH+1.2;y+=1.12){if(Math.abs(y-b.gy)<1.85)continue;fireEB(-side*(BX+3),y,0,side*8*s6Dk(),0,0,'e');}try{SFX.eshot&&SFX.eshot(-side*8);}catch(e){}b.k++;}
  return b.ct>.6+N*1.3+2.4;},
 /* 월식: 원이 조종사를 잠깐 따라오다 멈추고, 광선이 떨어진 자리에서 파문이 퍼진다 */
 eclipse(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.tt=9;banner(tr('월식'),tr('원이 멈추면 바로 벗어나라. 떨어진 자리에서 파문이 퍼진다'),'#b090ff');}
  b.tt+=d;const N=ph?4:3;if(b.k<N&&b.tt>1.15/s6Dk()){b.tt=0;const src=b.core.wp.clone();b.lx=P.x;b.ly=P.y;
   teleCircle(P.x,P.y,2.4,1.15,t=>{const x=t&&t.x!==undefined?t.x:b.lx,y=t&&t.y!==undefined?t.y:b.ly;bigBeam(src,x,y,2,.45,0xb8a0ff);s6Ring(x,y,ph?14:12,6.2*s6Dk(),Math.atan2(P.y-y,P.x-x),.42);},t=>{if(t.t<.6){b.lx+=(P.x-b.lx)*.12;b.ly+=(P.y-b.ly)*.12;t.x=b.lx;t.y=b.ly;}},0xb090ff);b.k++;}
  return b.k>=N&&b.tt>2.1;},
 /* 거울 비: 가운데를 기준으로 좌우가 똑같이 내리는 두 줄기가 벌어졌다 모인다 */
 mirrorRain(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.tt=0;b.p0=Math.random()*TAU;banner(tr('거울 비'),tr('좌우가 똑같이 내린다. 두 줄기가 모일 때는 바깥으로'),'#dfe8ff');}
  b.tt+=d;const dur=ph?4.8:4;if(b.ct>.7&&b.ct<dur&&b.tt>.15/s6Dk()){b.tt=0;const x=Math.sin(b.ct*1.55+b.p0)*8.6;for(const s of[-1,1])fireEB(s*x,BYH+3.2,0,0,-10.5*s6Dk(),0,'e');if(ph&&Math.abs(x)>6)fireEB(0,BYH+3.2,0,0,-9*s6Dk(),0,'e');}
  return b.ct>dur+1.2;},
 /* 글줄(깃펜): 틈이 엇갈리는 탄 줄이 한 줄씩 내려온다 */
 runeLines(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;toast(tr('글줄. 줄마다 틈이 반대쪽에 있다'),true);}
  const N=ph?5:4;if(b.k<N&&b.ct>.5+b.k*.85){const g1=(b.k%2?-1:1)*rnd(3.2,6.4),g2=-g1*.35;for(let x=-10.5;x<=10.6;x+=1.4){if(Math.abs(x-g1)<2.1||(b.k%2===0&&Math.abs(x-g2)<1.3))continue;fireEB(x,BYH+3.2,0,0,-9.6*s6Dk(),0,'e');}b.k++;}
  return b.ct>.5+N*.85+1.4;},
 /* 촉수 비(루나리아): 세로 줄기 다섯 개가 내리고, 다음에는 반 칸 옮겨 내린다 */
 tentacleRain(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;toast(tr('촉수 비. 줄기 사이 칸에 서라'),true);}
  const N=ph?4:3;if(b.k<N&&b.ct>.5+b.k*1.25){const off=b.k%2?2.25:0;for(let j=0;j<5;j++){const x=-9+j*4.5+off;if(x>10.4)continue;try{teleLine(V3(x,BYH+.5,0),V3(x,BYL-.5,0),.7,0xc79bff,.1);}catch(e){}for(let q=0;q<5;q++)fireEB(x,BYH+3.2+q*1.25,0,0,-10.5*s6Dk(),0,'e');}b.k++;}
  return b.ct>.5+N*1.25+1.5;},
 /* 꽃 파문(루나리아): 틈이 조금씩 도는 고리 */
 pulseBloom(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;b.g0=Math.atan2(P.y-b.core.wp.y,P.x-b.core.wp.x);}
  const N=ph?4:3;if(b.k<N&&b.ct>.4+b.k*.9){const w=b.core.wp;s6Ring(w.x,w.y,22,8*s6Dk(),b.g0+b.k*.5,.5);try{ring(w.x,w.y,w.z,3,0xc79bff,.4);}catch(e){}b.k++;}
  return b.ct>.4+N*.9+1.2;}});
Object.assign(WNAME,{constellation:'별자리 잇기',prophecy:'예언',orrery:'천구 회전',tideWall:'밀물',eclipse:'월식',mirrorRain:'거울 비',runeLines:'글줄',tentacleRain:'촉수 비',pulseBloom:'꽃 파문'});
PATLIST.oracle=['constellation','fan','prophecy','orrery','needles','constellation','spokes','prophecy'];PATLIST.selene=['tideWall','fan','eclipse','mirrorRain','needles','tideWall','eclipse','spokes'];
PATLIST.scribe=['runeLines','fan','needles'];PATLIST.medusa=['tentacleRain','pulseBloom','fan'];
/* 보스 움직임: 천구의 안쪽 고리 · 서로를 도는 두 달 */
{const _ub=updateBoss;updateBoss=function(d){const r=_ub.apply(this,arguments);try{if(boss){const u=boss.g.userData;if(boss.def===ORACLE&&u.r3){u.r3.rotation.x+=d*.7;u.r3.rotation.y+=d*.4;u.r4.rotation.y-=d*.9;u.r4.rotation.z+=d*.5;}
   else if(boss.def===SELENE&&u.orb){u.orb.rotation.z+=d*.32;u.ma.rotation.y+=d*.5;u.mb.rotation.y-=d*.6;}}}catch(e){}return r;};}
window.__armada.s161=S161;
