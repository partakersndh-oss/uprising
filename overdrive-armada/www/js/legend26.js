/* 오버드라이브 아마다 — v17.6
   ① 필살기: 보스·중간 보스의 '피하지 못하면 최대 실드의 50%를 잃는' 대형 공격 (2.2초 경고 + 회피 경로 항상 존재)
      · 섬멸 포격(안전 구역 하나만 남기고 전 화면 폭격) · 절단 빔(화면 절반 소거) · 중력 붕괴(추적 원형 붕괴)
   ② 업그레이드 비용: 한 단계 오를 때마다 2배
   ③ 고수 콘텐츠 — 전설의 에이스 '크림슨 피닉스'
      · 등장 조건: 실드 90% 이상을 90초 이상 유지 (보스·중간 보스 교전 제외, 스테이지당 1회)
      · 등장 연출: 화면 분위기 전환(진홍·금빛 비네트 + 스캔라인), 경보, 통신 창에서 만날 때마다 다른 대사
      · 만날수록 강해짐: HP · 회피 빈도 · 미사일 수 · 예측 사격 수 · 방어막 쿨타임
      · 능력: 고속 기동, 예측 레일, 고속 소사, 화면을 덮는 유도 미사일, 배럴 롤 탄막, 플레이어 탄 예측 회피, 쿨타임 방어막, 필살기 '피닉스 다이브'
      · 30초 안에 격추 못 하면 "다음에 또 봐!" 하고 이탈 / 격추 시 대량 보상 (크레딧 · 코어 · 점수 · 특급 모듈) */
'use strict';
/* ========== ② 업그레이드 비용 2배 증가 ========== */
UPG.forEach(u=>{const c0=u.c(0);u.c=l=>Math.round(c0*Math.pow(2,l));u.d0=c0;});
/* ========== 공용 UI ========== */
{const st=document.createElement('style');st.textContent=`
#ultWarn{position:fixed;inset:0;pointer-events:none;z-index:6;opacity:0;transition:opacity .25s;background:radial-gradient(ellipse at center,transparent 45%,rgba(255,20,50,.28));}
#ultWarn.on{opacity:1;animation:ultPulse .5s ease-in-out infinite alternate}
#ultWarn div{position:absolute;left:50%;top:22%;transform:translateX(-50%);text-align:center;white-space:nowrap}
#ultWarn b{display:block;font:800 22px/1 "Noto Sans KR",system-ui;letter-spacing:.18em;color:#fff;text-shadow:0 0 18px #ff2040,0 0 4px #ff2040}
#ultWarn small{display:block;margin-top:8px;font:600 11px ui-monospace,Menlo,monospace;letter-spacing:.35em;color:#ffb0b8}
#ultWarn i{display:block;margin-top:10px;font:700 34px/1 ui-monospace,Menlo,monospace;font-style:normal;color:#ffd0d6;text-shadow:0 0 14px #ff2040}
@keyframes ultPulse{from{background-color:rgba(255,0,40,0)}to{background-color:rgba(255,0,40,.07)}}
#legAtmo{position:fixed;inset:0;pointer-events:none;z-index:2;opacity:0;transition:opacity 1.6s;background:radial-gradient(ellipse at 50% 45%,transparent 38%,rgba(120,0,24,.42) 80%,rgba(60,0,10,.7)),repeating-linear-gradient(0deg,rgba(255,200,120,.035) 0 1px,transparent 1px 3px);mix-blend-mode:normal}
#legAtmo.on{opacity:1}#legAtmo::after{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,rgba(255,190,80,.08) 50%,transparent 60%);background-size:300% 100%;animation:legSweep 3.2s linear infinite}
@keyframes legSweep{from{background-position:120% 0}to{background-position:-120% 0}}
#legComm{position:fixed;left:12px;top:96px;z-index:7;display:grid;grid-template-columns:54px 1fr;gap:10px;align-items:center;max-width:min(78vw,380px);padding:10px 14px 10px 10px;
 background:linear-gradient(90deg,rgba(40,4,10,.92),rgba(20,4,8,.72));border:1px solid rgba(255,180,90,.45);border-left:3px solid #ffb84a;box-shadow:0 0 24px rgba(255,40,60,.25);
 transform:translateX(-120%);transition:transform .45s cubic-bezier(.2,.8,.2,1);pointer-events:none;clip-path:polygon(0 0,100% 0,100% 70%,94% 100%,0 100%)}
#legComm.on{transform:none}
#legComm .pt{width:54px;height:54px;border:1px solid rgba(255,190,100,.6);background:radial-gradient(circle at 50% 40%,#3a0610,#0c0204);position:relative;overflow:hidden}
#legComm .pt svg{width:100%;height:100%}
#legComm .pt::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.06) 0 1px,transparent 1px 3px);animation:legScan 1.4s linear infinite}
@keyframes legScan{to{background-position:0 12px}}
#legComm .hd{font:600 9px ui-monospace,Menlo,monospace;letter-spacing:.28em;color:#ffb84a}
#legComm .nm{font:800 13px "Noto Sans KR",system-ui;color:#fff;margin-top:3px;letter-spacing:.04em}
#legComm .ln{font:600 14px/1.35 "Noto Sans KR",system-ui;color:#ffe2c4;margin-top:5px;text-shadow:0 0 10px rgba(255,80,60,.5)}
#legHint{position:fixed;right:12px;top:140px;z-index:5;font:600 10px ui-monospace,Menlo,monospace;letter-spacing:.2em;color:#ff9a8a;opacity:0;transition:opacity .6s;pointer-events:none;text-align:right}
#legHint.on{opacity:.9}#legHint i{display:block;height:2px;margin-top:5px;background:linear-gradient(90deg,transparent,#ff5a50);transform-origin:right;}`;document.head.appendChild(st);
 const u=document.createElement('div');u.id='ultWarn';u.innerHTML='<div><b></b><small></small><i></i></div>';document.body.appendChild(u);
 const a=document.createElement('div');a.id='legAtmo';document.body.appendChild(a);
 const c=document.createElement('div');c.id='legComm';c.innerHTML=`<div class="pt"><svg viewBox="0 0 54 54"><defs><linearGradient id="lgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#c8102e"/></linearGradient></defs>
 <path d="M27 8c-10 0-17 7-17 17v9c0 6 5 11 11 12h12c6-1 11-6 11-12v-9c0-10-7-17-17-17z" fill="#1a0408" stroke="url(#lgG)" stroke-width="1.6"/>
 <path d="M14 25c4-3 9-4 13-4s9 1 13 4l-2 9H16z" fill="#ffb84a" opacity=".9"/><path d="M16 26c3-2 7-3 11-3s8 1 11 3l-1.5 6h-19z" fill="#3a0a14"/>
 <path d="M27 11l3 7h-6z" fill="#c8102e"/><path d="M10 30l-4 6 6-2zM44 30l4 6-6-2z" fill="#c8102e"/></svg></div>
 <div><div class="hd">INCOMING TRANSMISSION · PHOENIX-01</div><div class="nm">전설의 에이스 '크림슨 피닉스'</div><div class="ln"></div></div>`;document.body.appendChild(c);
 const h=document.createElement('div');h.id='legHint';h.innerHTML='미확인 고속 신호<i></i>';document.body.appendChild(h);}
let commT=null;function legSay(t,dur=3.2){const c=$('legComm');c.querySelector('.ln').textContent=t;c.classList.add('on');clearTimeout(commT);commT=setTimeout(()=>c.classList.remove('on'),dur*1000);
 if(AU.ctx){const t0=AU.ctx.currentTime;nz(.12,.03,2400,1200,'bandpass',{q:3,must:true});vo('sine',880,660,.08,.02,{at:t0+.02,must:true});}}
/* ========== ① 필살기 ========== */
const ULT={on:null};
const ULT_KIND={helios:'annihilate',leviathan:'annihilate',nemesis:'annihilate',argos:'annihilate',omega:'cleave',charon:'cleave',astrea:'cleave',hermes:'cleave',specter:'cleave',
 valkyrie:'collapse',scylla:'collapse',chimera:'collapse',ouroboros:'collapse',thanatos:'annihilate'};
const ULT_NAME={annihilate:['섬멸 포격','ANNIHILATION BARRAGE — 폭격이 없는 틈으로'],cleave:['궤도 절단 빔','ORBITAL CLEAVE — 반대편으로'],collapse:['중력 붕괴','GRAVITY COLLAPSE — 원 밖으로'],phoenix:['피닉스 다이브','PHOENIX DIVE — 표식에서 벗어나라']};
function ultHurt(){if(!P.alive||state!=='play')return false;P.inv=0;const dmg=Math.ceil(P.maxShield*.5);hurt(dmg);flash(.5);shake(1.4);bwarn('필살기 직격','#ff4060');return true;}
function ultUI(kind,dur){const u=$('ultWarn');const n=ULT_NAME[kind];u.querySelector('b').textContent='⚠ 필살기 — '+n[0];u.querySelector('small').textContent=n[1];u.classList.add('on');const t0=clock;
 const tick=()=>{if(!u.classList.contains('on'))return;const r=Math.max(0,dur-(clock-t0));u.querySelector('i').textContent=r.toFixed(1);if(r>0)requestAnimationFrame(tick);};tick();
 if(AU.ctx){const t=AU.ctx.currentTime;for(let i=0;i<Math.ceil(dur/.55);i++){vo('sawtooth',520,520,.26,.05,{at:t+i*.55,atk:.02,lp:1500,q:3,rev:.5,must:true});vo('sawtooth',390,390,.24,.045,{at:t+i*.55+.27,atk:.02,lp:1300,q:3,rev:.5,must:true});}vo('sine',55,35,dur,.12,{at:t,atk:.6,must:true});}}
function ultEnd(){$('ultWarn').classList.remove('on');ULT.on=null;}
function ultBlast(x,y,w,h,col){explode(x,y,-.5,Math.max(w,h)*.4,[1,.4,.3],col);for(let i=0;i<3;i++)ring(x,y,-.4,Math.max(w,h)*(.3+i*.25),col,.7);flare(x,y,0,40,col,.5);}
function startUlt(src,kind){if(ULT.on||state!=='play')return;const D=2.2;ULT.on={kind,src,t:0};src.atk=Math.max(src.atk||0,D+1.2);ultUI(kind,D);clearTeles&&0;
 const col=kind==='cleave'?0xff40a0:kind==='collapse'?0xa060ff:0xff5a20;
 if(kind==='annihilate'){const pw=4.6,ph=3.8,px=clamp(rnd(-BX+pw/2+1,BX-pw/2-1)+(Math.abs(P.x)<3?(P.x<0?5:-5):0),-BX+pw/2,BX-pw/2),py=clamp(rnd(BYL+ph/2+.5,BYH-ph/2-.5),BYL+ph/2,BYH-ph/2);
  const X0=-BX-1.5,X1=BX+1.5,Y0=BYL-1.5,Y1=BYH+1.5;const zs=[[X0,Y0,px-pw/2,Y1],[px+pw/2,Y0,X1,Y1],[px-pw/2,Y0,px+pw/2,py-ph/2],[px-pw/2,py+ph/2,px+pw/2,Y1]];
  zs.forEach(([a,b,c,d2])=>{if(c-a>.2&&d2-b>.2)teleZone((a+c)/2,(b+d2)/2,c-a,d2-b,D,null,0xff3020);});
  
  sched(D,()=>{ultEnd();const safe=Math.abs(P.x-px)<pw/2&&Math.abs(P.y-py)<ph/2;for(let i=0;i<8;i++){const x=rnd(-BX,BX),y=rnd(BYL,BYH);if(Math.abs(x-px)>pw/2||Math.abs(y-py)>ph/2)ultBlast(x,y,3,3,0xff6a30);}flash(.4);shake(1);SFX.boom&&SFX.boom(6,0,0);if(!safe)ultHurt();else pop(P.x,P.y+1.6,0,'필살기 회피!','#7fffc0');});}
 else if(kind==='cleave'){const side=P.x<0?-1:1,w=BX*1.25;const cx=side*(BX+1.5-w/2);teleZone(cx,(BYL+BYH)/2,w,BYH-BYL+3,D,null,0xff40a0);
  sched(D,()=>{ultEnd();if(src.core&&src.core.wp)beamLine(src.core.wp,cx,1,PI/2,{tele:.01,fire:.5,w:w*.9,color:0xff60c0});for(let i=0;i<6;i++)ultBlast(cx+rnd(-w/2,w/2),rnd(BYL,BYH),3,3,0xff40a0);flash(.45);shake(1.1);SFX.boom&&SFX.boom(6,0,0);
   if(Math.abs(P.x-cx)<w/2)ultHurt();else pop(P.x,P.y+1.6,0,'필살기 회피!','#7fffc0');});}
 else{const r=4.3;const tx=P.x,ty=P.y;teleCircle(tx,ty,r,D,null,false,0xa060ff);for(let i=0;i<3;i++)sched(i*.6,()=>ring(tx,ty,0,r*(1-i*.25),0xa060ff,.6));
  sched(D,()=>{ultEnd();ultBlast(tx,ty,r*2,r*2,0xa060ff);for(let i=0;i<16;i++){const a=i/16*TAU;fireEB(tx+Math.cos(a)*1.2,ty+Math.sin(a)*1.2,-1,Math.cos(a)*9,Math.sin(a)*9,0,'f');}flash(.4);shake(1.1);SFX.boom&&SFX.boom(6,0,0);
   if(Math.hypot(P.x-tx,P.y-ty)<r)ultHurt();else pop(P.x,P.y+1.6,0,'필살기 회피!','#7fffc0');});}}
{const _ub=updateBoss;updateBoss=function(d){_ub(d);const b=boss;if(!b||b.st!=='fight'||b.tf||(typeof cine!=='undefined'&&cine)||b.preCine)return;
  if(b.ultT===undefined)b.ultT=15;b.ultT-=d;if(b.ultT<=0&&!ULT.on&&!(typeof TURN!=='undefined'&&TURN)){b.ultT=Math.max(19,28-stage*.6)+rnd(0,4);startUlt(b,ULT_KIND[b.def.key]||pick(['annihilate','cleave','collapse']));}};}
{const _um=updateMid;updateMid=function(d){_um(d);const b=mid;if(!b||b.st!=='fight'||b.key==='legend'||stage<2)return;
  if(b.ultT===undefined){b.ultT=12;b.ultN=0;}b.ultT-=d;const lim=(b.lv||stage)>=5?2:1;if(b.ultT<=0&&b.ultN<lim&&!ULT.on){b.ultN++;b.ultT=16;startUlt(b,b.ultN%2?'collapse':'annihilate');}};}
{const _cw=clearWorld;clearWorld=function(){_cw();ultEnd();legEnd(true);};}
/* ========== ③ 전설의 에이스 ========== */
const LEG_SAVE='oa_legend';const LEGS=(()=>{try{return JSON.parse(localStorage.getItem(LEG_SAVE))||{n:0,w:0,e:0};}catch(e){return{n:0,w:0,e:0};}})();
const legPersist=()=>{try{localStorage.setItem(LEG_SAVE,JSON.stringify(LEGS));}catch(e){}};
const LEG_INTRO=['내가 왔다! 이 하늘에서 제일 빠른 게 누군지 보여주지.','또 만났군. 지난번엔 봐준 거다, 착각하지 마.','네 비행 패턴, 이미 전부 읽었다.','좋아, 이번엔 진심이다. 따라올 수 있으면 따라와 봐!',
 '너 같은 라이벌이 있어서 하늘이 지루하지 않아.','피닉스 편대 전원 이탈. 이 녀석은 내 사냥감이다.','날개가 떨린다… 이 느낌, 너도 알지?','엔진 리미터 해제. 오늘은 끝까지 간다!','네 실드, 너무 반짝거려서 눈에 띄더군.','전설은 쉽게 떨어지지 않아. 와라!'];
const LEG_LEAVE=['다음에 또 봐!','오늘은 여기까지. 다음엔 끝장을 보자!','흥, 제법이군. 다음에 또 봐!','연료가 아깝군… 다음에 또 봐!'];
const LEG_LOSE=['말도 안 돼… 내가 지다니. 기억해 두지!','…좋은 비행이었다. 다음엔 내가 이긴다.','크윽… 피닉스는 다시 날아오른다!'];
const LEG_SHIELD=['그 정도론 안 통해!','방어막 전개!','어딜 노리는 거지?'];
const LEG_SWARM=['전탄 발사! 피해 봐라!','하늘을 미사일로 덮어주지!'];
const LEG_ULT=['피닉스 다이브! 받아라!','이걸로 끝이다!'];
const LEG_HIT=['제법인데?','흥, 긁혔을 뿐이다.','좋아, 재미있어지는군!'];
const LEG={t:0,on:false,timer:30,shieldCd:4,shieldT:0,lv:1,lastHp:0,hpWin:0};
/* 모델: 진홍·금 리버리의 전진익 전투기 */
const LEGM={red:new THREE.MeshStandardMaterial({color:0xb5102a,metalness:.75,roughness:.28,emissive:0x3a0008,emissiveIntensity:.8}),
 gold:new THREE.MeshStandardMaterial({color:0xffc040,metalness:1,roughness:.22,emissive:0x7a4a00,emissiveIntensity:.9}),
 blk:new THREE.MeshStandardMaterial({color:0x14101a,metalness:.6,roughness:.4}),
 glass:new THREE.MeshStandardMaterial({color:0x60e8ff,metalness:.2,roughness:.05,emissive:0x2090c0,emissiveIntensity:1.4,transparent:true,opacity:.92}),
 line:new THREE.MeshBasicMaterial({color:0xff4a9a,blending:THREE.AdditiveBlending,transparent:true,opacity:.95,fog:false}),
 lineG:new THREE.MeshBasicMaterial({color:0xffd060,blending:THREE.AdditiveBlending,transparent:true,opacity:.95,fog:false})};
function legShape(pts){const s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);return s;}
function legWing(pts,th,mat){const g=new THREE.ExtrudeGeometry(legShape(pts),{depth:th,bevelEnabled:true,bevelThickness:.04,bevelSize:.05,bevelSegments:1});g.rotateX(-PI/2);g.translate(0,th/2,0);return new THREE.Mesh(g,mat);}
MIDS.legend={name:"전설의 에이스 '크림슨 피닉스'",hp:900,special:true,sector:'__legend',build(){const g=new THREE.Group(),parts=[];
 const fus=new THREE.Group();g.add(fus);
 const body=new THREE.Mesh(new THREE.CylinderGeometry(.55,.85,6.4,12),LEGM.red);body.rotation.x=PI/2;fus.add(body);
 const nose=new THREE.Mesh(new THREE.ConeGeometry(.55,2.6,12),LEGM.red);nose.rotation.x=PI/2;nose.position.z=4.5;fus.add(nose);
 const tip=new THREE.Mesh(new THREE.ConeGeometry(.16,.9,8),LEGM.gold);tip.rotation.x=PI/2;tip.position.z=6;fus.add(tip);
 const can=new THREE.Mesh(new THREE.SphereGeometry(.62,16,10),LEGM.glass);can.scale.set(.8,.7,2.1);can.position.set(0,.5,2.1);fus.add(can);
 const spine=new THREE.Mesh(new THREE.BoxGeometry(.5,.35,4.2),LEGM.blk);spine.position.set(0,.55,-.6);fus.add(spine);
 for(const s of[-1,1]){
  const w=legWing(s>0?[[0,1.2],[4.6,-.6],[5.2,-.2],[4.9,.5],[0,-1.6]]:[[0,1.2],[-4.6,-.6],[-5.2,-.2],[-4.9,.5],[0,-1.6]],.16,LEGM.red);w.position.set(s*.5,0,0);fus.add(w);
  const st=new THREE.Mesh(new THREE.BoxGeometry(4.4,.05,.18),LEGM.gold);st.position.set(s*2.8,.13,-.15);st.rotation.y=s*-.38;fus.add(st);
  const ln=new THREE.Mesh(new THREE.BoxGeometry(3.6,.03,.06),LEGM.line);ln.position.set(s*2.6,.15,-.55);ln.rotation.y=s*-.38;fus.add(ln);
  const cn=legWing(s>0?[[0,.5],[1.5,-.2],[1.4,.2],[0,-.4]]:[[0,.5],[-1.5,-.2],[-1.4,.2],[0,-.4]],.08,LEGM.gold);cn.position.set(s*.5,.1,3.1);fus.add(cn);
  const tl=legWing([[0,0],[0,1.8],[.5,1.9],[1.2,0]],.09,LEGM.red);tl.rotation.set(0,PI/2,s*.42);tl.position.set(s*.55,.3,-2.2);fus.add(tl);
  const tg=new THREE.Mesh(new THREE.BoxGeometry(.05,1.3,.08),LEGM.lineG);tg.position.set(s*.95,1.0,-2.6);tg.rotation.z=-s*.42;fus.add(tg);
  const nz2=new THREE.Mesh(new THREE.CylinderGeometry(.42,.34,.8,12,1,true),LEGM.blk);nz2.rotation.x=PI/2;nz2.position.set(s*.42,0,-3.5);fus.add(nz2);
  const eg=glow(0xff6a3a,2.6,0,true);eg.position.set(s*.42,0,-4.1);fus.add(eg);
  const pod=new THREE.Group();pod.position.set(s*4.9,-.05,.1);pod.add(new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,2.2,10),LEGM.blk));pod.children[0].rotation.x=PI/2;
  const pt=new THREE.Mesh(new THREE.ConeGeometry(.22,.6,10),LEGM.gold);pt.rotation.x=PI/2;pt.position.z=1.4;pod.add(pt);const pl=glow(0xff3a6a,1.3,0,true);pl.position.z=-1.2;pod.add(pl);fus.add(pod);
  parts.push({kind:'pod',obj:pod,r:1.4,hp:180});}
 const halo=glow(0xffa040,7,0,true);halo.position.z=-4;halo.material.opacity=.35;fus.add(halo);
 const core=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),new THREE.MeshBasicMaterial({visible:false}));core.position.z=1;fus.add(core);parts.push({kind:'core',obj:core,r:2.6,hp:1});
 /* 방어막 */
 const sh=new THREE.Mesh(new THREE.IcosahedronGeometry(4.6,2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uA:{value:0},uT:{value:0}},
  vertexShader:'varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);vV=normalize(-m.xyz);vP=position;gl_Position=projectionMatrix*m;}',
  fragmentShader:'uniform float uA;uniform float uT;varying vec3 vN;varying vec3 vV;varying vec3 vP;void main(){float f=pow(1.-abs(dot(vN,vV)),2.2);float hx=step(.92,fract(vP.x*1.6+vP.y*.9))+step(.92,fract(vP.y*1.6-vP.z*.9))+step(.92,fract(vP.z*1.6+vP.x*.9));float s=.5+.5*sin(vP.y*3.+uT*6.);gl_FragColor=vec4(vec3(1.,.72,.3)*(f*1.4+hx*.25*s)*uA,1.);}'}));
 sh.visible=false;g.add(sh);g.userData.legShield=sh;g.userData.fus=fus;return{g,parts};}};
AGILE.legend=1;
/* 패턴 */
const legDk=()=>1+.08*(LEG.lv-1);
Object.assign(PAT,{
 legRail(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const n=Math.min(6,3+Math.floor((LEG.lv-1)/2)+(ph?1:0));const m=b.core.wp.clone();
   for(let k=0;k<n;k++){const lead=[.0,.9,1.6,-.6,1.2,.4][k];sched(k*.16,()=>{if(!ok25(b))return;const L=leadPoint(m,64,lead);teleLine(m,V3(L.x,L.y,0),.34/legDk(),0xffd060,.05);sched(.34/legDk(),()=>{if(!ok25(b))return;_v.set(L.x-m.x,L.y-m.y,-m.z).normalize().multiplyScalar(64);mkNeedle(m,_v);SFX.rail&&SFX.rail(m.x);});});}}
  return b.ct>1.7;},
 legStrafe(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;b.tt=0;b.sx=b.g.position.x>0?-8.5:8.5;LEG.dash=1.15;pop(b.core.wp.x,b.core.wp.y+3,b.core.wp.z,'고속 소사','#ffb84a');}
  b.tt+=d;if(b.ct<1.15&&b.tt>.065/legDk()){b.tt=0;const w=b.core.wp;aimAt(w,P.x+rnd(-.6,.6),P.y+rnd(-.4,.4),40,'v',1,0);}return b.ct>1.5;},
 legSwarm(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const pods=b.parts.filter(p=>p.kind==='pod'&&p.alive);if(!pods.length){b.cur='legRail';b.n=0;return false;}
   legSay(pick(LEG_SWARM),2.4);const N=Math.min(32,12+LEG.lv*3+(ph?4:0))*(pods.length===2?1:.6)|0;
   for(let k=0;k<N;k++)sched(k*.05,()=>{if(!ok25(b))return;const p=pods[k%pods.length];if(!p.alive)return;mkMissile(p.wp.clone(),p.wp.x<b.core.wp.x?-1:1,k);});SFX.misLaunch&&SFX.misLaunch(0);}
  return b.ct>2.2;},
 legBarrel(b,d,ph){b.ct+=d;b.tt=(b.tt||0)+d;if(b.n===0){b.n=1;b.ct=0;b.a=0;LEG.roll=1.6;}const w=b.core.wp;if(b.tt>.07){b.tt=0;b.a+=.55;for(let s=0;s<(ph?3:2);s++){const a=b.a+s*TAU/(ph?3:2);fireEB(w.x,w.y,w.z,Math.cos(a)*8,Math.sin(a)*6,17,'f');}}return b.ct>1.6;},
 legUlt(b,d,ph){b.ct+=d;if(b.n===0){if(ULT.on)return true;b.n=1;b.ct=0;legSay(pick(LEG_ULT),2.2);ULT.on={kind:'phoenix',src:b};ultUI('phoenix',2.0);b.utx=P.x;b.uty=P.y;teleCircle(b.utx,b.uty,3.4,2.0,null,false,0xffa040);flare(b.core.wp.x,b.core.wp.y,b.core.wp.z,26,0xffa040,.8);}
  if(b.n===1&&b.ct>2.0){b.n=2;ultEnd();LEG.dive=.6;const tx=b.utx,ty=b.uty;ultBlast(tx,ty,7,7,0xff8030);for(let i=0;i<20;i++){const a=i/20*TAU;fireEB(tx,ty,-1,Math.cos(a)*11,Math.sin(a)*11,0,'f');}flash(.5);shake(1.3);SFX.boom&&SFX.boom(6,0,0);
   if(Math.hypot(P.x-tx,P.y-ty)<3.4)ultHurt();else pop(P.x,P.y+1.6,0,'필살기 회피!','#7fffc0');}
  return b.ct>2.8;},
});
Object.assign(WNAME,{legRail:'예측 레일',legStrafe:'고속 소사',legSwarm:'미사일 폭풍',legBarrel:'배럴 롤 탄막',legUlt:'피닉스 다이브'});
PATLIST.legend=['legRail','legStrafe','legSwarm','legBarrel','legRail','scissorDash','legStrafe','legUlt','legSwarm','legRail'];
/* 등장 */
function legLevel(){return Math.min(12,LEGS.n+1+Math.floor((stage-1)/3)+(loop||0)*2);}
function legSpawn(){if(mid||boss||state!=='play')return false;LEG.lv=legLevel();LEGS.n++;legPersist();run.legStage=stage;run.legT=0;
 $('legAtmo').classList.add('on');flash(.4);shake(.6);musMode('boss',3);banner('⚠ WARNING','전설의 에이스 접근 — 고속 신호 포착','#ffb84a');
 if(AU.ctx){const t=AU.ctx.currentTime;vo('sawtooth',110,55,2.4,.08,{at:t,atk:.3,lp:900,lp1:200,rev:.6,must:true});[0,5,12].forEach((n,i)=>vo('sawtooth',220*2**(n/12),220*2**(n/12),1.2,.04,{at:t+.2+i*.18,atk:.05,lp:2200,rev:.6,must:true}));}
 setTimeout(()=>{if(state!=='play'||mid||boss)return;$('legAtmo').classList.add('on');spawnMid('legend');const b=mid;if(!b)return;musMode('boss',3);
  b.g.scale.setScalar(1.55);const f=(1+.3*(LEG.lv-1));b.hp=b.max=MIDS.legend.hp*hpMul()*f;b.parts.forEach(p=>{if(p.kind==='pod')p.hp=p.max=180*hpMul()*(1+.15*(LEG.lv-1));});
  $('bossname').textContent=MIDS.legend.name;$('bosssub').textContent=`LEGEND · Lv.${LEG.lv} · 이탈까지 30s`;banner('전설의 에이스',`크림슨 피닉스 · Lv.${LEG.lv}`,'#ffb84a');
  LEG.on=true;LEG.timer=30;LEG.shieldCd=3;LEG.shieldT=0;LEG.lastHp=b.hp;LEG.hpWin=0;LEG.hitSay=0;b.zEnd=-33;
  legSay(LEGS.n<=LEG_INTRO.length?LEG_INTRO[LEGS.n-1]:pick(LEG_INTRO),4);},1600);return true;}
function legRemoveMid(){const b=mid;if(!b)return;b.parts.forEach(p=>p.alive=false);scene.remove(b.g);mid=null;$('bossbar').hidden=true;}
function legEnd(silent){LEG.on=false;$('legAtmo').classList.remove('on');if(!silent)musMode(sector.music,1);}
function legLeave(){const b=mid;if(!b||b.key!=='legend')return;LEGS.e++;legPersist();legSay(pick(LEG_LEAVE),3.5);b.st='leave';if(ULT.on&&ULT.on.src===b)ultEnd();b.t=0;clearTeles();
 for(let i=0;i<3;i++)setTimeout(()=>{if(b.g.parent)evGhost(b.g.position.clone(),0xffb84a);},i*80);}
{const _md=midDown;midDown=function(){const b=mid;if(!b||b.key!=='legend')return _md();
  b.st='dead';b.parts.forEach(p=>p.alive=false);clearTeles();ultEnd();const w=b.core.wp;LEGS.w++;legPersist();legSay(pick(LEG_LOSE),4);
  for(let i=0;i<4;i++)setTimeout(()=>{explode(w.x+rnd(-3,3),w.y+rnd(-2,2),w.z,4,[1,.7,.3],0xffb040);ring(w.x,w.y,w.z,3+i*2.4,i%2?0xffd060:0xff3050,.9);},i*140);
  spawnDebris(w.x,w.y,w.z,26,3.4);flare(w.x,w.y,w.z,70,0xffc060,1);flash(.8);shake(1.6);slowmo(.3,1.1);
  scene.remove(b.g);mid=null;$('bossbar').hidden=true;run.mids++;clearEB(true);legEnd();
  const lv=LEG.lv,cred=700*stage+500*lv,cores=2+Math.floor(lv/3),sc=Math.round(90000*stage*(1+.25*lv));run.cores+=cores;run.bonusCred=(run.bonusCred||0)+cred;addScore(sc);
  P.shield=P.maxShield;banner('전설 격추!',`크레딧 +${cred.toLocaleString()} · 코어 +${cores} · 점수 +${sc.toLocaleString()}`,'#ffd060');feed(`★ 크림슨 피닉스 격추 (Lv.${lv})`,'#ffd060');
  run.xtCard=true;run.legCard=true;setTimeout(()=>{if(state==='play'&&P.alive)openCards('★ 전설의 에이스 격추 — 특급 모듈');},1600);};}
{const _oc=openCards;openCards=function(t,cb){const lg=run&&run.legCard;const r=_oc.call(this,t,cb);if(lg){run.legCard=false;$('cardTitle').textContent='★ 전설의 에이스 격추 — 특급 모듈';}return r;};}
/* 방어막 · 피격 */
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,q){if(t&&t.owner&&t.owner===mid&&mid.key==='legend'){if(mid.st!=='fight')return;
   if(LEG.shieldT>0){if(Math.random()<.25)sparkHit(x,y,z,[1.6,1.1,.4]);const sh=mid.g.userData.legShield;sh.material.uniforms.uA.value=1.4;return;}}
  return _dt.call(this,t,dmg,x,y,z,q);};}
/* 갱신 */
{const _um=updateMid;updateMid=function(d){const b=mid;if(!b||b.key!=='legend')return _um(d);
  if(b.st==='leave'){b.t+=d;b.g.position.z-=d*(60+b.t*160);b.g.position.y+=d*8;b.g.rotation.z+=d*4;if(b.t>1.3){legRemoveMid();legEnd();}return;}
  _um(d);if(!mid||mid!==b)return;const lv=LEG.lv,fus=b.g.userData.fus;
  if(b.st==='fight'){
   LEG.timer-=d;$('bosssub').textContent=`LEGEND · Lv.${lv} · 이탈까지 ${Math.max(0,Math.ceil(LEG.timer))}s`;if(LEG.timer<=0){legLeave();return;}
   /* 고속 기동: 플레이어를 견제하며 좌우·상하로 크게 */
   b.lt=(b.lt||0)+d*(1+.06*lv);const ev=b.ev||{x:0,y:0,roll:0};
   let tx=clamp(P.x*.55+Math.sin(b.lt*1.35)*7.5,-9,9);if(LEG.dash>0){LEG.dash-=d;tx=b.sx;}
   b.lx=(b.lx??0)+(tx-(b.lx??0))*Math.min(1,d*(LEG.dash>0?5.5:2.4));const ly=2+Math.sin(b.lt*1.1)*2.6;
   b.g.position.x=b.lx+ev.x;b.g.position.y=ly+ev.y;const vx=(b.lx-(b.plx??b.lx))/Math.max(d,1e-3);b.plx=b.lx;
   let rz=clamp(-vx*.06,-1.1,1.1)+ev.roll;if(LEG.roll>0){LEG.roll-=d;rz+=(1.6-LEG.roll)/1.6*TAU*2;}b.g.rotation.z=rz;b.g.rotation.x=Math.sin(b.lt*1.1)*-.12;
   if(LEG.dive>0){LEG.dive-=d;b.g.position.z=b.zEnd+Math.sin((.6-LEG.dive)/.6*PI)*22;}else b.g.position.z=b.zEnd;
   /* 회피 빈도 강화 */
   if(b.ev)b.ev.cd-=d*(.6+.12*lv);
   /* 방어막: 쿨타임 */
   LEG.shieldCd-=d;if(LEG.shieldT>0)LEG.shieldT-=d;
   LEG.hpWin+=d;if(LEG.hpWin>1.4){const lost=(LEG.lastHp-b.hp)/b.max;LEG.lastHp=b.hp;LEG.hpWin=0;if(lost>.05&&LEG.shieldCd<=0){LEG.shieldT=2.6+.1*lv;LEG.shieldCd=Math.max(5.5,10-.4*lv);legSay(pick(LEG_SHIELD),2);SFX.shield&&0;
     if(AU.ctx){vo('sine',300,900,.4,.05,{rev:.5,must:true});nz(.5,.05,800,5000,'bandpass',{q:2,rev:.5,must:true});}}
    else if(lost>.04&&LEG.hitSay<=0){LEG.hitSay=8;legSay(pick(LEG_HIT),2);}}LEG.hitSay-=d;
   const sh=b.g.userData.legShield;sh.visible=LEG.shieldT>0||sh.material.uniforms.uA.value>.02;const tgt=LEG.shieldT>0?.75:0;const u=sh.material.uniforms;u.uA.value+=(tgt-u.uA.value)*Math.min(1,d*6);u.uT.value+=d;sh.rotation.y+=d*.6;
   /* 비행운 */
   if(Math.random()<.8){for(const s of[-1,1]){_v.set(s*5.2,0,-.4);fus.localToWorld(_v);sparks.spawn(_v.x,_v.y,_v.z,0,0,-10,1,.55,.3,.35,.5,.8);}}}
 };}
/* 등장 조건 추적 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(state!=='play'||!run||!P.alive)return;
  const can=!boss&&!mid&&bossDelay<=0&&!run.clearing&&run.legStage!==stage&&!(typeof TURN!=='undefined'&&TURN)&&!ULT.on;
  if(P.shield>=P.maxShield*.9&&can){run.legT=(run.legT||0)+d;}else if(P.shield<P.maxShield*.9)run.legT=0;
  const h=$('legHint');const show=run.legT>60&&run.legStage!==stage&&!mid&&!boss;h.classList.toggle('on',show);if(show)h.querySelector('i').style.transform=`scaleX(${Math.min(1,(run.legT-60)/30)})`;
  if(run.legT>=90&&can)legSpawn();};}
window.__armada.legend={spawn:()=>{run.legStage=-1;return legSpawn();},LEG,LEGS,startUlt:(k)=>startUlt(boss||mid,k)};
