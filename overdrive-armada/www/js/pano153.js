/* v30.7 — 관제 AI 판옵티콘: 진짜 탐조등 · 홀로그램 분신 실전화
   · 전방위 감시망(★): 보스 몸체의 탐조등 포대에서 실제 빛기둥(부피감 있는 원뿔 + 바닥 광점 + 렌즈 섬광)이 뻗어
     밤하늘을 훑듯 수색 → 기체가 빛에 잡히면 빛이 붉게 변하고 경고음 → 「발각」: 모든 빛이 기체로 몰리고 잠시 느려진 뒤 집중 타격
   · 홀로그램 분신: 분신이 좌우로 갈라진 뒤 실제로 공격(눈 레이저 조준 + 탄)하고, 플레이어가 쏴서 지울 수 있음.
     분신을 지우면 본체가 흔들리며 큰 피해. 남겨 두면 끝날 때 본체로 합쳐지며 탄막 폭발 */
'use strict';
/* ---------- 탐조등 재질 ---------- */
const PNS={tex:null,mats:[]};
function pnSpotTex(){if(PNS.tex)return PNS.tex;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.45,'rgba(255,255,255,.55)');r.addColorStop(.8,'rgba(255,255,255,.18)');r.addColorStop(.92,'rgba(255,255,255,.32)');r.addColorStop(1,'rgba(255,255,255,0)');
 g.fillStyle=r;g.fillRect(0,0,128,128);PNS.tex=new THREE.CanvasTexture(c);return PNS.tex;}
function pnBeamMat(op){return new THREE.ShaderMaterial({uniforms:{uCol:{value:new THREE.Color(0xcff4ff)},uOp:{value:0},uMax:{value:op},uT:{value:0}},
 vertexShader:'varying float vT;varying vec3 vN;varying vec3 vV;void main(){vT=-position.y;vec4 wp=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);vV=normalize(cameraPosition-wp.xyz);gl_Position=projectionMatrix*viewMatrix*wp;}',
 fragmentShader:'uniform vec3 uCol;uniform float uOp,uT;varying float vT;varying vec3 vN;varying vec3 vV;void main(){float f=abs(dot(normalize(vN),normalize(vV)));f=pow(f,1.7);float along=(1.-vT*.6)*smoothstep(0.,.04,vT);float dust=.82+.18*sin(vT*70.-uT*7.)*sin(vT*29.+uT*3.);gl_FragColor=vec4(uCol*(uOp*f*along*dust),1.);}',
 transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});}
const PN_CONE=(()=>{const g=new THREE.ConeGeometry(1,1,48,1,true);g.translate(0,-.5,0);return g;})();
const _pnD=new THREE.Vector3(),_pnU=new THREE.Vector3(0,-1,0);
function pnLight(holder){const L={outer:new THREE.Mesh(PN_CONE,pnBeamMat(.5)),inner:new THREE.Mesh(PN_CONE,pnBeamMat(.9)),
  spot:new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:pnSpotTex(),color:0xcff4ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})),
  lamp:glow(0xe8fbff,5,0,true),halo:glow(0x9fe8ff,14,0,true),S:V3(),T:V3(),R:2.3,ph:rnd(0,TAU),w:rnd(.55,.8),w2:rnd(.9,1.3)};
 holder.add(L.outer,L.inner,L.spot,L.lamp,L.halo);L.outer.frustumCulled=L.inner.frustumCulled=false;return L;}
function pnPlace(L,op,col,t){_pnD.subVectors(L.T,L.S);const len=_pnD.length();_pnD.normalize();
 for(const[m,r,k]of[[L.outer,L.R*1.05,1],[L.inner,L.R*.38,1.25]]){m.position.copy(L.S);m.quaternion.setFromUnitVectors(_pnU,_pnD);m.scale.set(r,len,r);const u=m.material.uniforms;u.uOp.value=op*u.uMax.value*k;u.uCol.value.copy(col);u.uT.value=t;}
 L.spot.position.set(L.T.x,L.T.y,-.25);L.spot.scale.setScalar(L.R*2.3);L.spot.material.opacity=op*.85;L.spot.material.color.copy(col);
 L.lamp.position.copy(L.S);L.lamp.material.opacity=op;L.halo.position.copy(L.S);L.halo.material.opacity=op*.35*(.85+.15*Math.sin(t*13));L.lamp.material.color.copy(col);}
/* 발각 화면 연출 */
{const st=document.createElement('style');st.textContent=`#pnDet{position:fixed;inset:0;pointer-events:none;z-index:7;opacity:0;transition:opacity .12s;box-shadow:inset 0 0 0 3px rgba(255,40,70,.85),inset 0 0 120px rgba(255,20,50,.45)}
#pnDet.on{opacity:1;animation:pnDetB .16s steps(2) 4}#pnDet b{position:absolute;left:50%;top:30%;transform:translateX(-50%);font:900 30px/1 "Chakra Petch",ui-monospace,monospace;letter-spacing:12px;color:#ff4060;text-shadow:0 0 18px #ff1040;white-space:nowrap}
#pnDet small{position:absolute;left:50%;top:calc(30% + 40px);transform:translateX(-50%);font:700 12px/1 ui-monospace,monospace;letter-spacing:6px;color:#ffb0c0;white-space:nowrap}
@keyframes pnDetB{50%{opacity:.35}}`;document.head.appendChild(st);const e=document.createElement('div');e.id='pnDet';e.innerHTML='<b>TARGET ACQUIRED</b><small>발각 · 모든 탐조등 고정</small>';document.body.appendChild(e);}
function pnDetFX(on){const e=document.getElementById('pnDet');if(e)e.classList.toggle('on',!!on);}
const _pnC0=new THREE.Color(0xd8f6ff),_pnC1=new THREE.Color(0xff2448),_pnCc=new THREE.Color();
SIG.panopticon.tell='탐조등이 밤하늘을 훑는다 — 빛에 잡히면 붉게 변하고 발각된다. 빛 밖으로 빠져나가라';
SIG.panopticon.run=function(b,d,ph){const n=ph?3:2,DUR=ph?10:8.5;
 if(b.n===0){b.n=1;b.det=0;b.mode='search';b.mt=0;const h=new THREE.Group();sgTmp(h,DUR+3);b.pnH=h;b.pl=[];for(let i=0;i<n;i++)b.pl.push(pnLight(h));
  try{SFX.charge&&SFX.charge(1,0,.05);}catch(e){}}
 const w=b.core.wp,t=b.ct,fadeIn=Math.min(1,t/.8),fadeOut=Math.max(0,1-Math.max(0,t-DUR)/.6),op=fadeIn*fadeOut;
 b.mt+=d;let hit=false;
 b.pl.forEach((L,i)=>{/* 탐조등 포대: 좌우 포대 + (2단계) 눈 */const off=n===3&&i===2?[0,0,1]:[i===0?-9:9,3.2,2];L.S.set(w.x+off[0],w.y+off[1],w.z+off[2]);
  if(b.mode==='caught'){L.T.x+=(b.cx-L.T.x)*Math.min(1,d*14);L.T.y+=(b.cy-L.T.y)*Math.min(1,d*14);L.R+=(1.7-L.R)*Math.min(1,d*6);}
  else{if(t<.05){L.T.set(i===0?-9:i===1?9:0,BYH+2,0);}
   const sk=b.mode==='cool'?0:Math.min(.5,t*.07)*(ph?1.2:1),sx=Math.sin(t*L.w+L.ph)*10.5,sy=1+Math.sin(t*L.w2+L.ph*1.7)*4,tx=sx+(P.x-sx)*sk,ty=sy+(P.y-sy)*sk,sp=(ph?7:5.6)*d,dx=tx-L.T.x,dy=ty-L.T.y,dl=Math.hypot(dx,dy);
   if(dl>.01){L.T.x+=dx/dl*Math.min(dl,sp);L.T.y+=dy/dl*Math.min(dl,sp);}L.R+=(2.3-L.R)*Math.min(1,d*3);}
  if(op>.3&&b.mode==='search'&&Math.hypot(P.x-L.T.x,P.y-L.T.y)<L.R*.92)hit=true;});
 if(b.mode==='search'){const was=b.det;b.det=Math.max(0,b.det+(hit?d:-d*.7));if(hit&&Math.floor(b.det*7)!==Math.floor(was*7))try{SFX.click&&SFX.click();}catch(e){}
  if(b.det>=.95&&t<DUR-.8){b.mode='caught';b.mt=0;b.cx=P.x;b.cy=P.y;b.det=0;pnDetFX(true);try{SFX.alarm&&SFX.alarm();}catch(e){}try{slowmo(.35,.55);}catch(e){}shake(.7);flash(.18);caKick=.03;
   try{cmSay('pn_det','aria',['발각됐습니다! 빛이 전부 이쪽으로 — 바로 빠지세요!','You\'ve been spotted! Every light is on you — break away now!'],{pri:6,dur:2.4,cd:20});}catch(e){}}}
 else if(b.mode==='caught'){b.cx+=(P.x-b.cx)*Math.min(1,d*2.2);b.cy+=(P.y-b.cy)*Math.min(1,d*2.2);
  if(b.mt>.6&&!b.fired){b.fired=true;pnDetFX(false);const x=b.cx,y=b.cy;for(const L of b.pl){const s=L.S.clone();teleCircle(x,y,1.9,.5,()=>bigBeam(s,x,y,1.6,.45,0xff2a50),null,0xff3060);}
   beamLine(w,x,y,.6,{tele:.5,fire:.4,w:.5,color:0xff3060,dmg:22,len:24});beamLine(w,x,y,-.6,{tele:.5,fire:.4,w:.5,color:0xff3060,dmg:22,len:24});}
  if(b.mt>1.25){b.mode='cool';b.mt=0;b.fired=false;for(const L of b.pl){L.ph+=rnd(1.5,3);}}}
 else if(b.mode==='cool'&&b.mt>1.3){b.mode='search';b.mt=0;}
 const k=b.mode==='caught'?1:Math.min(1,b.det/.95);_pnCc.copy(_pnC0).lerp(_pnC1,k);
 for(const L of b.pl)pnPlace(L,op*(b.mode==='caught'?1.25:1)*(.9+.1*Math.sin(t*31)),_pnCc,t);
 try{const L=b.pl[n===3?2:0];PN.gz.set(L.T.x,L.T.y,0);}catch(e){}
 if(t>DUR+.6){pnDetFX(false);return true;}return false;};

/* ---------- 홀로그램 분신 ---------- */
const HC={list:[]};
function hcClear(fx){for(const c of HC.list){scene.remove(c.h);if(fx)try{explode(c.h.position.x,c.h.position.y,c.h.position.z,2.4,[.4,1,1.2],0x7ff6ff);}catch(e){}}HC.list.length=0;}
PAT.holoClone=function(b,d,ph){b.ct+=d;const DUR=ph?12:10;
 if(b.n===0){b.n=1;b.hk=0;b.hfire=1.3;banner(tr('홀로그램 분신'),tr('분신이 공격한다 — 분신을 쏴서 지우면 본체가 크게 흔들린다'),'#7ff6ff');hcClear(false);
  const hm=new THREE.MeshBasicMaterial({color:0x50e8ff,wireframe:true,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
  for(const s of[-1,1]){const c=b.g.userData.i.clone(true);const mats=[];c.traverse(o=>{if(o.isMesh){o.material=hm.clone();mats.push(o.material);}});const h=new THREE.Group();h.add(c);h.position.copy(b.g.position);h.scale.copy(b.g.scale);
   const eye=glow(0xff2a6a,4,.9,true);h.add(eye);const ring=sgRingMesh(3.4,0x7ff6ff,.6,.08);h.add(ring);
   scene.add(h);HC.list.push({h,s,mats,eye,ring,hp:(b.core.max||b.def.hp||1500)*.011,max:(b.core.max||b.def.hp||1500)*.011,tx:s*13,flick:0,dead:false});}
  try{SFX.warp&&SFX.warp();}catch(e){}try{cmSay('hc_in','aria',['분신입니다. 저것도 쏩니다 — 분신부터 지우세요!','Decoys. They shoot too — erase the decoys first!'],{pri:5,dur:2.6,cd:30});}catch(e){}}
 const off=_v.copy(b.core.wp).sub(b.g.position);
 for(const c of HC.list){if(c.dead)continue;const p=c.h.position;p.x+=(c.tx-p.x)*Math.min(1,d*2.2);p.y=b.g.position.y+Math.sin(b.ct*1.3+c.s)*1.2;c.h.rotation.z=Math.sin(b.ct*.9+c.s)*.08;
  c.flick-=d;const gl=c.flick>0?(Math.random()<.5?.15:.9):(.36+.08*Math.sin(b.ct*20+c.s*3));for(const m of c.mats)m.opacity=gl;c.eye.position.copy(off).divide(c.h.scale);c.eye.material.opacity=.6+.4*Math.sin(b.ct*9+c.s);
  c.ring.position.copy(c.eye.position);c.ring.scale.setScalar(.6+.4*(c.hp/c.max));
  /* 플레이어 탄 피격 */
  const ez=p.z+off.z;for(const pb of pbs){if(!pb.on)continue;const q=pb.m.position;if(Math.abs(q.z-ez)<7&&Math.hypot(q.x-(p.x+off.x),q.y-(p.y+off.y))<5.6){pb.on=false;pb.m.visible=false;c.hp-=pb.dmg||1;c.flick=.12;
    if(Math.random()<.4)sparks.spawn(q.x,q.y,q.z,rnd(-6,6),rnd(-6,6),rnd(2,8),.5,1.1,1.3,.4,.5,1);}}
  if(c.hp<=0){c.dead=true;const e=V3(p.x+off.x,p.y+off.y,p.z+off.z);for(let k=0;k<3;k++)ring(e.x,e.y,e.z,3+k*2.5,0x7ff6ff,.6+k*.2);explode(e.x,e.y,e.z,3,[.5,1.1,1.3],0x7ff6ff);flash(.2);shake(.8);
   scene.remove(c.h);pop(e.x,e.y+2,e.z,tr('분신 소거!'),'#7ff6ff',true);try{SFX.boom?SFX.boom(e.x):SFX.explode&&SFX.explode(e.x);}catch(x){}
   try{const w=b.core.wp;damageTarget(b.core,(b.core.max||b.def.hp||1500)*.045,w.x,w.y,w.z,true);}catch(x){}try{slowmo(.5,.35);}catch(x){}}}
 HC.list=HC.list.filter(c=>!c.dead);
 /* 분신 공격: 번갈아 눈 레이저(조준 원 → 빛기둥) + 짧은 부채탄 */
 b.hfire-=d;if(b.ct>1.3&&b.ct<DUR-1&&b.hfire<=0&&HC.list.length){b.hfire=(ph?1.25:1.55)/Math.max(.7,diff());const c=HC.list[b.hk++%HC.list.length],p=c.h.position,src=V3(p.x+off.x,p.y+off.y,p.z+off.z);
  const x=clamp(P.x+(P.vx||0)*.3,-BX,BX),y=clamp(P.y+(P.vy||0)*.3,BYL,BYH);c.flick=.25;
  teleLine(src,V3(x,y,0),.8,0xff3070,.06);teleCircle(x,y,1.7,.85,()=>{if(boss===b)bigBeam(src,x,y,1.4,.4,0xff4080);},null,0xff3070);
  for(let k=-2;k<=2;k++){_pnD.set(P.x-src.x,P.y-src.y,-src.z+3).normalize();fireEB(src.x,src.y,src.z+4,(_pnD.x+k*.1)*20,_pnD.y*20,_pnD.z*20,'e');}}
 if(!HC.list.length&&b.ct>1.5){if(!b.hend){b.hend=b.ct;banner(tr('분신 전멸'),tr('본체만 남았다'),'#7ff6ff');}if(b.ct-b.hend>.8)return true;return false;}
 if(b.ct>DUR){/* 남은 분신은 본체로 합쳐지며 탄막 폭발 */for(const c of HC.list){const p=c.h.position,e=V3(p.x+off.x,p.y+off.y,p.z+off.z);for(let q=0;q<16;q++){const a=q/16*TAU;_pnD.set(P.x-e.x+Math.cos(a)*7,P.y-e.y+Math.sin(a)*5,-e.z+3).normalize();fireEB(e.x,e.y,e.z+4,_pnD.x*17,_pnD.y*17,_pnD.z*17,'e');}}
  hcClear(true);return true;}
 return false;};
{const _cw=clearWorld;clearWorld=function(){hcClear(false);pnDetFX(false);return _cw.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{if(HC.list.length&&(!boss||boss.st!=='fight'||boss.cur!=='holoClone'))hcClear(true);if(!boss)pnDetFX(false);}catch(e){}};}
window.__armada.pano153={HC,PNS};
