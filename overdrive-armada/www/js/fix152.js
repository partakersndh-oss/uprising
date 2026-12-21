/* v30.7 — 잔상 정리 · 쇄빙 돌진 실제 돌격 · 검은 사각형(밝기 폭주) 방지 · 회전 회피 기동 · 시작 조작법 · 운석 폭풍 강화 */

/* ================= 1. 검은 사각형 방지: 밝기 값이 무한대/NaN이 되면 0~48로 정리 =================
   v30.8: 그래픽 카드에 따라 수정한 셰이더가 컴파일되지 않으면 화면 전체가 검게 되므로,
   실제로 컴파일됐는지 확인하고 실패하면 즉시 원래 셰이더로 되돌림 */
const SZG={orig:new Map(),off:false};
{const HELP='vec4 szF(vec4 c){c=min(max(c,vec4(0.)),vec4(48.));if(!(c.r==c.r&&c.g==c.g&&c.b==c.b&&c.a==c.a))c=vec4(0.);return c;}\nvec4 szT(sampler2D s,vec2 u){return szF(texture2D(s,u));}\n';
 const fix=m=>{try{if(!m||!m.fragmentShader||SZG.orig.has(m))return;const f0=m.fragmentShader;let f=f0.replace(/texture2D\(\s*(\w+)\s*,/g,'szT($1,');const i=f.indexOf('void main');if(i<0)return;SZG.orig.set(m,f0);m.fragmentShader=f.slice(0,i)+HELP+f.slice(i);m.needsUpdate=true;}catch(e){console.warn('sz',e);}};
 try{fix(bloom.materialHighPassFilter);(bloom.separableBlurMaterials||[]).forEach(fix);fix(bloom.compositeMaterial);fix(finalPass.material);}catch(e){console.warn('bloom guard',e);}}
function szRevert(why){if(SZG.off)return;SZG.off=true;for(const[m,f]of SZG.orig){m.fragmentShader=f;m.needsUpdate=true;}console.warn('[v30.8] 밝기 보호 셰이더를 끔:',why);}
function szCheck(){try{if(SZG.off)return;const ps=(R.info&&R.info.programs)||[];for(const p of ps){const dg=p.diagnostics;if(dg&&dg.runnable===false){szRevert('컴파일 실패');return;}}
  const gl=R.getContext();const e=gl.getError&&gl.getError();}catch(e){szRevert(e);}}
for(const t of[600,1500,3000,6000])setTimeout(szCheck,t);

/* ================= 2. 잔상 정리 ================= */
/* 2-1 엔진 꼬리(트레일): 갱신이 멈춘 꼬리는 즉시 지움 — 멈춘 채 남던 꺾인 흰 선의 원인 */
const TRAILS_V307=new Set();let TR_F=0;
{const P0=Trail.prototype,_up=P0.update,_rs=P0.reset,_dp=P0.dispose;
 P0.update=function(){this._lf=TR_F;this._z=false;TRAILS_V307.add(this);return _up.apply(this,arguments);};
 P0.blank=function(){if(this._z)return;this.col.fill(0);this.mesh.geometry.attributes.color.needsUpdate=true;this._z=true;};
 P0.reset=function(){_rs.apply(this,arguments);this.blank();};
 P0.dispose=function(){TRAILS_V307.delete(this);return _dp.apply(this,arguments);};}
/* 2-2 베가 중간보스 단독 격추 연출이 끝난 뒤 남던 붉은 탄 */
{const _vr=vgRun;vgRun=function(V,E,barrage){const r=_vr.apply(this,arguments);try{(window.__VGB||(window.__VGB=[])).push(barrage);}catch(e){}return r;};}
function vgBarrageClean(){try{for(const B of(window.__VGB||[]))for(const b of B.splice(0))scene.remove(b.m);window.__VGB=[];}catch(e){}}
{const _cw=clearWorld;clearWorld=function(){vgBarrageClean();for(const t of TRAILS_V307)t.blank();frRamEnd(true);ROLL.t=0;try{P.grp.rotation.z=0;}catch(e){}return _cw.apply(this,arguments);};}
{const _md=midDown;midDown=function(){const b=mid;const r=_md.apply(this,arguments);try{vgBarrageClean();clearTeles&&clearTeles();clearBeams&&clearBeams();}catch(e){}return r;};}

/* ================= 3. 쇄빙함 「서리」— 쇄빙 돌진: 예고선을 따라 실제로 들이받으며 가로지른다 ================= */
function frRamEnd(){}
MSIG.frost.tell='쇄빙함이 예고선을 따라 들이받는다 — 선에서 벗어난 뒤 흩어지는 파편을 피하라';
MSIG.frost.run=function(b,d,ph){const N=ph?3:2,gp=1.55/sgDF();if(b.n===0)b.n=1;
 for(let k=0;k<N;k++)sgAt(b,.4+k*gp,()=>{if(mid!==b)return;const y=clamp(P.y,BYL+.6,BYH-.6),tl=.85/sgDF(),g=b.g.position,R=b.ram;
  const dir=R&&R.dir?-R.dir:(P.x>g.x?1:-1);
  beamLine(b.core.wp,0,y,0,{tele:tl,fire:.32,w:1.05,color:0x9fe8ff,dmg:22,len:30});
  b.ram={ph:'wind',t:0,tw:tl,k,N,dir,y,sx:-dir*17,fx:g.x,fy:g.y,fz:g.z,rz:-9,ry0:b.g.rotation.y,home:R&&R.home!=null?R.home:g.z};
  try{SFX.charge&&SFX.charge(tl,0,.06);}catch(e){}
  setTimeout(()=>{if(mid!==b)return;for(let x=-9;x<=9.1;x+=2.25)for(const s of[-1,1])sgB(x+rnd(-.3,.3),y+s*1.2,0,rnd(-.5,.5),s*rnd(1.6,3),0,'v',2.3);},(tl+.36)*1000);});
 return b.ct>.4+N*gp+1.7;};
function frRam(b,d){const R=b.ram,g=b.g.position,ez=k=>k*k*(3-2*k);R.t+=d;
 if(R.ph==='wind'){const e=ez(Math.min(1,R.t/R.tw));g.x=R.fx+(R.sx-R.fx)*e+Math.sin(R.t*60)*.12*e;g.y=R.fy+(R.y-R.fy)*e;g.z=R.fz+(R.rz-R.fz)*e;b.g.rotation.y=R.ry0+(R.dir*PI/2-R.ry0)*e;b.g.rotation.z=-R.dir*.25*e;
  if(Math.random()<.5)sparks.spawn(g.x-R.dir*3,g.y,g.z,-R.dir*rnd(4,10),rnd(-2,2),rnd(-2,2),.7,.95,1.2,.4,.6,1);
  if(R.t>=R.tw){R.ph='dash';R.t=0;shake(.9);flash(.12);try{ring(g.x,g.y,g.z,3,0x9fe8ff,.7);}catch(e){}}}
 else if(R.ph==='dash'){const T=.34,k=Math.min(1,R.t/T),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;g.x=R.sx+(-R.sx-R.sx)*e;g.y=R.y;g.z=R.rz;b.g.rotation.z=-R.dir*(.25+Math.sin(k*PI)*.35);
  for(let q=0;q<4;q++)sparks.spawn(g.x-R.dir*rnd(2,6),g.y+rnd(-1.2,1.2),g.z+rnd(-1,1),-R.dir*rnd(10,26),rnd(-4,4),rnd(-3,3),.75,1,1.25,.45,.7,2);
  if(Math.random()<.35)try{spawnDebris(g.x,g.y,g.z,1,1);}catch(e){}
  if(k>=1){R.ph=R.k>=R.N-1?'home':'hold';R.t=0;R.fx=g.x;R.fy=g.y;R.fz=g.z;R.rz0=b.g.rotation.z;R.ry1=b.g.rotation.y;shake(.5);}}
 else if(R.ph==='hold'){g.x=R.fx;g.y=R.fy+Math.sin(R.t*3)*.25;g.z=R.fz;b.g.rotation.y=R.ry1+(-R.dir*PI/2-R.ry1)*Math.min(1,R.t*1.6);b.g.rotation.z*=.9;}
 else{const e=ez(Math.min(1,R.t/1));g.x=R.fx+(g.x-R.fx)*e;g.y=R.fy+(g.y-R.fy)*e;g.z=R.fz+(R.home-R.fz)*e;b.g.rotation.y=R.ry1*(1-e);b.g.rotation.z=(R.rz0||0)*(1-e);if(R.t>=1){b.ram=null;b.g.rotation.set(0,0,0);g.z=R.home;}}}
{const _um=updateMid;updateMid=function(d){_um.apply(this,arguments);try{if(mid&&mid.ram&&mid.st==='fight')frRam(mid,d);}catch(e){console.warn('ram',e);if(mid)mid.ram=null;}};}

/* ================= 4. 회전 회피 기동(배럴 롤) ================= */
const ROLL={t:0,dur:.55,dir:0,cd:0,e0:0,dx:4.4,said:0};
function doRoll(dir){if(state!=='play'||!run||!P.alive||ROLL.t>0||ROLL.cd>0)return false;try{if(typeof CS!=='undefined'&&CS.on)return false;if(typeof FSQ!=='undefined'&&FSQ.on)return false;}catch(e){}
 ROLL.t=ROLL.dur;ROLL.dir=dir;ROLL.cd=.85;ROLL.e0=0;try{SFX.flyby?SFX.flyby(dir*4):SFX.turn&&SFX.turn();}catch(e){}
 try{ring(P.x,P.y,0,1.6,0x9fe8ff,.45);}catch(e){}return true;}
{const _h=hurt;hurt=function(){if(ROLL.t>0&&P.alive)return;return _h.apply(this,arguments);};}
function rollTick(d){if(ROLL.cd>0)ROLL.cd-=d;if(ROLL.t<=0)return;ROLL.t-=d;const k=Math.min(1,1-ROLL.t/ROLL.dur),e=1-(1-k)**3;
 P.x=clamp(P.x+ROLL.dir*ROLL.dx*(e-ROLL.e0),-BX,BX);ROLL.e0=e;P.grp.rotation.z=-ROLL.dir*TAU*(k<1?(k*k*(3-2*k)):1);
 if(Math.random()<.9){const c=FRAMES[P.frame]&&FRAMES[P.frame].accent,col=new THREE.Color(c||0x9fe8ff);sparks.spawn(P.x-ROLL.dir*rnd(.4,1.2),P.y+rnd(-.5,.5),rnd(-.3,.6),-ROLL.dir*rnd(3,8),rnd(-1.5,1.5),rnd(2,6),col.r*1.2,col.g*1.2,col.b*1.2,.4,.45,1);}
 /* 근처 적탄을 스쳐 피하면 작은 표시 */
 try{if(!ROLL.said&&typeof ebs!=='undefined'){for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(Math.abs(q.z)<1.2&&Math.hypot(q.x-P.x,q.y-P.y)<1.4){ROLL.said=1;pop(P.x,P.y+1.4,0,tr('회피!'),'#9fe8ff');break;}}}}catch(e){}
 if(ROLL.t<=0){ROLL.t=0;ROLL.said=0;P.grp.rotation.z=0;}}
/* 키보드: ←← / →→ (A A / D D) */
{const last={dir:0,t:0};addEventListener('keydown',e=>{if(e.repeat)return;const dir=(e.code==='ArrowLeft'||e.code==='KeyA')?-1:(e.code==='ArrowRight'||e.code==='KeyD')?1:0;if(!dir)return;const now=performance.now();
 if(last.dir===dir&&now-last.t<280){if(doRoll(dir)){last.t=0;last.dir=0;return;}}last.dir=dir;last.t=now;},true);}
/* 터치: 기체 왼쪽을 두 번 탭 → 왼쪽 회전 / 오른쪽을 두 번 탭 → 오른쪽 회전 */
{const last={side:0,t:0,x:0,y:0};canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;let sx=innerWidth/2;try{const v=P.grp.position.clone().project(cam);const r=canvas.getBoundingClientRect();sx=r.left+(v.x+1)/2*r.width;}catch(x){}
 const side=e.clientX<sx?-1:1,now=performance.now();if(last.side===side&&now-last.t<330&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<160){if(doRoll(side)){last.side=0;return;}}last.side=side;last.t=now;last.x=e.clientX;last.y=e.clientY;},true);}

/* ================= 5. 운석 폭풍: 이름 그대로 운석이 쏟아지게 ================= */
const STORM={t:0,k:0};
{const S=FR_ROUTES&&FR_ROUTES.storm;if(S){S.hint='운석이 쏟아진다 · 폭탄+크레딧';
 S.spawn=function(n,s){for(let i=0;i<4;i++)addEnemy(Math.random()<.12?'rockgun':'rock',frX(s)+rnd(-1,1),frY(),-200-rnd(0,60),{amp:rnd(-2.5,2.5),scale:rnd(.7,2),vz:rnd(10,30)});try{for(let i=0;i<2;i++)launchMeteor(true);}catch(e){}};
 const _en=S.end;S.end=function(){STORM.t=9;STORM.k=0;try{toast(tr('운석 폭풍 한가운데 — 쏟아지는 운석을 피하거나 부숴라!'),true);}catch(e){}return _en.apply(this,arguments);};}}
function stormTick(d){if(STORM.t<=0)return;if(state!=='play'||boss||mid){STORM.t=0;return;}STORM.t-=d;STORM.k-=d;
 if(STORM.k<=0){STORM.k=.16;const big=Math.random()<.25;addEnemy(Math.random()<.1?'rockgun':'rock',clamp(P.x+rnd(-9,9),-BX,BX),rnd(-3,6),-190-rnd(0,40),{amp:rnd(-2,2),scale:big?rnd(1.8,2.6):rnd(.6,1.4),vz:rnd(12,34)});
  if(Math.random()<.6)try{launchMeteor(Math.random()<.6);}catch(e){}}}

/* ================= 6. 시작할 때 조작법(회피 기동 포함) ================= */
{const _hh=helpHTML;helpHTML=function(mode){let h=_hh.apply(this,arguments);const t=isTouch();
  const row=t?['<kbd class="w">기체 왼쪽/오른쪽 두 번 탭</kbd>','회전 회피 기동','기체가 그쪽으로 회전하며 미끄러지듯 피함 · 회전하는 동안 무적']
            :['<kbd>←</kbd><kbd>←</kbd><span style="opacity:.5;padding:0 2px">/</span><kbd>→</kbd><kbd>→</kbd>','회전 회피 기동','방향키를 빠르게 두 번 · 회전하는 동안 무적'];
  if(mode==='mini')h=h.replace('</div><div class="bar">',`<span>${t?'<kbd>두 번 탭</kbd>':'<kbd>←←</kbd>/<kbd>→→</kbd>'} 회전 회피</span></div><div class="bar">`);
  else h=h.replace('<div class="tip">',`<div class="row"><div class="k">${row[0]}</div><div class="d">${row[1]}<small>${row[2]}</small></div></div><div class="tip">`);
  return h;};}
/* 출격 연출·대화가 모두 끝난 뒤 실제 조작이 시작될 때 보여 줌 */
{const _nr=newRun;newRun=function(){const r=_nr.apply(this,arguments);const t0=performance.now();let ok=0,tries=0,shown=0;
  const iv=setInterval(()=>{if(performance.now()-t0>90000||tries>=3){clearInterval(iv);return;}const c=$('helpCard');
   if(shown){if(c.classList.contains('on'))return;if(performance.now()-shown>4500){clearInterval(iv);return;}shown=0;ok=0;}
   const busy=state!=='play'||(typeof CS!=='undefined'&&CS.on)||(typeof FSQ!=='undefined'&&FSQ.on)||document.body.classList.contains('fsq-cine');
   ok=busy?0:ok+1;if(ok>=10){tries++;try{const first=!save.rollHelp;if(first)save.rollHelp=1;showHelp(first||(save.helpN||0)<4?'big':'mini');shown=performance.now();persist&&persist();}catch(e){}}},300);
  return r;};}

/* ================= 매 프레임 ================= */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);TR_F++;
  try{for(const t of TRAILS_V307)if(!t._z&&TR_F-(t._lf||0)>6)t.blank();}catch(e){}
  try{rollTick(state==='play'?d:0);}catch(e){console.warn('roll',e);ROLL.t=0;}
  try{stormTick(d);}catch(e){}};}

/* ================= 7. 시작·보스전 직후 '안 움직임' 방지 =================
   연출(출격·보스 등장) 중에 누르고 있던 방향키나 손가락은 연출이 끝난 뒤에도 인식되지 않아
   손을 뗐다가 다시 눌러야만 움직였음 → 실제로 누르고 있는 입력을 따로 기억해 두고, 조작이 가능해지면 바로 반영 */
const HELD={k:{},ptr:null};
{const MV=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyW','KeyA','KeyS','KeyD'];
 addEventListener('keydown',e=>{if(MV.includes(e.code))HELD.k[e.code]=true;},true);
 addEventListener('keyup',e=>{if(MV.includes(e.code)){HELD.k[e.code]=false;try{keys[e.code]=false;}catch(x){}}},true);
 addEventListener('blur',()=>{HELD.k={};HELD.ptr=null;});
 addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')HELD.ptr={id:e.pointerId,x:e.clientX,y:e.clientY};},true);
 addEventListener('pointermove',e=>{if(HELD.ptr&&e.pointerId===HELD.ptr.id){HELD.ptr.x=e.clientX;HELD.ptr.y=e.clientY;}
  /* 연출 중에 화면을 누른 채로 있던 손가락: 조작이 가능해지면 그 손가락으로 바로 이동 */
  try{if(state==='play'&&!drag&&HELD.ptr&&e.pointerId===HELD.ptr.id&&!(typeof CS!=='undefined'&&CS.on)){drag={x:e.clientX,y:e.clientY,id:e.pointerId};
   canvas.dispatchEvent(new PointerEvent('pointermove',{pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType,bubbles:false}));}}catch(x){}},true);
 const up=e=>{if(HELD.ptr&&e.pointerId===HELD.ptr.id)HELD.ptr=null;try{if(drag&&drag.id===e.pointerId)drag=null;}catch(x){}};
 addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
 const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{if(state==='play'&&!(typeof CS!=='undefined'&&CS.on)){for(const c of MV)if(HELD.k[c]&&!keys[c])keys[c]=true;}}catch(e){}};}

/* ================= 8. 편대기는 '출격해 있는 동안'만 말한다 ================= */
const WM={last:{},who:['teo','maya','vega']};
function wmHere(w){try{if(w==='maya')return !!MY.m;if(w==='teo')return !!TEO.m||!!(FS.on&&fsMate('teo'));if(w==='vega')return !!(FS.on&&fsMate('vega'));}catch(e){}return false;}
function wmOk(w){if(!WM.who.includes(w))return true;if(state!=='play'||!run)return true;if(wmHere(w))return true;return performance.now()/1000-(WM.last[w]||-99)<2.5;}
{const _cs=cmSay;cmSay=function(id,who){if(!wmOk(who))return;return _cs.apply(this,arguments);};}
{const _sh=cmShow;cmShow=function(m){if(m&&!wmOk(m.who)){CM.cur=null;return cmNext();}return _sh.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const now=performance.now()/1000;for(const w of WM.who)if(wmHere(w))WM.last[w]=now;
  /* 이미 떠 있는 통신도 화자가 떠난 지 2.5초가 지나면 닫음 */
  try{if(CM.cur&&!wmOk(CM.cur.who)){CM.t=Math.min(CM.t,.15);}CM.q=CM.q.filter(m=>wmOk(m.who));}catch(e){}};}

/* ================= 9. 공격 예고선·예고원 잔상 정리 =================
   예고가 끝난 순간 연결된 공격에서 오류가 나면 예고선의 빛 번짐(붉은 선)이 장면에 그대로 남던 문제 →
   예고 하나가 만든 물체를 모두 기억해 두고, 예고가 목록에서 빠지면 함께 지움 */
const TG=new Map();
for(const fn of['teleLine','teleCircle','teleZone']){const _f=window[fn];if(typeof _f!=='function')continue;
 const w=function(){const n0=scene.children.length;const t=_f.apply(this,arguments);try{if(t&&typeof t==='object'){const extra=scene.children.slice(n0);TG.set(t,extra);}}catch(e){}return t;};
 try{eval(fn+'=w');}catch(e){}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!TG.size)return;try{for(const[t,objs]of TG)if(!teles.includes(t)){for(const o of objs)scene.remove(o);TG.delete(t);}}catch(e){}};}

/* ================= 10. 프리미엄 기함(세라프·녹스)으로 시작해도 게임이 멈추지 않게 =================
   부팅 때 기함을 먼저 만드는데, 세라프·녹스는 뒤에 읽히는 파일에 정의돼 있어 오류로 게임 루프가 아예 시작되지 않았음
   → 부팅은 기본 기체로 하고, 모든 파일을 읽은 뒤 저장된 기함으로 바꿔 줌 */
try{if(save.frame&&FRAMES[save.frame]&&(state==='title'||!run)){P.frame=save.frame;setTier(P.tier||4);}}catch(e){console.warn('frame restore',e);}
window.__armada.v307={ROLL,doRoll,STORM,TRAILS_V307};
