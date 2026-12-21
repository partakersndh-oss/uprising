/* v20.8 — 신규 스테이지 ① 네온 메갈로폴리스 (neon) + 보스 '관제 AI 판옵티콘'
   · 밤의 초거대 도시 마천루 협곡을 저공 비행: 네온 창문·홀로그램 광고판·옥상 경광등·탐조등·하늘을 메운 비행 차량 행렬
   · 위험: 공중 다리(높이를 맞춰 피함) · 차량 차선(노란 예고선 뒤 비행차가 가로질러 질주)
   · 보스 판옵티콘: 거대한 눈동자 AI 코어와 자이로 고리
     스캔 레이저(틈으로 피함) · 데이터 폭우(빈 기둥으로) · 드론 방출 · (2단계) 홀로그램 분신 · 이중 스캔 */
'use strict';
SECTORS.neon={name:'네온 메갈로폴리스',desc:'끝없는 마천루 협곡의 밤 · 공중 다리와 비행 차량 차선을 피하라 · 섹터 보스: 판옵티콘',risk:2,reward:'크레딧 ×1.4 · 코어 +1',spd:1.15,music:'stage',fog:0x14061c,bg:0x05020a,neb:[0xff3ad0,0x30e0ff,0xffd040],pl:[0x40305a,0xffc0f0],dens:.0032,bossKey:'panopticon',midKey:'driller'};
LAYOUT.neon={meteor:0,comet:0};if(typeof SECT_K!=='undefined')SECT_K.neon=[.6,.35];if(typeof DUST_C!=='undefined')DUST_C.neon=[1,.5,.9];if(typeof SCN_HIDE!=='undefined')SCN_HIDE.neon=1;
if(typeof MV_PLAN!=='undefined')MV_PLAN.neon=[[15,'left'],[35,'right'],[52,'climb']];
{const _mp=makePlan;makePlan=function(sc){if(sc===SECTORS.neon)return[{t:4,ev:'traffic'},{t:8,ev:'gate'},{t:12,ev:'bridge'},{t:15,ev:'turn_left'},{t:19,ev:'zigzag'},{t:24,ev:'traffic'},{t:28,ev:'mid'},{t:33,ev:'bridge'},{t:35,ev:'turn_right'},{t:39,ev:'traffic'},{t:43,ev:'gate'},{t:46,ev:'fork'},{t:57,ev:'bridge'},{t:60,ev:'traffic'},{t:67,ev:'boss'}];return _mp(sc);};}
const NE={on:false,wasOn:false,g:new THREE.Group(),towers:[],signs:[],lights:[],bridges:[],cars:[],seen:{},spd:0};
NE.g.visible=false;scene.add(NE.g);
/* ---------- 텍스처 ---------- */
function neWinTex(hue){const c=document.createElement('canvas');c.width=128;c.height=256;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,128,256);
 for(let y=4;y<256;y+=8)for(let x=4;x<128;x+=8){if(Math.random()<.42){const k=Math.random();g.fillStyle=k<.6?`hsl(${hue},90%,${55+Math.random()*25}%)`:k<.85?'#ffe6b0':'#9fe8ff';g.globalAlpha=.35+Math.random()*.65;g.fillRect(x,y,5,4);}}
 g.globalAlpha=1;for(let k=0;k<3;k++){g.fillStyle=`hsl(${hue+40*k},100%,60%)`;g.fillRect(0,Math.random()*256,128,2);}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;}
function neSignTex(txt,col){const c=document.createElement('canvas');c.width=512;c.height=160;const g=c.getContext('2d');g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,512,160);g.strokeStyle=col;g.lineWidth=6;g.strokeRect(8,8,496,144);
 g.shadowColor=col;g.shadowBlur=24;g.fillStyle=col;g.font='900 84px "Chakra Petch",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,84);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
const NEM={tower:[300,190,50,330].map(h=>new THREE.MeshStandardMaterial({color:0x0c0e16,emissive:0xffffff,emissiveMap:neWinTex(h),emissiveIntensity:1.25,roughness:.55,metalness:.6})),
 roof:new THREE.MeshStandardMaterial({color:0x1a1c26,roughness:.6,metalness:.7}),neonC:glowM(0x30e8ff,3),neonP:glowM(0xff3ad0,3),neonY:glowM(0xffd040,3)};
/* 바닥 격자 */
{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#04020a';g.fillRect(0,0,256,256);g.strokeStyle='#ff2ad0';g.globalAlpha=.55;g.lineWidth=3;g.strokeRect(0,0,256,256);g.strokeStyle='#30e0ff';g.globalAlpha=.3;g.lineWidth=1;g.beginPath();g.moveTo(128,0);g.lineTo(128,256);g.moveTo(0,128);g.lineTo(256,128);g.stroke();
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(30,60);NE.gridT=t;const fl=new THREE.Mesh(new THREE.PlaneGeometry(600,1200),new THREE.MeshBasicMaterial({map:t,fog:true}));fl.rotation.x=-PI/2;fl.position.set(0,-30,-400);NE.g.add(fl);}
/* 마천루 */
const NE_SIGNS=[['OVERDRIVE','#ff3ad0'],['NEO//SEOUL','#30e8ff'],['ARMADA','#ffd040'],['24H','#ff5060'],['超光速','#30e8ff'],['HYPER-NET','#b070ff'],['ZERO G','#5aff8a'],['NOVA','#ff8a30']];
const NE_SIGN_M=NE_SIGNS.map(([t,c])=>new THREE.MeshBasicMaterial({map:neSignTex(t,c),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
function neTowerSet(T,z){const side=Math.random()<.5?-1:1,w=rnd(8,15),dd=rnd(8,15),h=rnd(32,95);T.side=side;T.x=side*(15+w/2+rnd(0,18));T.h=h;T.g.position.set(T.x,-30,z);T.body.scale.set(w,h,dd);T.body.position.y=h/2;T.body.material=pick(NEM.tower);T.body.material.emissiveMap.repeat.set(Math.max(1,w/8),Math.max(1,h/22));
 T.roof.position.y=h+.6;T.roof.scale.set(w*.7,1.2,dd*.7);T.ant.position.y=h+3.4;T.bl.position.set(0,h+6.3,0);T.strip.scale.set(.25,h*.8,.25);T.strip.position.set(-side*(w/2+.15),h*.45,rnd(-dd/3,dd/3));T.strip.material=pick([NEM.neonC,NEM.neonP,NEM.neonY]);
 const hasSign=Math.random()<.45;T.sign.visible=hasSign;if(hasSign){T.sign.material=pick(NE_SIGN_M);T.sign.position.set(-side*(w/2+.6),rnd(14,Math.min(h-6,45))-0,rnd(-dd/4,dd/4));T.sign.rotation.y=side<0?PI/2:-PI/2;}}
for(let k=0;k<44;k++){const g=new THREE.Group();const body=new THREE.Mesh(GEO.box,NEM.tower[0]);const roof=new THREE.Mesh(GEO.box,NEM.roof);const ant=Cy(.08,.12,6,NEM.roof,0,0,0);const bl=glow(0xff3040,2.2,1,true);
 const strip=new THREE.Mesh(GEO.box,NEM.neonC);const sign=new THREE.Mesh(new THREE.PlaneGeometry(13,4),NE_SIGN_M[0]);g.add(body,roof,ant,bl,strip,sign);NE.g.add(g);const T={g,body,roof,ant,bl,strip,sign,ph:rnd(0,6)};neTowerSet(T,-460+k*11);NE.towers.push(T);}
/* 비행 차량 행렬 (배경) */
{const N=420,pos=new Float32Array(N*3),col=new Float32Array(N*3);NE.trf=[];for(let i=0;i<N;i++){const lane=i%7;const y=lane<4?8+lane*4.5:-9-(lane-4)*4,z=-70-lane*26-rnd(0,8),dir=lane%2?1:-1;NE.trf.push({x:rnd(-80,80),y,z,v:dir*rnd(18,34)});const c=dir>0?[1,.3,.3]:[1,.95,.8];col.set(c,i*3);}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
 NE.trfP=new THREE.Points(geo,new THREE.PointsMaterial({size:1.1,vertexColors:true,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true}));NE.g.add(NE.trfP);}
/* 탐조등 */
for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(6,70,20,1,true),new THREE.MeshBasicMaterial({color:k%2?0x9fe8ff:0xffc0f0,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
 c.geometry.translate(0,-35,0);const g=new THREE.Group();g.position.set((k<2?-1:1)*rnd(24,40),-30,-160-k*60);g.add(c);c.rotation.x=PI;NE.g.add(g);NE.lights.push({g,c,ph:k*1.7});}
/* ---------- 위험 요소 ---------- */
function neBridge(){const n=Math.random()<.45?2:1;const ys=[-2.6,1,4.6].sort(()=>Math.random()-.5).slice(0,n);for(const y of ys){const g=new THREE.Group();g.position.set(0,y,-210);
  g.add(B(70,1.5,3.2,NEM.roof,0,0,0));g.add(B(70,.12,.12,NEM.neonC,0,-.8,1.62));g.add(B(70,.12,.12,NEM.neonP,0,.8,1.62));for(let x=-30;x<=30;x+=5){g.add(B(.2,1.6,.2,NEM.roof,x,0,1.62));const l=glow(0xff3040,1.4,1,true);l.position.set(x,-.95,1.8);g.add(l);}
  for(let x=-12;x<=12;x+=4){g.add(B(1.6,.8,.1,glowM(0xfff2c0,1.6),x,.1,1.62));}
  scene.add(g);NE.bridges.push({g,y,crossed:false});}
 if(!NE.seen.bridge){NE.seen.bridge=1;toast('공중 다리 — 비어 있는 높이로 빠져나가라!',true);}SFX.alarm&&SFX.alarm();}
const NE_CAR_M=[bossMat(0x2a2e3a,0xff3ad0),bossMat(0x30343e,0x30e8ff),bossMat(0x3a3020,0xffd040)];
function neCar(dir,y,z){const Mt=pick(NE_CAR_M),g=new THREE.Group();g.add(B(3.4,.9,1.6,Mt.H,0,0,0,0,0,0,2));g.add(B(1.6,.6,1.3,Mt.D,-.2,.65,0));g.add(B(3.5,.08,1.62,Mt.G,0,-.2,0));
 const hl=glow(0xfff2c0,1.6,1,true);hl.position.set(dir*1.8,0,0);g.add(hl);const tl=glow(0xff3040,1.2,1,true);tl.position.set(-dir*1.8,0,0);g.add(tl);const th=glow(0x80d8ff,1.8,.8,true);th.position.set(0,-.6,0);g.add(th);
 g.position.set(-dir*34,y,z);scene.add(g);return{g,dir,y,z,v:dir*rnd(46,58),hit:false};}
function neTraffic(){const ly=clamp(P.y+rnd(-1.2,1.2),BYL+.6,BYH-.6);const dir=Math.random()<.5?1:-1;const tl=teleLine(V3(-16,ly,-1),V3(16,ly,-1),1.25,0xffd040,.09);
 if(!NE.seen.traffic){NE.seen.traffic=1;toast('차량 차선 — 노란 선이 깜빡이면 그 높이에서 벗어나라!',true);}SFX.alarm&&SFX.alarm();
 setTimeout(()=>{if(state!=='play'||!NE.on)return;const n=5+Math.min(4,stage);for(let k=0;k<n;k++)setTimeout(()=>{if(state==='play'&&NE.on)NE.cars.push(neCar(dir,ly+rnd(-.25,.25),rnd(-2.5,.5)));},k*170);},1250);}
function neHaz(d){const spd=NE.spd;for(let i=NE.bridges.length-1;i>=0;i--){const b=NE.bridges[i];const z0=b.g.position.z;b.g.position.z+=spd*d;const z=b.g.position.z;
  if(z0<0&&z>=0&&!b.crossed&&state==='play'){b.crossed=true;if(P.alive&&Math.abs(P.y-b.y)<1.35){const s0=P.shield;P.inv=0;hurt(18);crashFX&&crashFX(P.x,P.y,Math.max(8,s0-P.shield),0xffc0f0);P.y+=P.y>b.y?1.6:-1.6;shake(.5);}else if(P.alive&&Math.abs(P.y-b.y)<2.4){addScore(250);pop(P.x,P.y+1.2,0,'아슬아슬! +250','#ffd760');}
   for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(Math.abs(m.y-b.y)<1)removeWing(j);}}
  if(z>40){scene.remove(b.g);NE.bridges.splice(i,1);}}
 for(let i=NE.cars.length-1;i>=0;i--){const c=NE.cars[i],p=c.g.position;p.x+=c.v*d;c.g.rotation.z=Math.sin(clock*8+i)*.04;if(Math.random()<.5)fire.spawn(p.x-c.dir*1.9,p.y,p.z,-c.v*.1,0,0,1,.4,.6,.3,.4,0);
  if(!c.hit&&P.alive&&state==='play'&&Math.abs(p.x-P.x)<2&&Math.abs(p.y-P.y)<1.1&&Math.abs(p.z)<3){c.hit=true;const s0=P.shield;P.inv=0;hurt(14);crashFX&&crashFX(P.x,P.y,Math.max(6,s0-P.shield),0xffd040);explode(p.x,p.y,p.z,1.2,[1,.8,.4],0xffd040);}
  if(Math.abs(p.x)>40){scene.remove(c.g);NE.cars.splice(i,1);}}}
function neClear(){for(const b of NE.bridges)scene.remove(b.g);NE.bridges.length=0;for(const c of NE.cars)scene.remove(c.g);NE.cars.length=0;}
/* ---------- 환경 갱신 ---------- */
function neUpdate(d,spd,play){if(!NE.on)return;const f=42*SECTORS.neon.spd*(typeof boostMul==='number'?boostMul:1)*(boss?.3:1);NE.spd=42*SECTORS.neon.spd*(typeof boostMul==='number'?boostMul:1);
 for(const T of NE.towers){T.g.position.z+=f*d;if(T.g.position.z>70)neTowerSet(T,T.g.position.z-484);T.bl.material.opacity=Math.sin(clock*2.4+T.ph)>.2?1:.15;}
 NE.gridT.offset.y-=f*d/20;const pa=NE.trfP.geometry.attributes.position;for(let i=0;i<NE.trf.length;i++){const t=NE.trf[i];t.x+=t.v*d;if(t.x>90)t.x-=180;else if(t.x<-90)t.x+=180;pa.setXYZ(i,t.x,t.y,t.z);}pa.needsUpdate=true;
 for(const L of NE.lights){L.g.rotation.z=Math.sin(clock*.5+L.ph)*.5;L.g.rotation.x=Math.cos(clock*.4+L.ph)*.3;L.g.position.z+=f*d*.25;if(L.g.position.z>30)L.g.position.z-=260;}
 neHaz(d);}
{const _as=applySector;applySector=function(sc){_as.apply(this,arguments);NE.on=sc===SECTORS.neon;NE.g.visible=NE.on;
 if(NE.on){bgG.visible=true;stars.visible=true;scenery.forEach(m=>m.visible=false);scene.fog.color.setHex(0x14061c);scene.fog.density=.0042;rimL.color.setHex(0xff50d0);NE.hi=hemi.intensity;sun.intensity=1.1;sun.color.setHex(0xffc0f0);hemi.intensity=.55;hemi.color.setHex(0x6040a0);}
 else{neClear();if(NE.wasOn){sun.intensity=2.1;sun.color.setHex(0xfff2e0);hemi.color.setHex(0x9ab4ff);if(NE.hi!==undefined)hemi.intensity=NE.hi;}}NE.wasOn=NE.on;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);neUpdate(d,spd,play);};}
{const _cw=clearWorld;clearWorld=function(){neClear();return _cw.apply(this,arguments);};}
{const _se=startEvent;startEvent=function(k){if(k==='bridge'){neBridge();return;}if(k==='traffic'){neTraffic();return;}return _se.apply(this,arguments);};}
{const _wp=wavePool;wavePool=function(){const p=_wp.apply(this,arguments);if(sector===SECTORS.neon)p.push('missileers','rammers','fighterV','rammers');return p;};}

/* ================= 보스: 관제 AI 판옵티콘 ================= */
function neHoloTex(){const c=document.createElement('canvas');c.width=256;c.height=160;const g=c.getContext('2d');g.fillStyle='rgba(20,200,255,.12)';g.fillRect(0,0,256,160);g.strokeStyle='#50e8ff';g.lineWidth=3;g.strokeRect(4,4,248,152);
 g.fillStyle='#7ff6ff';g.font='700 15px monospace';for(let y=24;y<150;y+=18){let s='';for(let k=0;k<22;k++)s+=Math.random()<.5?'0':'1';g.globalAlpha=.4+Math.random()*.6;g.fillText(s,12,y);}const t=new THREE.CanvasTexture(c);return t;}
const PANOPTICON={key:'panopticon',name:'관제 AI 판옵티콘',sub:'도시 전체를 감시하는 거대 눈 · 스캔 레이저 · 데이터 폭우 · 드론 방출',hp:1500,build(){
 const g=new THREE.Group(),i=new THREE.Group(),parts=[];g.add(i);const Mt=bossMat(0x1c2030,0xff3ad0),Mt2=bossMat(0x262a38,0x30e8ff);
 const ring=mesh(new THREE.TorusGeometry(7.2,.75,14,72),Mt.H);i.add(ring);i.add(mesh(new THREE.TorusGeometry(7.2,.12,6,72),Mt.G,0,0,.75));i.add(mesh(new THREE.TorusGeometry(7.2,.12,6,72),Mt2.G,0,0,-.75));
 for(let k=0;k<24;k++){const a=k/24*TAU;i.add(B(.5,1.8,1.7,Mt.D,Math.cos(a)*7.2,Math.sin(a)*7.2,0,0,0,a));}
 const gy1=new THREE.Group(),gy2=new THREE.Group();gy1.add(mesh(new THREE.TorusGeometry(5.4,.22,8,64),Mt2.H));gy1.add(mesh(new THREE.TorusGeometry(5.4,.06,6,64),Mt2.G,0,0,.25));gy2.add(mesh(new THREE.TorusGeometry(4.4,.18,8,56),Mt.H));i.add(gy1,gy2);
 const eye=new THREE.Group();eye.position.z=.6;eye.add(mesh(GEO.sph,hullMat(0xd8dce6,TX_CAP,{m:.3,r:.25}),0,0,0,0,0,0,2.7));const iris=mesh(GEO.disk,glowM(0xff2a6a,3.4),0,0,2.62,0,0,0,1.5);eye.add(iris);eye.add(mesh(GEO.disk,new THREE.MeshBasicMaterial({color:0x000000}),0,0,2.66,0,0,0,.62));
 const irisR=mesh(new THREE.RingGeometry(1.5,1.75,40),glowM(0xffd0e0,2.6),0,0,2.64);eye.add(irisR);i.add(eye);const cg=glow(0xff3a8a,5,.7,true);cg.position.z=3.6;i.add(cg);
 for(let k=0;k<4;k++){const a=k/4*TAU+PI/4;const t=new THREE.Group();t.position.set(Math.cos(a)*7.2,Math.sin(a)*7.2,1.2);t.add(B(1.6,1.6,1.4,Mt2.D));t.add(mesh(GEO.disk,glowM(0x7ff6ff,3),0,0,.75,0,0,0,.55));t.add(Cz(.1,.1,1.4,M.metal,0,0,1.2,6));i.add(t);parts.push({kind:'turret',obj:t,r:1.6,hp:100});}
 for(const s of[-1,1]){const pd=new THREE.Group();pd.position.set(s*3.6,-8.6,0);for(let k=0;k<4;k++){pd.add(B(2.2,.8,2.2,Mt.D,0,-k*.95,0));pd.add(B(2.24,.08,2.24,k%2?Mt.G:Mt2.G,0,-k*.95+.42,0));}const l=glow(0xff3ad0,2.4,.8,true);l.position.y=-3.8;pd.add(l);pd.add(B(.3,3,.3,M.metal,0,2,0));i.add(pd);parts.push({kind:'gun',obj:pd,r:2.2,hp:140});}
 for(let k=0;k<5;k++)i.add(Cy(.06,.1,3+k%2*2,M.metal,(k-2)*1.4,7.9+(k%2)*1,0));
 const holo=new THREE.Group();const hm=new THREE.MeshBasicMaterial({map:neHoloTex(),transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});for(let k=0;k<6;k++){const a=k/6*TAU;const p=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.1),hm);p.position.set(Math.cos(a)*10.5,Math.sin(a)*6.5,0);holo.add(p);}i.add(holo);
 parts.push({kind:'core',obj:eye,r:2.8,hp:1});g.userData={i,gy1,gy2,holo,iris,irisR,cg,eye};return{g,parts,front:4};}};
SPECIAL_BOSSES.panopticon=PANOPTICON;POSE.panopticon={s:1.7,y:2.4,yaw:0,front:-46};ENG.panopticon='PANOPTICON OVERSEER AI';if(typeof STYLE!=='undefined')STYLE.panopticon={tag:'도시 관제 인공지능',sig:[],amb:.8};if(typeof ULT_KIND!=='undefined')ULT_KIND.panopticon='annihilate';
const PL_PN1=['scanSweep','dataRain','droneRelease','spokes','scanSweep','needles'],PL_PN2=['holoClone','scanSweep','dataRain','latticeH','droneRelease','scanSweep','sweep','dataRain'];PATLIST.panopticon=PL_PN1.slice();
const NE_SCAN=[];
function neScanBar(vert,gapC,gapW,dur,col){const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false});const L=vert?24:36;
 const a=new THREE.Mesh(GEO.box,m),b=new THREE.Mesh(GEO.box,m.clone());g.add(a,b);const hot=[a,b];g.position.z=-.5;scene.add(g);const s={g,vert,gapC,gapW,t:0,dur,hit:false,a,b,L,col};NE_SCAN.push(s);return s;}
function neScanUpd(d){for(let i=NE_SCAN.length-1;i>=0;i--){const s=NE_SCAN[i];s.t+=d;const tele=.9,k=clamp((s.t-tele)/s.dur,0,1);const live=s.t>tele;
  const lo=s.vert?-BX-1.5:BYL-1.2,hi=s.vert?BX+1.5:BYH+1.2;const pos=s.vert?lo+(hi-lo)*k:hi-(hi-lo)*k;const g1=s.gapC-s.gapW/2,g2=s.gapC+s.gapW/2,mn=s.vert?BYL-3:-s.L/2,mx=s.vert?BYH+3:s.L/2;
  const w1=g1-mn,w2=mx-g2;const th=live?.32:.12;
  if(s.vert){s.a.scale.set(th,w1,th);s.a.position.set(pos,mn+w1/2,0);s.b.scale.set(th,w2,th);s.b.position.set(pos,g2+w2/2,0);}else{s.a.scale.set(w1,th,th);s.a.position.set(mn+w1/2,pos,0);s.b.scale.set(w2,th,th);s.b.position.set(g2+w2/2,pos,0);}
  const op=live?.95:(.3+.3*Math.sin(clock*30));s.a.material.opacity=s.b.material.opacity=op;
  if(live&&!s.hit&&P.alive){const pc=s.vert?P.x:P.y,po=s.vert?P.y:P.x;if(Math.abs(pc-pos)<.5&&(po<g1+.25||po>g2-.25)){s.hit=true;const s0=P.shield;hurt(16);sparks.spawn(P.x,P.y,0,0,4,0,1,.3,.6,.4,.6,1);}}
  if(Math.random()<.4&&live)sparks.spawn(s.vert?pos:rnd(mn,mx),s.vert?rnd(mn,mx):pos,0,rnd(-2,2),rnd(-2,2),rnd(-2,2),1,.3,.7,.3,.5,1);
  if(k>=1){scene.remove(s.g);NE_SCAN.splice(i,1);}}}
const pnDk=()=>Math.min(1.3,diff())*(1+(loop||0)*.1);
Object.assign(PAT,{
 scanSweep(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.k=0;banner('스캔 레이저','빛줄기의 빈틈으로 빠져나가라','#ff70d0');SFX.charge&&SFX.charge(1,0,.06);}
  const N=ph?2:1;if(b.k<N&&b.ct>b.k*1.7){const vert=b.k===1;neScanBar(vert,vert?clamp(P.y+rnd(-2,2),BYL+1.5,BYH-1.5):clamp(P.x+rnd(-5,5),-8,8),vert?3.6:4.6,2.2/pnDk(),vert?0x30e8ff:0xff3ad0);b.k++;SFX.whoosh&&SFX.whoosh();}
  return b.ct>N*1.7+3.4;},
 dataRain(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.tt=0;b.safe=clamp(P.x+rnd(-4,4),-9,9);banner('데이터 폭우','빛이 꺼진 기둥으로 피하라','#7ff6ff');for(let x=-10.5;x<=10.6;x+=3){if(Math.abs(x-b.safe)<1.6)continue;teleLine(V3(x,BYH+3,0),V3(x,BYL-2,0),.9,0x50e8ff,.05);}}
  b.tt+=d;if(b.ct>.9&&b.ct<3.6&&b.tt>.11/pnDk()){b.tt=0;for(let x=-10.5;x<=10.6;x+=3){if(Math.abs(x-b.safe)<1.6||Math.random()<.45)continue;fireEB(x+rnd(-.4,.4),BYH+3.5,0,0,-15*pnDk(),0,'e');}}return b.ct>4.4;},
 droneRelease(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;toast('감시 드론 방출!',true);const pods=b.parts.filter(p=>p.kind==='gun'&&p.alive);const src=pods.length?pods:[b.core];for(let k=0;k<(ph?8:6);k++){const p=src[k%src.length].wp;addEnemy('drone',p.x+rnd(-2,2),p.y,p.z+3,{hold:rnd(-55,-40)});}SFX.launch&&SFX.launch();}return b.ct>1.6;},
 holoClone(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.clones=[];banner('홀로그램 분신','진짜 눈동자만 빛난다','#7ff6ff');const hm=new THREE.MeshBasicMaterial({color:0x50e8ff,wireframe:true,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false});
   for(const s of[-1,1]){const c=b.g.userData.i.clone(true);c.traverse(o=>{if(o.isMesh)o.material=hm;});const h=new THREE.Group();h.add(c);h.position.copy(b.g.position);h.scale.copy(b.g.scale);h.userData.tx=s*14;scene.add(h);b.clones.push(h);}SFX.warp&&SFX.warp();}
  for(const h of b.clones){h.position.x+=(h.userData.tx-h.position.x)*Math.min(1,d*2);h.rotation.z+=d*.3;}
  if(b.ct>1.2&&b.ct<5&&Math.floor(b.ct/0.9)!==Math.floor((b.ct-d)/0.9)){for(const h of b.clones){const p=h.position;for(let k=-2;k<=2;k++){_v.set(P.x-p.x,P.y-p.y,-p.z+3).normalize();fireEB(p.x,p.y,p.z+4,(_v.x+k*.09)*20,_v.y*20,_v.z*20,'e');}}}
  if(b.ct>5.4){for(const h of b.clones){scene.remove(h);flare(h.position.x,h.position.y,h.position.z,20,0x7ff6ff,.4);}b.clones=null;return true;}return false;}
});
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);if(boss&&boss.def&&boss.def.key==='panopticon'){PATLIST.panopticon=PL_PN1.slice();boss.form=1;}return r;};}
{const _ub=updateBoss;updateBoss=function(d){const b=boss,k=b&&b.def&&b.def.key;_ub.apply(this,arguments);neScanUpd(d);if(!b||boss!==b||k!=='panopticon')return;const u=b.g.userData;
 u.gy1.rotation.x+=d*.7;u.gy1.rotation.y+=d*.4;u.gy2.rotation.y-=d*.9;u.gy2.rotation.z+=d*.3;u.holo.rotation.z+=d*(b.form===2?.5:.2);u.i.rotation.z=Math.sin(b.t*.3)*.05;
 _v.set(P.x,P.y,0);const lp=u.eye.worldToLocal(_v.clone());u.iris.position.x=clamp(lp.x*.06,-.5,.5);u.iris.position.y=clamp(lp.y*.06,-.5,.5);u.irisR.position.x=u.iris.position.x;u.irisR.position.y=u.iris.position.y;u.cg.material.opacity=.5+.4*Math.sin(clock*6);
 if(b.st==='fight'&&b.form===1&&b.core.hp<b.core.max*.5){b.form=2;PATLIST.panopticon=PL_PN2.slice();b.pi=-1;clearEB(true);shake(1);u.iris.material.color.setHex(0xff0020);banner('경고','판옵티콘 — 전면 감시 모드','#ff2f74');SFX.roar&&SFX.roar();}};}
{const _cw=clearWorld;clearWorld=function(){for(const s of NE_SCAN)scene.remove(s.g);NE_SCAN.length=0;return _cw.apply(this,arguments);};}
window.__armada.ne={NE,neBridge,neTraffic};
