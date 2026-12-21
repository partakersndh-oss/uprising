/* v32.7 앱 출시 연결층 — Capacitor(안드로이드)에서만 동작, 브라우저·스팀에서는 아무 일도 안 함
   ① 광고(AdMob, @capacitor-community/admob)
      · 동의(UMP) 요청 제한시간 12초. 두 번 실패하면 동의 의무 지역(EEA·영국·스위스) 밖은 광고 허용(비맞춤),
        의무 지역은 계속 막고, 광고가 필요할 때 1분마다 다시 시도
      · 전면 광고는 ads43의 IAD.sdkShow, 보상형은 showAd를 실제 SDK로 연결
      · 광고 제거 구매자: 전면 없음, 보상형은 광고 없이 즉시 보상(shop40 처리 유지)
      · 광고를 못 불러오면 보상을 그냥 지급(기다리게 하거나 빼앗지 않음)
   ② 클리어 보너스(선택형 보상형): 보스 격파 뒤 항로 선택 화면, 하루 5회
   ③ 분석(Firebase Analytics, @capacitor-firebase/analytics) — 앱에서만 전송
   ④ 인앱 리뷰(@capacitor-community/in-app-review) — 항로 선택 화면 3초 뒤, 3스테이지 이상 첫 클리어,
      최대 3회 · 25일 간격, 보상·유도 문구 없음
   설정: 빌드가 window.OA_ADS_CFG를 넣음(build_app.py). 없으면 구글 테스트 광고 ID. */
'use strict';
(function(){
const W=window,LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const CAP=W.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
const PLG=n=>(CAP&&CAP.Plugins&&CAP.Plugins[n])||null;
const TEST={appId:'ca-app-pub-3940256099942544~3347511713',interstitial:'ca-app-pub-3940256099942544/1033173712',rewarded:'ca-app-pub-3940256099942544/5224354917'};
const CFG=Object.assign({useRelease:false},TEST,W.OA_ADS_CFG||{});
const T0=W.__oaT0||(performance.timeOrigin||Date.now());
const ms=()=>Math.round(Date.now()-T0);

/* ---------- 지역 ---------- */
const EEA='AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB UK CH'.split(' ');
const NON_EEA_EU_TZ=/Moscow|Istanbul|Kiev|Kyiv|Minsk|Volgograd|Samara|Ulyanovsk|Saratov|Astrakhan|Kirov|Simferopol|Chisinau|Belgrade|Sarajevo|Skopje|Tirane|Podgorica/;
function region(){let cc='';try{const ls=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']);for(const l of ls){const m=/[-_]([A-Za-z]{2})\b/.exec(l||'');if(m){cc=m[1].toUpperCase();break;}}}catch(e){}
 let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
 const tzEU=/^Europe\//.test(tz)&&!NON_EEA_EU_TZ.test(tz)||/^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)/.test(tz);
 return{cc,tz,regulated:EEA.includes(cc)||tzEU};}

/* ---------- 분석 ---------- */
const AN={q:[],log:[],sent:0};
function anSend(name,params){const p=params||{};AN.log.push([name,p,ms()]);if(AN.log.length>300)AN.log.shift();if(!NATIVE)return;
 const FA=PLG('FirebaseAnalytics');if(!FA){AN.q.push([name,p]);return;}
 try{const r=FA.logEvent({name,params:p});if(r&&r.catch)r.catch(()=>{});AN.sent++;}catch(e){}}
function anFlush(){const FA=PLG('FirebaseAnalytics');if(!FA||!AN.q.length)return;const q=AN.q.splice(0);for(const [n,p] of q)anSend(n,p);}
function anOnce(name,params){const k='oa_an1_'+name;if(LS(k))return;LS(k,'1');anSend(name,params);}
/* index.html 맨 앞에서 쌓인 이벤트 */
try{for(const e of(W.__anQ||[]))anSend(e[0],e[1]);W.__anQ=[];}catch(e){}

/* ---------- 광고 상태 ---------- */
const AD={st:'init',can:false,npa:false,err:'',fails:0,last:0,busy:false,inited:false,rg:region()};
function adsState(){anSend('ads_state',{can:AD.can?1:0,st:AD.st,err:String(AD.err||'').slice(0,90),cc:AD.rg.cc||'??'});}
const withTO=(p,t,msg)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(msg||'timeout')),t))]);
async function adInit(){const A=PLG('AdMob');if(!A){AD.st='noplugin';AD.err='AdMob plugin missing';adsState();return false;}
 if(!AD.inited){try{await withTO(A.initialize({initializeForTesting:!CFG.useRelease}),12000,'init timeout');AD.inited=true;}catch(e){AD.err='init:'+(e&&e.message||e);}}
 return true;}
async function consent(){const A=PLG('AdMob');if(!A)return false;AD.last=Date.now();
 try{let info=await withTO(A.requestConsentInfo({}),12000,'consent timeout');
  if(info&&info.isConsentFormAvailable&&String(info.status).toUpperCase()==='REQUIRED'){try{info=await withTO(A.showConsentForm(),60000,'form timeout');}catch(e){AD.err='form:'+(e&&e.message||e);}}
  const s=String(info&&info.status||'').toUpperCase();AD.fails=0;
  AD.can=info&&info.canRequestAds!==undefined?!!info.canRequestAds:(s==='OBTAINED'||s==='NOT_REQUIRED');AD.st=AD.can?'ok':'denied';AD.npa=false;}
 catch(e){AD.fails++;AD.err=String(e&&e.message||e);
  if(AD.fails>=2&&!AD.rg.regulated){AD.can=true;AD.npa=true;AD.st='fallback';}
  else{AD.can=false;AD.st=AD.rg.regulated?'blocked_eea':'retry';}}
 adsState();return AD.can;}
async function adBoot(){if(!NATIVE)return;if(!await adInit())return;if(await consent())return;
 if(AD.fails===1){await new Promise(r=>setTimeout(r,5000));await consent();}}
/* 광고가 필요할 때: 막혀 있으면 1분 간격으로 다시 시도 */
async function adReady(){if(!NATIVE)return false;if(AD.can)return true;if(Date.now()-AD.last>=60e3){await adInit();await consent();}return AD.can;}

/* 게임 화면 멈춤 처리 */
function holdGame(){const prev=typeof state!=='undefined'?state:null;try{state='ad';}catch(e){}let mute=false;try{mute=!!AU.paused;AU.paused=true;}catch(e){}
 return()=>{try{AU.paused=mute;}catch(e){}try{if(state==='ad')state=prev;}catch(e){}};}
function once(fn){let d=false;return(...a)=>{if(d)return;d=true;fn(...a);};}

async function showInter(where,done){const fin=once(done);const A=PLG('AdMob');if(!A||AD.busy||!await adReady())return fin();
 AD.busy=true;const rel=holdGame();const hs=[];const end=once(()=>{AD.busy=false;hs.forEach(h=>{try{h.remove&&h.remove();}catch(e){}});rel();try{IAD.last=Date.now();}catch(e){}fin();});
 try{for(const ev of['interstitialAdDismissed','interstitialAdFailedToShow'])hs.push(await A.addListener(ev,end));}catch(e){}
 try{await withTO(A.prepareInterstitial({adId:CFG.interstitial,isTesting:!CFG.useRelease,npa:AD.npa}),10000,'inter load timeout');anSend('ad_inter',{where});await A.showInterstitial();setTimeout(end,120000);}
 catch(e){AD.err='inter:'+(e&&e.message||e);end();}}
async function showReward(where,give){const A=PLG('AdMob');anSend('bonus_tap',{where});
 const grant=once((src)=>{anSend('bonus_get',{where,src});give();});
 if(!A||!await adReady()){toast(tr('광고를 불러오지 못해 보상을 바로 드려요'));return grant('noad');}
 if(AD.busy)return;AD.busy=true;const rel=holdGame();let got=false;const hs=[];
 const end=once(()=>{AD.busy=false;hs.forEach(h=>{try{h.remove&&h.remove();}catch(e){}});rel();if(got)grant('ad');});
 try{hs.push(await A.addListener('onRewardedVideoAdReward',()=>{got=true;}));hs.push(await A.addListener('onRewardedVideoAdDismissed',end));
  hs.push(await A.addListener('onRewardedVideoAdFailedToShow',()=>{got=true;end();}));}catch(e){}
 try{await withTO(A.prepareRewardVideoAd({adId:CFG.rewarded,isTesting:!CFG.useRelease,npa:AD.npa}),12000,'reward load timeout');
  const r=await A.showRewardVideoAd();if(r&&(r.amount!==undefined||r.type))got=true;setTimeout(end,180000);}
 catch(e){AD.err='reward:'+(e&&e.message||e);got=true;toast(tr('광고를 불러오지 못해 보상을 바로 드려요'));end();}}

/* 전면·보상형 연결(앱에서만) */
if(NATIVE&&typeof IAD!=='undefined')IAD.sdkShow=(where,done)=>{showInter(where,done);};
if(typeof showAd==='function'){const _sa=showAd;showAd=function(cb,label){
  if(NATIVE&&!(save&&save.adFree)){showReward(label||'reward',()=>{try{cb&&cb();}catch(e){console.warn(e);}});return;}
  if(save&&save.adFree){anSend('bonus_get',{where:label||'reward',src:'adfree'});}
  return _sa.apply(this,arguments);};}

/* ---------- 클리어 보너스(선택형) ---------- */
const BON={max:5};
function bonDay(){const d=new Date();const k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();save.bon=save.bon||{d:k,n:0};if(save.bon.d!==k)save.bon={d:k,n:0};return save.bon;}
function bonAmt(){const s=typeof stage!=='undefined'?stage:1;return 150+Math.min(30,s)*25;}
function bonButton(){try{const R=$('route'),P=R&&R.querySelector('.panel');if(!P)return;let b=P.querySelector('#btnClearBonus');const bd=bonDay();
  if(run&&run.test){if(b)b.hidden=true;return;}
  if(!b){b=document.createElement('button');b.id='btnClearBonus';b.type='button';b.className='btn';b.style.cssText='display:block;margin:12px auto 0;padding:11px 18px;border-radius:12px;border:1px solid rgba(255,200,71,.55);background:linear-gradient(90deg,rgba(255,200,71,.18),rgba(255,140,60,.12));color:#ffe3a0;font:800 15px "Noto Sans KR",sans-serif;cursor:pointer';P.appendChild(b);
   b.addEventListener('click',()=>{if(b.disabled)return;const amt=+b.dataset.amt||bonAmt();b.disabled=true;
    showAd(()=>{const g=(typeof ECO!=='undefined'&&ECO.gain)?ECO.gain:1;save.credits+=Math.round(amt/g);const x=bonDay();x.n++;try{persist();}catch(e){}toast(tr(`클리어 보너스 · 크레딧 +${amt}`));try{SFX.pickup&&SFX.pickup();}catch(e){}b.textContent=tr('클리어 보너스 받음');},'클리어 보너스');});}
  const left=BON.max-bd.n,amt=bonAmt();b.dataset.amt=amt;b.hidden=left<=0;b.disabled=false;b.dataset.nt='';
  b.textContent=(save.adFree?tr(`클리어 보너스 받기 · 크레딧 +${amt}`):tr(`광고 보고 클리어 보너스 · 크레딧 +${amt}`))+'  ·  '+tr(`오늘 ${left} / ${BON.max}`);}catch(e){}}

/* ---------- 인앱 리뷰 ---------- */
const RV={min:3,max:3,gapDays:25};
function rvState(){save.rv=save.rv||{n:0,t:0,maxClr:0};return save.rv;}
function rvMaybe(cleared){const s=rvState();const first=cleared>(s.maxClr||0);if(first)s.maxClr=cleared;try{persist();}catch(e){}
 if(!first||cleared<RV.min||s.n>=RV.max||(s.t&&Date.now()-s.t<RV.gapDays*864e5))return false;
 setTimeout(()=>{if(typeof state==='undefined'||state!=='route')return;const s2=rvState();if(s2.n>=RV.max)return;s2.n++;s2.t=Date.now();try{persist();}catch(e){}
  anSend('review_ask',{level:cleared,n:s2.n});const IR=PLG('InAppReview');if(NATIVE&&IR){try{const r=IR.requestReview();if(r&&r.catch)r.catch(()=>{});}catch(e){}}},3000);return true;}

/* ---------- 게임 흐름 연결 ---------- */
/* 첫 화면(출격 단추)이 실제로 보이는 순간 */
let titleSeen=false;const tIv=setInterval(()=>{const b=document.getElementById('btnPlay');if(titleSeen||ms()>120000){clearInterval(tIv);return;}
 if(b&&b.offsetParent&&typeof state!=='undefined'&&state==='title'){titleSeen=true;clearInterval(tIv);const t=ms();anOnce('first_open_game',{ms:t});anSend('ready',{ms:t});}},100);
if(typeof startStage==='function'){const _st=startStage;startStage=function(){const r=_st.apply(this,arguments);try{
  if(!(run&&run.test)&&!(typeof loop!=='undefined'&&loop)){if(stage<=5)anSend('level_start',{level:stage});for(const n of[3,5,10])if(stage>=n)anOnce('reach_lv'+n,{level:stage});}}catch(e){}return r;};}
if(typeof stageCleared==='function'){const _sc=stageCleared;stageCleared=function(){try{if(!(run&&run.test)){const lv=(typeof loop!=='undefined'?loop:0)*BOSSES.length+stage;
  const m=+LS('oa_an_maxclr')||0;if(lv>m){LS('oa_an_maxclr',String(lv));anSend('level_up',{level:lv});}W.__nvClr=lv;}}catch(e){}return _sc.apply(this,arguments);};}
if(typeof openRoute==='function'){const _or=openRoute;openRoute=function(){const r=_or.apply(this,arguments);try{if(state==='route'){bonButton();if(W.__nvClr&&!(run&&run.test))rvMaybe(W.__nvClr);W.__nvClr=0;}}catch(e){}return r;};}

/* 앱 안에서는 가짜 광고 화면을 쓰지 않음 */
if(NATIVE){try{const st=document.createElement('style');st.textContent='#iad{display:none!important}';document.head.appendChild(st);}catch(e){}}

/* 시작 */
if(NATIVE){setTimeout(()=>{anFlush();adBoot();},800);setInterval(anFlush,5000);}
W.__nv={NATIVE,CFG,AD,AN,RV,BON,region,consent,adReady,anSend,rvMaybe,bonButton};
})();
