/* v32.8 구글 플레이 결제 — Capacitor 앱에서만(@capgo/native-purchases). 브라우저·스팀은 기존 PAY(테스트 결제창) 그대로
   · 상품 ID = 'oa_' + 게임 상품 id  (예: oa_adfree, oa_cry120) → Play Console 인앱 상품에 같은 ID로 등록
   · 한 번만 사는 상품(once·광고 제거·기체)은 비소모성, 크리스탈·패스는 소모성
   · 주문 번호를 저장해 같은 주문은 한 번만 지급, 앱 시작 때 비소모성 구매 복원
   · 가격 표시는 스토어 현지 가격(₩ 대신 국가 통화)으로 바꿈 */
'use strict';
(function(){
const CAP=window.Capacitor,NATIVE=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
if(!NATIVE||typeof PAY==='undefined')return;
const B=()=>(CAP.Plugins&&CAP.Plugins.NativePurchases)||null;
const ALL=()=>[...(typeof SHOP_PACKS!=='undefined'?SHOP_PACKS:[]),...(typeof SHOP_SPECIAL!=='undefined'?SHOP_SPECIAL:[])];
const pid=it=>'oa_'+it.id;
const nonCons=it=>!!(it.once||it.kind==='adfree'||it.kind==='ship');
const owned=it=>it.kind==='adfree'?!!save.adFree:it.kind==='ship'?!!(save.frames&&save.frames[it.fr]):!!(save.buys&&save.buys[it.id]);
const BL={prices:{},err:'',busy:false};
const an=(n,p)=>{try{window.__nv&&__nv.anSend(n,p);}catch(e){}};
function applyOrder(it,oid){save.iapOrd=save.iapOrd||{};if(oid&&save.iapOrd[oid])return'duplicate';if(oid)save.iapOrd[oid]=pid(it);
 const keys=Object.keys(save.iapOrd);if(keys.length>300)delete save.iapOrd[keys[0]];return'granted';}
PAY.mode='play';
PAY.request=function(item,cb){const P=B();if(!P){toast(tr('결제를 준비하지 못했어요. 잠시 후 다시 시도해 주세요'));return cb&&cb(false);}
 if(BL.busy)return;BL.busy=true;an('iap_tap',{id:pid(item)});
 P.purchaseProduct({productIdentifier:pid(item),productType:'inapp',isConsumable:!nonCons(item)}).then(tx=>{BL.busy=false;
   const oid=String((tx&&(tx.transactionId||tx.purchaseToken||tx.orderId))||'');if(!oid){toast(tr('결제를 완료하지 못했어요. 다시 시도해 주세요'));return cb&&cb(false);}
   const r=applyOrder(item,oid);try{persist();}catch(e){}an('iap_done',{id:pid(item),r});if(r==='duplicate')return cb&&cb(false);cb&&cb(true);})
 .catch(e=>{BL.busy=false;BL.err=String(e&&(e.message||e.code)||e);an('iap_fail',{id:pid(item),err:BL.err.slice(0,90)});
   if(!/cancel|user/i.test(BL.err))toast(tr('결제를 완료하지 못했어요. 다시 시도해 주세요'));cb&&cb(false);});};
async function restore(show){const P=B();if(!P)return 0;let n=0;
 try{const r=await P.getPurchases({productType:'inapp'});for(const x of((r&&r.purchases)||[])){const id=String(x.productIdentifier||'').replace(/^oa_/,'');const it=ALL().find(i=>i.id===id);
   if(!it||!nonCons(it)||owned(it))continue;const st=String(x.purchaseState==null?'':x.purchaseState);if(st&&st!=='PURCHASED'&&st!=='1')continue;
   applyOrder(it,String(x.transactionId||x.purchaseToken||x.orderId||''));grant(it);n++;}
  if(n)try{persist();refreshMeta&&refreshMeta();}catch(e){}if(show)toast(n?tr(`구매 항목 ${n}개를 복원했어요`):tr('복원할 구매 항목이 없어요'));}
 catch(e){BL.err=String(e&&e.message||e);if(show)toast(tr('구매 내역을 불러오지 못했어요. 잠시 후 다시 시도해 주세요'));}return n;}
async function prices(){const P=B();if(!P)return;try{const r=await P.getProducts({productIdentifiers:ALL().map(pid),productType:'inapp'});
 for(const x of((r&&r.products)||[])){const id=x.identifier||x.productIdentifier;if(id&&x.priceString)BL.prices[id]=x.priceString;}}catch(e){BL.err=String(e&&e.message||e);}}
/* 상점이 열릴 때 ₩ 가격을 현지 가격으로 바꾸고 '구매 복원' 단추를 붙임 */
function patchShop(){try{for(const it of ALL()){const ps=BL.prices[pid(it)];if(!ps)continue;const fw='₩'+it.price.toLocaleString();
   document.querySelectorAll(`[data-buy="${it.id}"]`).forEach(card=>{const w=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode()))if(t.nodeValue.includes(fw))t.nodeValue=t.nodeValue.split(fw).join(ps);});}
  const sh=document.getElementById('shopP');if(sh&&!sh.querySelector('#btnRestoreIap')){const b=document.createElement('button');b.id='btnRestoreIap';b.type='button';b.dataset.nt='';b.textContent=tr('구매 복원');
   b.style.cssText='display:block;margin:14px auto 6px;padding:8px 16px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:#cfe3ff;font:700 13px "Noto Sans KR",sans-serif';
   b.addEventListener('click',()=>restore(true));(sh.querySelector('.panel')||sh).appendChild(b);}}catch(e){}}
if(typeof openShop==='function'){const _o=openShop;openShop=function(){const r=_o.apply(this,arguments);patchShop();setTimeout(patchShop,60);return r;};}
if(typeof renderShop==='function'){const _r=renderShop;renderShop=function(){const r=_r.apply(this,arguments);patchShop();return r;};}
setTimeout(()=>{prices();restore(false);},1500);
window.__bl={BL,restore,prices,pid,nonCons,ids:()=>ALL().map(it=>[pid(it),nonCons(it)?'비소모성':'소모성',it.price,it.name])};
})();
