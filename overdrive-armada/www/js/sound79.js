/* v21.1 — 사운드 강화
   ① 시그니처 공격 전용 사운드 — 보스 22종·중간보스 12종이 각자 다른 '소리 신호'를 갖는다 (보스 BRAAM 위에 테마 레이어)
   ② 시그니처 진행 중 상황음 — 조준 고정 삑 · 탐조등 발각 경고 상승음 · 블랙홀 저음 드론 · 시계 초침 · 산성비 · 어둠 속 심박
   ③ 스테이지 고유 환경음 — 네온(도시 웅웅·사이렌·네온 지직) · 심해(고래 울음·소나 핑·거품) · 제노스(벌레 울음·원경 생물 발소리)
      결정 미궁(유리 차임) · 소행성대(바위 스침)
   ④ 새 기믹 사운드 — 구조물 융기 굉음(결정은 유리 공명, 생체는 질척임) · 아슬아슬 통과 휙 · 갈림길 정체 공개(대박 팡파르/매복 경보/허탕)
   ⑤ 위치감 — 화면 좌우 위치에 따라 일부 효과음을 패닝 */
'use strict';
const S79={t:0,last:{}};
const t79=()=>AU.ctx?AU.ctx.currentTime:0;
const ok79=(k,ms)=>{const n=performance.now();if(S79.last[k]&&n-S79.last[k]<ms)return false;S79.last[k]=n;return true;};
const pan79=x=>clamp((x||0)/11,-.85,.85);
/* ---------- 기본 음원 조각 ---------- */
const N79={
 chord(fs,dur,vol,o={}){const t=o.at??t79();fs.forEach((f,i)=>vo(o.type||'sawtooth',f*(o.bend||1),f,dur,vol,{at:t+(o.arp||0)*i,atk:o.atk||.05,lp:o.lp||1200,lp1:o.lp1||o.lp||1200,q:1,det:(i%2?7:-7),rev:o.rev??.8,pan:o.pan,must:true}));},
 metal(f,dur,vol,o={}){const t=o.at??t79();for(const m of[1,2.76,5.4,8.93])vo('sine',f*m,f*m*.995,dur/m**.4,vol/m**.7,{at:t,atk:.002,rev:o.rev??.6,pan:o.pan,must:true});},
 whoosh(dur,vol,o={}){const t=o.at??t79();nz(dur,vol,o.f0||500,o.f1||4000,'bandpass',{at:t,q:o.q||2.2,atk:dur*.55,rev:o.rev??.4,pan:o.pan,must:true});},
 beep(f,dur,vol,o={}){vo('sine',f,f,dur,vol,{at:o.at??t79(),atk:.004,rev:o.rev??.3,pan:o.pan,must:true});},
 sub(f0,f1,dur,vol,o={}){vo('sine',f0,f1,dur,vol,{at:o.at??t79(),atk:o.atk||.02,must:true});},
 crackle(dur,vol,o={}){const t=o.at??t79();for(let i=0;i<8;i++)nz(.03+Math.random()*.05,vol*(.5+Math.random()*.5),3000+Math.random()*5000,1500,'highpass',{at:t+Math.random()*dur,q:.6,pan:o.pan??(Math.random()-.5),must:true});},
 bubble(vol,o={}){const t=o.at??t79();const f=300+Math.random()*500;vo('sine',f,f*2.2,.09,vol,{at:t,atk:.005,rev:.5,pan:o.pan??(Math.random()-.5)*.8,must:true});},
};
/* ---------- ① 시그니처 테마 레이어 ---------- */
const SIG_SND={
 helios(){N79.chord([220,277,330,440],2.2,.035,{lp:900,lp1:4000,atk:.4});N79.whoosh(1.4,.08,{f0:2000,f1:9000});},
 valkyrie(){N79.metal(1600,.9,.06);N79.whoosh(.35,.14,{f0:800,f1:7000,pan:-.6});N79.whoosh(.35,.14,{f0:800,f1:7000,pan:.6,at:t79()+.18});},
 nemesis(){const t=t79();N79.chord([110,165,220],1.6,.05,{lp:700,lp1:1800,atk:.08});for(let i=0;i<4;i++){N79.sub(90,45,.25,.25,{at:t+.2+i*.22});nz(.12,.09,1800,400,'bandpass',{at:t+.2+i*.22,q:1,must:true});}},
 charon(){N79.chord([55,82.4,98,130.8],3,.05,{type:'triangle',lp:500,lp1:900,atk:.8,rev:1});nz(2.6,.05,200,700,'bandpass',{atk:1.4,rev:1,q:3,must:true});},
 specter(){const t=t79();nz(1.4,.07,6000,600,'bandpass',{at:t,atk:1.2,q:4,rev:1,must:true});for(let i=0;i<5;i++)N79.beep(1800+i*230,.12,.03,{at:t+.3+i*.16,rev:.9,pan:(i%2?.5:-.5)});},
 omega(){const t=t79();for(let i=0;i<3;i++)N79.beep(2200,.06,.07,{at:t+i*.12});N79.beep(3300,.4,.06,{at:t+.4});vo('sawtooth',90,60,1.2,.06,{at:t,lp:400,must:true});},
 leviathan(){N79.whoosh(1.8,.14,{f0:150,f1:1800,q:.8,rev:.9});N79.sub(60,32,1.6,.3);N79.chord([73.4,110],2,.05,{lp:400,lp1:1200,atk:.5});},
 astrea(){const t=t79();vo('sine',300,2400,1.9,.05,{at:t,atk:1.6,rev:.8,must:true});N79.chord([523,659,784,1046],2.2,.02,{type:'sine',arp:.08,rev:1});},
 ouroboros(){const t=t79();for(let i=0;i<10;i++)N79.beep(600+((i*7)%5)*90,.09,.03,{at:t+i*.07,pan:Math.sin(i*.9)*.8});vo('triangle',220,110,1.6,.05,{at:t,lp:900,must:true});},
 chimera(){const t=t79();for(const [f,p] of[[140,-.7],[95,0],[180,.7]])vo('sawtooth',f*1.2,f,1.1,.06,{at:t+Math.random()*.1,lp:700,lp1:2000,q:4,pan:p,rev:.6,must:true});nz(1,.1,800,200,'bandpass',{q:1.5,rev:.6,must:true});},
 scylla(){const t=t79();for(let i=0;i<8;i++)N79.bubble(.05,{at:t+i*.08});vo('sawtooth',70,48,1.6,.07,{at:t,lp:300,lp1:600,q:6,rev:.7,must:true});nz(1.4,.06,2500,5000,'highpass',{at:t+.4,atk:.6,must:true});},
 argos(){const t=t79();for(let i=0;i<3;i++){vo('sawtooth',440,440,.28,.05,{at:t+i*.36,lp:1600,must:true});vo('sawtooth',554,554,.28,.04,{at:t+i*.36+.14,lp:1600,must:true});}N79.sub(70,40,1.2,.25,{at:t+1.1});},
 hermes(){const t=t79();vo('sine',200,1600,.8,.05,{at:t,atk:.2,rev:.7,pan:-.7,must:true});vo('sine',1600,200,.8,.05,{at:t+.3,atk:.2,rev:.7,pan:.7,must:true});N79.whoosh(.9,.1,{f0:300,f1:6000});},
 thanatos(){const t=t79();N79.sub(80,24,2.6,.42,{atk:.3});nz(2.4,.08,3000,90,'lowpass',{at:t,atk:.4,rev:1,must:true});vo('sawtooth',55,41,2.4,.05,{at:t,lp:200,lp1:500,q:8,must:true});},
 boreas(){N79.crackle(1.2,.09);setTimeout(()=>SFX.thunder&&SFX.thunder(0),350);},
 monarch(){const t=t79();for(let i=0;i<5;i++)N79.beep(880,.08,.06-i*.006,{at:t+i*.4});vo('sine',400,1200,2,.03,{at:t,atk:1.8,rev:.6,must:true});},
 crysalis(){const t=t79();for(let i=0;i<9;i++)N79.metal(1200+((i*5)%7)*160,1.4,.025,{at:t+i*.09,pan:Math.sin(i)*.7,rev:1});},
 kronos(){const t=t79();for(let i=0;i<6;i++)N79.metal(i%2?1400:1050,.12,.05,{at:t+i*.25,rev:.4});vo('sine',1600,180,1.6,.04,{at:t+1.5,atk:.05,rev:.9,must:true});},
 bridge(){const t=t79();vo('sawtooth',58,52,2.2,.09,{at:t,atk:.3,lp:260,lp1:600,q:2,rev:.8,must:true});N79.metal(140,1.8,.08,{rev:.9});N79.sub(50,30,1.8,.35,{at:t+.4});},
 tiamat(){const t=t79();vo('sawtooth',300,120,1,.06,{at:t,lp:1500,lp1:500,q:5,rev:.8,must:true});for(let i=0;i<6;i++)N79.bubble(.04,{at:t+.4+i*.1});},
 panopticon(){const t=t79();vo('square',1200,1200,.08,.03,{at:t,lp:3000,must:true});vo('sine',220,330,2,.04,{at:t,atk:.9,rev:.6,must:true});for(let i=0;i<3;i++)N79.beep(1500,.06,.05,{at:t+.6+i*.2});},
 angler(){const t=t79();vo('sawtooth',48,36,2.2,.08,{at:t,atk:.6,lp:180,lp1:400,q:5,rev:1,must:true});for(let i=0;i<10;i++)N79.bubble(.035,{at:t+Math.random()*1.6});},
 /* 중간보스 */
 cruiser(){const t=t79();for(let i=0;i<4;i++){N79.sub(110,50,.2,.2,{at:t+i*.12});nz(.1,.08,2000,500,'bandpass',{at:t+i*.12,pan:i%2?.6:-.6,must:true});}},
 ace(){N79.whoosh(.6,.14,{f0:600,f1:8000});N79.metal(2000,.5,.04);},
 beamer(){const t=t79();vo('sawtooth',880,1760,.8,.035,{at:t,atk:.5,lp:3000,must:true});N79.chord([440,660],1,.03,{type:'sine',rev:.8});},
 gemini(){N79.beep(1000,.1,.05,{pan:-.7});N79.beep(1250,.1,.05,{pan:.7,at:t79()+.12});},
 arachne(){const t=t79();for(let i=0;i<6;i++)vo('triangle',2400-i*200,2300-i*200,.05,.03,{at:t+i*.05,must:true});vo('sine',130,90,1,.07,{at:t,must:true});},
 hive(){vo('sawtooth',180,190,1.4,.04,{lp:900,q:8,det:15,must:true});vo('sawtooth',186,200,1.4,.04,{lp:900,q:8,det:-15,must:true});},
 bastion(){N79.metal(220,1.2,.07);N79.sub(70,45,1,.25);},
 prism(){const t=t79();N79.metal(1700,1,.04);N79.metal(2100,1,.03,{at:t+.12});N79.metal(2600,1,.025,{at:t+.24});},
 glacier(){N79.crackle(.7,.05);vo('sine',2600,1800,1.2,.03,{rev:1,must:true});},
 twin(){const t=t79();for(let i=0;i<8;i++){N79.beep(500+i*60,.07,.03,{at:t+i*.06,pan:-.7});N79.beep(980-i*60,.07,.03,{at:t+i*.06,pan:.7});}},
 legend(){N79.chord([196,247,294],1.6,.05,{lp:1500,lp1:4000,atk:.1});N79.whoosh(.8,.12,{f0:1000,f1:8000});},
 driller(){const t=t79();vo('sawtooth',90,140,1.4,.06,{at:t,lp:500,q:5,must:true});nz(1.4,.08,600,1600,'bandpass',{at:t,q:2,must:true});},
};
/* 시그니처 카드에 테마 레이어 연결 (보스는 기존 BRAAM 유지, 중간보스는 BRAAM 대신 테마음만) */
if(typeof sgCard==='function'){const _c=sgCard;sgCard=function(def){const key=(def.mid?(mid&&mid.key):(boss&&boss.def&&boss.def.key))||'';let br;if(def.mid){br=SFX.braam;SFX.braam=()=>{};}
  try{_c(def);}finally{if(br)SFX.braam=br;}try{(SIG_SND[key]||(()=>{}))();if(def.mid)SFX.riser&&SFX.riser(1.2,.04);}catch(e){}};}
/* ---------- ② 시그니처 진행 중 상황음 ---------- */
function s79Sig(d){const b=boss&&String(boss.cur).startsWith('sig_')?boss:(mid&&String(mid.cur).startsWith('msig_')?mid:null);if(!b)return;const k=String(b.cur).replace(/^m?sig_/,'');
 if(k==='panopticon'&&b.det>0&&ok79('pd',Math.max(70,260-b.det*220)))N79.beep(900+b.det*1400,.05,.05);
 else if(k==='thanatos'&&ok79('th',700))N79.sub(46,40,.75,.18,{atk:.2});
 else if(k==='kronos'&&b.ct<3&&ok79('kr',500))N79.metal(b.ct%1<.5?1400:1050,.08,.04);
 else if(k==='scylla'&&b.ct>1.3&&b.ct<5.2&&ok79('sc',300))nz(.32,.03,3000,6000,'highpass',{pan:(Math.random()-.5),must:true});
 else if(k==='angler'&&ok79('an',820)){N79.sub(60,40,.15,.2);N79.sub(56,38,.15,.15,{at:t79()+.18});}
 else if(k==='omega'&&b.ln&&b.ln.visible&&ok79('om',b.ln.material.opacity>.9||b.ln.material.opacity<.4?90:400))N79.beep(1800,.03,.035);
 else if(k==='monarch'&&ok79('mo',350))N79.beep(1300,.04,.03);
 else if(k==='charon'&&ok79('ch',900))vo('triangle',65,62,.9,.03,{lp:400,must:true});
 else if(k==='hive'&&ok79('hv',600))vo('sawtooth',190+Math.random()*20,200,.5,.02,{lp:800,q:6,must:true});}
/* ---------- ③ 스테이지 환경음 ---------- */
const AMB79={
 neon(){const r=Math.random();if(r<.3){const t=t79();for(let i=0;i<4;i++){vo('sine',700,1000,.35,.012,{at:t+i*.7,rev:1,pan:-.8+Math.random()*1.6,must:true});vo('sine',1000,700,.35,.012,{at:t+i*.7+.35,rev:1,must:true});}}else if(r<.6)nz(.25,.02,4000,4000,'bandpass',{q:8,pan:(Math.random()-.5),must:true});else vo('sawtooth',60,60,1.8,.012,{lp:180,must:true});},
 deep(){const r=Math.random();if(r<.25){const t=t79(),f=180+Math.random()*120;vo('sine',f,f*1.6,1.4,.03,{at:t,atk:.5,rev:1,pan:(Math.random()-.5),must:true});vo('sine',f*1.6,f*.9,1.8,.025,{at:t+1.3,atk:.3,rev:1,must:true});}
  else if(r<.5){N79.beep(1450,.5,.035,{rev:1});}else{const t=t79();for(let i=0;i<5;i++)N79.bubble(.025,{at:t+i*.09+Math.random()*.05});}},
 xenos(){const r=Math.random();if(r<.35){const t=t79();for(let i=0;i<6;i++)vo('sawtooth',2200+Math.random()*900,2100,.04,.008,{at:t+i*.06,lp:4000,pan:(Math.random()-.5),must:true});}
  else if(r<.65&&typeof xnWalker!=='undefined'&&xnWalker.visible){const p=pan79((xnWalker.position.x||0)/4),t=t79();for(let i=0;i<2;i++){N79.sub(55,30,.35,.12,{at:t+i*.55});nz(.25,.04,400,120,'lowpass',{at:t+i*.55,pan:p,must:true});}}
  else vo('sawtooth',90,70,1.6,.02,{lp:300,q:6,rev:.8,must:true});},
 prism(){const t=t79();for(let i=0;i<3;i++)N79.metal(1800+Math.random()*1600,1.6,.012,{at:t+i*.3,pan:(Math.random()-.5)*1.4,rev:1});},
 asteroid(){nz(1.2,.03,300,120,'lowpass',{pan:(Math.random()-.5)*1.5,atk:.4,must:true});},
};
setInterval(()=>{if(!AU.ctx||AU.muted||AU.paused||state!=='play'||document.hidden)return;if(typeof A52!=='undefined'&&A52.tier>=2)return;const k=s79Key();const f=AMB79[k];if(f&&Math.random()<.42){try{f();}catch(e){}}},2300);
function s79Key(){if(!sector)return '';if(S79.sec!==sector){S79.sec=sector;S79.key=Object.keys(SECTORS).find(k=>SECTORS[k]===sector)||'';}return S79.key;}
/* ---------- ④ 새 기믹 사운드 ---------- */
Object.assign(SFX,{
 spireRise(kind,x){if(!AU.ctx||!ok79('spr',220))return;const p=pan79(x);N79.sub(70,38,.9,.2);nz(.9,.07,700,160,'lowpass',{pan:p,atk:.08,rev:.6,must:true});
  if(kind==='crystal'){N79.metal(1500+Math.random()*700,1.1,.03,{pan:p,rev:.9});}else{for(let i=0;i<3;i++)N79.bubble(.04,{pan:p,at:t79()+i*.07});vo('sawtooth',110,70,.5,.03,{lp:500,q:5,pan:p,must:true});}},
 nearPass(x){if(!AU.ctx||!ok79('np',300))return;N79.whoosh(.32,.12,{f0:700,f1:5000,pan:pan79(x),q:3,rev:.2});},
 jackpot(){if(!AU.ctx)return;N79.chord([523,659,784,1046],1.2,.035,{type:'triangle',arp:.07,rev:.9});N79.metal(2093,1.2,.04,{at:t79()+.3});},
 ambush(){if(!AU.ctx)return;const t=t79();for(let i=0;i<3;i++){vo('sawtooth',620,480,.25,.05,{at:t+i*.3,lp:2000,must:true});}N79.sub(80,40,.8,.25);},
 dud(){if(!AU.ctx)return;vo('triangle',330,220,.6,.04,{rev:.5,must:true});},
});
for(const k of['spireRise','nearPass','jackpot','ambush','dud']){try{SFX_PRI[k]=k==='nearPass'?1:2;const f=SFX[k];SFX[k]=function(){const p=A17.cur;A17.cur=SFX_PRI[k];try{return f.apply(this,arguments);}finally{A17.cur=p;}};}catch(e){}}
/* 구조물 융기 · 아슬아슬 통과 연결 */
if(typeof pfSpawn==='function'){const _ps=pfSpawn;pfSpawn=function(){const r=_ps.apply(this,arguments);try{const a=arguments;SFX.spireRise(a[5]||'crystal',a[0]||0);}catch(e){}return r;};}
if(typeof PF!=='undefined'){const _pu=pfUpdate;pfUpdate=function(d){const before=PF.crossK||0;const r=_pu.apply(this,arguments);try{if((PF.crossK||0)>before)SFX.nearPass(P.x);}catch(e){}return r;};}
/* 갈림길 정체 공개 */
try{for(const k of['calm','myst']){const R=FR_ROUTES[k];const _rv=R.reveal;R.reveal=function(){const o=this.o;_rv.apply(this,arguments);if(k==='calm'||o==='ambush')SFX.ambush();else if(o==='jackpot')SFX.jackpot();else SFX.dud();};}}catch(e){}
/* 프레임 훅 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(play&&AU.ctx&&!AU.muted)try{s79Sig(d);}catch(e){}};}
window.__armada.s79={SIG_SND,AMB79};
