/* v29.9 — 베가 소령: 에이스 파일럿
   · 주인공을 따라다니지 않고 혼자 판단해 움직임: 표적을 골라 사선으로 파고들고, 정렬되면 연속 사격
   · 적탄을 읽고 배럴롤로 피함(잔상) — 적들도 베가를 노려 사격하지만 거의 맞지 않음
   · 주인공을 노린 탄을 가끔 대신 쏘아 떨어뜨림("6시.")
   · 첫 교전: 4기 연속 격추 쇼케이스(슬로모션)
   · 중간 보스: 테오 탈출 뒤 베가가 혼자 탄막을 뚫고 들어가 근접 사격으로 격추(연출 카메라)
   · 헬리오스: 기존 v29.5 가로막기 연출 그대로 */
'use strict';
const VG={ghost:[],shots:[],cover:0,dodges:0,said:{},chain:false,midRun:false,lastFire:0};
const vgV=()=>fsMate('vega');
function vgGhost(p,col,o){const s=glow(col||0x8fe3ff,1.5,o||.55,true);s.position.copy(p);scene.add(s);VG.ghost.push({s,t:0,T:.45});}
function vgSay(id,who,ex,ko,en,o){if(VG.said[id])return;VG.said[id]=1;fsSay('vg_'+id,who,ex,ko,en,o);}

/* 표적 고르기: 주인공에게 가까운 적 우선, 그다음 베가에게 가까운 적 */
function vgPick(m){const p=m.g.position;let best=null,bs=1e9;for(const e of enemies){if(!e.alive||e.pos.z<-120||e.pos.z>-6)continue;
  const dp=Math.hypot(e.pos.x-P.x,e.pos.y-P.y),dv=Math.hypot(e.pos.x-p.x,e.pos.y-p.y),s=dv*.8+dp*.5+(-e.pos.z)*.04;if(s<bs){bs=s;best=e;}}return best;}

function vgAce(m,d){const g=m.g,p=g.position;if(!m.v)m.v=V3(0,0,0);m.rt=(m.rt||0);
 /* 1) 목표 위치 */
 if(!m.tg||!m.tg.alive||(m.rp=(m.rp||0)-d)<=0){m.tg=vgPick(m);m.rp=1.6;}
 let tx,ty,tz=-9;const t=clock;
 if(m.tg){const e=m.tg.pos;tx=e.x+Math.sin(t*1.3)*1.2;ty=e.y-.6+Math.cos(t*1.1)*.6;}
 else if(mid&&mid.st==='fight'&&mid.core){const w=mid.core.wp;tx=w.x+Math.sin(t*.9)*7;ty=w.y+Math.cos(t*.7)*2.5;tz=-12;}
 else if(boss&&boss.st==='fight'&&boss.core){const w=boss.core.wp;tx=Math.sin(t*.6)*9;ty=2+Math.cos(t*.8)*2.5;tz=-11;}
 else{tx=Math.sin(t*.45)*8;ty=2.2+Math.sin(t*.8)*1.6;tz=-8+Math.sin(t*.6)*2;}
 /* 주인공과 겹치지 않게 */
 if(Math.hypot(tx-P.x,ty-P.y)<3.2){tx+=(tx>=P.x?1:-1)*3.2;}
 tx=clamp(tx,-13,13);ty=clamp(ty,-3.8,7.6);
 /* 2) 회피: 다가오는 적탄 읽기 */
 if(!m.roll){for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(q.z<p.z-9||q.z>p.z+1.5)continue;if(b.v.z<=.5)continue;
   const tt=(p.z-q.z)/b.v.z;if(tt<0||tt>.55)continue;const hx=q.x+b.v.x*tt-p.x,hy=q.y+b.v.y*tt-p.y;if(hx*hx+hy*hy<2.4){vgRoll(m,hx,hy);break;}}}
 /* 3) 스프링 이동 (빠르고 부드럽게) */
 const k=m.roll?3:9,c=m.roll?2.2:5.2;m.v.x+=((tx-p.x)*k-m.v.x*c)*d;m.v.y+=((ty-p.y)*k-m.v.y*c)*d;m.v.z+=((tz-p.z)*4-m.v.z*3)*d;
 if(m.roll){m.rt+=d;const u=m.rt/.5;p.x+=m.rv.x*d*(1-u);p.y+=m.rv.y*d*(1-u);if(Math.random()<d*40)vgGhost(p,0x8fe3ff,.4);if(m.rt>=.5){m.roll=0;m.rt=0;}}
 const sp=Math.hypot(m.v.x,m.v.y);if(sp>26){m.v.x*=26/sp;m.v.y*=26/sp;}
 p.x+=m.v.x*d;p.y+=m.v.y*d;p.z+=m.v.z*d;p.x=clamp(p.x,-14,14);p.y=clamp(p.y,-4.2,8);
 const bank=clamp(-m.v.x*.055,-1.1,1.1);g.rotation.set(clamp(m.v.y*.03,-.35,.35),0,m.roll?(m.rs*(m.rt/.5)*Math.PI*2+bank):bank);
 /* 4) 사격 */
 m.fire-=d;if(m.fire<=0&&state==='play'){const e=m.tg&&m.tg.alive?m.tg:null;let tgt=null;
  if(e&&Math.hypot(e.pos.x-p.x,e.pos.y-p.y)<4.5)tgt=e.pos;else if(!e&&mid&&mid.st==='fight'&&mid.core)tgt=mid.core.wp;else if(!e&&boss&&boss.st==='fight'&&boss.core)tgt=boss.core.wp;
  if(tgt){m.fire=e?.2:.32;const a=V3(p.x+(m.alt=-(m.alt||1))*.35,p.y,p.z-1.2);fsBeam(a,tgt,0x8fe3ff,.09,.1);flare(a.x,a.y,a.z,2.4,0x8fe3ff,.15);try{SFX.eshot&&SFX.eshot(p.x);}catch(x){}
   if(e){e.hp-=Math.max(e.max*.22,1.5);sparks.spawn(tgt.x,tgt.y,tgt.z,0,2,0,1.2,1.6,2,.3,.35,1);if(e.hp<=0){m.kills++;killEnemy(e,true);vgOnKill(m);}}
   else{const T=(mid&&mid.st==='fight')?mid.core:boss.core;try{damageTarget(T,1.6,tgt.x,tgt.y,tgt.z,true);}catch(x){}}}
  else m.fire=.08;}
 /* 5) 적들이 베가를 노림 → 피하는 모습이 보이게 */
 m.aim=(m.aim||2.5)-d;if(m.aim<=0){m.aim=rnd(2.2,3.4);const sh=enemies.filter(e=>e.alive&&e.pos.z<-25&&e.pos.z>-110);if(sh.length){const e=sh[Math.floor(Math.random()*sh.length)];
   for(let i=0;i<3;i++)setTimeout(()=>{try{if(!e.alive||state!=='play'||!FS.on)return;const q=e.pos,L=Math.hypot(p.x-q.x,p.y-q.y,p.z-q.z),s=24;const b=fireEB(q.x,q.y,q.z,(p.x-q.x)/L*s,(p.y-q.y)/L*s,(p.z-q.z)/L*s,'e');if(b){b.vg=1;VG.shots.push(b);}}catch(x){}},i*110);}}
 /* 6) 엄호: 주인공을 맞히려는 탄을 대신 떨어뜨림 */
 VG.cover-=d;if(VG.cover<=0&&P.alive){for(const b of ebs){if(!b.on||b.vg)continue;const q=b.s.position;if(q.z<-12||q.z>-2||b.v.z<=0)continue;const tt=-q.z/b.v.z,hx=q.x+b.v.x*tt-P.x,hy=q.y+b.v.y*tt-P.y;
   if(hx*hx+hy*hy<.7){fsBeam(V3(p.x,p.y,p.z-1),q.clone(),0x8fe3ff,.07,.12);sparks.spawn(q.x,q.y,q.z,0,0,0,1.4,1.7,2,.4,.6,1);b.on=false;b.s.visible=false;VG.cover=rnd(5,8);
    if(!VG.said.cov)vgSay('cov','vega','focus','6시. 등 뒤는 내가 본다.','Six o\'clock. I\'ve got your back.',{pri:5,dur:2.6});break;}}}}

function vgRoll(m,hx,hy){const L=Math.hypot(hx,hy)||1;m.roll=1;m.rt=0;m.rs=(hx>=0?1:-1);m.rv=V3(-hx/L*9,-hy/L*9+(Math.random()<.5?2:-2),0);if(Math.abs(m.rv.x)<3)m.rv.x=(Math.random()<.5?-1:1)*7;
 vgGhost(m.g.position,0xbfefff,.7);VG.dodges++;try{vo('sine',900,1600,.18,.03);}catch(e){}
 if(VG.dodges===2&&!VG.said.dg){tsTarget=.35;slowT=.7;setTimeout(()=>{vgSay('dg','teo','joy','방금 그거 봤어? 탄 사이로 지나갔어. 사이로!','Did you see that? She went between the shots. Between!',{pri:5,dur:2.8});},300);}
 if(VG.dodges===6)setTimeout(()=>vgSay('dg2','sera','doubt','블루 원 피격 0회. 표적이 된 횟수는… 계산 그만할게요.','Blue One, zero hits taken. Times targeted... I\'ll stop counting.',{pri:4,dur:3}),400);}

function vgOnKill(m){VG.k=(VG.k||0)+1;
 if(VG.k===3&&!VG.chain)vgChain(m);
 if(VG.k===9)vgSay('k9','aria','focus','블루 원, 격추 9. 사격 대비 명중률이 기록 장비의 오차 범위를 넘었습니다.','Blue One, nine kills. Her hit ratio exceeds the recorder\'s error margin.',{pri:4,dur:3.4});
 if(VG.k===16)vgSay('k16','vega','smile','블루 스리, 몇 개 잡았어? …괜찮아. 세는 건 내가 한다.','Blue Three, how many have you got? ...Never mind. I\'ll do the counting.',{pri:4,dur:3.2});}

/* 첫 교전 쇼케이스: 4기 연속 격추 */
function vgChain(m){VG.chain=true;const L=enemies.filter(e=>e.alive&&e.pos.z>-110&&e.pos.z<-8).sort((a,b)=>Math.hypot(a.pos.x-m.g.position.x,a.pos.y-m.g.position.y)-Math.hypot(b.pos.x-m.g.position.x,b.pos.y-m.g.position.y)).slice(0,4);
 if(L.length<2)return;tsTarget=.4;slowT=1.6;vgSay('c0','vega','focus','블루 원, 교전.','Blue One, engaging.',{pri:6,dur:2});
 L.forEach((e,i)=>setTimeout(()=>{try{if(!e.alive||!FS.on)return;const p=m.g.position;vgGhost(p,0xbfefff,.8);const ox=p.x,oy=p.y;
   p.x=clamp(e.pos.x+(i%2?2:-2),-13,13);p.y=clamp(e.pos.y-1,-3.8,7.6);m.v.set((p.x-ox)*3,(p.y-oy)*3,0);m.roll=1;m.rt=.2;m.rs=i%2?1:-1;m.rv=V3(0,0,0);
   for(let k=0;k<4;k++)vgGhost(V3(ox+(p.x-ox)*k/4,oy+(p.y-oy)*k/4,p.z),0x8fe3ff,.5-k*.08);
   fsBeam(V3(p.x,p.y,p.z-1),e.pos.clone(),0xbfefff,.14,.18);flare(e.pos.x,e.pos.y,e.pos.z,6,0x8fe3ff,.3);e.hp=0;killEnemy(e,true);m.kills++;}catch(x){}},220+i*260));
 setTimeout(()=>{vgSay('c1','sera','alert','…네 기 격추. 3초도 안 걸렸어요.','...Four down. Under three seconds.',{pri:6,dur:2.6});},1600);
 setTimeout(()=>{vgSay('c2','teo','joy','저거 교범에 있는 기동이에요?','Is that move in the manual?',{pri:6,dur:2.4});},4300);
 setTimeout(()=>{vgSay('c3','vega','base','없다. 그러니까 따라 하지 마.','No. So don\'t copy it.',{pri:6,dur:2.4});},6900);}

/* 매 프레임: 베가 비행을 에이스 AI로 바꿈 */
{const _mt=fsMateTick;fsMateTick=function(m,d){if(m&&m.id==='vega'&&m.st==='fly'&&!FS.hold&&!VG.midRun){try{vgAce(m,d);}catch(e){console.warn('vg',e);}
   /* 꼬리표·잔광 처리는 원래 함수가 하도록, 위치만 바뀐 상태로 넘김 */
   const st=m.st;m.st='_x';try{_mt.call(this,m,0);}finally{m.st=st;}vgTag(m);return;}
 return _mt.apply(this,arguments);};}
function vgTag(m){const el=m.el;if(!el)return;const v=_rdv.copy(m.g.position);v.y+=1;v.project(cam);if(v.z>1){el.style.display='none';return;}
 el.style.display='block';el.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px)`;const ko=cmKo();{const _b=el.querySelector('b'),_h=(ko?m.cs[0]:m.cs[1])+'<small>'+(ko?m.nm[0]:m.nm[1])+'</small>';if(_b._h!==_h){_b._h=_h;_b.innerHTML=_h;}};}

{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{
  for(let i=VG.ghost.length-1;i>=0;i--){const G=VG.ghost[i];G.t+=d;G.s.material.opacity=Math.max(0,(1-G.t/G.T))*.6;if(G.t>=G.T){scene.remove(G.s);VG.ghost.splice(i,1);}}
  /* 베가를 노린 탄은 베가를 지나치면 사라짐(주인공에게 날아가지 않게) */
  const V=vgV();for(let i=VG.shots.length-1;i>=0;i--){const b=VG.shots[i];if(!b.on||!V||!V.g.parent){if(b.on&&!V){b.on=false;b.s.visible=false;}VG.shots.splice(i,1);continue;}if(b.s.position.z>V.g.position.z+2.5){b.on=false;b.s.visible=false;VG.shots.splice(i,1);}}
  if(!FS.on){VG.k=0;VG.chain=false;VG.dodges=0;VG.said={};VG.midRun=false;}
 }catch(e){}};}

/* ---------- 중간 보스: 베가 단독 격추 ---------- */
{const _te=fsTeoStart;fsTeoStart=function(){const was=FS.teoDone;_te.apply(this,arguments);if(!was&&FS.teoDone){const d0=FSQ.done;FSQ.done=()=>{try{d0&&d0();}catch(e){}setTimeout(vgMidRun,900);};}};}
function vgMidRun(){const V=vgV();if(!FS.on||!mid||mid.st!=='fight'||!V||V.st!=='fly'||VG.midRun)return;VG.midRun=true;const p=V.g.position,core=()=>mid&&mid.core?mid.core.wp:V3(0,3,-40);
 const E={t:0};let barrage=[];
 fsqRun([
  {fn:()=>{fsHold(true);tsTarget=.55;FS.cam='ace';FS.acev=V;},say:['vega','focus','블루 스리, 엄호 위치로. 저건 내가 잡는다.','Blue Three, cover position. That one\'s mine.'],dur:2.2},
  {fn:()=>{tsTarget=.32;vgRun(V,E,barrage);},say:['sera','alert','중형기, 블루 원에게 사격 집중! 탄막 밀도가— 이건 못 지나가요!','Mid-size focusing all fire on Blue One! That density— nobody gets through that!'],dur:2.6},
  {say:['vega','resolve','지나가는 게 아니야. 비어 있는 데로 가는 거지.','I\'m not getting through it. I\'m going where it isn\'t.'],dur:2.4},
  {fn:()=>{vgFinish(V,E);},hide:1,wait:2.3}
 ],()=>{FS.cam=null;FS.acev=null;VG.midRun=false;fsHold(false);
  /* 실제 격추는 연출이 끝난 뒤(격추되면 보상 카드 화면이 바로 열리기 때문) */
  {const o=FSQ.on;FSQ.on=false;try{if(mid&&mid.core){const w=mid.core.wp;damageTarget(mid.core,1e6,w.x,w.y,w.z,true);}}catch(x){}finally{FSQ.on=o;}}
  setTimeout(()=>fsSay('vg_m1','sera','focus','…중형기 격추. 블루 원 단독이에요. 피격 0.','...Mid-size down. Blue One, solo. Zero hits.',{pri:8,dur:3.4}),500);
  setTimeout(()=>fsSay('vg_m2','aria','focus','교범에 없는 기동입니다. …아니요, 교범을 쓴 사람의 기동입니다.','That maneuver isn\'t in the manual. ...No. It\'s the maneuver of the person who wrote it.',{pri:6,dur:4}),11200);
  setTimeout(()=>{if(FS.on&&vgV()&&vgV().st==='fly')fsSay('vg_m3','vega','base','블루 투 몫이다. 그 녀석이 반은 깎아 놨어. 블루 스리, 원위치.','That one\'s Blue Two\'s. He shaved off half. Blue Three, back in formation.',{pri:6,dur:3.6});},15600);});}
/* 탄막 사이로 파고드는 비행 */
function vgRun(V,E,barrage){const p=V.g.position,s=p.clone();let t=0;const T=2.6;
 fsqFx(d=>{if(!mid||!mid.core){return false;}t+=d;const w=mid.core.wp,k=Math.min(1,t/T),e=k*k*(3-2*k);
  const sx=s.x+(w.x-s.x)*e+Math.sin(k*Math.PI*3)*4*(1-k),sy=s.y+(w.y-1-s.y)*e+Math.cos(k*Math.PI*2.5)*2.2*(1-k),sz=s.z+((w.z+10)-s.z)*e;
  const px=p.x,py=p.y;p.set(sx,sy,sz);V.g.rotation.set(0,0,clamp(-(p.x-px)/Math.max(d,1e-3)*.06,-1.2,1.2)+Math.sin(t*9)*.25);
  if(Math.random()<d*26)vgGhost(p,0x8fe3ff,.45);
  /* 중형기의 탄막(보이기만 하는 탄) — 베가 주변을 스쳐 지나감 */
  if(Math.random()<d*22){const a=rnd(0,Math.PI*2),r=rnd(1.4,2.6),m=glow(0xff4a6a,1,1,true);m.position.set(w.x+rnd(-2,2),w.y+rnd(-1.5,1.5),w.z+2);scene.add(m);
   const tgt=V3(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,p.z+2),v=tgt.sub(m.position).normalize().multiplyScalar(40);barrage.push({m,v,t:0});}
  for(let i=barrage.length-1;i>=0;i--){const b=barrage[i];b.t+=d;b.m.position.addScaledVector(b.v,d);if(b.t>1.4){scene.remove(b.m);barrage.splice(i,1);}}
  if(Math.random()<d*8){fsBeam(V3(p.x,p.y,p.z-1),w.clone(),0x8fe3ff,.08,.08);}
  if(t>=T){E.ready=true;return false;}});}
/* 근접 사격 → 격추 → 폭발을 뚫고 상승 */
function vgFinish(V,E){const p=V.g.position;if(!mid||!mid.core)return;const w=mid.core.wp.clone();let t=0,n=0;FS.cam='aceHit';tsTarget=.28;
 fsqFx(d=>{t+=d;if(n<8&&t>n*.08){n++;fsBeam(V3(p.x+(n%2?.4:-.4),p.y,p.z-1),w.clone(),0xbfefff,.16,.14);flare(w.x,w.y,w.z,4,0x8fe3ff,.2);sparks.spawn(w.x,w.y,w.z,rnd(-2,2),rnd(-2,2),rnd(1,3),1.3,1.6,2,.4,.5,1);try{SFX.eshot&&SFX.eshot(p.x);}catch(x){}}
  if(t>.75&&!E.boom){E.boom=1;try{if(mid&&mid.g)mid.g.visible=false;if(mid)mid.atk=99;}catch(x){}for(let i=0;i<5;i++)explode(w.x+rnd(-3,3),w.y+rnd(-2,2),w.z+rnd(-2,2),2.6,[1,.6,.3],0xff8040);ring(w.x,w.y,w.z,10,0x8fe3ff,1);flash(.3);shake(1);tsTarget=.2;FS.cam='aceUp';}
  if(E.boom){p.y+=d*9;p.z+=d*6;V.g.rotation.x=-.5;V.g.rotation.z+=d*4;if(Math.random()<d*30)vgGhost(p,0xbfefff,.5);}
  if(t>2.1){V.g.rotation.set(0,0,0);V.v&&V.v.set(0,0,0);return false;}});}
/* 연출 카메라 */
{const _ch=cineCamHook;cineCamHook=function(rd){_ch(rd);try{if(!FS.cam||!FS.acev||!FS.cam.startsWith('ace'))return;const vp=FS.acev.g.position,f=1-Math.exp(-rd*3);const w=mid&&mid.core?mid.core.wp:V3(vp.x,vp.y,vp.z-20);const sx=vp.x>=0?1:-1;let tp,tl;
  if(FS.cam==='ace'){tp=V3(vp.x+sx*8,vp.y+3.2,vp.z+10);tl=V3((vp.x+w.x)/2,(vp.y+w.y)/2,(vp.z+w.z)/2);}
  else if(FS.cam==='aceHit'){tp=V3(vp.x-sx*6,vp.y+1.5,vp.z+6);tl=V3(w.x,w.y,w.z);}
  else{tp=V3(vp.x*.6,vp.y-2,vp.z+14);tl=V3(vp.x,vp.y+1,vp.z-2);}
  camPos.x+=(tp.x-camPos.x)*f;camPos.y+=(tp.y-camPos.y)*f;camPos.z+=(tp.z-camPos.z)*f;lookT.copy(tl);}catch(e){}};}
/* 베가가 잡은 중간 보스: 피해 제한 해제 */
window.__armada&&(window.__armada.vg=VG);
