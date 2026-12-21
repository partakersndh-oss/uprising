/* 오버드라이브 아마다 v18.9 — 좌우 선택지 다양화 (운명의 갈림길)
   조합: 좋음 vs 좋음(골라 먹기) · 좋음 vs 나쁨 · 좋음 vs 거래(이득+대가) · 거래 vs 도박 · 미확인 vs 나쁨
   좋음: 실드 완전 회복 · 폭탄 +2 · 전리품 · 8초 무적 · 화력 과충전(15초)
   나쁨: 매복 함대 · 조준 교란(15초 화력 -40%) · 폭탄 손실 · 탄속 저주(20초 적 탄 +30%)
   거래(주황): 유리 대포(화력+2 / 실드-40%) · 용병 계약(호위기+8 / 실드-25) · 현상금(전리품 대량 / 30초 적 강화) · 과부하(무적 6초 / 실드 -20%)
   도박(보라): 편대 ×2 또는 ½ · 화력 +3 또는 -2 */
'use strict';
const FATE_GOOD=[()=>({t:'fHeal',v:1}),()=>({t:'fBomb',v:2}),()=>({t:'fLoot',v:400+stage*350}),()=>({t:'fInv',v:8}),()=>({t:'fOver',v:15})];
const FATE_BAD=[()=>({t:'fAmbush',v:-1}),()=>({t:'fJam',v:-15}),()=>({t:'fDrain',v:-1}),()=>({t:'fCurse',v:-20})];
const FATE_TRADE=[()=>({t:'tGlass',v:1,mix:1}),()=>({t:'tMerc',v:1,mix:1}),()=>({t:'tBounty',v:1,mix:1}),()=>({t:'tSurge',v:1,mix:1})];
const FATE_GAMBLE=[()=>({t:'gFleet',v:1,gam:1}),()=>({t:'gPow',v:1,gam:1})];
const LABEL={fHeal:['FULL','실드 완전 회복'],fBomb:['+2','폭탄'],fInv:['8초','무적 방벽'],fOver:['과충전','화력 +50% · 15초'],
 fAmbush:['!','매복 함대'],fJam:['-40%','조준 교란 · 15초'],fDrain:['-1','폭탄 손실'],fCurse:['+30%','적 탄속 · 20초'],
 tGlass:['화력 +2','대가: 실드 -40%'],tMerc:['호위기 +8','대가: 실드 -25'],tBounty:['전리품 ×3','대가: 30초 적 강화'],tSurge:['무적 6초','대가: 실드 -20%'],
 gFleet:['×2 / ½','편대 도박'],gPow:['+3 / -2','화력 도박']};
{const _gl=gateLabel;gateLabel=function(s){if(s.t==='fLoot')return['+'+s.v.toLocaleString(),'전리품'];if(LABEL[s.t])return LABEL[s.t];return _gl(s);};}
{const _gg=gateGood;gateGood=function(s){if(s.t&&s.t[0]==='f'&&s.t.length>2&&(LABEL[s.t]||s.t==='fLoot'))return s.v>0;if(s.mix||s.gam)return true;return _gg(s);};}
{const _dg=drawGate;drawGate=function(s){if(!s.mix&&!s.gam&&!(s.t&&(LABEL[s.t]||s.t==='fLoot')&&s.t[0]==='f'))return _dg(s);
 if(!s.mix&&!s.gam){_dg(s);const g=s.ctx;g.save();g.fillStyle='rgba(255,255,255,.85)';g.font='700 15px "Chakra Petch",monospace';g.textAlign='center';g.fillText(s.v>0?'◆ BONUS':'⚠ HAZARD',128,28);g.restore();s.tex.needsUpdate=true;return;}
 const g=s.ctx,W=256,H=212,[a,b]=gateLabel(s);g.clearRect(0,0,W,H);const c0=s.mix?'255,170,60':'170,90,255',c1=s.mix?'255,90,40':'255,60,200';
 const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,`rgba(${c0},.55)`);gr.addColorStop(1,`rgba(${c1},.12)`);g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.07)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,2);
 g.textAlign='center';g.fillStyle='rgba(255,255,255,.85)';g.font='700 15px "Chakra Petch",monospace';g.fillText(s.mix?'⇄ TRADE · 거래':'? GAMBLE · 도박',W/2,30);
 g.shadowColor=`rgb(${c0})`;g.shadowBlur=18;g.fillStyle='#fff';g.font=`800 ${a.length>5?40:52}px "Chakra Petch","Noto Sans KR",sans-serif`;g.fillText(a,W/2,104);
 g.shadowBlur=6;g.font='700 23px "Noto Sans KR",sans-serif';g.fillStyle=s.mix?'#ffb0a0':'#f0c8ff';g.fillText(b,W/2,160);s.tex.needsUpdate=true;
 s.frame.forEach(f=>f.material=s.mix?(FM.mix||(FM.mix=glowM(0xffa040,3))):(FM.gam||(FM.gam=glowM(0xb060ff,3))));};}
const FM={};
/* 효과 */
const FATEX={jam:0,curse:0,bounty:0,over:0};
function fateApply(s){const sh=P.maxShield;let txt=gateLabel(s).join(' '),good=true;
 switch(s.t){
  case'fHeal':P.shield=sh;break;case'fBomb':P.bombs=(P.bombs||0)+2;break;case'fLoot':run.coins+=s.v;break;case'fInv':P.inv=Math.max(P.inv,8);break;case'fOver':FATEX.over=15;break;
  case'fAmbush':good=false;for(let i=0;i<5;i++)addEnemy('fighter',rnd(-9,9),rnd(-2,5),-120-i*8,{hold:rnd(-60,-45)});if(W.behind)W.behind();banner('매복!','적 편대가 숨어 있었다','#ff4a6a');break;
  case'fJam':good=false;FATEX.jam=15;break;case'fDrain':good=false;P.bombs=Math.max(0,(P.bombs||0)-1);break;case'fCurse':good=false;FATEX.curse=20;break;
  case'tGlass':P.wlv=clamp(P.wlv+2,1,10);if(P.ws&&P.ws[0])P.ws[0].lv=Math.min(9,P.ws[0].lv+2);P.shield=Math.max(1,P.shield-sh*.4);P.inv=Math.max(P.inv,.6);break;
  case'tMerc':setFleet(wing.length+8);P.shield=Math.max(1,P.shield-25);P.inv=Math.max(P.inv,.6);break;
  case'tBounty':run.coins+=1200+stage*900;FATEX.bounty=30;banner('현상금 사냥','30초간 적이 강해진다','#ffa040');break;
  case'tSurge':P.inv=Math.max(P.inv,6);P.shield=Math.max(1,P.shield-sh*.2);break;
  case'gFleet':{const win=Math.random()<.55;good=win;setFleet(win?Math.max(wing.length*2,wing.length+2):Math.floor(wing.length/2));txt=win?'도박 성공! 편대 ×2':'도박 실패… 편대 ½';break;}
  case'gPow':{const win=Math.random()<.55;good=win;const dv=win?3:-2;P.wlv=clamp(P.wlv+dv,1,10);if(P.ws&&P.ws[0])P.ws[0].lv=clamp(P.ws[0].lv+dv,1,9);txt=win?'도박 성공! 화력 +3':'도박 실패… 화력 -2';break;}}
 if(good){run.gates++;msProgress&&msProgress('gates',1);}const col=s.mix?'#ffc070':good?'#7ff6ff':'#ff6a8a';pop(P.x,P.y,0,txt,col,true);good?SFX.good():SFX.bad();ring(P.x,P.y,0,good?1.6:1,s.mix?0xffa040:good?0x46e6ff:0xff2f74,.6);if(s.gam)toast(txt,!good);}
{const _ag=applyGate;applyGate=function(s){if(s&&(LABEL[s.t]||s.t==='fLoot'))return fateApply(s);return _ag.apply(this,arguments);};}
{const _dt=damageTarget;damageTarget=function(t,dmg){if(state==='play'){if(FATEX.jam>0)arguments[1]=dmg*.6;else if(FATEX.over>0)arguments[1]=dmg*1.5;}return _dt.apply(this,arguments);};}
{const _fe=fireEB;fireEB=function(x,y,z,vx,vy,vz){if(FATEX.curse>0&&state==='play'){arguments[3]=vx*1.3;arguments[4]=vy*1.3;arguments[5]=vz*1.3;}return _fe.apply(this,arguments);};}
{const _ae=addEnemy;addEnemy=function(){const e=_ae.apply(this,arguments);if(e&&FATEX.bounty>0&&state==='play'){e.hp*=1.35;e.max*=1.35;e.fire*=.8;}return e;};}
{const _nr=newRun;newRun=function(){FATEX.jam=FATEX.curse=FATEX.bounty=FATEX.over=0;return _nr.apply(this,arguments);};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);if(!play)return;for(const k in FATEX)if(FATEX[k]>0)FATEX[k]=Math.max(0,FATEX[k]-d);};}
{const _u=updateHUD;updateHUD=function(){_u.apply(this,arguments);const s=$('subs');if(!s||!run)return;const t=[];if(FATEX.over>0)t.push(`과충전 ${FATEX.over.toFixed(0)}`);if(FATEX.jam>0)t.push(`교란 ${FATEX.jam.toFixed(0)}`);if(FATEX.curse>0)t.push(`탄속↑ ${FATEX.curse.toFixed(0)}`);if(FATEX.bounty>0)t.push(`현상금 ${FATEX.bounty.toFixed(0)}`);if(t.length)s.textContent+=' · '+t.join(' · ');};}
/* 갈림길 구성 */
const goodSpec=()=>Math.random()<.4?pick(FATE_GOOD)():gateSpec(true);
const badSpec=()=>Math.random()<.5?pick(FATE_BAD)():gateSpec(false);
spawnGate=function(){const r=Math.random();let a,b;
 if(r<.3){a=goodSpec();b=goodSpec();}else if(r<.55){a=goodSpec();b=badSpec();}else if(r<.75){a=goodSpec();b=pick(FATE_TRADE)();}else if(r<.9){a=pick(FATE_TRADE)();b=pick(FATE_GAMBLE)();}else{a={t:'mystery',v:1};b=badSpec();}
 if(Math.random()<.5)[a,b]=[b,a];const g=new THREE.Group();g.position.z=-200;const L=makePanel(a,-5.1),Rr=makePanel(b,5.1);g.add(L.grp,Rr.grp);scene.add(g);gates.push({g,sides:[L,Rr],used:false,fade:0});};
/* 갈림길이 1개 이하인 스테이지에 1개 추가 */
{const _mp=makePlan;makePlan=function(sc){const p=_mp.apply(this,arguments);if(!Array.isArray(p))return p;const n=p.filter(e=>e.ev==='gate').length,bt=(p.find(e=>e.ev==='boss')||{t:60}).t;
 if(n<=1){for(const t of[22,34,16,40]){if(t>bt-8)continue;if(p.some(e=>Math.abs(e.t-t)<3))continue;p.push({t,ev:'gate'});break;}p.sort((x,y)=>x.t-y.t);}return p;};}
window.__armada.fate={FATEX,fateApply,FATE_GOOD,FATE_BAD,FATE_TRADE,FATE_GAMBLE};
