/* 오버드라이브 아마다 — 피격·충돌 타격감 + 시스템 조작(전체화면·음량·음소거)
   · 피격/충돌 시: 순간 정지(히트스톱), 강한 화면 진동, 붉은 테두리, 색수차, 기체 흔들림·회전, 불꽃·파편, 금속 충돌음
   · 밀려남: 맞은 방향 반대로 기체가 튕겨 나가며 감속 (하이퍼 회랑은 속도도 순간 감소)
   · 피해량 표시, 실드 바 흔들림 */
'use strict';
/* ---------- 충돌음 ---------- */
SFX.crash=function(power=1,x=0){if(!AU.ctx)return;const t0=AU.ctx.currentTime;nz(.45,.22*power,2600,180,'lowpass',{pan:clamp(x/10,-1,1),must:true});vo('sine',110,38,.45,.22*power,{must:true});vo('square',260,120,.18,.07*power,{lp:1400,must:true});
 for(let k=0;k<3;k++)vo('triangle',900+k*370,700+k*300,.35,.035,{at:t0+.02+k*.03});nz(.9,.05*power,500,60,'lowpass',{rev:.6,at:t0+.05});};
/* ---------- 피격 판정 원인 방향 추정 ---------- */
function hitSource(){let best=null,bd=9e9;const px=P.x,py=P.y;
 for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(q.z<-4||q.z>3)continue;const d=(q.x-px)**2+(q.y-py)**2;if(d<bd){bd=d;best={x:q.x,y:q.y,k:'bullet'};}}
 for(const e of enemies){if(!e.alive&&!e.m.parent)continue;const q=e.pos;if(q.z<-6||q.z>4)continue;const d=(q.x-px)**2+(q.y-py)**2;if(d<bd+4){bd=d;best={x:q.x,y:q.y,k:e.type==='rock'?'rock':'ship',r:e.r};}}
 if(typeof walls!=="undefined")for(const w of walls){if(w.st!==1)continue;if(w.vert!==undefined&&w.pos!==undefined){const d=w.vert?(w.pos-px)**2:(w.pos-py)**2;if(d<4&&d<bd){bd=d;best=w.vert?{x:w.pos,y:py,k:'wall'}:{x:px,y:w.pos,k:'wall'};}}}
 if(typeof obstacles!=='undefined')for(const o of obstacles){if(o.g&&Math.abs(o.g.position.z)>4)continue;if(o.kind==='h'){const d=(o.y-py)**2;if(d<bd){bd=d;best={x:px,y:o.y,k:'wall'};}}else if(o.kind==='v'){const d=(o.x-px)**2;if(d<bd){bd=d;best={x:o.x,y:py,k:'wall'};}}else if(o.gx!==undefined){best={x:px+(px>o.gx?1:-1)*6,y:py+(py>o.gy?1:-1)*4,k:'wall'};bd=0;}}
 return best;}
/* ---------- 상태 ---------- */
const KV=V3();let wob=0,wobT=0,hitRed=0;
const HIT_FL=glow(0xff4030,3,0,true);P.grp.add(HIT_FL);
{const st=document.createElement('style');st.textContent=`#hitV{position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;background:radial-gradient(ellipse at center,transparent 38%,rgba(255,20,40,.75) 100%)}
.shk{animation:shk .4s cubic-bezier(.36,.07,.19,.97)}@keyframes shk{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-7px)}40%,60%{transform:translateX(7px)}}
.dmgN{position:fixed;z-index:7;pointer-events:none;font:900 30px "Chakra Petch",system-ui,sans-serif;color:#ff4a5a;text-shadow:0 0 10px #ff1030,0 2px 0 #400;transform:translate(-50%,-50%);animation:dmgn .9s ease-out forwards}
@keyframes dmgn{0%{opacity:1;transform:translate(-50%,-50%) scale(1.6)}20%{transform:translate(-50%,-60%) scale(1)}100%{opacity:0;transform:translate(-50%,-160%) scale(.9)}}`;document.head.appendChild(st);const v=document.createElement('div');v.id='hitV';document.body.appendChild(v);}
function dmgNum(n){_v2.set(P.x,P.y+1.2,0).project(cam);const d=document.createElement('div');d.className='dmgN';d.textContent='-'+Math.round(n);d.style.left=((_v2.x*.5+.5)*innerWidth)+'px';d.style.top=((-_v2.y*.5+.5)*innerHeight)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),950);}
/* ---------- 피격 래퍼 ---------- */
const _hurtI=hurt;hurt=function(dmg){const can=!(P.inv>0||!P.alive||state!=='play');const src=can?hitSource():null;const sh0=P.shield;_hurtI(dmg);if(!can||P.shield>=sh0&&P.alive)return;
 const kind=src?src.k:'bullet',heavy=kind==='wall'||kind==='rock'||kind==='ship'||dmg>=26;
 /* 밀려남 */let dx=src?P.x-src.x:(Math.random()<.5?-1:1),dy=src?P.y-src.y:.4;let L=Math.hypot(dx,dy);if(L<.05){dx=P.x>0?-1:1;dy=.3;L=Math.hypot(dx,dy);}
 const pw=clamp(dmg*(heavy?.62:.4),7,22);KV.set(dx/L*pw,dy/L*pw*.8,0);
 wob=heavy?1:.6;wobT=0;hitRed=1;
 /* 시각 */const p=P.grp.position;for(let i=0;i<(heavy?70:36);i++){rndDir(_v);sparks.spawn(p.x,p.y,p.z,_v.x*16+KV.x*.6,_v.y*16+KV.y*.6,_v.z*10,1.7,i%3?.7:1.4,.3,.5,.55,2.2);}
 if(heavy){spawnDebris(p.x,p.y,p.z,8,.6);fire.spawn(p.x,p.y,p.z,0,0,4,1.6,.6,.2,1.2,.5,0);}
 flare(p.x,p.y,p.z,heavy?14:8,0xff6040,.8);ring(p.x,p.y,0,heavy?2.6:1.6,0xff3040,.7);shake(heavy?2.2:1.3);caKick=heavy?.06:.035;fovKick=Math.min(fovKick,-6);
 const hv=$('hitV');hv.style.transition='none';hv.style.opacity=heavy?1:.75;requestAnimationFrame(()=>{hv.style.transition='opacity .55s ease-out';hv.style.opacity=0;});
 const sb=$('shd');if(sb){const el=sb.closest('div')||sb;el.classList.remove('shk');void el.offsetWidth;el.classList.add('shk');}
 dmgNum(sh0-P.shield);slowmo(heavy?.08:.2,heavy?.11:.06);SFX.crash(heavy?1.3:.8,P.x);
 if(heavy){if(typeof boostMul!=='undefined')boostMul=Math.min(boostMul,sector===SECTORS.hyper?.4:.7);pop(P.x,P.y+2,0,kind==='wall'?'충돌!':kind==='rock'?'운석 충돌!':'충돌!','#ff6a6a',true);}};
/* ---------- 매 프레임 ---------- */
function updImpact(rd,play){if(play&&P.alive&&(Math.abs(KV.x)>.05||Math.abs(KV.y)>.05)){P.x=clamp(P.x+KV.x*rd,-BX,BX);P.y=clamp(P.y+KV.y*rd,BYL,BYH);if(Math.abs(P.x)>=BX-.01)KV.x*=-.4;if(P.y<=BYL+.01||P.y>=BYH-.01)KV.y*=-.4;const f=Math.exp(-rd*5.5);KV.multiplyScalar(f);
  if(Math.random()<.6)smoke.spawn(P.x,P.y,.4,0,0,6,.5,.45,.45,.6,.6,0);}
 if(wob>0){wobT+=rd;wob=Math.max(0,wob-rd*1.6);if(!(typeof TURN!=='undefined'&&TURN&&TURN.kind==='roll')){P.grp.rotation.z=Math.sin(wobT*34)*wob*.45;P.grp.rotation.x=Math.sin(wobT*27)*wob*.18;}if(wob<=0){P.grp.rotation.x=0;}}
 if(hitRed>0){hitRed=Math.max(0,hitRed-rd*2.4);HIT_FL.material.opacity=hitRed*(Math.sin(clock*60)>0?1:.4);HIT_FL.scale.setScalar(3+hitRed*4);}else HIT_FL.material.opacity=0;}
const _extUpdateI=extUpdate;extUpdate=function(d,spd,play){_extUpdateI(d,spd,play);updImpact(Math.min(.1,d/Math.max(.05,timeScale)),play);};

/* ================= 시스템 조작: 전체화면 · 음량 · 음소거 ================= */
{const st=document.createElement('style');st.textContent=`#sysCtl{position:fixed;right:max(16px,env(safe-area-inset-right));top:150px;z-index:40;display:flex;flex-direction:column;align-items:flex-end;gap:8px;pointer-events:auto}
#sysCtl button{width:44px;height:44px;border-radius:50%;border:1px solid rgba(70,230,255,.4);background:rgba(4,10,30,.55);color:#7ff6ff;font:700 18px system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center}
#sysCtl button:hover{background:rgba(20,50,80,.7)}
#volBox{display:none;align-items:center;gap:8px;padding:8px 12px;border-radius:22px;border:1px solid rgba(70,230,255,.35);background:rgba(4,10,30,.8);color:#cfefff;font:700 12px system-ui,sans-serif}
#volBox.on{display:flex}#volR{width:120px;accent-color:#46e6ff}
body.title-on #sysCtl{top:16px}`;document.head.appendChild(st);
 const c=document.createElement('div');c.id='sysCtl';c.innerHTML='<button id="fsBtn" type="button" title="전체화면">⛶</button><button id="muteBtn" type="button" title="소리">🔊</button><div id="volBox"><span>음량</span><input id="volR" type="range" min="0" max="100"><span id="volN"></span></div>';document.body.appendChild(c);}
if(save.vol===undefined)save.vol=80;AU.vol=save.vol/100*1;AU.muted=!!save.muted;
function syncAudioUI(){$('muteBtn').textContent=AU.muted||AU.vol===0?'🔇':AU.vol<.4?'🔈':'🔊';$('volR').value=Math.round(AU.vol*100);$('volN').textContent=Math.round(AU.vol*100);const bs=$('btnSound');if(bs)bs.textContent=AU.muted?'소리 켜기':'소리 끄기';}
function setVol(v){AU.vol=clamp(v,0,1);save.vol=Math.round(AU.vol*100);if(AU.master)AU.master.gain.value=AU.muted?0:AU.vol;persist&&persist();syncAudioUI();}
$('volR').addEventListener('input',e=>{auInit();if(AU.muted&&+e.target.value>0){AU.muted=false;save.muted=false;}setVol(+e.target.value/100);});
let volHide=0;$('muteBtn').addEventListener('click',()=>{auInit();const vb=$('volBox');if(!vb.classList.contains('on')){vb.classList.add('on');clearTimeout(volHide);volHide=setTimeout(()=>vb.classList.remove('on'),4000);return;}auMute(!AU.muted);save.muted=AU.muted;persist&&persist();syncAudioUI();clearTimeout(volHide);volHide=setTimeout(()=>vb.classList.remove('on'),4000);});
$('volBox').addEventListener('pointerenter',()=>clearTimeout(volHide));$('volBox').addEventListener('pointerleave',()=>{volHide=setTimeout(()=>$('volBox').classList.remove('on'),2000);});
addEventListener('keydown',e=>{if(e.code==='KeyM')setTimeout(()=>{save.muted=AU.muted;persist&&persist();syncAudioUI();},0);if(e.code==='Equal'||e.code==='NumpadAdd')setVol(AU.vol+.1);if(e.code==='Minus'||e.code==='NumpadSubtract')setVol(AU.vol-.1);if(e.code==='KeyF')toggleFS();});
function isFS(){return !!(document.fullscreenElement||document.webkitFullscreenElement);}
function toggleFS(){try{if(isFS()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);}else{const el=document.documentElement;const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.catch)r.catch(()=>toast('이 화면에서는 전체화면이 막혀 있습니다 — 다운로드한 HTML로 열면 사용할 수 있어요',true));}}catch(e){toast('전체화면을 사용할 수 없습니다',true);}}
$('fsBtn').addEventListener('click',()=>{SFX.click&&SFX.click();toggleFS();});
document.addEventListener('fullscreenchange',()=>{$('fsBtn').textContent=isFS()?'🗗':'⛶';});
syncAudioUI();
/* 조작법 카드에 단축키 추가 */
{const _h=helpHTML;helpHTML=function(m){const s=_h(m);if(m==='mini'||isTouch())return s;return s.replace('<div class="tip"','<div class="row"><div class="k"><kbd>F</kbd><kbd>+</kbd><kbd>−</kbd></div><div class="d">전체화면 · 음량 조절<small>오른쪽 위 ⛶ / 🔊 버튼으로도 가능</small></div></div><div class="tip"');};}
