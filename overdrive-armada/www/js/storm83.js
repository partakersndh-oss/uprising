/* v21.4 — 심해 행성 탈라사: 폭풍 치는 바다 속 비행
   ① 폭풍: 수면 위 번개(물속까지 번쩍이는 빛 + 갈라지는 번개 줄기 + 먹먹한 천둥) · 거센 물살 줄기 · 일렁이는 빛줄기 · 수면 파도 그림자
   ② 외계 물고기 떼: 3개 무리(각 70마리)가 떼 지어 헤엄 — 꼬리 흔들기 · 무리 전체가 굽이치는 경로 · 기체가 다가가면 흩어짐 · 번개에 비늘 반짝
   ③ 거대 고래 통과('whale' 이벤트): 초대형 고래가 화면 한쪽을 꽉 채우며 스쳐 지나감 — 몸통에 닿으면 피해, 아슬아슬하게 비켜 가면 보너스
      경고는 외곽선 대신 고래 울음 + 다가오는 실루엣 + 그쪽 화면이 서서히 어두워지는 그림자 */
'use strict';
const ST={fl:0,next:3,wind:0,schools:[],big:null,hitT:0};
/* ---------- ① 폭풍 ---------- */
function stInit(){if(ST.ok||typeof DP==='undefined')return;ST.ok=true;
 /* 번개 섬광판(수면 위) */
 ST.flash=new THREE.Mesh(new THREE.PlaneGeometry(900,420),new THREE.MeshBasicMaterial({color:0xcfeaff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));ST.flash.position.set(0,150,-420);DP.g.add(ST.flash);
 /* 번개 줄기 */
 ST.boltG=new THREE.BufferGeometry();ST.boltG.setAttribute('position',new THREE.BufferAttribute(new Float32Array(120*3),3));ST.bolt=new THREE.LineSegments(ST.boltG,new THREE.LineBasicMaterial({color:0xe8f6ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,fog:false}));ST.bolt.frustumCulled=false;DP.g.add(ST.bolt);
 /* 물살 줄기 */
 const n=220,p=new Float32Array(n*6);ST.sk=[];for(let i=0;i<n;i++)ST.sk.push({x:rnd(-60,60),y:rnd(-14,34),z:rnd(-240,20),l:rnd(3,9),v:rnd(.7,1.4)});
 ST.skG=new THREE.BufferGeometry();ST.skG.setAttribute('position',new THREE.BufferAttribute(p,3));ST.skM=new THREE.LineSegments(ST.skG,new THREE.LineBasicMaterial({color:0xa8dcf0,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));ST.skM.frustumCulled=false;DP.g.add(ST.skM);
 /* 수면 파도 그림자 띠 */
 ST.waves=[];for(let k=0;k<7;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(520,rnd(14,30)),new THREE.MeshBasicMaterial({color:0x021018,transparent:true,opacity:.22,depthWrite:false,fog:false}));m.rotation.x=PI/2;m.position.set(0,58,-80-k*70);DP.g.add(m);ST.waves.push(m);}
 stFishInit();}
function stBolt(){const a=ST.boltG.attributes.position.array;let i=0;const seg=(x0,y0,x1,y1,z)=>{if(i>=a.length-6)return;a[i++]=x0;a[i++]=y0;a[i++]=z;a[i++]=x1;a[i++]=y1;a[i++]=z;};
 const z=-rnd(260,420);let x=rnd(-220,220),y=190;const fork=(x,y,dep)=>{let n=0;while(y>62&&n++<14){const nx=x+rnd(-16,16),ny=y-rnd(8,16);seg(x,y,nx,ny,z);if(dep<2&&Math.random()<.22)fork(nx,ny,dep+1);x=nx;y=ny;}};fork(x,y,0);
 for(;i<a.length;i++)a[i]=0;ST.boltG.attributes.position.needsUpdate=true;ST.bx=x;}
function stThunder(pan){if(!AU.ctx||AU.muted)return;const t=AU.ctx.currentTime;nz(2.2,.16,260,60,'lowpass',{at:t+.15,atk:.05,rev:1,pan,must:true});vo('sine',55,28,1.8,.2,{at:t+.15,atk:.04,must:true});nz(.12,.06,1800,500,'bandpass',{at:t,pan,must:true});}
/* ---------- ② 물고기 떼 ---------- */
function stFishGeo(){const body=new THREE.ConeGeometry(.22,1.1,5);body.rotateX(PI/2);body.scale(.55,1,1);const tail=new THREE.ConeGeometry(.26,.5,3);tail.rotateX(-PI/2);tail.scale(.2,1,1);tail.translate(0,0,-.75);
 const fin=new THREE.ConeGeometry(.12,.4,3);fin.scale(.2,1,1);fin.translate(0,.3,0);return THREE.BufferGeometryUtils.mergeBufferGeometries([body,tail,fin].map(g=>g.index?g.toNonIndexed():g),false);}
function stFishInit(){const geo=stFishGeo();const cols=[[0x60f0ff,0xb0ffff],[0xffb060,0xfff0a0],[0xd080ff,0xffc0ff]];
 for(let s=0;s<3;s++){const N=70;const mat=new THREE.MeshStandardMaterial({color:0xffffff,emissive:cols[s][0],emissiveIntensity:.55,metalness:.6,roughness:.3,flatShading:true});
  const im=new THREE.InstancedMesh(geo,mat,N);im.frustumCulled=false;const c=new THREE.Color();const f=[];for(let i=0;i<N;i++){c.setHex(cols[s][0]).lerp(new THREE.Color(cols[s][1]),Math.random());im.setColorAt(i,c);
   f.push({ox:rnd(-1,1),oy:rnd(-1,1),oz:rnd(-1,1),ph:rnd(0,6),sp:rnd(.8,1.25),sc:rnd(.7,1.3)});}
  DP.g.add(im);ST.schools.push({im,f,t:rnd(0,20),on:false,wait:1+s*2.5,scat:0});}}
const _stD=new THREE.Object3D();
function stSchoolStart(S){S.on=true;S.t=0;S.dir=Math.random()<.5?1:-1;S.mode=Math.random()<.5?'cross':'along';S.y=rnd(-1,6);S.z=rnd(-70,-22);S.x0=rnd(-9,9);S.amp=rnd(2,5);S.spd=rnd(9,14);S.im.visible=true;}
function stFishUpdate(d){for(const S of ST.schools){if(!S.on){S.wait-=d;if(S.wait<=0)stSchoolStart(S);else{S.im.visible=false;}continue;}S.t+=d;
  let cx,cy,cz,hx,hz;if(S.mode==='cross'){cx=-S.dir*34+S.dir*S.spd*S.t;cz=S.z+Math.sin(S.t*.7)*8;hx=S.dir*S.spd;hz=Math.cos(S.t*.7)*5.6;}else{cx=S.x0+Math.sin(S.t*.6)*S.amp*2;cz=-150+S.spd*2.4*S.t;hx=Math.cos(S.t*.6)*S.amp*1.2;hz=S.spd*2.4;}
  cy=S.y+Math.sin(S.t*.9)*1.8;const pd=Math.hypot(cx-P.x,cy-P.y,cz);S.scat+=((pd<9?1:0)-S.scat)*Math.min(1,d*(pd<9?6:1.2));const R=3.2+S.scat*5.5;const yaw=Math.atan2(hx,hz);
  for(let i=0;i<S.f.length;i++){const f=S.f[i];const w=S.t*2.2*f.sp+f.ph;const x=cx+f.ox*R+Math.sin(w*.7)*.5,y=cy+f.oy*R*.55+Math.cos(w*.9)*.35,z=cz+f.oz*R*1.3+Math.sin(w*.5)*.6;
   _stD.position.set(x,y,z);_stD.rotation.set(Math.sin(w*.9)*.12,yaw+Math.sin(w*5)*.28+S.scat*f.ox*1.2,Math.sin(w*5)*.15);_stD.scale.setScalar(f.sc*(1+ST.fl*.25));_stD.updateMatrix();S.im.setMatrixAt(i,_stD.matrix);}
  S.im.instanceMatrix.needsUpdate=true;S.im.material.emissiveIntensity=.55+ST.fl*1.6;
  if((S.mode==='cross'&&Math.abs(cx)>40)||(S.mode==='along'&&cz>30)){S.on=false;S.wait=rnd(2.5,6);S.im.visible=false;}}}
/* ---------- ③ 거대 고래 통과 ---------- */
const stProf=t=>t<.3?7.2*(.3+.7*Math.pow(Math.sin(t/.3*PI/2),.6)):7.2*(.1+.9*Math.pow(1-(t-.3)/.7,1.35));
function stShade(){let e=document.getElementById('stShade');if(!e){e=document.createElement('div');e.id='stShade';e.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .9s';document.body.appendChild(e);}return e;}
function stWhaleStart(){if(ST.big||typeof WH==='undefined'||!WH.ok||!DP.on)return;const side=P.x<0?-1:1;/* 플레이어가 있는 쪽으로 와서 비키게 만든다 */const S=1.12;
 const g=new THREE.Group();const body=new THREE.Mesh(WH.geo,whMat(.9));g.add(body);g.scale.setScalar(S);g.rotation.y=-PI/2;const cx=side*7.4,cy=1.6;g.position.set(cx,cy,-430);DP.g.add(g);
 ST.big={g,S,side,cx,cy,t:0,v:46,near:false,hit:false,done:false};const sh=stShade();sh.style.background=`linear-gradient(${side>0?'270deg':'90deg'},rgba(0,6,14,.62) 0,rgba(0,6,14,.38) 34%,rgba(0,6,14,0) 62%)`;sh.style.opacity=1;
 banner(tr('거대 고래 접근'),tr(side>0?'오른쪽을 가득 메운다 — 왼쪽으로 비켜라':'왼쪽을 가득 메운다 — 오른쪽으로 비켜라'),'#7fe8ff');try{whCall(side*.6);setTimeout(()=>whCall(side*.6),900);}catch(e){}shake(.4);}
function stWhaleUpdate(d){const B=ST.big;if(!B)return;B.t+=d;const L=60*B.S;
 /* 멀리서는 빠르게, 스칠 때는 묵직하게 */
 const nose=B.g.position.z+L/2;B.v=nose<-60?120:34;B.g.position.z+=B.v*d;B.g.position.y=B.cy+Math.sin(B.t*.8)*.5;B.g.rotation.z=Math.sin(B.t*.5)*.05;
 const tail=B.g.position.z-L/2;const span=nose>0&&tail<0;
 if(span){const t=clamp(nose/L,0,1),r=stProf(t)*B.S;const dx=(P.x-B.cx)/r,dy=(P.y-B.g.position.y)/(r*.82);const q=Math.hypot(dx,dy);ST.hitT-=d;
  if(q<1&&P.alive&&ST.hitT<=0){ST.hitT=.7;B.hit=true;const s0=P.shield;P.inv=0;hurt(22);crashFX&&crashFX(P.x,P.y,Math.max(8,s0-P.shield),0x7fe8ff);P.x=clamp(B.cx-B.side*(r+1.2),-BX,BX);shake(1);SFX.megaBoom&&SFX.megaBoom();}
  else if(q<1.28&&!B.hit){B.near=true;}
  if(Math.random()<.5){const a=rnd(0,TAU);sparks.spawn(B.cx+Math.cos(a)*r,B.g.position.y+Math.sin(a)*r*.82,rnd(-2,2),-B.side*rnd(2,6),rnd(-1,2),rnd(6,14),.6,1,1,.5,.8,1);}
  if(!B.rumble||B.t-B.rumble>.5){B.rumble=B.t;shake(.18);if(AU.ctx&&!AU.muted)vo('sine',44,36,.6,.16,{atk:.1,must:true});}}
 if(tail>4&&!B.done){B.done=true;stShade().style.opacity=0;if(!B.hit&&P.alive){const bonus=B.near?800:300;run.score+=bonus;pop(P.x,P.y+1.6,0,tr(B.near?'아슬아슬 회피!':'고래 회피')+' +'+bonus,'#7fffc0',true);if(B.near)SFX.nearPass&&SFX.nearPass(P.x);}}
 if(tail>90){DP.g.remove(B.g);ST.big=null;}}
function stWhaleClear(){if(ST.big){DP.g.remove(ST.big.g);ST.big=null;}const e=document.getElementById('stShade');if(e)e.style.opacity=0;}
/* ---------- 갱신 ---------- */
function stUpdate(d,play){if(typeof DP==='undefined'||!DP.on){if(ST.big)stWhaleClear();return;}stInit();const f=42*SECTORS.deep.spd*(boss?.3:1);
 /* 번개 */
 ST.next-=d;if(ST.next<=0){ST.next=rnd(2.2,6);ST.fl=1;ST.dbl=Math.random()<.45?.16:0;stBolt();stThunder(clamp(ST.bx/220,-.8,.8));}
 if(ST.dbl>0){ST.dbl-=d;if(ST.dbl<=0)ST.fl=Math.max(ST.fl,.8);}ST.fl=Math.max(0,ST.fl-d*2.6);const fl=ST.fl*ST.fl;
 ST.flash.material.opacity=fl*.5;ST.bolt.material.opacity=Math.min(1,ST.fl*1.6);try{hemi.intensity=(DP.hiDeep??(DP.hiDeep=hemi.intensity))+fl*1.3;}catch(e){}
 for(const R of DP.rays||[]){R.r.material.opacity=Math.min(.6,R.r.material.opacity*(1+.5*Math.sin(clock*3.1+R.ph)*.15)+fl*.25);R.r.rotation.z+=Math.sin(clock*.9+R.ph)*d*.12;}
 /* 물살 */
 ST.wind=Math.sin(clock*.23)*14+Math.sin(clock*.71)*5;const a=ST.skG.attributes.position.array;let i=0;for(const s of ST.sk){s.z+=(f*1.5+30)*s.v*d;s.x+=ST.wind*s.v*d;s.y-=3*d;if(s.z>24||Math.abs(s.x)>70){s.z=rnd(-240,-160);s.x=rnd(-60,60);s.y=rnd(-14,34);}
  a[i++]=s.x;a[i++]=s.y;a[i++]=s.z;a[i++]=s.x-ST.wind*.02*s.l;a[i++]=s.y+.06*s.l;a[i++]=s.z-s.l;}ST.skG.attributes.position.needsUpdate=true;ST.skM.material.opacity=.2+fl*.25;
 for(const w of ST.waves){w.position.z+=(f*.5+18)*d;w.position.x=Math.sin(clock*.3+w.position.z*.01)*30;if(w.position.z>40)w.position.z-=490;w.material.opacity=.07+.04*Math.sin(clock+w.position.z*.02);}
 stFishUpdate(d);if(play)stWhaleUpdate(d);}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{stUpdate(d,play);}catch(e){console.warn('storm',e);}};}
{const _se=startEvent;startEvent=function(k){if(k==='whale'){if(boss||mid||(typeof FK!=='undefined'&&FK.on)||(typeof TURN!=='undefined'&&TURN)){setTimeout(()=>{if(state==='play'&&DP.on)startEvent('whale');},3000);return;}stWhaleStart();return;}return _se.apply(this,arguments);};}
{const _mp=makePlan;makePlan=function(sc){const p=_mp(sc);if(sc===SECTORS.deep){p.push({t:22.5,ev:'whale'},{t:52,ev:'whale'});p.sort((a,b)=>a.t-b.t);}return p;};}
{const _as=applySector;applySector=function(sc){_as.apply(this,arguments);stWhaleClear();if(sc===SECTORS.deep){stInit();try{DP.hiDeep=hemi.intensity;}catch(e){}}};}
{const _cw=clearWorld;clearWorld=function(){stWhaleClear();return _cw.apply(this,arguments);};}
window.__armada.st=ST;
