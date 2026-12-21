/* v21.9 — 네온 메갈로폴리스: 미래 도시 빌딩 숲 비행
   ① 스카이라인: 건물 높낮이 3계층(발아래 옥상 · 중층 · 초고층) + 계단식 상층부, 뒤편에 초대형 마천루(높이 130~280)
   ② 네온사인: 세로 간판(한글·한자·영문) · 대형 홀로그램 광고판(주사선이 흐르고 깜빡임) · 옥상 회전 홀로그램 고리
   ③ 미래 교통: 비행 차량 행렬(전조등·후미등, 같은 방향/마주 오는 차선 + 머리 위를 가로지르는 차선) · 고가 튜브를 달리는 자기부상 열차
   ④ 빌딩 협곡 비행('skyline' 이벤트): 실제로 부딪히는 건물이 항로에 솟아 있음
        지그재그(좌우 번갈아) · 좁은 틈(두 빌딩 사이) · 넘고 숙이기(옥상 위로, 스카이덱 아래로)
        충돌 시 피해 20, 스치듯 지나가면 보너스. 경고는 외곽선 없이 건물 모서리 네온과 항공 장애등으로 */
'use strict';
const CT={mega:[],holo:[],obs:[],trains:[],hitT:0,np:0};
const ctF=()=>42*SECTORS.neon.spd*(typeof boostMul==='number'?boostMul:1);
/* ---------- 간판 텍스처 ---------- */
function ctVSignTex(txt,col){const c=document.createElement('canvas');c.width=128;c.height=512;const g=c.getContext('2d');g.fillStyle='rgba(4,2,10,.55)';g.fillRect(0,0,128,512);g.shadowColor=col;g.shadowBlur=18;g.strokeStyle=col;g.lineWidth=6;g.strokeRect(8,8,112,496);
 const ch=[...txt];const fs=Math.min(88,440/ch.length);g.font=`800 ${fs}px "Chakra Petch","Noto Sans KR",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';const y0=256-(ch.length-1)*fs*.55;ch.forEach((s,i)=>{g.fillText(s,64,y0+i*fs*1.1);});
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function ctAdTex(big,sub,c1,c2){const c=document.createElement('canvas');c.width=512;c.height=288;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,512,288);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,512,288);
 g.globalAlpha=.25;g.fillStyle='#000';for(let i=0;i<9;i++)g.fillRect(rnd(0,512),0,rnd(6,40),288);g.globalAlpha=.5;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(420,80,54,0,TAU);g.stroke();g.beginPath();g.arc(420,80,34,0,TAU);g.stroke();
 g.globalAlpha=1;g.fillStyle='#fff';g.shadowColor='#fff';g.shadowBlur=14;g.font='800 84px "Chakra Petch","Noto Sans KR",sans-serif';g.textBaseline='middle';g.fillText(big,26,150,460);g.shadowBlur=0;g.font='600 30px "Chakra Petch","Noto Sans KR",sans-serif';g.globalAlpha=.9;g.fillText(sub,30,236,450);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
const CT_VS=[['라멘','#ff5a40'],['사이버','#30e8ff'],['클럽노바','#ff3ad0'],['호텔은하','#ffd040'],['宇宙港','#5aff8a'],['電脳街','#b070ff'],['BAR','#ff3ad0'],['DATA','#30e8ff'],['SYNTH','#ffd040'],['약국','#5aff8a'],['24시','#ff5a40'],['NEON','#b070ff']]
 .map(([t,c])=>new THREE.MeshBasicMaterial({map:ctVSignTex(t,c),color:new THREE.Color(c).lerp(new THREE.Color(0xffffff),.5),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
const CT_AD=[['NOVA COLA','상쾌함은 광속으로','#ff2a6a','#ffb030'],['HYPER-NET 9G','도시 전체가 연결된다','#1a4aff','#30e8ff'],['은하철도','3분마다 출발','#6a2aff','#ff3ad0'],['ARMADA','함대 조종사 모집','#0a8a6a','#b0ff60'],['ZERO-G TAXI','어디든 90초','#ff7a1a','#ffe060'],['SYNTH RAMEN','합성 라멘 24시','#c01a4a','#ff8a60']]
 .map(a=>new THREE.MeshBasicMaterial({map:ctAdTex(...a),transparent:true,opacity:.92,side:THREE.DoubleSide,fog:false,toneMapped:false}));
const CT_SCAN=(()=>{const c=document.createElement('canvas');c.width=8;c.height=64;const g=c.getContext('2d');for(let y=0;y<64;y+=4){g.fillStyle=y%8?'rgba(255,255,255,.0)':'rgba(255,255,255,.35)';g.fillRect(0,y,8,2);}g.fillStyle='rgba(255,255,255,.7)';g.fillRect(0,28,8,5);const t=new THREE.CanvasTexture(c);t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,2);return t;})();
const CT_SCAN_M=new THREE.MeshBasicMaterial({map:CT_SCAN,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
const CT_HOLO_M=[0x30e8ff,0xff3ad0,0xffd040].map(c=>new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
const CT_NEON=[NEM.neonC,NEM.neonP,NEM.neonY];
/* ---------- ① 기존 건물 높낮이 다양화 + 계단식 상층부 + 세로 간판 ---------- */
{const _ts=neTowerSet;neTowerSet=function(T,z){_ts.apply(this,arguments);try{const r=Math.random();const w=T.body.scale.x,dd=T.body.scale.z;let h=T.h;if(r<.3)h=rnd(12,24);else if(r>.78)h=rnd(100,150);T.h=h;
   T.body.scale.y=h;T.body.position.y=h/2;T.body.material.emissiveMap.repeat.set(Math.max(1,w/8),Math.max(1,h/22));T.strip.scale.set(.16,h,.16);T.strip.position.set(-T.side*(w/2+.02),h/2,(Math.random()<.5?-1:1)*(dd/2+.02));/* 건물 모서리에 붙여 건물의 일부로 보이게 */
   if(!T.tier){T.tier=new THREE.Mesh(GEO.box,NEM.tower[0]);T.g.add(T.tier);T.crown=new THREE.Mesh(GEO.box,NEM.neonC);T.g.add(T.crown);T.vs=new THREE.Mesh(new THREE.PlaneGeometry(3.2,12.8),CT_VS[0]);T.g.add(T.vs);}
   const tier=h>40&&Math.random()<.7,th=tier?h*rnd(.2,.4):0;T.tier.visible=tier;if(tier){T.tier.material=T.body.material;T.tier.scale.set(w*.62,th,dd*.62);T.tier.position.set(0,h+th/2,0);}
   const top=h+th;T.roof.position.y=top+.6;T.roof.scale.set(w*(tier?.45:.7),1.2,dd*(tier?.45:.7));T.ant.position.y=top+3.4;T.bl.position.y=top+6.3;
   T.crown.material=pick(CT_NEON);T.crown.scale.set(w*(tier?.64:1.02),.25,dd*(tier?.64:1.02));T.crown.position.set(0,top-.4,0);
   if(T.sign.visible)T.sign.position.y=Math.min(T.sign.position.y,Math.max(6,h-4));
   const v=h>30&&Math.random()<.55;T.vs.visible=v;if(v){T.vs.material=pick(CT_VS);const s=rnd(1,1.8);T.vs.scale.setScalar(s);T.vs.position.set(-T.side*(w/2+.5),clamp(rnd(22,44),8,h-8*s),(Math.random()<.5?-1:1)*dd*.3);T.vs.rotation.y=T.side<0?PI/2:-PI/2;}}catch(e){}};
 for(const T of NE.towers)neTowerSet(T,T.g.position.z);}
/* ---------- 초대형 마천루(뒤편) ---------- */
function ctMegaSet(M,z){const side=Math.random()<.5?-1:1,w=rnd(18,30),dd=rnd(18,30),h=rnd(130,280);M.side=side;M.g.position.set(side*rnd(58,125),-30,z);const mat=pick(NEM.tower);
 const hs=[h*.55,h*.28,h*.17],ws=[1,.72,.46];let y=0;M.b.forEach((b,i)=>{b.material=mat;b.scale.set(w*ws[i],hs[i],dd*ws[i]);b.position.y=y+hs[i]/2;y+=hs[i];});
 M.sp.position.y=h+9;M.bl.position.y=h+19;M.ring.position.y=h*.83;M.ring.scale.setScalar(w*.55);M.ring.material=pick(CT_HOLO_M);
 M.ad.material=pick(CT_AD);const s=rnd(1.5,2.4);M.ad.scale.setScalar(s);M.ad.position.set(-side*(w/2+.8),rnd(30,Math.min(70,h*.45)),0);M.ad.rotation.y=side<0?PI/2:-PI/2;M.sc.scale.copy(M.ad.scale);M.sc.position.copy(M.ad.position);M.sc.position.x-=side*.3;M.sc.rotation.copy(M.ad.rotation);
 M.vs.material=pick(CT_VS);M.vs.scale.setScalar(rnd(2.6,4));M.vs.position.set(-side*(w*.36+.6),hs[0]+hs[1]*.5,dd*.37*(Math.random()<.5?1:-1));M.vs.rotation.y=side<0?PI/2:-PI/2;}
for(let k=0;k<12;k++){const g=new THREE.Group();const b=[0,1,2].map(()=>{const m=new THREE.Mesh(GEO.box,NEM.tower[0]);g.add(m);return m;});const sp=Cy(.3,.9,18,NEM.roof,0,0,0);const bl=glow(0xff3040,5,1,true);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.06,4,28),CT_HOLO_M[0]);ring.rotation.x=PI/2;const ad=new THREE.Mesh(new THREE.PlaneGeometry(20,11.25),CT_AD[0]);const sc=new THREE.Mesh(new THREE.PlaneGeometry(20,11.25),CT_SCAN_M);const vs=new THREE.Mesh(new THREE.PlaneGeometry(3.2,12.8),CT_VS[0]);
 g.add(sp,bl,ring,ad,sc,vs);NE.g.add(g);const M={g,b,sp,bl,ring,ad,sc,vs,ph:rnd(0,6)};ctMegaSet(M,-560+k*50);CT.mega.push(M);}
/* ---------- ③ 비행 차량 (인스턴스) ---------- */
function ctCarGeo(){const parts=[];const add=(g,r,gr,b)=>{g=g.index?g.toNonIndexed():g;const n=g.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){c[i*3]=r;c[i*3+1]=gr;c[i*3+2]=b;}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.deleteAttribute('uv');g.deleteAttribute('normal');parts.push(g);};
 const body=new THREE.BoxGeometry(1.3,.34,3.4);{const p=body.attributes.position;for(let i=0;i<p.count;i++){if(p.getZ(i)>0){p.setX(i,p.getX(i)*.55);p.setY(i,p.getY(i)*.6);}}}add(body,.1,.11,.16);
 const cab=new THREE.BoxGeometry(.9,.3,1.3);cab.translate(0,.3,-.2);add(cab,.1,.5,.65);
 for(const s of[-1,1]){const pod=new THREE.BoxGeometry(.3,.16,1.1);pod.translate(s*.75,-.1,-.9);add(pod,.2,.9,1.2);const hl=new THREE.BoxGeometry(.2,.1,.12);hl.translate(s*.3,0,1.72);add(hl,2.4,2.4,2);const tl=new THREE.BoxGeometry(.34,.12,.1);tl.translate(s*.4,.02,-1.72);add(tl,2.6,.25,.3);}
 const und=new THREE.BoxGeometry(1,.04,2.4);und.translate(0,-.2,0);add(und,.3,1.3,1.6);return THREE.BufferGeometryUtils.mergeBufferGeometries(parts,false);}
{const N=150;CT.carM=new THREE.InstancedMesh(ctCarGeo(),new THREE.MeshBasicMaterial({vertexColors:true,fog:true}),N);CT.carM.frustumCulled=false;NE.g.add(CT.carM);CT.cars=[];
 /* 세로 차선(항로 양옆) · 가로 차선(머리 위/발아래를 가로지름) */
 for(let i=0;i<N;i++){if(i<70){const li=i%10,side=li%2?1:-1,row=Math.floor(li/2);const x=side*[13.5,17.5,22,13.5,27][row],y=[7.5,-7,13,-13,3][row],onc=row%2===1;CT.cars.push({long:true,x,y,z:rnd(-520,40),v:onc?rnd(26,40):-rnd(14,26),onc,sc:rnd(.9,1.3)});}
  else{const li=i%8;CT.cars.push({long:false,lane:li,x:rnd(-140,140),y:[12,17,23,-11,-16,29,-21,35][li],zo:rnd(-3,3),v:(li%2?1:-1)*rnd(22,38),sc:rnd(1,1.6)});}}
 CT.laneZ=[-70,-135,-200,-265,-330,-395,-460,-525];}
const _ctD=new THREE.Object3D();
function ctCars(d,f){const C=CT.cars;for(let k=0;k<CT.laneZ.length;k++){CT.laneZ[k]+=f*d;if(CT.laneZ[k]>30)CT.laneZ[k]-=520;}
 for(let i=0;i<C.length;i++){const c=C[i];if(c.long){c.z+=(f+c.v)*d;if(c.z>50)c.z-=570;else if(c.z<-540)c.z+=570;_ctD.position.set(c.x,c.y+Math.sin(clock*1.3+i)*.25,c.z);_ctD.rotation.set(0,c.onc?0:PI,Math.sin(clock*.9+i)*.06);}
  else{c.x+=c.v*d;if(c.x>150)c.x-=300;else if(c.x<-150)c.x+=300;_ctD.position.set(c.x,c.y+Math.sin(clock+i)*.3,CT.laneZ[c.lane]+c.zo);_ctD.rotation.set(0,c.v>0?PI/2:-PI/2,0);}
  _ctD.scale.setScalar(c.sc);_ctD.updateMatrix();CT.carM.setMatrixAt(i,_ctD.matrix);}CT.carM.instanceMatrix.needsUpdate=true;}
/* 자기부상 열차 */
function ctTrain(z,y){const g=new THREE.Group();const tubeM=new THREE.MeshBasicMaterial({color:0x30e8ff,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false});
 const tube=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.9,360,10,1,true),tubeM);tube.rotation.z=PI/2;g.add(tube);for(const s of[-1,1]){const r=new THREE.Mesh(GEO.box,NEM.neonC);r.scale.set(360,.12,.12);r.position.set(0,-1.7,s*1);g.add(r);}
 for(let k=-2;k<=2;k++){const p=new THREE.Mesh(GEO.box,NEM.roof);p.scale.set(1.4,60,1.4);p.position.set(k*70,-31.7,0);g.add(p);}
 const tr=new THREE.Group();const bm=bossMat(0xd8dce8,0xff3ad0);for(let k=0;k<7;k++){const c=B(8.4,2.2,2.4,bm.H,k*9,0,0);tr.add(c);const w=new THREE.Mesh(GEO.box,NEM.neonY);w.scale.set(7.2,.5,2.46);w.position.set(k*9,.35,0);tr.add(w);}
 const nose=glow(0xffffff,6,1,true);nose.position.set(-6,0,0);tr.add(nose);g.add(tr);g.position.set(0,y,z);NE.g.add(g);CT.trains.push({g,tr,x:rnd(-200,200),v:(Math.random()<.5?1:-1)*rnd(70,95)});}
ctTrain(-180,19);ctTrain(-420,-13);
/* ---------- ④ 충돌 빌딩 ---------- */
function ctObs(kind,o){const g=new THREE.Group();const x0=o.x0,x1=o.x1,y0=o.y0,y1=o.y1,dp=12;const w=x1-x0,h=y1-y0;const mat=pick(NEM.tower);const body=new THREE.Mesh(GEO.box,mat);body.scale.set(w,h,dp);body.position.set((x0+x1)/2,(y0+y1)/2,0);g.add(body);
 const nm=pick(CT_NEON);const edge=(x,y,sx,sy)=>{const e=new THREE.Mesh(GEO.box,nm);e.scale.set(sx,sy,.3);e.position.set(x,y,dp/2+.1);g.add(e);const e2=e.clone();e2.position.z=-dp/2-.1;g.add(e2);};
 if(kind==='pillar'){if(x0>-13)edge(x0,5,.3,70);if(x1<13)edge(x1,5,.3,70);const vs=new THREE.Mesh(new THREE.PlaneGeometry(3.2,12.8),pick(CT_VS));vs.position.set((x0+x1)/2,clamp(P.y+3,0,6),dp/2+.3);vs.scale.setScalar(Math.min(1.3,w/4));g.add(vs);
  for(const y of[-3,1.5,6]){const bl=glow(0xff3040,1.6,1,true);bl.position.set(x0>-13?x0:x1,y,dp/2+.5);g.add(bl);(g.userData.bl=g.userData.bl||[]).push(bl);}}
 else if(kind==='roof'){edge(0,y1,w,.3);const pad=new THREE.Mesh(new THREE.RingGeometry(2.2,2.6,28),new THREE.MeshBasicMaterial({color:0xffd040,side:THREE.DoubleSide,fog:false}));pad.rotation.x=-PI/2;pad.position.set(rnd(-5,5),y1+.08,0);g.add(pad);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(13,4),pick(NE_SIGN_M));sg.position.set(rnd(-4,4),y1-3.2,dp/2+.3);g.add(sg);for(const x of[-9,0,9]){const bl=glow(0xff3040,1.6,1,true);bl.position.set(x,y1+.5,dp/2);g.add(bl);(g.userData.bl=g.userData.bl||[]).push(bl);}}
 else{edge(0,y0,w,.3);for(let k=-2;k<=2;k++){const l=new THREE.Mesh(GEO.box,NEM.neonC);l.scale.set(.25,.12,dp*.9);l.position.set(k*5,y0-.08,0);g.add(l);}const ad=new THREE.Mesh(new THREE.PlaneGeometry(20,11.25),pick(CT_AD));ad.scale.setScalar(.55);ad.position.set(rnd(-4,4),y0+4,dp/2+.3);g.add(ad);
  for(const s of[-1,1]){const col=new THREE.Mesh(GEO.box,mat);col.scale.set(7,80,dp);col.position.set(s*17,0,0);g.add(col);}}
 g.position.z=o.z;scene.add(g);CT.obs.push({g,kind,x0,x1,y0,y1,dp,hit:false,minM:9,done:false});}
const CT_PAT={
 slalom(){let s=P.x<0?-1:1;for(let k=0;k<4;k++){ctObs('pillar',s>0?{x0:1.4,x1:26,y0:-30,y1:40,z:-250-k*62}:{x0:-26,x1:-1.4,y0:-30,y1:40,z:-250-k*62});s=-s;}return '지그재그 — 빌딩을 좌우로 돌아 나가라';},
 canyon(){let gx=clamp(P.x+rnd(-4,4),-6,6);for(let k=0;k<3;k++){const hw=3.3;ctObs('pillar',{x0:-26,x1:gx-hw,y0:-30,y1:40,z:-250-k*70});ctObs('pillar',{x0:gx+hw,x1:26,y0:-30,y1:40,z:-250-k*70});gx=clamp(gx+(Math.random()<.5?-1:1)*rnd(3.5,6),-6.5,6.5);}return '좁은 틈 — 두 빌딩 사이로 빠져나가라';},
 hurdles(){const seq=Math.random()<.5?['roof','deck','roof']:['deck','roof','deck'];seq.forEach((k,i)=>{if(k==='roof')ctObs('roof',{x0:-26,x1:26,y0:-30,y1:rnd(.2,1.2),z:-250-i*72});else ctObs('deck',{x0:-26,x1:26,y0:rnd(1.6,2.6),y1:40,z:-250-i*72});});return '넘고 숙이기 — 옥상 위로, 스카이덱 아래로';}};
function ctSkyline(){if(!NE.on||CT.obs.length)return;if(boss||mid||(typeof FK!=='undefined'&&FK.on)||(typeof TURN!=='undefined'&&TURN)||bossDelay>0){CT.retry=(CT.retry||0)+1;if(CT.retry<4)setTimeout(()=>{if(state==='play'&&NE.on)ctSkyline();},3000);return;}CT.retry=0;
 const k=pick(Object.keys(CT_PAT).filter(x=>x!==CT.lastPat));CT.lastPat=k;const msg=CT_PAT[k]();banner(tr('마천루 협곡'),tr(msg),'#30e8ff');SFX.alarm&&SFX.alarm();}
function ctObsUpd(d){CT.hitT-=d;const f=ctF();for(let i=CT.obs.length-1;i>=0;i--){const o=CT.obs[i];o.g.position.z+=f*d;const z=o.g.position.z;const bl=o.g.userData.bl;if(bl){const on=Math.sin(clock*9)>0;for(const b of bl)b.material.opacity=on?1:.15;}
  if(Math.abs(z)<o.dp/2+.6&&P.alive){const mx=Math.max(o.x0-P.x,P.x-o.x1),my=Math.max(o.y0-P.y,P.y-o.y1);const m=Math.max(mx,my)-.55;if(m<o.minM)o.minM=m;
   if(m<0&&CT.hitT<=0){CT.hitT=.7;o.hit=true;const s0=P.shield;P.inv=0;hurt(20);try{crashFX(P.x,P.y,Math.max(8,s0-P.shield),0x30e8ff);}catch(e){}shake(.9);SFX.boom&&SFX.boom(3,P.x,0);
    if(o.kind==='pillar'){P.x=clamp(o.x1>13?o.x0-1.4:o.x1+1.4,-BX,BX);}else if(o.kind==='roof')P.y=Math.min(BYH,o.y1+1.2);else P.y=Math.max(BYL,o.y0-1.2);}
   for(let j=wing.length-1;j>=0;j--){const p=wing[j].m.position;if(Math.abs(p.z-z)<o.dp/2&&p.x>o.x0&&p.x<o.x1&&p.y>o.y0&&p.y<o.y1&&Math.random()<d*6){explode(p.x,p.y,p.z,1,[.4,.9,1.2],0x30e8ff);removeWing(j);}}}
  if(!o.done&&z>o.dp/2+.6){o.done=true;if(!o.hit&&P.alive&&o.minM<1.3&&clock-CT.np>.4){CT.np=clock;run.score+=250;pop(P.x,P.y+1.5,0,tr('아슬아슬 통과')+' +250','#7fffc0');SFX.nearPass&&SFX.nearPass(P.x);}}
  if(z>46){scene.remove(o.g);CT.obs.splice(i,1);}}}
function ctClear(){for(const o of CT.obs)scene.remove(o.g);CT.obs.length=0;}
/* ---------- 갱신 · 연결 ---------- */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!NE.on){if(CT.obs.length)ctClear();return;}const f=ctF()*(boss?.3:1);
  for(const M of CT.mega){M.g.position.z+=f*d;if(M.g.position.z>80)ctMegaSet(M,M.g.position.z-608);M.bl.material.opacity=Math.sin(clock*1.6+M.ph)>0?1:.15;M.ring.rotation.z+=d*.5;M.ad.material.opacity=.8+.12*Math.sin(clock*7+M.ph)*(Math.sin(clock*.7+M.ph)>.92?4:1);}
  CT_SCAN.offset.y-=d*.5;/* 간판 깜빡임 */
  const fl=Math.sin(clock*23)>.6&&Math.sin(clock*1.7)>.93;for(let i=0;i<CT_VS.length;i++)CT_VS[i].opacity=(i===Math.floor(clock*.6)%CT_VS.length&&fl)?.35:1;
  ctCars(d,f);for(const t of CT.trains){t.g.position.z+=f*d;if(t.g.position.z>40){t.g.position.z-=520;t.x=-Math.sign(t.v)*220;}t.x+=t.v*d;if(Math.abs(t.x)>240)t.x=-Math.sign(t.v)*240;t.tr.position.x=t.x;t.tr.rotation.y=t.v>0?PI:0;}
  if(play)ctObsUpd(d);};}
{const _se=startEvent;startEvent=function(k){if(k==='skyline'){ctSkyline();return;}return _se.apply(this,arguments);};}
{const _mp=makePlan;makePlan=function(sc){const p=_mp(sc);if(sc===SECTORS.neon){p.push({t:5.5,ev:'skyline'},{t:21.5,ev:'skyline'},{t:41,ev:'skyline'},{t:51.5,ev:'skyline'},{t:62,ev:'skyline'});p.sort((a,b)=>a.t-b.t);}return p;};}
{const _cw=clearWorld;clearWorld=function(){ctClear();return _cw.apply(this,arguments);};}
window.__armada.ct=CT;
