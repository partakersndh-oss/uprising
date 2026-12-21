/* v19.3 — 안전지대 개편
   [안에서 맞는 문제] 탄 반지름(0.7)·광선 판정 폭(w+0.45)을 고려하지 않고 틈을 뚫어 초록 영역 가장자리에서 피격되던 것을 수정
   · 모든 안전지대: 표시 폭 25~40% 확대 + 탄/광선은 표시 가장자리에서 최소 1.0 더 떨어진 곳부터 생성
   · 협공 광선(armBeams·pincer·sweep·solarFlare): 광선 정지 위치를 '표시 가장자리 + 판정 폭' 기준으로 계산
   [다양화] 포열/태양풍 탄막·기뢰 지대가 매번 다른 형태로 나옴
   · 단일 큰 틈 · 작은 틈 2개 · 가로 띠 틈 · 움직이는 틈(초록 영역과 탄막 전체가 같은 속도로 흐름) · 틈이 중간에 바뀌는 2중 벽 */
'use strict';
const SZ={zones:[],all:[],R:1.0};
/* ---------- 예고 영역 비주얼 전면 교체: 외곽선 없음 · 가장자리 페더 그라데이션 · 충전 스캔 · 잠금 맥동 ---------- */
const SZ_TEX=canvasTex(128,128,(g,w,h)=>{const img=g.createImageData(w,h);const d=img.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x/(w-1),v=y/(h-1);const fx=Math.min(u,1-u)/.28,fy=Math.min(v,1-v)/.2;const ex=Math.min(1,fx),ey=Math.min(1,fy);const a=(ex*ex*(3-2*ex))*(ey*ey*(3-2*ey));const i=(y*w+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=Math.round(255*a);}g.putImageData(img,0,0);},false);
const SZ_SCAN=canvasTex(8,64,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);},false);
const szMat=(col,op)=>new THREE.MeshBasicMaterial({map:SZ_TEX,color:col,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
teleZone=function(x,y,w,h,dur,onDone,color=0xff2050){const g=new THREE.Group();g.position.set(x,y,0);const safe=color===0x40ffc0||color===0x40ff90;
 const base=mesh(planeG(w,h),szMat(color,.16));const core=mesh(planeG(w*.6,h*.9),szMat(color,.12));core.position.z=.03;
 const scan=mesh(planeG(w*.92,Math.min(h,2.2)),new THREE.MeshBasicMaterial({map:SZ_SCAN,color,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));scan.position.set(0,-h/2,.06);
 const dummy=new THREE.Mesh(planeG(1,1),new THREE.MeshBasicMaterial({visible:false}));
 g.add(base,core,scan);scene.add(g);const t={type:'zone',m:g,inner:dummy,fill:dummy,base,core,scan,x,y,w,h,t:0,dur,onDone,col:color,safe};teles.push(t);SZ.all.push(t);return t;};
{const _ut=updateTeles;updateTeles=function(d){_ut(d);for(let i=SZ.all.length-1;i>=0;i--){const t=SZ.all[i];if(!t.m.parent){SZ.all.splice(i,1);continue;}const k=Math.min(1,t.t/t.dur),lock=k>.78;
  const pu=.5+.5*Math.sin(t.t*(lock?26:9));t.base.material.opacity=(t.safe?.07:.07)+(t.safe?.05:.08)*pu+(lock?.06:0);t.core.material.opacity=(t.safe?.05:.06)+.08*k*pu;
  t.scan.position.y=-t.h/2+t.h*k;t.scan.material.opacity=(lock?.3:.6)*(1-k*.4);const sx=1+.04*Math.sin(t.t*7);t.core.scale.set(sx,1,1);
  if(t.safe&&Math.random()<d*18){const px=t.m.position.x+rnd(-t.w/2,t.w/2),py=t.m.position.y+rnd(-t.h/2,t.h/2);sparks.spawn(px,py,0,0,rnd(2,5),0,.4,1,.8,.6,.5,1);}}};}
function szZone(x,y,w,h,dur,o={}){const t=teleZone(x,y,w,h,dur,null,0x40ffc0);t.vx=o.vx||0;t.vy=o.vy||0;SZ.zones.push(t);return t;}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);for(let i=SZ.zones.length-1;i>=0;i--){const t=SZ.zones[i];if(!t.m.parent){SZ.zones.splice(i,1);continue;}if(play){t.m.position.x+=t.vx*d;t.m.position.y+=t.vy*d;}}};}
/* 벽 생성: gaps=[{x,half}] 또는 {y,half} · vx=탄의 가로 속도(움직이는 틈) */
function szWall(z,kind,gaps,o={}){const vz=o.vz||17,vx=o.vx||0,R=SZ.R;const rows=o.rows||[-4,-1.9,.2,2.3,4.4,6.5];const cols=[];for(let x=-12.5;x<=12.5;x+=1.5)cols.push(x);
 const dir=Math.random()<.5?1:-1;if(dir<0)cols.reverse();const ccol=kind==='f'?0xffd040:kind==='b'?0xff8a20:0xb04aff;
 cols.forEach((x,i)=>setTimeout(()=>{if(state!=='play')return;let any=false;for(const y of rows){let skip=false;for(const g of gaps){if(g.x!==undefined&&Math.abs(x-g.x)<g.half+R)skip=true;if(g.y!==undefined&&Math.abs(y-g.y)<g.half+R)skip=true;}if(skip)continue;fireEB(x,y,z,vx,0,vz,kind);any=true;}
  if(any){flare(x,1.2,z+1,7,ccol,.18);for(let k=0;k<3;k++)sparks.spawn(x,rnd(-3,6),z+1,rnd(-3,3),rnd(-3,3),12,1.2,.8,.5,.3,.9,1.5);if(i%4===0)SFX.heavy&&SFX.heavy(x*.6);}},i*22));
 shake(.25);}
const szPick=()=>pick(['single','double','band','move','shift']);
function szCurtain(kind,label){return function(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.mode=szPick();b.tt=1.4;const z=b.core.wp.z+4;b.z=z;
  if(b.mode==='single'){b.gx=clamp(P.x+rnd(-5,5),-8,8);szZone(b.gx,1,5.8,11.5,b.tt+2.8);toast(label+' — 틈을 찾아라!',true);}
  else if(b.mode==='double'){b.g1=clamp(P.x+rnd(-7,-3),-9,9);b.g2=clamp(b.g1+rnd(6,9),-9,9);if(Math.abs(b.g2-b.g1)<5)b.g2=clamp(b.g1-7,-9,9);szZone(b.g1,1,3.8,11.5,b.tt+2.8);szZone(b.g2,1,3.8,11.5,b.tt+2.8);toast(label+' — 작은 틈이 두 곳!',true);}
  else if(b.mode==='band'){b.gy=clamp(P.y+rnd(-2,2),-2.2,4.6);szZone(0,b.gy,26,4.2,b.tt+2.8);toast(label+' — 비어 있는 높이를 찾아라!',true);}
  else if(b.mode==='move'){b.gx=clamp(P.x+rnd(-3,3),-6,6);b.vx=(b.gx>0?-1:1)*2.2;szZone(b.gx,1,5.4,11.5,b.tt+2.8,{vx:b.vx});toast(label+' — 틈이 움직인다! 틈을 따라가라',true);}
  else{b.gx=clamp(P.x+rnd(-5,5),-8,8);b.gx2=clamp(b.gx+(b.gx>0?-1:1)*rnd(5,7),-8,8);szZone(b.gx,1,5.4,11.5,b.tt+1.6);b.z2=null;toast(label+' — 2중 벽 · 틈이 바뀐다!',true);}
  SFX.charge(b.tt,0,.06);}
 if(b.ct>=b.tt&&b.n===1){b.n=2;const z=b.z;
  if(b.mode==='single')szWall(z,kind,[{x:b.gx,half:2.9}]);else if(b.mode==='double')szWall(z,kind,[{x:b.g1,half:1.9},{x:b.g2,half:1.9}]);
  else if(b.mode==='band')szWall(z,kind,[{y:b.gy,half:2.1}]);else if(b.mode==='move')szWall(z,kind,[{x:b.gx,half:2.7}],{vx:b.vx});
  else{szWall(z,kind,[{x:b.gx,half:2.7}]);}}
 if(b.mode==='shift'&&b.n===2&&b.ct>=b.tt+.9){b.n=3;szZone(b.gx2,1,5.4,11.5,1.4+2.8);toast('두 번째 벽 — 틈 이동!',true);}
 if(b.mode==='shift'&&b.n===3&&b.ct>=b.tt+.9+1.4){b.n=4;szWall(b.z,kind,[{x:b.gx2,half:2.7}]);}
 return b.ct>(b.mode==='shift'?b.tt+3.2:b.tt+.8);};}
PAT.curtain=szCurtain('v','포열 탄막');PAT.solarWind=szCurtain('f','태양풍 탄막');
/* 기뢰 지대: 큰 틈 또는 두 틈 */
PAT.minefield=function(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.two=Math.random()<.4;if(b.two){b.g1=clamp(P.x+rnd(-6,-3),-8,8);b.g2=clamp(b.g1+rnd(6,8),-8,8);szZone(b.g1,1,4.4,12,1.5+2.4);szZone(b.g2,1,4.4,12,1.5+2.4);}else{b.gx=clamp(P.x+rnd(-4,4),-7,7);szZone(b.gx,1,6.6,12,1.5+2.4);}
  toast(b.two?'기뢰 지대 — 통로가 두 곳!':'기뢰 지대 — 통로를 찾아 빠져나가세요!',true);SFX.charge(1.2,0,.06);}
 if(b.ct>1.5&&b.n===1){b.n=2;const z=b.g.position.z+3;for(let x=-12;x<=12;x+=2.3){const ok=b.two?(Math.abs(x-b.g1)<2.2+1.3||Math.abs(x-b.g2)<2.2+1.3):Math.abs(x-b.gx)<3.3+1.3;if(ok)continue;for(const y of[-3,.6,4.2])addEnemy('mine',x,y,z,{scale:1,nopop:true,vz:20});}}return b.ct>2.3;};
/* 포격벽: 틈 확대 */
if(PAT.rollingThunder){const _rt=PAT.rollingThunder;PAT.rollingThunder=function(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const dir=Math.random()<.5?1:-1,gap=clamp(P.x+rnd(-4,4),-8,8),cols=[];for(let x=-10;x<=10;x+=2.2)if(Math.abs(x-gap)>2.6+1.2)cols.push(x);if(dir<0)cols.reverse();
   toast('포격벽 — 틈을 찾아라',true);szZone(gap,1,5.2,12,1.1+2.2);
   cols.forEach((x,i)=>sched(.5+i*.09/Dk(),()=>{if(!ok25(b))return;const m=V3(x*.6,b.core.wp.y,b.core.wp.z);for(const y of[-2.2,1,4.2]){_v.set(x-m.x,y-m.y,-m.z).normalize().multiplyScalar(22+stage*.5);fireEB(m.x,m.y,m.z,_v.x,_v.y,_v.z,'b');}if(i%3===0)SFX.heavy&&SFX.heavy(x);}));}
  return b.ct>2.6;};}
/* 협공 광선: 정지 위치 = 표시 가장자리 + 판정 폭 */
const szStop=(half,w)=>half+w+BEAM_HIT+.15;
if(PAT.armBeams)PAT.armBeams=function(b,d,ph){const D=Math.min(1.2,diff());b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const gx=clamp(P.x+rnd(-2.5,2.5),-7,7),tt=1.7/D,ft=1.4,half=2.4,w=.75,s=szStop(half,w);const arms=b.parts.filter(p=>p.alive&&p.kind==='arm');const srcL=(arms.find(p=>p.wp.x<0)||b.core).wp,srcR=(arms.find(p=>p.wp.x>=0)||b.core).wp;
   szZone(gx,1,half*2,12,tt+ft+.3);beamLine(srcL,-12.5,1,PI/2,{tele:tt,fire:ft,w,vx:(gx-s+12.5)/(ft*.7),stopX:gx-s,color:0xff3060});beamLine(srcR,12.5,1,PI/2,{tele:tt,fire:ft,w,vx:-(12.5-gx-s)/(ft*.7),stopX:gx+s,color:0xff3060});
   toast('양팔 주포 협공 — 광선이 닫히기 전에 틈으로!',true);SFX.charge(tt,0,.1);}return beams.length===0&&b.ct>.5;};
if(PAT.pincer)PAT.pincer=function(b,d,ph){const D=Math.min(1.2,diff());b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const gy=clamp(P.y+rnd(-1.5,1.5),-2,4.5),tt=1.7/D,ft=1.4,half=2.3,w=.7,s=szStop(half,w);const ws=b.g.userData.wings.filter(w=>w.visible&&!w.userData.dead);const sw=i=>ws[i]?ws[i].getWorldPosition(V3()):b.core.wp;
   szZone(0,gy,26,half*2,tt+ft+.3);beamLine(sw(0),0,-6,0,{tele:tt,fire:ft,w,vx:0,color:0xff6040});beamLine(sw(1),0,8,0,{tele:tt,fire:ft,w,color:0xff6040});
   const bs=beams.slice(-2);bs[0].vy=(gy-s+6)/(ft*.7);bs[0].stopY=gy-s;bs[1].vy=-(8-gy-s)/(ft*.7);bs[1].stopY=gy+s;toast('상하 협공 광선 — 광선 사이로!',true);SFX.charge(tt,0,.1);}
  if(b.n===1&&b.ct>1.2){b.n=2;const w=b.core.wp;for(let k=0;k<16;k++){const a=k/16*TAU;fireEB(w.x,w.y,w.z+2,Math.cos(a)*7,Math.sin(a)*5,15,'v');}SFX.eshot(0);}return beams.length===0&&b.ct>.5;};
/* 광선 소사(sweep)·태양 플레어: 반대편이 진짜 안전하도록 정지 위치 보정 */
PAT.sweep=function(b,d,ph){const D=diff();b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const side=P.x<0?-1:1,tt=1.6/Math.min(1.2,D),ft=1.3,w=.7,stop=side*(w+BEAM_HIT+.5);teleZone(side*6.8,1,11.6,13,tt,null,0xff2050);beamLine(b.core.wp,side*12.5,1,PI/2,{tele:tt,fire:ft,w,vx:-side*(12.5-Math.abs(stop))/(ft*.75),stopX:stop});
  toast('주포 광역 레이저 — 반대편으로 피하세요!',true);SFX.charge(tt,side*8,.08);}return beams.length===0&&b.ct>.5;};
if(typeof solarFlare==='function')solarFlare=function(){const side=P.x<0?-1:1,tt=1.8/Math.min(1.2,diff()),src=V3(0,30,-260),w=.85,stop=side*(w+BEAM_HIT+.5);teleZone(side*6.9,1,11.4,13,tt,null,0xffa020);beamLine(src,side*12.5,1,PI/2,{tele:tt,fire:1.3,w,vx:-side*(12.5-Math.abs(stop))/(1.3*.75),stopX:stop,color:0xffb030,dmg:20});toast('태양 플레어 — 반대편으로!',true);SFX.charge(tt,side*8,.08);};
/* 베헤모스 주포 과충전: 틈 확대 */
if(PAT.overcharge)PAT.overcharge=function(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;banner('주포 과충전','갑판 전체 소사 — 탄막의 틈을 찾아라!','#ff8040');const two=Math.random()<.4;const gx=clamp(P.x+rnd(-4,4),-8,8),gx2=clamp(gx+(gx>0?-1:1)*rnd(6,8),-8,8);b.gx=gx;
   szZone(gx,1,5.8,11,1.8+1.2);if(two)szZone(gx2,1,5.8,11,1.8+1.2);SFX.charge(1.8,0,.1);
   for(let x=-12;x<=12;x+=3){if(Math.abs(x-gx)<2.9+.5+BEAM_HIT+.2)continue;if(two&&Math.abs(x-gx2)<2.9+.5+BEAM_HIT+.2)continue;beamLine(b.core.wp,x,1,PI/2,{tele:1.8,fire:1.1,w:.5,color:0xff6030,dmg:24});}}
  return b.ct>3.4;};
window.__armada.SZ=SZ;
/* ---------- 전설의 에이스 체력 ×4 (플레이어 강화 반영) ---------- */
{const base=MIDS.legend.hp;const pwK=()=>{const up=(save&&save.up)||{};let k=1;k+=.04*((up.power||0));k+=.03*((up.fleet||0)+(up.shield||0)+(up.bomb||0));k+=.08*(P.tier||0);const wl=P.ws&&P.ws[0]?(P.ws[0].leg?13:P.ws[0].lv||1):1;k+=.03*(wl-1);return Math.min(2.2,k);};
 Object.defineProperty(MIDS.legend,'hp',{configurable:true,get(){return base*4*pwK();},set(v){}});window.__armada.legHpK=pwK;}
/* ---------- 안정화: 비정상 좌표 방어 ---------- */
{const _fe=fireEB;fireEB=function(x,y,z,vx,vy,vz){if(!(isFinite(x)&&isFinite(y)&&isFinite(z)&&isFinite(vx)&&isFinite(vy)&&isFinite(vz)))return null;return _fe.apply(this,arguments);};}
{const _br=beginReveal;beginReveal=function(){const m=P.model;if(!m)return;m.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(m);if(!isFinite(box.min.z)||!isFinite(box.max.z)||box.isEmpty())return;return _br.apply(this,arguments);};}
{const _ur=updateReveal;updateReveal=function(k){if(!rev)return;if(!isFinite(k))k=1;_ur.call(this,k);if(rev&&(!isFinite(rev.plane.constant)||!isFinite(rev.plane2.constant))){console.warn('reveal NaN',k,rev.box.min.z,rev.box.max.z);rev.plane.constant=1e4;rev.plane2.constant=-1e4;}};}
{const _rf=renderFrame;renderFrame=function(){cam.updateMatrixWorld();const e=cam.matrixWorld.elements;let bad=false;for(let i=0;i<16;i++)if(!isFinite(e[i])){bad=true;break;}
 if(bad){console.warn('cam NaN fix');cam.position.set(0,2.2,16);cam.quaternion.identity();cam.lookAt(0,1,-30);if(typeof camRoll!=='undefined')camRoll=0;cam.updateMatrixWorld();}
 return _rf.apply(this,arguments);};}
