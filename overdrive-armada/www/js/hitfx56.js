/* v19.3 — 보스·중간보스 피격 체감 강화
   · 부위별 재질 복제 → 맞은 부위가 하얗게 번쩍 (에미시브/색 플래시, 0.12초 감쇠) · 큰 피해 시 보스 전체 살짝 번쩍 + 반동
   · 피격 지점 스파크 ×8(무기색) + 섬광 + 레이저 지속 피격 시 60ms 간격 불꽃 튐
   · 피해 숫자: 0.25초 누적 후 부위 위에 '-123' 팝업 (지속 피해도 숫자로 보임)
   · 피격음: 묵직한 금속 타격 + 스파크 지글 (90ms 간격), 레이저 접촉 중 지글 루프
   · 보스 HP 바: 맞을 때마다 흰색 플래시 + 흔들림 */
'use strict';
const HF={parts:new WeakMap(),sizz:null,sizzT:0,barT:0};
/* ---------- 부위 재질 복제 ---------- */
const HF_FLASH=new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),HF_FLASH2=new THREE.MeshBasicMaterial({color:0xffe8c0,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
HF.act=new Set();
function hfPrep(bb){if(!bb||!bb.parts)return;for(const p of bb.parts){if(!p.obj||HF.parts.has(p))continue;const L=[];p.obj.traverse(o=>{if(!o.isMesh||!o.material||o.isSprite||Array.isArray(o.material))return;
   if(o.material===HF_FLASH||o.material===HF_FLASH2){if(o.userData.hfOrig)o.material=o.userData.hfOrig;else return;}
   const m=o.material;if(m.transparent||m.blending===THREE.AdditiveBlending||m.wireframe||m.visible===false)return;/* 실드·글로우·홀로그램은 번쩍임 제외 */
   o.userData.hfOrig=m;L.push({o,orig:m});});HF.parts.set(p,{L,fl:0,acc:0,accT:0,x:0,y:0,z:0,last:0,sw:0});}}
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);try{hfPrep(boss);}catch(e){}return r;};}
{const _ip=initParts;initParts=function(bb){const r=_ip.apply(this,arguments);try{hfPrep(bb);}catch(e){}return r;};}
/* ---------- 피격 사운드 ---------- */
SFX.bossHit=function(x,heavy){if(!throttle('bhit',heavy?60:90)||!AU.ctx)return;const t=AU.ctx.currentTime,p=panX(x);
 vo('sine',heavy?150:210,heavy?48:70,heavy?.22:.14,heavy?.16:.09,{at:t,pan:p,must:true});nz(.06,heavy?.09:.05,2400,900,'bandpass',{at:t,q:1.6,pan:p,must:true});
 vo('triangle',rnd(1100,1500),rnd(600,800),.09,.03,{at:t,pan:p,rev:.25,must:true});if(heavy)nz(.18,.06,500,120,'lowpass',{at:t,pan:p,rev:.4,must:true});};
SFX_PRI.bossHit=3;{const f=SFX.bossHit;const w=function(){const p=A17.cur;A17.cur=3;try{return f.apply(this,arguments);}finally{A17.cur=p;}};w.__p=1;SFX.bossHit=w;}
function hfSizzle(on){const c=AU.ctx;if(!c||AU.muted)return;if(!HF.sizz){const s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=3200;f.Q.value=1.2;const g=c.createGain();g.gain.value=0;const lfo=c.createOscillator();lfo.frequency.value=23;const lg=c.createGain();lg.gain.value=900;lfo.connect(lg);lg.connect(f.frequency);s.connect(f);f.connect(g);g.connect(AU.sfx);s.start();lfo.start();HF.sizz={g};}
 HF.sizz.g.gain.setTargetAtTime(on?.05:0,c.currentTime,on?.03:.12);}
/* ---------- 피격 FX ---------- */
function hfHit(t,dmg,x,y,z,quiet){const bb=t.owner;if(!bb||!t.alive||bb.st!=='fight'||bb.cloak)return;let S=HF.parts.get(t);if(!S){hfPrep(bb);S=HF.parts.get(t);if(!S)return;}HF.act.add(S);
 const now=clock;const big=dmg>=(t.kind==='core'?bb.core.max:t.max||t.hp+dmg)*.012||dmg>=40;
 S.fl=Math.max(S.fl,big?.14:.1);S.acc+=dmg;S.x=x;S.y=y;S.z=z;if(!S.accT)S.accT=now;
 const col=P.ws&&P.ws[0]&&WD[P.ws[0].k]?WD[P.ws[0].k].c:0xffe080;const c=new THREE.Color(col);
 if(!quiet||now-S.last>.06){S.last=now;const n=big?12:quiet?5:8;for(let i=0;i<n;i++){rndDir(_v);sparks.spawn(x,y,z,_v.x*(9+Math.random()*8),_v.y*(9+Math.random()*8),Math.abs(_v.z)*14+6,c.r*1.6+.3,c.g*1.4+.3,c.b*1.2+.3,.26,.6,3);}
  flare(x,y,z,big?16:9,col,big?.16:.1);if(big)ring(x,y,z,.9,col,.3);SFX.bossHit(x,big);}
 if(quiet){HF.sizzT=now;}
 if(big){bb.hfRecoil=Math.min(1,(bb.hfRecoil||0)+.5);bb.hfFlash=Math.max(bb.hfFlash||0,.08);}
 HF.barT=now;}
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z,q){const r=_dt.apply(this,arguments);if(t&&t.kind&&t.owner&&(t.owner===boss||t.owner===mid))try{hfHit(t,arguments[1],x,y,z,q);}catch(e){}return r;};}
/* ---------- 매 프레임 감쇠 ---------- */
function hfTick(d){for(const S of HF.act){S.fl-=d;const w=S.fl>.07?1:S.fl>0?2:0;if(w!==S.sw){S.sw=w;for(const e of S.L)e.o.material=w===1?HF_FLASH:w===2?HF_FLASH2:e.orig;}if(S.fl<=0){S.sw=0;for(const e of S.L)e.o.material=e.orig;HF.act.delete(S);}}
 for(const bb of[boss,mid]){if(!bb||!bb.parts)continue;
  for(const p of bb.parts){const S=HF.parts.get(p);if(!S)continue;
   if(S.acc>0&&clock-S.accT>=.25){const v=Math.round(S.acc);if(v>=1)pop(S.x,S.y+.8,S.z,'-'+v.toLocaleString(),p.kind==='core'?'#ffe080':'#ffc0a0');S.acc=0;S.accT=0;}}
  /* 반동 · 전체 플래시 */
  const u=bb.g&&bb.g.userData,inner=u&&u.i||u&&u.body||null;
  if(bb.hfRecoil>0){bb.hfRecoil=Math.max(0,bb.hfRecoil-d*4);const k=bb.hfRecoil;if(inner){inner.position.z=-k*.9;inner.rotation.x=k*.02;}}
  else if(bb.hfRecoilWas&&inner){inner.position.z=0;inner.rotation.x=0;}bb.hfRecoilWas=bb.hfRecoil>0;}
 /* 지글 루프 */
 if(HF.sizz||HF.sizzT){const on=clock-HF.sizzT<.09&&state==='play';if(on!==HF.sizzOn){HF.sizzOn=on;hfSizzle(on);}}
 /* HP 바 플래시 */
 const bar=$('bhp');if(bar){const k=Math.max(0,1-(clock-HF.barT)/.14);if(k>0||HF.barWas){bar.style.filter=k>0?`brightness(${1+k*1.6}) saturate(${1-k*.6})`:'';bar.parentElement.style.transform=k>0?`translate(${(Math.random()-.5)*k*4}px,${(Math.random()-.5)*k*3}px)`:'';}HF.barWas=k>0;}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(play)hfTick(Math.min(.1,d));};}
{const _cw=clearWorld;clearWorld=function(){for(const S of HF.act){S.fl=0;S.sw=0;for(const e of S.L)e.o.material=e.orig;}HF.act.clear();if(HF.sizz)hfSizzle(false);return _cw.apply(this,arguments);};}
window.__armada.HF=HF;
