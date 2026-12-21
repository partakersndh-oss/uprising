/* v27.0 — 함대 리그 (ARMADA LEAGUE) · 코멧 키퍼의 리그 구조를 참고
   · 주간 시즌(월요일 09:00 한국 시간 = 00:00 UTC 시작), 5개 등급: 초계대 → 타격대 → 전위대 → 아마다 → 오버드라이브
   · 한 판의 리그 점수 = 도달 스테이지(뒤로 갈수록 가중) + 점수 일부 + 보스·중간 보스 보너스
   · 하루 최고 기록만 반영, 시즌 점수(LP) = 가장 좋은 5일의 합 → 매일 조금씩 하면 오르고, 한 번 몰아서 해도 상한이 있음
   · 상위는 승급, 하위는 강등, 순위별 보상(크레딧·코어·크리스탈)
   · 서버가 없으므로 같은 등급의 다른 조종사는 시즌마다 정해진 샘플 조종사(실제 플레이어 아님 — 화면에 표시)
   · 출격 결과 화면에 리그 변동 표시, 메인화면 지휘관 카드(PC)·리그 막대(휴대폰)에서 열기 */
'use strict';
const LG2={EPOCH:Date.UTC(2026,0,5),WEEK:7*864e5,UNLOCK:3,TOP:5,ROWH:52,UP:[5,5,4,3,0],DOWN:[0,5,5,5,5],MEAN:[700,1100,1600,2200,3000],
 TIERS:[{k:'PATROL',n:['초계대','Patrol'],c1:'#ffb98a',c2:'#8a4a24',g:'#ff9a5c'},{k:'STRIKE',n:['타격대','Strike'],c1:'#eef4ff',c2:'#7b8aa3',g:'#cfe0ff'},
  {k:'VANGUARD',n:['전위대','Vanguard'],c1:'#ffe58a',c2:'#b47c0c',g:'#ffd24a'},{k:'ARMADA',n:['아마다','Armada'],c1:'#bffcff',c2:'#1f8fb0',g:'#5ae6ff'},
  {k:'OVERDRIVE',n:['오버드라이브','Overdrive'],c1:'#f2c8ff',c2:'#6a2fd8',g:'#c37bff'}],
 CS:['VEGA','HALO','NOMAD','KESTREL','SABLE','ORION','LYNX','WRAITH','EMBER','CIRRUS','HYDRA','ZEPHYR','ATLAS','MIRAGE','FALCO','CORVUS','DRIFT','ION','JUNO','KAIROS','LUMEN','MANTIS','NOVA','ONYX','PIKE','QUASAR','RIFT','SOLACE','TALON','UMBRA','VESPER','WISP','XENON','YARROW','ZENITH','AXIOM','BOREAL','CINDER','DELTA','ECHO','FROST','GHOST','HAVOC','IRIS','JINX','KITE','LANCE','MAVERICK','NIMBUS','OSPREY','PHANTOM','RAPTOR','SPECTER','TEMPEST','VALOR','WARDEN','AURORA','BLAZE','COMET','DUSK'],
 FR:['FALCON','VIPER','LANCER','AEGIS','SPECTRE','TEMPEST','NOVA','HORNET']};
const lgK=()=>cmKo(),lgT=p=>Array.isArray(p)?(lgK()?p[0]:p[1]):p;
const lgSeasonNo=()=>Math.floor((Date.now()-LG2.EPOCH)/LG2.WEEK);
const lgDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const lgOpen=()=>(save.bestStage||0)>=LG2.UNLOCK;
function lgS(){let s=save.lg;if(!s||typeof s!=='object')s=save.lg={season:lgSeasonNo(),tier:0,days:{},pending:null,salt:(Math.random()*1e9)|0,hist:[],best:0,wins:0};
 s.days=s.days||{};s.hist=s.hist||[];if(s.salt==null)s.salt=(Math.random()*1e9)|0;s.lp=Object.values(s.days).sort((a,b)=>b-a).slice(0,LG2.TOP).reduce((a,b)=>a+b,0);return s;}
const lgRng=seed=>{let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};};
function lgBots(season,tier,salt){const key=season+'_'+tier+'_'+salt;lgBots.c=lgBots.c||{};if(lgBots.c[key])return lgBots.c[key];
 const R=lgRng(season*7919+tier*104729+salt*31+17),n=tier===4?19:24,used=new Set(),out=[];
 for(let i=0;i<n;i++){let nm;do{nm=LG2.CS[(R()*LG2.CS.length)|0]+(R()<.6?'-'+(2+((R()*97)|0)):'');}while(used.has(nm));used.add(nm);
  const q=(i+R()*.9)/n,T=Math.round(LG2.MEAN[tier]*(.12+1.42*Math.pow(q,1.1)*(.9+R()*.2)));const w=[];let sum=0;
  for(let k=0;k<28;k++){const x=(R()<.18?0:1)*((k%4===1||k%4===2)?1:.35)*(.4+R()*1.2);w.push(x);sum+=x;}if(sum<=0){w[5]=1;sum=1;}const C=[0];for(let k=0;k<28;k++)C.push(C[k]+w[k]/sum);
  out.push({id:i,name:nm,fr:LG2.FR[(R()*LG2.FR.length)|0],T,C,st:Math.max(3,Math.round(T/180+R()*6))});}
 return(lgBots.c[key]=out);}
function lgBoard(s,season,end){const bots=lgBots(season,s.tier,s.salt),st=LG2.EPOCH+season*LG2.WEEK,f=end?1:Math.max(0,Math.min(1,(Date.now()-st)/LG2.WEEK)),x=f*28,k=Math.min(27,Math.floor(x)),fr=x-k;
 const rows=bots.map(b=>({id:b.id,b,lp:f>=1?b.T:Math.floor(b.T*(b.C[k]+fr*(b.C[k+1]-b.C[k])))}));rows.push({me:true,id:-1,lp:s.lp||0});
 rows.sort((a,b)=>b.lp-a.lp||(a.me?-1:b.me?1:a.id-b.id));const n=rows.length;
 rows.forEach((r,i)=>{r.rank=i+1;r.zone=r.lp>0&&r.rank<=LG2.UP[s.tier]?'up':r.lp>0&&LG2.DOWN[s.tier]&&r.rank>n-LG2.DOWN[s.tier]?'dn':'';});return rows;}
const lgMe=rows=>rows.find(r=>r.me);
function lgRunValue(stage,score,bosses,mids){const a=Math.min(stage,6),b=Math.max(0,Math.min(stage,12)-6),c=Math.max(0,stage-12);
 return Math.round(a*20+b*28+c*36+Math.min(300000,score||0)*.003+Math.min(12,bosses||0)*18+Math.min(20,mids||0)*6);}
function lgReward(rank,res,n){return rank===1?{cr:3000,co:12,cy:30}:rank<=3?{cr:2000,co:8,cy:15}:res==='up'?{cr:1200,co:5,cy:5}:rank<=Math.ceil(n/2)?{cr:600,co:3,cy:0}:{cr:300,co:1,cy:0};}
function lgTick(){if(!save.lg&&!lgOpen())return false;const s=lgS(),cur=lgSeasonNo();if(s.season>=cur)return false;
 const rows=lgBoard(s,s.season,true),me=lgMe(rows),n=rows.length,tier=s.tier,played=s.lp>0;let res='stay',nt=tier;
 if(played){if(me.rank<=LG2.UP[tier]){res='up';nt=Math.min(4,tier+1);}else if(LG2.DOWN[tier]&&me.rank>n-LG2.DOWN[tier]){res='down';nt=Math.max(0,tier-1);}}
 s.pending={season:s.season,tier,nt,rank:me.rank,n,lp:s.lp,res,played,rw:played?lgReward(me.rank,res,n):null};
 if(played){s.hist.unshift({s:s.season,t:tier,r:me.rank,res});s.hist=s.hist.slice(0,12);if(me.rank===1)s.wins=(s.wins||0)+1;}
 s.tier=nt;s.days={};s.lp=0;s.season=cur;try{persist();}catch(e){}return true;}
function lgAward(){if(!run||run.test||!lgOpen())return null;const s=lgS();lgTick();const B=lgBoard(s,s.season,false),before={rank:lgMe(B).rank,lp:s.lp};
 const v=lgRunValue(stage,run.score,run.bosses,run.mids),k=lgDay(),prev=s.days[k]||0,gain=Math.max(0,v-prev);
 if(gain>0){s.days[k]=v;lgS();}if(v>(s.best||0))s.best=v;try{persist();}catch(e){}const A=lgBoard(s,s.season,false);
 return{v,gain,prev,tier:s.tier,before,after:{rank:lgMe(A).rank,lp:s.lp},n:A.length};}
function lgLeft(){const ms=Math.max(0,LG2.EPOCH+(lgSeasonNo()+1)*LG2.WEEK-Date.now()),d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),sec=Math.floor(ms%6e4/1e3),p=x=>String(x).padStart(2,'0');
 return(d?d+(lgK()?'일 ':'d '):'')+p(h)+':'+p(m)+':'+p(sec);}
/* ---------- 계급장 ---------- */
let lgEid=0;
function lgEmblem(t,sz,cls){const T=LG2.TIERS[t],id='lge'+(lgEid++),ch=Math.min(t+1,4);let chev='';
 for(let i=0;i<ch;i++){const y=74-i*11;chev+=`<path d="M38 ${y} L60 ${y-9} L82 ${y}" fill="none" stroke="#fff" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" opacity="${.95-i*.08}"/>`;}
 const star=t===4?'<path d="M60 22l5.2 10.6 11.7 1.7-8.5 8.2 2 11.6L60 48.6l-10.4 5.5 2-11.6-8.5-8.2 11.7-1.7z" fill="#fff"/>':'<circle cx="60" cy="34" r="6" fill="#fff" opacity=".95"/>';
 return`<svg class="lgE ${cls||''}" viewBox="0 0 120 120" width="${sz}" height="${sz}" style="--g:${T.g}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.c1}"/><stop offset="1" stop-color="${T.c2}"/></linearGradient><radialGradient id="${id}h" cx="50%" cy="30%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <g class="rg"><circle cx="60" cy="60" r="56" fill="none" stroke="${T.g}" stroke-width="1.4" stroke-dasharray="3 7" opacity=".7"/><circle cx="60" cy="60" r="51" fill="none" stroke="${T.g}" stroke-width=".8" opacity=".35"/></g>
 <path d="M60 10 L101 33 L101 80 L60 110 L19 80 L19 33 Z" fill="url(#${id})" stroke="${T.c1}" stroke-width="2.4"/><path d="M60 18 L94 37 L94 77 L60 102 L26 77 L26 37 Z" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2"/>
 <path d="M60 10 L101 33 L101 56 Q60 44 19 56 L19 33 Z" fill="url(#${id}h)"/>${star}${chev}</svg>`;}
/* ---------- 화면 ---------- */
(function(){const st=document.createElement('style');st.textContent=`#lgS{position:fixed;inset:0;z-index:72;display:none;color:#dff4ff;font-family:"Noto Sans KR",system-ui,sans-serif;background:radial-gradient(1200px 700px at 70% -10%,rgba(40,120,255,.22),transparent 60%),radial-gradient(900px 600px at 0% 110%,rgba(150,60,255,.18),transparent 60%),rgba(3,7,16,.94);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);overflow:hidden}#lgS.on{display:block}#lgR{position:fixed;inset:0;z-index:74;display:none;place-items:center;background:rgba(2,5,12,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}#lgR.on{display:grid}/* 출격 결과 화면 띠 */
#oLg{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:14px;margin:4px 0 14px;padding:12px 14px;text-align:left;background:linear-gradient(90deg,rgba(20,60,110,.55),rgba(10,24,44,.4));border:1px solid rgba(110,200,255,.25);clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));overflow:hidden}
#oLg::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.14) 50%,transparent 65%);background-size:260% 100%;animation:lgSweep 2.4s .4s ease-in-out 2;pointer-events:none}
#oLg .lgk{font:600 10px "Chakra Petch",monospace;letter-spacing:.3em;color:#6fcfff}#oLg .lgv{font:700 16px "Chakra Petch","Noto Sans KR",sans-serif;color:#fff;margin-top:3px}#oLg .lgv em{font-style:normal;color:#5cf2a8;margin-left:8px}#oLg .lgv i{font-style:normal;color:#9cc2e0;font-size:13px;margin-left:6px}
#oLg .lgg{font:800 22px "Chakra Petch",monospace;color:#5cf2a8;text-shadow:0 0 14px rgba(92,242,168,.6)}#oLg .lgg.lgz{color:#7aa6c8;text-shadow:none;font-size:13px;font-weight:600}
#oLg.lglk{grid-template-columns:auto 1fr}#oLg button{all:unset;cursor:pointer;grid-column:1/-1;text-align:center;padding:8px 0;margin-top:2px;font:600 13px "Noto Sans KR",sans-serif;color:#cfefff;border-top:1px solid rgba(110,200,255,.18)}
@media (max-width:760px){#oLg{grid-template-columns:auto 1fr;gap:4px 12px;padding:10px 12px}#oLg .lgg{grid-column:2;font-size:18px}#oLg .lgv{font-size:14px}#oLg .lgv i{display:block;margin:2px 0 0}#oLg .lgk{font-size:9px;letter-spacing:.2em}}/* 메인화면 */
#hmPilot .lgb{cursor:pointer;position:relative}#hmPilot .lgb:hover b{filter:brightness(1.3)}#hmPilot .lgb b{display:flex!important;align-items:center;gap:6px;white-space:nowrap}#hmPilot .lgb b em{font-style:normal;color:var(--tg,#5ae6ff)}#hmPilot .lgb .lgE{filter:drop-shadow(0 0 6px var(--g));flex:0 0 auto}#hmPilot .lgb span{color:var(--tg,#5ae6ff)!important}#lgBar{all:unset;cursor:pointer;display:none;align-items:center;gap:10px;margin:8px auto 0;width:calc(100% - 4px);box-sizing:border-box;padding:7px 12px;background:linear-gradient(90deg,rgba(20,60,110,.5),rgba(10,24,44,.35));border:1px solid rgba(110,200,255,.22);clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))}
#lgBar span{font:600 9px "Chakra Petch",monospace;letter-spacing:.24em;color:#7aa6c8}#lgBar b{font:700 13px "Chakra Petch","Noto Sans KR",sans-serif;color:#fff;flex:1;text-align:left}#lgBar b em{font-style:normal;color:var(--tg,#5ae6ff);margin-left:6px}#lgBar i{font-style:normal;color:#7fdcff}
@media (max-width:760px),(max-height:520px){#lgBar{display:flex}#hmPilot .lgb{display:none}}@keyframes lgRot{to{transform:rotate(360deg)}}@keyframes lgSweep{0%{background-position:150% 0}60%,100%{background-position:-100% 0}}.lgE .rg{transform-origin:60px 60px;animation:lgRot 14s linear infinite}`;document.head.appendChild(st);
 const S=document.createElement('div');S.id='lgS';const SR=S.attachShadow({mode:'open'});SR.innerHTML=`<style>
.pod{display:grid;grid-template-columns:1fr 1.18fr 1fr;align-items:end;gap:12px;margin:2px 0 16px;padding-top:26px}
.pc{position:relative;text-align:center;padding:16px 10px 14px;background:linear-gradient(180deg,color-mix(in srgb,var(--mc) 20%,transparent),rgba(8,16,32,.85) 70%);border:1px solid color-mix(in srgb,var(--mc) 55%,transparent);clip-path:polygon(14px 0,calc(100% - 14px) 0,100% 14px,100% 100%,0 100%,0 14px);opacity:0;transform:translateY(30px);animation:lgPod .7s cubic-bezier(.2,1.2,.3,1) forwards;overflow:hidden}
@keyframes lgPod{to{opacity:1;transform:none}}
.pc::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.22) 50%,transparent 65%);background-size:260% 100%;animation:lgSweep 3.4s ease-in-out infinite;pointer-events:none}
.pc.p1{padding:30px 12px 18px;border-width:0;background:linear-gradient(180deg,rgba(255,214,90,.28),rgba(40,28,6,.9) 72%);overflow:visible;clip-path:none}
.pc.p1::before{content:'';position:absolute;inset:-2px;padding:2px;background:conic-gradient(from var(--a,0deg),#fff6c8,#ffd24a,#b8860b,#fff2b0,#ffd24a,#fff6c8);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:lgSpin 4s linear infinite;pointer-events:none}
@property --a{syntax:'<angle>';inherits:false;initial-value:0deg}@keyframes lgSpin{to{--a:360deg}}
.pc.p1{box-shadow:0 0 40px -6px rgba(255,200,60,.55),inset 0 0 30px rgba(255,210,90,.18)}
.pc .beam{position:absolute;left:50%;bottom:100%;width:70%;height:180px;transform:translateX(-50%);background:linear-gradient(0deg,rgba(255,220,120,.55),rgba(255,220,120,0));clip-path:polygon(30% 100%,70% 100%,100% 0,0 0);filter:blur(2px);animation:lgBeam 2.8s ease-in-out infinite;pointer-events:none}
@keyframes lgBeam{0%,100%{opacity:.55}50%{opacity:1}}
.pc .sp{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 8px #ffd24a,0 0 14px #ffd24a;animation:lgTw 2.2s ease-in-out infinite;pointer-events:none}
.pc .s1{left:12%;top:18%}.pc .s2{right:14%;top:30%;animation-delay:.5s}.pc .s3{left:20%;bottom:28%;animation-delay:1s}.pc .s4{right:22%;bottom:18%;animation-delay:1.4s}.pc .s5{left:50%;top:-14px;animation-delay:.8s}
@keyframes lgTw{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.4)}}
.pc .big{position:absolute;right:6px;top:-6px;font:900 86px "Chakra Petch",sans-serif;line-height:1;color:transparent;-webkit-text-stroke:1.5px color-mix(in srgb,var(--mc) 45%,transparent);opacity:.55;pointer-events:none}
.pc.p1 .big{font-size:110px;top:-14px;-webkit-text-stroke-color:rgba(255,214,90,.5)}
.pc .crown{position:absolute;left:50%;top:-24px;width:52px;transform:translateX(-50%);filter:drop-shadow(0 0 10px rgba(255,210,80,.9));animation:lgCrown 3s ease-in-out infinite}
@keyframes lgCrown{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-4px)}}
.pav{width:52px;height:52px;margin:0 auto;display:grid;place-items:center;background:linear-gradient(160deg,#fff,var(--mc) 40%,var(--mc2));clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);font:800 20px "Chakra Petch",sans-serif;color:#1a1204}
.pc.p1 .pav{width:68px;height:68px;font-size:26px;animation:lgPulse 2.4s ease-in-out infinite}
@keyframes lgPulse{0%,100%{filter:drop-shadow(0 0 6px rgba(255,210,80,.6))}50%{filter:drop-shadow(0 0 18px rgba(255,220,120,1))}}
.pl{margin-top:8px;font:700 10px "Chakra Petch",monospace;letter-spacing:.32em;color:var(--mc)}.pc.p1 .pl{font-size:11px;letter-spacing:.42em;text-shadow:0 0 10px rgba(255,210,80,.8)}
.pn{margin-top:4px;font:800 15px "Chakra Petch","Noto Sans KR",sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pc.p1 .pn{font-size:19px}
.pn i{font-style:normal;font:700 9px "Chakra Petch",monospace;letter-spacing:.2em;color:#04121e;background:var(--mc);padding:2px 5px;margin-left:6px;vertical-align:2px}
.pf{font:600 9px "Chakra Petch",monospace;letter-spacing:.22em;color:#8aa4bd;margin-top:2px}
.pp{margin-top:8px;font:800 20px "Chakra Petch",monospace;color:var(--mc);text-shadow:0 0 12px color-mix(in srgb,var(--mc) 60%,transparent)}.pp small{font-size:10px;margin-left:4px;color:#8aa4bd;text-shadow:none}.pc.p1 .pp{font-size:26px}
.pc.me{outline:2px solid #5ae6ff;outline-offset:2px}.pc.arr{animation:lgPod .7s cubic-bezier(.2,1.2,.3,1) forwards,lgArr 1.4s .5s ease-out 2}@keyframes lgArr{0%{filter:brightness(2.4) saturate(1.4)}100%{filter:none}}
.row.t10{background:linear-gradient(90deg,rgba(40,130,200,calc(.18 + var(--k)*.22)),rgba(10,24,44,.5) 70%);border-left:2px solid rgba(90,230,255,calc(.45 + var(--k)*.55));box-shadow:inset 0 1px 0 rgba(120,220,255,calc(.08 + var(--k)*.18))}
.row.t10 .rk{color:#8fefff;text-shadow:0 0 calc(4px + var(--k)*12px) rgba(90,230,255,calc(.4 + var(--k)*.6))}
.row.t10 .av{box-shadow:none;filter:drop-shadow(0 0 calc(var(--k)*8px) rgba(90,230,255,.8))}
.row .nm b u{text-decoration:none;font:700 8px "Chakra Petch",monospace;letter-spacing:.2em;color:#8fefff;border:1px solid rgba(90,230,255,.5);padding:1px 5px;margin-left:8px;vertical-align:2px}
.row.t10.zu .rk{color:#9dffcf}
.zl.t10{color:#6fdcff}.zl.t10::before,.zl.t10::after{background:linear-gradient(90deg,transparent,#6fdcff,transparent)}
@media (max-width:860px),(max-height:520px){.pod{gap:7px;padding-top:24px}.pc{padding:12px 6px 10px}.pc.p1{padding:24px 6px 12px}.pav{width:38px;height:38px;font-size:15px}.pc.p1 .pav{width:50px;height:50px;font-size:19px}.pn{font-size:12px}.pc.p1 .pn{font-size:14px}.pp{font-size:15px}.pc.p1 .pp{font-size:19px}.pc .big{font-size:58px}.pc.p1 .big{font-size:72px}.pl{font-size:8px;letter-spacing:.2em}.pc.p1 .pl{font-size:9px;letter-spacing:.24em}.pc .crown{width:40px;top:-20px}.pf{display:none}.row .nm b u{display:none}}


.bg{position:absolute;inset:0;pointer-events:none;background:linear-gradient(rgba(90,200,255,.05) 1px,transparent 1px) 0 0/100% 4px,linear-gradient(90deg,rgba(90,200,255,.06) 1px,transparent 1px) 0 0/48px 48px,linear-gradient(rgba(90,200,255,.06) 1px,transparent 1px) 0 0/48px 48px;mask:radial-gradient(ellipse at 50% 40%,#000 30%,transparent 85%)}
.boot{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font:600 12px "Chakra Petch",monospace;letter-spacing:.32em;color:#7fdcff;text-align:center;white-space:nowrap}
.boot i{display:block;height:2px;margin:12px auto 0;width:220px;background:linear-gradient(90deg,transparent,#5ae6ff,transparent);background-size:200% 100%;animation:lgScan .7s linear infinite}
@keyframes lgScan{from{background-position:200% 0}to{background-position:-200% 0}}
.wrap{position:absolute;inset:0;display:grid;grid-template-columns:minmax(300px,380px) 1fr;gap:28px;padding:calc(30px + env(safe-area-inset-top)) 40px 26px;max-width:1280px;margin:0 auto;opacity:0;transition:opacity .4s}
:host(.ready) .wrap{opacity:1}:host(.ready) .boot{display:none}
.kick{font:600 11px "Chakra Petch",monospace;letter-spacing:.34em;color:#6fcfff;display:flex;align-items:center;gap:10px}.kick::before{content:'';width:26px;height:1px;background:#6fcfff}
.side{display:flex;flex-direction:column;gap:16px;min-height:0}
.card{position:relative;background:linear-gradient(160deg,rgba(18,40,72,.72),rgba(8,16,32,.78));border:1px solid rgba(110,200,255,.22);clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));padding:18px 20px}
.card::after{content:'';position:absolute;left:0;top:0;width:34px;height:2px;background:var(--tg,#5ae6ff);box-shadow:0 0 12px var(--tg,#5ae6ff)}
.emb{display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:6px}
.emb .lgE{filter:drop-shadow(0 0 24px var(--g));animation:lgIn .9s cubic-bezier(.2,1.3,.3,1) both}
@keyframes lgIn{from{transform:scale(.4) rotate(-30deg);opacity:0}to{transform:none;opacity:1}}
.lgE .rg{transform-origin:60px 60px;animation:lgRot 14s linear infinite}@keyframes lgRot{to{transform:rotate(360deg)}}
.tn{margin-top:8px;font:800 30px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.06em;color:#fff;text-shadow:0 0 18px var(--tg)}
.te{font:600 11px "Chakra Petch",monospace;letter-spacing:.42em;color:var(--tg);margin-top:2px}
.ladder{display:flex;gap:6px;justify-content:center;margin-top:14px}.ladder i{width:34px;height:4px;background:rgba(255,255,255,.12);clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%)}.ladder i.on{background:var(--c);box-shadow:0 0 10px var(--c)}.ladder i.me{height:6px;margin-top:-1px}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}
.stats div span{display:block;font:600 10px "Chakra Petch",monospace;letter-spacing:.24em;color:#7aa6c8}.stats div b{display:block;font:700 26px "Chakra Petch",monospace;color:#fff;margin-top:2px;letter-spacing:.02em}.stats div b small{font-size:13px;color:#7aa6c8;margin-left:4px}
.stats .big b{font-size:40px;color:var(--tg);text-shadow:0 0 16px var(--tg)}
.timer{font:700 20px "Chakra Petch",monospace;color:#fff;letter-spacing:.06em}.timer small{display:block;font:600 10px "Chakra Petch",monospace;letter-spacing:.28em;color:#7aa6c8;margin-bottom:4px}
.note{font-size:11px;color:#6d8aa6;line-height:1.5}
.main{display:flex;flex-direction:column;min-height:0}
.hd{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:12px}
.hd h2{margin:6px 0 0;font:800 34px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.04em;color:#fff}.hd h2 em{font-style:normal;color:var(--tg)}
.tabs{display:flex;gap:4px}.tabs button{all:unset;cursor:pointer;padding:9px 16px;font:600 13px "Noto Sans KR",sans-serif;color:#8fb3d1;border:1px solid rgba(110,200,255,.18);background:rgba(10,24,44,.5);clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}.tabs button.on{color:#04121e;background:var(--tg);border-color:transparent}
.x{all:unset;cursor:pointer;width:40px;height:40px;display:grid;place-items:center;border:1px solid rgba(110,200,255,.3);color:#cfefff;font-size:20px;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);background:rgba(10,24,44,.6)}
.board{position:relative;flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding-right:6px;mask:linear-gradient(transparent,#000 14px,#000 calc(100% - 20px),transparent);scrollbar-width:thin;scrollbar-color:rgba(110,200,255,.3) transparent}
.row{position:relative;display:grid;grid-template-columns:58px 40px 1fr auto;align-items:center;gap:14px;height:${LG2.ROWH-6}px;margin-bottom:6px;padding:0 18px 0 8px;background:linear-gradient(90deg,rgba(16,34,60,.7),rgba(10,20,38,.45));border-left:2px solid rgba(110,200,255,.18);opacity:0;transform:translateX(40px);animation:lgRow .45s cubic-bezier(.2,.9,.3,1) forwards}
@keyframes lgRow{to{opacity:1;transform:none}}
.row .rk{font:700 22px "Chakra Petch",monospace;color:#9cc2e0;text-align:center}.row.t1 .rk{color:#ffe07a;text-shadow:0 0 12px #ffcf3a}.row.t2 .rk{color:#e6f0ff}.row.t3 .rk{color:#ffb98a}
.row .av{width:36px;height:36px;display:grid;place-items:center;font:700 15px "Chakra Petch",sans-serif;color:#04121e;background:linear-gradient(160deg,var(--c1),var(--c2));clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)}
.row .nm b{display:block;font:700 15px "Chakra Petch","Noto Sans KR",sans-serif;color:#eaf6ff;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row .nm span{display:block;font:600 10px "Chakra Petch",monospace;letter-spacing:.2em;color:#6d8aa6;margin-top:2px}
.row .lp{font:700 18px "Chakra Petch",monospace;color:#cfeaff;text-align:right}.row .lp small{display:block;font:600 9px "Chakra Petch",monospace;letter-spacing:.22em;color:#6d8aa6}
.row.me{background:linear-gradient(90deg,rgba(40,140,220,.42),rgba(20,60,110,.35));border-left:3px solid var(--tg);box-shadow:inset 0 0 0 1px rgba(120,220,255,.35),0 0 28px -8px var(--tg);z-index:2;transition:transform .9s cubic-bezier(.3,1.2,.4,1)}
.row.me::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.18) 50%,transparent 70%);background-size:250% 100%;animation:lgSweep 2.6s ease-in-out infinite;pointer-events:none}
@keyframes lgSweep{0%{background-position:150% 0}60%,100%{background-position:-100% 0}}
.row.me .nm b{color:#fff}.row.me .nm b i{font-style:normal;font:700 9px "Chakra Petch",monospace;letter-spacing:.2em;color:#04121e;background:var(--tg);padding:2px 6px;margin-left:8px;vertical-align:2px}
.row.mv{transition:transform .9s cubic-bezier(.3,1.2,.4,1)}
.zl{position:relative;display:flex;align-items:center;gap:10px;margin:6px 0 12px;font:700 10px "Chakra Petch",monospace;letter-spacing:.3em}.zl::before,.zl::after{content:'';flex:1;height:1px}
.zl.up{color:#5cf2a8}.zl.up::before,.zl.up::after{background:linear-gradient(90deg,transparent,#5cf2a8,transparent)}.zl.dn{color:#ff6a7a}.zl.dn::before,.zl.dn::after{background:linear-gradient(90deg,transparent,#ff6a7a,transparent)}
.row.zu{border-left-color:#5cf2a8}.row.zd{border-left-color:#ff6a7a}
.pane{flex:1;min-height:0;overflow:auto}.pane table{width:100%;border-collapse:collapse;font-size:14px}.pane td,.pane th{padding:12px 10px;border-bottom:1px solid rgba(110,200,255,.12);text-align:left}.pane th{font:600 10px "Chakra Petch",monospace;letter-spacing:.24em;color:#7aa6c8}
.pane .rw b{color:#ffcf6a}.pane .rw i{font-style:normal;color:#c8a8ff;margin-left:8px}.pane .rw u{text-decoration:none;color:#7fe8ff;margin-left:8px}.pane p{color:#a9c6de;line-height:1.75;font-size:14px;margin:0 0 12px}.pane p b{color:#fff}
.lock{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;text-align:center;gap:10px;color:#a9c6de}.lock b{font:800 24px "Chakra Petch","Noto Sans KR",sans-serif;color:#fff}
@media (max-width:860px),(max-height:520px){.wrap{grid-template-columns:1fr;grid-template-rows:auto 1fr;gap:12px;padding:calc(14px + env(safe-area-inset-top)) 14px calc(14px + env(safe-area-inset-bottom));overflow:hidden}
 .side{flex-direction:row;gap:10px}.side .card{padding:12px 14px}.side .emb{flex:0 0 auto;width:120px;padding:0}.side .emb .lgE{width:64px;height:64px}.tn{font-size:18px;margin-top:4px}.te{font-size:9px;letter-spacing:.3em}.ladder{margin-top:6px}.ladder i{width:16px}
 .side .card.st2{flex:1;display:flex;flex-direction:column;justify-content:space-between}.stats{gap:6px 10px}.stats div b{font-size:18px}.stats .big b{font-size:24px}.side .card.tm,.side .note{display:none}
 .hd h2{font-size:22px}.hd{flex-wrap:wrap;gap:8px}.tabs button{padding:7px 10px;font-size:12px}.row{grid-template-columns:40px 32px 1fr auto;gap:10px;padding:0 10px 0 4px}.row .av{width:30px;height:30px;font-size:13px}.row .rk{font-size:18px}.row .lp{font-size:15px}.mtm{display:block!important}}
.mtm{display:none;font:600 11px "Chakra Petch",monospace;color:#9cc2e0;letter-spacing:.06em}
@keyframes lgRot{to{transform:rotate(360deg)}}@keyframes lgSweep{0%{background-position:150% 0}60%,100%{background-position:-100% 0}}.lgE .rg{transform-origin:60px 60px;animation:lgRot 14s linear infinite}</style><div class="bg"></div><div class="boot">LINKING TO FLEET NETWORK<i></i></div><div class="wrap"></div>`;document.body.appendChild(S);
 const R=document.createElement('div');R.id='lgR';R.attachShadow({mode:'open'}).innerHTML=`<style>/* 시즌 결과 */

.bx{position:relative;width:min(460px,92vw);padding:28px 26px 22px;text-align:center;color:#dff4ff;background:linear-gradient(160deg,rgba(18,40,72,.9),rgba(6,12,26,.95));border:1px solid rgba(110,200,255,.3);clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px))}
.k{font:600 11px "Chakra Petch",monospace;letter-spacing:.36em;color:#6fcfff}h3{margin:8px 0 4px;font:800 30px "Chakra Petch","Noto Sans KR",sans-serif;color:#fff}h3.up{color:#5cf2a8;text-shadow:0 0 18px #5cf2a8}h3.dn{color:#ff8a96}
.em{position:relative;height:150px;display:grid;place-items:center;margin:10px 0}.em>*{grid-area:1/1}.em .o{animation:lgOut .7s .9s forwards}.em .n{opacity:0;animation:lgNew 1s 1.4s cubic-bezier(.2,1.4,.3,1) forwards}
.em .fl{width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,#fff,rgba(255,255,255,0) 65%);opacity:0;animation:lgFl .8s 1.3s ease-out}
@keyframes lgOut{to{transform:scale(1.6);opacity:0;filter:blur(6px)}}@keyframes lgNew{from{transform:scale(.3) rotate(-40deg);opacity:0}to{transform:none;opacity:1}}@keyframes lgFl{0%{opacity:.95;transform:scale(.4)}100%{opacity:0;transform:scale(1.8)}}
.ln{font-size:14px;color:#a9c6de;margin:4px 0}.ln b{color:#fff;font-family:"Chakra Petch",monospace;font-size:18px}
.rw{display:flex;justify-content:center;gap:16px;margin:14px 0 18px;font:700 16px "Chakra Petch",monospace}.rw span{color:#ffcf6a}.rw span.c{color:#c8a8ff}.rw span.y{color:#7fe8ff}
button{all:unset;cursor:pointer;display:block;width:100%;padding:13px 0;font:700 15px "Noto Sans KR",sans-serif;color:#04121e;background:linear-gradient(90deg,#5ae6ff,#58a8ff);clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}
@keyframes lgRot{to{transform:rotate(360deg)}}@keyframes lgSweep{0%{background-position:150% 0}60%,100%{background-position:-100% 0}}.lgE .rg{transform-origin:60px 60px;animation:lgRot 14s linear infinite}</style><div class="bx"></div>`;document.body.appendChild(R);
 SR.addEventListener('click',e=>{const b=e.target.closest('[data-lg]');if(!b)return;const a=b.dataset.lg;if(a==='x')lgClose();else{LGV.tab=a;lgRender();}try{SFX.ui&&SFX.ui();}catch(x){}});
 addEventListener('keydown',e=>{if(!S.classList.contains('on'))return;if(e.key==='Escape'){lgClose();}e.stopImmediatePropagation();},true);})();
const LGV={tab:'board',anim:null,tm:0};
const lgEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function lgName(){return(typeof pnGet==='function'&&pnGet())||(lgK()?'조종사':'PILOT');}
function lgFrame(){try{return String((save.frame||save.ship||'falcon')).toUpperCase();}catch(e){return'FALCON';}}
function lgRender(){const S=document.getElementById('lgS'),W=S.shadowRoot.querySelector('.wrap'),ko=lgK();
 if(!lgOpen()){W.innerHTML=`<div class="side"></div><div class="main"><div class="hd"><div><div class="kick">ARMADA LEAGUE</div><h2>${ko?'함대 리그':'Armada League'}</h2></div><button class="x" data-lg="x">✕</button></div><div class="lock">${lgEmblem(0,96)}<b>${ko?'리그 미개방':'League Locked'}</b><div>${ko?`스테이지 ${LG2.UNLOCK}에 도달하면 함대 리그에 참가할 수 있어요.`:`Reach stage ${LG2.UNLOCK} to join the Armada League.`}<br>${ko?'현재 최고':'Best so far'}: <b style="font-size:16px">${save.bestStage||0}</b></div></div></div>`;return;}
 const s=lgS(),T=LG2.TIERS[s.tier],rows=lgBoard(s,s.season,false),me=lgMe(rows),n=rows.length,dc=Object.keys(s.days).length,today=s.days[lgDay()]||0;
 S.style.setProperty('--tg',T.g);
 const lad=LG2.TIERS.map((t,i)=>`<i class="${i<=s.tier?'on':''}${i===s.tier?' me':''}" style="--c:${t.g}"></i>`).join('');
 let main='';
 if(LGV.tab==='board'){let h='';const TT=LG2.TIERS[s.tier];
  const nmOf=r=>r.me?lgName():r.b.name,frOf=r=>r.me?lgFrame():r.b.fr;
  if(rows.length>=3){const M=[{c:'#ffd76a',c2:'#b8860b',l:'CHAMPION'},{c:'#e9f1ff',c2:'#8696b4',l:'2ND'},{c:'#ffad7a',c2:'#9a4d24',l:'3RD'}];
   const pc=(r,k)=>{const m=M[k],nm=nmOf(r);return`<div class="pc p${k+1}${r.me?' me':''}" style="--mc:${m.c};--mc2:${m.c2};animation-delay:${[160,0,300][k]}ms">${k===0?'<i class="beam"></i><i class="sp s1"></i><i class="sp s2"></i><i class="sp s3"></i><i class="sp s4"></i><i class="sp s5"></i>':''}<b class="big">${k+1}</b>
    ${k===0?'<svg class="crown" viewBox="0 0 48 30"><path d="M4 26 L8 8 L18 18 L24 3 L30 18 L40 8 L44 26 Z" fill="url(#cg)" stroke="#fff6c8" stroke-width="1.6" stroke-linejoin="round"/><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#d79a12"/></linearGradient></defs><circle cx="24" cy="4" r="2.4" fill="#fff"/><circle cx="8" cy="8" r="2" fill="#fff"/><circle cx="40" cy="8" r="2" fill="#fff"/></svg>':''}
    <div class="pav"><span>${lgEsc((nm[0]||'?').toUpperCase())}</span></div><div class="pl">${m.l}</div><div class="pn">${lgEsc(nm)}${r.me?'<i>YOU</i>':''}</div><div class="pf">${frOf(r)}</div><div class="pp">${r.lp.toLocaleString()}<small>LP</small></div></div>`;};
   h+=`<div class="pod">${pc(rows[1],1)}${pc(rows[0],0)}${pc(rows[2],2)}</div>`;}
  rows.forEach((r,i)=>{if(i<3&&rows.length>=3)return;const nm=nmOf(r),ini=lgEsc((nm[0]||'?').toUpperCase()),t10=r.rank<=10;
   if(r.zone!=='up'&&i>0&&rows[i-1].zone==='up')h+=`<div class="zl up">▲ PROMOTION ZONE · ${ko?'승급':'PROMOTE'}</div>`;
   if(r.zone==='dn'&&(i===0||rows[i-1].zone!=='dn'))h+=`<div class="zl dn">▼ DEMOTION ZONE · ${ko?'강등':'DEMOTE'}</div>`;
   if(r.rank===11)h+=`<div class="zl t10">TOP 10</div>`;
   h+=`<div class="row${r.me?' me':''}${t10?' t10':''}${r.zone==='up'?' zu':r.zone==='dn'?' zd':''}" data-rk="${r.rank}" style="animation-delay:${Math.min(i,16)*28+200}ms;--k:${t10?(1-(r.rank-4)/7).toFixed(2):0};--c1:${r.me?'#bff4ff':TT.c1};--c2:${r.me?'#2aa8e0':TT.c2}"><div class="rk">${String(r.rank).padStart(2,'0')}</div><div class="av">${ini}</div><div class="nm"><b>${lgEsc(nm)}${r.me?'<i>YOU</i>':''}${t10&&!r.me?'<u>TOP 10</u>':''}</b><span>${frOf(r)}</span></div><div class="lp">${r.lp.toLocaleString()}<small>LP</small></div></div>`;});
  main=`<div class="board">${h}</div>`;}
 else if(LGV.tab==='rw'){const R=[[1,'1'],[3,'2–3'],['up',ko?'승급 구간':'Promotion zone'],['half',ko?'상위 절반':'Top half'],['rest',ko?'참가':'Participated']];const rw=[lgReward(1,'up',25),lgReward(2,'up',25),lgReward(5,'up',25),lgReward(8,'stay',25),lgReward(20,'stay',25)];
  main=`<div class="pane"><table><tr><th>${ko?'최종 순위':'FINAL RANK'}</th><th>${ko?'보상':'REWARD'}</th></tr>${R.map((x,i)=>`<tr><td>${x[1]}</td><td class="rw"><b>${rw[i].cr.toLocaleString()} CR</b><i>${ko?'코어':'Core'} ${rw[i].co}</i>${rw[i].cy?`<u>${ko?'크리스탈':'Crystal'} ${rw[i].cy}</u>`:''}</td></tr>`).join('')}</table>
  <p style="margin-top:16px">${ko?`상위 <b>${LG2.UP[s.tier]||0}명</b>은 다음 시즌에 한 등급 올라가고, 하위 <b>${LG2.DOWN[s.tier]||0}명</b>은 한 등급 내려가요. 이번 시즌에 한 번도 출격하지 않으면 그대로 머물러요.`:`The top <b>${LG2.UP[s.tier]||0}</b> move up a tier next season and the bottom <b>${LG2.DOWN[s.tier]||0}</b> move down. Skip the season entirely and you stay where you are.`}</p>
  ${s.hist.length?`<table><tr><th>${ko?'지난 시즌':'PAST SEASONS'}</th><th></th></tr>${s.hist.slice(0,6).map(h=>`<tr><td>S${h.s}</td><td>${lgT(LG2.TIERS[h.t].n)} · ${h.r}${ko?'위':'th'} ${h.res==='up'?'<b style="color:#5cf2a8">▲</b>':h.res==='down'?'<b style="color:#ff6a7a">▼</b>':''}</td></tr>`).join('')}</table>`:''}</div>`;}
 else{main=`<div class="pane"><p>${ko?'출격이 끝날 때마다 그 판의 <b>리그 점수</b>가 계산돼요.':'Each sortie earns a <b>league value</b> when it ends.'}</p>
  <table><tr><th>${ko?'항목':'ITEM'}</th><th>${ko?'점수':'VALUE'}</th></tr><tr><td>${ko?'스테이지 1–6':'Stages 1–6'}</td><td>${ko?'스테이지마다':'per stage'} 20</td></tr><tr><td>${ko?'스테이지 7–12':'Stages 7–12'}</td><td>${ko?'스테이지마다':'per stage'} 28</td></tr><tr><td>${ko?'스테이지 13 이상':'Stage 13+'}</td><td>${ko?'스테이지마다':'per stage'} 36</td></tr><tr><td>${ko?'전투 점수':'Score'}</td><td>×0.003 (${ko?'최대':'max'} 900)</td></tr><tr><td>${ko?'보스 격파':'Boss kill'}</td><td>${ko?'기마다':'each'} 18</td></tr><tr><td>${ko?'중간 보스 격파':'Mid-boss kill'}</td><td>${ko?'기마다':'each'} 6</td></tr></table>
  <p style="margin-top:16px">${ko?`하루에는 <b>가장 좋은 판 하나</b>만 반영돼요. 더 잘하면 그 차이만큼 올라가요.<br>시즌 점수(LP)는 <b>가장 좋은 ${LG2.TOP}일의 합</b>이에요. 매일 조금씩 출격하는 쪽이 유리해요.<br>시즌은 매주 <b>월요일 오전 9시</b>(한국 시간)에 새로 시작해요. 테스트 룸 출격은 반영되지 않아요.`:`Only your <b>best sortie each day</b> counts — beat it and you gain the difference.<br>Season LP is the <b>sum of your best ${LG2.TOP} days</b>, so flying a little every day pays off.<br>Seasons reset every <b>Monday 00:00 UTC</b>. Test room sorties don't count.`}</p></div>`;}
 W.innerHTML=`<div class="side"><div class="card emb" style="--tg:${T.g}">${lgEmblem(s.tier,150)}<div class="tn">${lgT(T.n)}</div><div class="te">${T.k} DIVISION</div><div class="ladder">${lad}</div></div>
  <div class="card st2"><div class="stats"><div class="big"><span>RANK</span><b>#${me.rank}<small>/ ${n}</small></b></div><div><span>SEASON LP</span><b>${(s.lp||0).toLocaleString()}</b></div><div><span>${ko?'오늘 기록':'TODAY'}</span><b>${today}</b></div><div><span>${ko?'반영된 날':'DAYS COUNTED'}</span><b>${Math.min(dc,LG2.TOP)}<small>/ ${LG2.TOP}</small></b></div></div><div class="mtm">SEASON ${s.season} · <span class="lgTm">${lgLeft()}</span></div></div>
  <div class="card tm"><div class="timer"><small>SEASON ${s.season} · ${ko?'종료까지':'ENDS IN'}</small><span class="lgTm">${lgLeft()}</span></div></div>
  <div class="note">${ko?'샘플 순위 · 서버 연결 전이라 다른 조종사는 실제 플레이어가 아닙니다.':'Sample ranking · offline. Other pilots are not real players.'}</div></div>
  <div class="main"><div class="hd"><div><div class="kick">ARMADA LEAGUE · SEASON ${s.season}</div><h2>${ko?'함대 리그':'Armada League'} <em>${lgT(T.n)}</em></h2></div><div style="display:flex;gap:10px;align-items:center"><div class="tabs"><button data-lg="board" class="${LGV.tab==='board'?'on':''}">${ko?'순위표':'Standings'}</button><button data-lg="rw" class="${LGV.tab==='rw'?'on':''}">${ko?'시즌 보상':'Rewards'}</button><button data-lg="rule" class="${LGV.tab==='rule'?'on':''}">${ko?'점수 규칙':'Scoring'}</button></div><button class="x" data-lg="x">✕</button></div></div>${main}</div>`;
 if(LGV.tab==='board'&&LGV.anim&&LGV.anim.to<=3){const P=W.querySelector('.pc.me');LGV.anim=null;if(P){P.classList.add('arr');try{setTimeout(()=>SFX.levelup&&SFX.levelup(),500);}catch(e){}}}
 if(LGV.tab==='board'){const B=W.querySelector('.board'),M=W.querySelector('.row.me');if(B&&M){const A=LGV.anim;LGV.anim=null;
   if(A&&A.from>A.to&&A.to>3){const H=LG2.ROWH;M.style.transform=`translateY(${(A.from-A.to)*H}px)`;const mv=[...W.querySelectorAll('.row')].filter(r=>{const k=+r.dataset.rk;return k>A.to&&k<=A.from;});mv.forEach(r=>{r.classList.add('mv');r.style.transform=`translateY(${-H}px)`;});
    setTimeout(()=>{B.scrollTop=Math.max(0,M.offsetTop-B.clientHeight/2+H/2+(A.from-A.to)*H);},20);setTimeout(()=>{M.style.transform='';mv.forEach(r=>r.style.transform='');B.scrollTo({top:Math.max(0,M.offsetTop-B.clientHeight/2+H/2),behavior:'smooth'});try{SFX.lockon&&SFX.lockon(1);}catch(e){}},900);}
   else setTimeout(()=>{B.scrollTop=Math.max(0,M.offsetTop-B.clientHeight/2+LG2.ROWH/2);},30);}}}
function lgOpenUI(anim){const S=document.getElementById('lgS');lgTick();LGV.anim=anim||null;LGV.tab='board';S.classList.remove('ready');S.classList.add('on');try{SFX.ui&&SFX.ui();}catch(e){}
 setTimeout(()=>{lgRender();S.classList.add('ready');},620);clearInterval(LGV.tm);LGV.tm=setInterval(()=>{if(!S.classList.contains('on')){clearInterval(LGV.tm);return;}const t=lgLeft();S.shadowRoot.querySelectorAll('.lgTm').forEach(e=>e.textContent=t);},1000);}
function lgClose(){const S=document.getElementById('lgS');S.classList.remove('on','ready');clearInterval(LGV.tm);lgBadge();}
/* ---------- 시즌 결과 ---------- */
function lgResult(){const s=save.lg;if(!s||!s.pending)return false;const p=s.pending,R=document.getElementById('lgR'),ko=lgK();
 const up=p.res==='up',dn=p.res==='down',h=!p.played?(ko?'시즌 종료':'Season Over'):up?(ko?'승급!':'Promoted!'):dn?(ko?'강등':'Demoted'):(ko?'잔류':'Holding');
 const em=p.nt!==p.tier?`<div class="o">${lgEmblem(p.tier,120)}</div><div class="fl"></div><div class="n">${lgEmblem(p.nt,130)}</div>`:`<div>${lgEmblem(p.tier,130)}</div>`;
 R.shadowRoot.querySelector('.bx').innerHTML=`<div class="k">SEASON ${p.season} · RESULT</div><h3 class="${up?'up':dn?'dn':''}">${h}</h3><div class="em">${em}</div>
  ${p.played?`<div class="ln">${lgT(LG2.TIERS[p.tier].n)} ${ko?'최종':'final rank'} <b>#${p.rank}</b> / ${p.n} · <b>${p.lp.toLocaleString()}</b> LP</div><div class="ln">${ko?'다음 시즌':'Next season'}: <b style="font-size:15px">${lgT(LG2.TIERS[p.nt].n)}</b></div>
   <div class="rw"><span>+${p.rw.cr.toLocaleString()} CR</span><span class="c">+${p.rw.co} ${ko?'코어':'Core'}</span>${p.rw.cy?`<span class="y">+${p.rw.cy} ${ko?'크리스탈':'Crystal'}</span>`:''}</div>`:`<div class="ln" style="margin:12px 0 18px">${ko?'지난 시즌에는 출격 기록이 없어 등급이 그대로예요.':'No sorties last season — your tier is unchanged.'}</div>`}
  <button type="button">${p.played?(ko?'보상 받기':'Claim'):(ko?'확인':'OK')}</button>`;
 R.shadowRoot.querySelector('button').onclick=()=>{if(p.rw){save.credits=(save.credits||0)+p.rw.cr;save.cores=(save.cores||0)+p.rw.co;if(p.rw.cy)save.crystals=(save.crystals||0)+p.rw.cy;}s.pending=null;try{persist();}catch(e){}try{refreshMeta();}catch(e){}try{updCry();}catch(e){}try{hmFill&&hmFill();}catch(e){}R.classList.remove('on');lgBadge();try{SFX.coin&&SFX.coin();}catch(e){}};
 R.classList.add('on');if(up)try{setTimeout(()=>SFX.levelup&&SFX.levelup(),1400);}catch(e){}return true;}
/* ---------- 메인화면 배지 ---------- */
function lgBadge(){try{const ko=lgK(),open=lgOpen(),s=open?lgS():null,T=LG2.TIERS[s?s.tier:0];let rk='';
  if(s){if(!s.pending)lgTick();rk='#'+lgMe(lgBoard(s,s.season,false)).rank;}
  const P=document.getElementById('hmPilot'),ST=P&&P.querySelector('.st');if(ST){let b=ST.querySelector('.lgb');if(!b){for(const c of ST.children)if(/SORTIES/.test(c.textContent))c.style.display='none';b=document.createElement('div');b.className='lgb';b.title='Armada League';b.onclick=()=>lgOpenUI();ST.appendChild(b);}
   b.style.setProperty('--tg',T.g);b.innerHTML=`<span>LEAGUE</span><b>${lgEmblem(s?s.tier:0,20)}${open?lgT(T.n)+`<em>${rk}</em>`:(ko?`스테이지 ${LG2.UNLOCK}`:`Stage ${LG2.UNLOCK}`)}</b>`;b.style.opacity=open?1:.6;}
  let m=document.getElementById('lgBar');const rec=document.getElementById('tRec');if(!m&&rec){m=document.createElement('button');m.type='button';m.id='lgBar';m.onclick=()=>lgOpenUI();rec.insertAdjacentElement('afterend',m);}
  if(m){m.style.setProperty('--tg',T.g);m.innerHTML=`${lgEmblem(s?s.tier:0,26)}<span>LEAGUE</span><b>${open?lgT(T.n)+`<em>${rk}</em>`:(ko?`스테이지 ${LG2.UNLOCK}에서 개방`:`Opens at stage ${LG2.UNLOCK}`)}</b><i>›</i>`;}}catch(e){}}
/* ---------- 연결 ---------- */
{const _sh=showScreen;showScreen=function(id){const r=_sh.apply(this,arguments);if(id==='title'){setTimeout(()=>{lgBadge();if(state==='title'&&save.lg&&(lgTick()||save.lg.pending))setTimeout(()=>{if(state==='title'&&!(typeof CS!=='undefined'&&CS.on))lgResult();},700);},60);}return r;};}
{const _er=endRun;endRun=function(){const r=_er.apply(this,arguments);try{const ko=lgK(),P=document.querySelector('#over .panel'),M=P&&P.querySelector('.menu');if(!P||!M)return r;let d=document.getElementById('oLg');if(!d){d=document.createElement('div');d.id='oLg';P.insertBefore(d,M);}
  if(run&&run.test){d.style.display='none';return r;}d.style.display='';
  if(!lgOpen()){d.className='lglk';d.innerHTML=`${lgEmblem(0,40)}<div><div class="lgk">ARMADA LEAGUE</div><div class="lgv">${ko?`스테이지 ${LG2.UNLOCK}에 도달하면 리그 개방`:`League opens at stage ${LG2.UNLOCK}`}</div></div>`;return r;}
  const A=lgAward();if(!A){d.style.display='none';return r;}const T=LG2.TIERS[A.tier],up=A.after.rank<A.before.rank;d.className='';d.style.setProperty('--tg',T.g);
  d.innerHTML=`${lgEmblem(A.tier,46)}<div><div class="lgk">ARMADA LEAGUE · ${lgT(T.n).toUpperCase()}</div><div class="lgv">${ko?'순위':'Rank'} #<span class="ra">${A.before.rank}</span>${up?`<em>▲${A.before.rank-A.after.rank}</em>`:''}<i>${ko?'이번 판':'This run'} ${A.v} · ${ko?'오늘 최고':'today best'} ${Math.max(A.v,A.prev)}</i></div></div>
   <div class="lgg${A.gain?'':' lgz'}">${A.gain?'+<span class="gn">0</span> LP':(ko?'오늘 기록 유지':'No gain today')}</div><button type="button">${ko?'리그 순위 보기 ›':'View standings ›'}</button>`;
  d.querySelector('button').onclick=()=>lgOpenUI(up?{from:A.before.rank,to:A.after.rank}:null);
  if(A.gain){const g=d.querySelector('.gn'),ra=d.querySelector('.ra'),t0=performance.now(),D=1100;const tick=t=>{const k=Math.min(1,(t-t0-350)/D),e=k<0?0:1-Math.pow(1-k,3);g.textContent=Math.round(A.gain*e);if(up)ra.textContent=Math.round(A.before.rank+(A.after.rank-A.before.rank)*e);if(k<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);}
 }catch(e){}return r;};}
setTimeout(lgBadge,800);
window.__armada&&(window.__armada.lg={LG2,lgS,lgBoard,lgAward,lgTick,lgRunValue,lgOpenUI,lgResult});
