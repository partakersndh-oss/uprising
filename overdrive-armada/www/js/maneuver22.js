/* 오버드라이브 아마다 — v17.2 기동 시네마틱 2.0
   [기체]
   · 예비 동작: 기동 직전 0.7초 동안 반대쪽으로 살짝 기울었다가 진입
   · 스프링 자세 제어: 뱅크 / 요 / 피치가 관성을 갖고 따라가며, 종료 시 살짝 되튕기고 안정
   · 선회 시 기수가 선회 방향으로 돌아가고(요), 상승·하강 시 기수가 크게 들리거나 숙여짐
   [카메라]
   · 기체를 중심으로 한 구면 궤도 이동 — 직선 보간이 아니라 호를 그리며 돌아감
   · 기동 중 천천히 계속 흐르는 돌리(dolly) 이동, 프레임레이트와 무관한 감쇠 블렌드
   · 우선회 → 좌측 상단에서 기체 윗면 / 급상승 → 하단에서 배면 / 급강하 → 상단에서 등면 / 롤 → 측후방
   [연출]
   · 정점 슬로모션, 날개 끝 베이퍼, 애프터버너, 아나모픽 렌즈 스트릭, 얇은 레터박스, 기동음
   · 항법 HUD 재설계: 헤딩 테이프 / 피치 래더 + 방위 표시 (HDG 000 ▸ 054)
   [스테이지]
   · 섹터마다 고유한 기동 시나리오 (선회 · S-커브 · 임멜만 턴 · 스플릿-S · 배럴 롤)
   · 보스 · 중간 보스 교전 중에는 기동을 미뤘다가 안전할 때 실행 */
'use strict';
const MV={w:0,slowDone:false,lbOn:false,last:null,queue:[],pend:null,rx:0,ry:0,rz:0,vx:0,vy:0,vz:0,ndc:null,combo:null};
const _mvS=V3(),_mvP=V3(),_mvL=V3(),_mvQ=V3(),_mvO=V3();
const smooth=k=>k*k*(3-2*k),smoother=k=>k*k*k*(k*(k*6-15)+10);
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
/* v17.7 지속 상승/하강: 당겨올림 → 긴 상승 유지 → 수평 복귀 */
const vPlat=k=>ss(0,.16,k)*(1-ss(.82,1,k));
/* ---------- 스타일 · HUD ---------- */
{const st=document.createElement('style');st.textContent=`
#mvLb{position:fixed;inset:0;pointer-events:none;z-index:3}#mvLb i{position:absolute;left:0;right:0;height:0;background:linear-gradient(#000,rgba(0,0,0,.82));transition:height .6s cubic-bezier(.2,.8,.2,1)}#mvLb i:first-child{top:0}#mvLb i:last-child{bottom:0;transform:scaleY(-1)}#mvLb.on i{height:5.5vh}
#mvStreak{position:fixed;left:-20%;right:-20%;top:50%;height:2px;pointer-events:none;z-index:3;opacity:0;background:linear-gradient(90deg,transparent,rgba(120,200,255,.0) 20%,rgba(150,215,255,.85) 50%,rgba(120,200,255,0) 80%,transparent);filter:blur(.6px);box-shadow:0 0 18px 4px rgba(90,170,255,.35);mix-blend-mode:screen}
#turnHud{top:30%!important;width:min(78vw,360px)}
#turnHud .cv{display:none}
#turnHud .mvTape{position:relative;height:34px;margin:0 auto;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
#turnHud .mvTape i{position:absolute;inset:0 -60px;background:repeating-linear-gradient(90deg,rgba(150,225,255,.75) 0 1px,transparent 1px 12px),repeating-linear-gradient(90deg,rgba(190,240,255,.95) 0 2px,transparent 2px 60px);background-size:12px 9px,60px 17px;background-repeat:repeat-x;background-position:0 100%,0 100%;animation:mvTapeR 1.1s linear infinite}
#turnHud.l .mvTape i{animation-name:mvTapeL}
#turnHud.v .mvTape{height:64px;width:120px;-webkit-mask:linear-gradient(transparent,#000 25%,#000 75%,transparent);mask:linear-gradient(transparent,#000 25%,#000 75%,transparent)}
#turnHud.v .mvTape i{inset:-60px 0;background:repeating-linear-gradient(0deg,rgba(150,225,255,.75) 0 1px,transparent 1px 12px),repeating-linear-gradient(0deg,rgba(190,240,255,.95) 0 2px,transparent 2px 60px);background-size:44px 12px,90px 60px;background-repeat:repeat-y;background-position:50% 0,50% 0;animation:mvTapeU 1.1s linear infinite}
#turnHud.v.d .mvTape i{animation-name:mvTapeD}
#turnHud .mvCaret{position:absolute;left:50%;top:0;bottom:0;width:0;border-left:1px solid #ffd27a;box-shadow:0 0 8px #ffb84a}
#turnHud.v .mvCaret{left:0;right:0;top:50%;bottom:auto;width:auto;height:0;border-left:0;border-top:1px solid #ffd27a}
#turnHud .mvArr{position:absolute;top:50%;transform:translateY(-50%);font:300 26px/1 system-ui;color:#ffd27a;text-shadow:0 0 10px #ffb84a;animation:mvBlink .55s steps(2) infinite}
#turnHud .mvArr.a{right:2px}#turnHud.l .mvArr.a{right:auto;left:2px}#turnHud.v .mvArr.a{left:50%;right:auto;top:-4px;transform:translateX(-50%)}#turnHud.v.d .mvArr.a{top:auto;bottom:-4px}
#turnHud b{margin-top:12px!important;font:700 13px/1 system-ui,sans-serif!important;letter-spacing:7px!important;color:#eaf8ff!important;text-shadow:0 0 12px rgba(80,180,255,.6)}
#turnHud small{margin-top:7px!important;font:500 10px/1 ui-monospace,Menlo,monospace!important;letter-spacing:3px!important;color:#8cc8e8!important}
#turnHud .mvBrg{display:block;margin-top:6px;font:600 11px/1 ui-monospace,Menlo,monospace;letter-spacing:2px;color:#ffd27a}
#turnHud.on{animation:mvIn .35s cubic-bezier(.2,.8,.2,1)}
@keyframes mvTapeR{to{background-position:-60px 100%,-60px 100%}}@keyframes mvTapeL{to{background-position:60px 100%,60px 100%}}
@keyframes mvTapeU{to{background-position:50% 60px,50% 60px}}@keyframes mvTapeD{to{background-position:50% -60px,50% -60px}}
@keyframes mvBlink{50%{opacity:.25}}@keyframes mvIn{from{opacity:0;letter-spacing:14px;transform:translate(-50%,-50%) scaleX(1.15)}}`;document.head.appendChild(st);
 const lb=document.createElement('div');lb.id='mvLb';lb.innerHTML='<i></i><i></i>';document.body.appendChild(lb);
 const sk=document.createElement('div');sk.id='mvStreak';document.body.appendChild(sk);
 const th=$('turnHud');if(th&&!th.querySelector('.mvTape')){const tp=document.createElement('div');tp.className='mvTape';tp.innerHTML='<i></i><span class="mvCaret"></span><span class="mvArr a">›</span>';th.insertBefore(tp,th.firstChild);const br=document.createElement('span');br.className='mvBrg';th.appendChild(br);}}
/* ---------- 콤보 기동 · 시나리오 ---------- */
const MV_COMBO={scurve:{lab:['S-커브 회피 기동','S-CURVE EVASION']},immelmann:{lab:['임멜만 턴','IMMELMANN TURN']},splits:{lab:['스플릿-S','SPLIT-S MANEUVER']}};
const MV_PLAN={nebula:[[11,'right'],[29,'scurve'],[49,'climb']],asteroid:[[12,'left'],[38,'splits'],[54,'right']],void:[[10,'dive'],[27,'scurve'],[47,'immelmann']],
 fleet:[[13,'right'],[39,'immelmann'],[53,'left']],storm:[[11,'roll'],[28,'scurve'],[48,'dive']],wreck:[[12,'climb'],[38,'scurve'],[53,'right']],
 solar:[[11,'left'],[29,'splits'],[52,'scurve']],dread:[[12,'dive'],[38,'immelmann'],[54,'scurve']],warfront:[[10,'right'],[29,'scurve'],[47,'splits']],
 canyon:[[9,'left'],[28,'scurve'],[45,'right'],[61,'scurve']],bio:[[12,'roll'],[29,'scurve'],[48,'climb']],yard:[[11,'dive'],[38,'immelmann'],[53,'left']],
 hyper:[[17,'roll'],[28,'scurve'],[47,'roll']],vortex:[[20,'roll'],[45,'roll']],abyss:[[11,'dive'],[33,'splits'],[47,'scurve']]};
function sectKeyOf(sc){for(const k in SECTORS)if(SECTORS[k]===sc)return k;return null;}
{const _mp=makePlan;makePlan=function(sc){const p=_mp(sc).filter(e=>!(e.ev==='turn'||(typeof e.ev==='string'&&e.ev.startsWith('turn_'))));
  const k=sectKeyOf(sc);const plan=MV_PLAN[k]||[[12,'auto'],[30,'scurve'],[50,'auto']];const bt=(p.find(e=>e.ev==='boss')||{t:99}).t;
  for(const [t,kind] of plan)if(t<bt-5)p.push({t,ev:'turn_'+kind});p.sort((a,b)=>a.t-b.t);return p;};}
/* ---------- startTurn 확장: 콤보 · 교전 중 지연 · HUD ---------- */
const deg=r=>((Math.round(r*57.2958)%360)+360)%360,pad3=n=>String(n).padStart(3,'0');
{const _st=startTurn;startTurn=function(kind,opt){if(TURN||state!=='play'||!run)return;
  if((boss&&boss.st!=='dying')||mid){if(!(opt&&opt.chain))MV.pend={kind:kind||'auto',t:7};return;}
  let seq=null,combo=null;
  if(MV_COMBO[kind]){combo=kind;const L=typeof heading!=='undefined'&&heading>.3?'right':typeof heading!=='undefined'&&heading<-.3?'left':pick(['left','right']);const R=L==='left'?'right':'left';
   seq=kind==='scurve'?[L,R]:kind==='immelmann'?['climb','roll']:['roll','dive'];kind=seq.shift();}
  const r=_st.call(this,kind);if(!TURN)return r;const T=TURN;
  if(T.kind==='climb'||T.kind==='dive')T.dur=5.4;
  if(opt&&opt.chain){T.warn=.32;T.chain=1;$('turnHud').classList.remove('on');}
  else{MV.queue=seq||[];MV.combo=combo;
   const th=$('turnHud');th.classList.remove('l','v','d');if(kind==='left')th.classList.add('l');if(kind==='climb'||kind==='dive')th.classList.add('v');if(kind==='dive')th.classList.add('d');if(kind==='roll')th.classList.add(T.dir<0?'l':'r');
   if(combo){th.querySelector('b').textContent=MV_COMBO[combo].lab[0];th.querySelector('small').textContent=MV_COMBO[combo].lab[1];}
   const h0=deg(-heading),p0=Math.round(pitchH*57.3);const br=th.querySelector('.mvBrg');
   br.textContent=(kind==='left'||kind==='right')?`HDG ${pad3(h0)} ▸ ${pad3(deg(-(heading+T.dir*.95)))}`:(kind==='climb'||kind==='dive')?`PITCH ${p0>=0?'+':''}${p0}° ▸ ${T.dir>0?'+':'−'}43°`:`ROLL 360° · ${T.dir<0?'PORT':'STBD'}`;
   T.warn=1.9;}
  if(AU.ctx){const t=AU.ctx.currentTime+T.warn;vo('sawtooth',62,170,2.4,.045,{at:t-.15,atk:.45,lp:500,lp1:2600,rev:.45,must:true});nz(2,.09,500,4600,'bandpass',{at:t-.1,atk:.55,q:1.1,rev:.5,must:true});vo('sine',38,30,1.6,.08,{at:t,atk:.05,rev:.2,must:true});}
  return r;};}
/* ---------- 체이스 카메라 (v17.4): 기체와 한 몸처럼 움직이는 스프링 카메라 ----------
   · 진입: 카메라가 반 박자 늦게 따라가 기체가 화면에서 선회 방향으로 밀려나감 (기체가 실제로 '움직이는' 느낌)
   · 정점: 카메라가 선회 바깥쪽으로 돌아 기체 윗면/배면을 비추고, 기체 뱅크의 55%만큼 함께 기울어 수평선이 크게 꺾임
   · 탈출: 스프링이 살짝 넘쳤다가 원래 추적 위치로 착지
   모든 값은 같은 시간축(T.k)과 기체 자세 스프링에 묶여 있어 화면과 기체가 따로 놀지 않음 */
const CAMS={ox:0,oy:0,yaw:0,pit:0,lx:0,ly:0,fov:0,vox:0,voy:0,vyaw:0,vpit:0,vlx:0,vly:0,vfov:0};
function mvCamTarget(T){const z={ox:0,oy:0,yaw:0,pit:0,lx:0,ly:0,fov:0};if(!T||state!=='play'||(boss&&boss.tf))return z;
 if(T.t<T.warn){const a=Math.max(0,(T.t-(T.warn-.5))/.5);z.fov=-2.5*a;return z;}   /* 진입 직전 살짝 당겨 긴장감 */
 const k=T.k||0,d=T.dir,b=Math.sin(k*PI),e1=Math.sin(PI*Math.min(1,k/.55)),kick=Math.exp(-((k-.08)**2)/.004);
 z.fov=6*kick+4*b;
 if(T.kind==='left'||T.kind==='right'){z.ox=-d*2.6*e1;z.yaw=-d*.46*b;z.pit=.08*b;z.lx=d*2.2*b;z.ly=.2*b;}
 else if(T.kind==='climb'){const p=vPlat(k);z.oy=-2.2*p;z.pit=-.36*p;z.yaw=.14*p;z.ly=1.2*p;z.fov=6*kick+6*p;}
 else if(T.kind==='dive'){const p=vPlat(k);z.oy=2.4*p;z.pit=.44*p;z.yaw=.14*p;z.ly=-1.2*p;z.fov=6*kick+6*p;}
 else{z.yaw=-d*.38*b;z.ox=-d*1.2*b;z.pit=.06*b;}
 return z;}
const wrapA=a=>{while(a>PI)a-=TAU;while(a<-PI)a+=TAU;return a;};
const _cF=V3(),_cR=V3(),_cU=V3(),_cUp=V3(0,1,0);
{const _rf=renderFrame;renderFrame=function(){const T=typeof TURN!=='undefined'?TURN:null;const rd=Math.min(.05,MV.dt||.016);
  const tg=mvCamTarget(T);const K=62,C=12.5;let act=0;
  for(const q of['ox','oy','yaw','pit','lx','ly','fov']){const vq='v'+q;CAMS[vq]+=((tg[q]-CAMS[q])*K-CAMS[vq]*C)*rd;CAMS[q]+=CAMS[vq]*rd;act+=Math.abs(CAMS[q])+Math.abs(CAMS[vq])*.1;}
  MV.w=Math.min(1,act/1.5);const sk=$('mvStreak');
  if(act>.003&&state==='play'&&!(typeof cine!=='undefined'&&cine)&&!(boss&&boss.tf)){P.grp.getWorldPosition(_mvS);
   _cF.copy(look).sub(cam.position).normalize();_cR.crossVectors(_cF,_cUp).normalize();_cU.crossVectors(_cR,_cF).normalize();
   cam.position.addScaledVector(_cR,CAMS.ox).addScaledVector(_cU,CAMS.oy);
   _mvO.copy(cam.position).sub(_mvS);const r0=_mvO.length(),yaw0=Math.atan2(_mvO.x,_mvO.z),pit0=Math.asin(Math.max(-1,Math.min(1,_mvO.y/r0)));
   const yaw=yaw0+CAMS.yaw,pit=Math.max(-1.2,Math.min(1.2,pit0+CAMS.pit));
   cam.position.set(_mvS.x+Math.sin(yaw)*Math.cos(pit)*r0,_mvS.y+Math.sin(pit)*r0,_mvS.z+Math.cos(yaw)*Math.cos(pit)*r0);
   const lw=Math.min(1,(Math.abs(CAMS.yaw)+Math.abs(CAMS.pit))*3);_mvL.set(_mvS.x+CAMS.lx,_mvS.y+CAMS.ly,_mvS.z-2.5);_mvP.copy(look).addScaledVector(_cR,CAMS.lx*.6).addScaledVector(_cU,CAMS.ly*.6).lerp(_mvL,lw*.85);
   cam.lookAt(_mvP);cam.fov+=CAMS.fov;cam.updateProjectionMatrix();cam.updateMatrixWorld();MV.ndc=_mvQ.copy(_mvS).project(cam).toArray().map(v=>+v.toFixed(2));
   const L=T||MV.last;const b=L&&L.bell||0;sk.style.opacity=(MV.w*b*.5).toFixed(3);if(L)sk.style.transform=`translateX(${(-(L.dir||1)*((L.k||0)-.5)*60).toFixed(1)}%) rotate(${((L.kind==='climb'||L.kind==='dive')?0:-(L.dir||0)*b*8).toFixed(1)}deg)`;
   const v0=FX.uVig.value;FX.uVig.value=v0+MV.w*.45;try{return _rf.apply(this,arguments);}finally{FX.uVig.value=v0;}}
  if(sk.style.opacity!=='0')sk.style.opacity='0';return _rf.apply(this,arguments);};}
/* ---------- 기체 자세 (스프링) · 효과 ---------- */
let mvFxT=0;
function mvTarget(T){if(!T||state!=='play')return[0,0,0];const d=T.dir;
 if(T.t<T.warn){if(T.chain)return[MV.rx*.6,MV.ry*.6,MV.rz*.6];const a=Math.max(0,(T.t-(T.warn-.7))/.7);const s=Math.sin(a*PI*.5)*(1-Math.max(0,(T.t-(T.warn-.12))/.12));
  if(T.kind==='left'||T.kind==='right')return[.05*s,d*.1*s,d*.2*s];if(T.kind==='climb'||T.kind==='dive')return[-d*.16*s,0,0];return[0,0,d*.15*s];}
 const b=T.bell||0,k=T.k||0;
 if(T.kind==='left'||T.kind==='right')return[b*.14,-d*b*.6,-d*b*1.18];
 if(T.kind==='climb'||T.kind==='dive'){const p=vPlat(k);return[d*p*1.08,Math.sin(k*TAU*2)*.05*p,Math.sin(k*TAU*1.5)*.14*p];}
 return null;}
function mvTick(d,rd){MV.dt=rd;const T=typeof TURN!=='undefined'?TURN:null;const g=P.grp;
 if(MV.pend&&!T&&state==='play'){MV.pend.t-=rd;if(!(boss&&boss.st!=='dying')&&!mid){const k=MV.pend.kind;MV.pend=null;startTurn(k);}else if(MV.pend.t<=0)MV.pend=null;}
 if(!T&&MV.queue.length&&state==='play'){const k=MV.queue.shift();startTurn(k,{chain:true});}
 const wobOn=typeof wob!=='undefined'&&wob>0;
 if(T&&state==='play'){MV.last=T;}
 const tg=mvTarget(T);
 if(tg&&!(T&&T.kind==='roll'&&T.t>=T.warn)){const K=70,C=(typeof NE!=='undefined'&&NE.on)?16:13.5,f=Math.min(rd,.05);
  MV.vx+=((tg[0]-MV.rx)*K-MV.vx*C)*f;MV.vy+=((tg[1]-MV.ry)*K-MV.vy*C)*f;MV.vz+=((tg[2]-MV.rz)*K-MV.vz*C)*f;MV.rx+=MV.vx*f;MV.ry+=MV.vy*f;MV.rz+=MV.vz*f;
  const active=T||Math.abs(MV.rx)+Math.abs(MV.ry)+Math.abs(MV.rz)+Math.abs(MV.vx)+Math.abs(MV.vz)>.004;
  if(active&&!wobOn){g.rotation.x=MV.rx;g.rotation.y=MV.ry;g.rotation.z=MV.rz;}else if(!active){g.rotation.y*=Math.pow(.02,rd);}}
 else{MV.rx=g.rotation.x;MV.ry=g.rotation.y;MV.rz=g.rotation.z;MV.vx=MV.vy=MV.vz=0;}
 if(T&&state==='play'&&T.t>=T.warn&&T.bell!==undefined){const b=T.bell,d0=T.dir,k=T.k||0;
  if(!MV.slowDone&&k>.3&&T.kind!=='roll'&&!T.chain){MV.slowDone=true;SFX.whoosh&&SFX.whoosh(d0*6);}
  if(!MV.lbOn){MV.lbOn=true;$('mvLb').classList.add('on');}
  mvFxT-=rd;if(mvFxT<=0&&b>.2){mvFxT=.022;for(const sx of[-1,1]){_mvQ.set(sx*2.3,.05,.6);g.localToWorld(_mvQ);sparks.spawn(_mvQ.x,_mvQ.y,_mvQ.z,0,0,9,.85,.95,1.1,.5,.42,.55,.14,.7);}
   _mvQ.set(0,0,1.8);g.localToWorld(_mvQ);fire.spawn(_mvQ.x,_mvQ.y,_mvQ.z,rnd(-1,1),rnd(-1,1),12,.6,.8,1.6,.18,1.2,0);}
  if(k<.06&&!T.boomed){T.boomed=1;shake(.22);ring(P.x,P.y,1.5,1.5,0xbfe8ff,.3);flare(P.x,P.y,1.5,9,0x9fd8ff,.22);}}
 if(!T){MV.slowDone=false;if(MV.lbOn&&!MV.queue.length){MV.lbOn=false;$('mvLb').classList.remove('on');}if(MV.w<.003){MV.last=null;MV.sh=null;}}}
/* 카메라 롤: 기체 뱅크 스프링을 따라 (war6 고정 롤 대체) */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const T=typeof TURN!=='undefined'?TURN:null;if(state!=='play')return;
  if(T&&T.kind!=='roll'&&T.t>=T.warn)camRoll=MV.rz*.55+((T.kind==='climb'||T.kind==='dive')?Math.sin((T.k||0)*TAU)*.05:0);
  else if(!T&&Math.abs(MV.rz)>.002)camRoll=MV.rz*.55;};}
/* 지속 상승/하강 연출: 세로 흐름 · 세로 속도선 · 고도계 */
const VL={n:70,off:[],obj:null};
{const pos=new Float32Array(VL.n*6);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const m=new THREE.LineBasicMaterial({color:0xbfe6ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});VL.obj=new THREE.LineSegments(g,m);VL.obj.frustumCulled=false;VL.obj.visible=false;scene.add(VL.obj);
 for(let i=0;i<VL.n;i++)VL.off.push({x:rnd(-26,26),y:rnd(-30,30),z:rnd(-70,-4),l:rnd(4,13)});
 const st=document.createElement('style');st.textContent='#mvAlt{position:fixed;right:14px;top:42%;z-index:4;pointer-events:none;text-align:right;font:600 11px ui-monospace,Menlo,monospace;letter-spacing:.18em;color:#bfe6ff;opacity:0;transition:opacity .4s;text-shadow:0 0 8px rgba(80,180,255,.7)}#mvAlt.on{opacity:.95}#mvAlt b{display:block;font:700 22px ui-monospace,Menlo,monospace;letter-spacing:.04em;margin:4px 0}#mvAlt i{display:block;width:3px;height:90px;margin:6px 0 0 auto;background:repeating-linear-gradient(0deg,rgba(190,230,255,.8) 0 2px,transparent 2px 10px);animation:mvAltU .35s linear infinite}#mvAlt.dn i{animation-name:mvAltD}@keyframes mvAltU{to{background-position:0 10px}}@keyframes mvAltD{to{background-position:0 -10px}}';document.head.appendChild(st);
 const a=document.createElement('div');a.id='mvAlt';a.innerHTML='<span class="h">ALTITUDE ▲</span><b>+0.0 km</b><span class="r">CLIMB 0.0 km/s</span><i></i>';document.body.appendChild(a);}
let mvAltV=0;
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const T=typeof TURN!=='undefined'?TURN:null;const A=$('mvAlt');
  const vert=T&&(T.kind==='climb'||T.kind==='dive')&&T.t>=T.warn&&state==='play';const p=vert?vPlat(T.k||0):0,rd=Math.min(.1,d/Math.max(.05,timeScale));
  if(vert){if(VL.lastT!==T){VL.lastT=T;mvAltV=0;}const dir=T.dir,b=T.bell||0;const sh=-dir*(p*330-b*160)*rd;
   for(const m of scenery){m.position.y+=sh*1.1;if(m.position.y>60)m.position.y-=120;else if(m.position.y<-60)m.position.y+=120;}
   for(let i=0;i<SNOWN;i++){const j=i*3+1;snowPos[j]+=sh*.5;if(snowPos[j]>24)snowPos[j]-=38;else if(snowPos[j]<-14)snowPos[j]+=38;}
   for(let i=0;i<STARN;i++){const j=i*3+1;starPos[j]+=sh;if(starPos[j]>170)starPos[j]-=340;else if(starPos[j]<-170)starPos[j]+=340;}
   for(const s2 of strData){s2.y+=sh*1.2;if(s2.y>40)s2.y-=80;else if(s2.y<-40)s2.y+=80;}
   const rate=Math.round(p*(820+spd*6));mvAltV+=dir*rate*rd;A.classList.add('on');A.classList.toggle('dn',dir<0);
   A.querySelector('.h').textContent=dir>0?'ALTITUDE ▲':'ALTITUDE ▼';const wet=typeof sector!=='undefined'&&(sector===SECTORS.deep||sector===SECTORS.abyss&&false);if(wet){A.querySelector('b').textContent=(mvAltV>=0?'+':'−')+Math.abs(Math.round(mvAltV)).toLocaleString()+' m';A.querySelector('.r').textContent=(dir>0?'CLIMB ':'DIVE ')+rate+' m/s';}else{A.querySelector('b').textContent=(mvAltV>=0?'+':'−')+(Math.abs(mvAltV)/100).toFixed(1)+' km';A.querySelector('.r').textContent=(dir>0?'CLIMB ':'DIVE ')+(rate/100).toFixed(1)+' km/s';}
   if(p>.6&&Math.random()<rd*3)shake(.08);FX.uBlur.value=Math.max(FX.uBlur.value,p*.55);}
  else{if(A.classList.contains('on'))A.classList.remove('on');if(!T)mvAltV*=Math.pow(.2,rd);}
  /* 세로 속도선 */
  const o=VL.obj;const tgt=vert?p*.55:0;o.material.opacity+=(tgt-o.material.opacity)*Math.min(1,rd*8);o.visible=o.material.opacity>.01;
  if(o.visible){const pos=o.geometry.attributes.position.array,c=cam.position,dir=T&&T.dir||1;const v=-dir*(70+spd*.8)*Math.max(p,.2);
   for(let i=0;i<VL.n;i++){const q=VL.off[i];q.y+=v*rd;if(q.y<-32)q.y+=64;else if(q.y>32)q.y-=64;const j=i*6;pos[j]=c.x+q.x;pos[j+1]=c.y+q.y;pos[j+2]=c.z+q.z;pos[j+3]=c.x+q.x;pos[j+4]=c.y+q.y+q.l*dir;pos[j+5]=c.z+q.z;}
   o.geometry.attributes.position.needsUpdate=true;}};}
/* 기동 중 함급 후광·고리 감쇠 */
{const _usf=updateShipFx;updateShipFx=function(d){_usf(d);const m=P.model;if(!m||!m.userData.fx)return;const k=1-MV.w*.8;const fx=m.userData.fx;
 if(fx.halo)fx.halo.material.opacity*=k;if(fx.aura)fx.aura.material.opacity*=k;fx.blades.forEach(b=>b.material.opacity*=k);const rg=m.userData.ring;if(rg&&rg.userData.own)rg.material.opacity=.6*k;};}
{const _cw=clearWorld;clearWorld=function(){_cw();MV.queue.length=0;MV.pend=null;MV.w=0;MV.last=null;MV.rx=MV.ry=MV.rz=MV.vx=MV.vy=MV.vz=0;P.grp.rotation.y=0;$('mvLb').classList.remove('on');MV.lbOn=false;};}
const _extUpdate22=extUpdate;extUpdate=function(d,spd,play){_extUpdate22(d,spd,play);mvTick(d,Math.min(.1,d/Math.max(.05,timeScale)));};
window.__armada.MV=MV;
