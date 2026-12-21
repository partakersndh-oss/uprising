/* v26.0 — 크리스탈 강화 확장: 무기 시스템 · 방어 시스템 · 보급 지원
   새 강화 9종 + 골드 러시(구 황금 수집기) 3 → 8단계
   [무기] 정밀 조준 모듈(치명타) · 과급 냉각기(연사) · 대함 관통 탄두(보스 피해) · 폭탄 재장전기
   [방어] 반응 장갑(피해 감소) · 자가 수복 나노막(실드 회복) · 위상 잔상(무적 시간) · 긴급 방벽(위기 시 탄 제거+무적)
   [보급] 골드 러시 +5단계 · 전술 학습 코어(경험치)
   격납고 > 강화 > 크리스탈 강화 화면을 분류별로 다시 그림 */
'use strict';
const CX={crit:0,boss:0,rate:0,guard:0,regen:0,phase:0,bar:0,bombT:0,bombCd:0,bomb0:0,critT:0};
(function(){
 const g=CUPG.find(u=>u.k==='cGold');if(g){g.n='골드 러시';g.max=8;g.c=l=>l<3?220+l*160:700+(l-3)*300;}
 CUPG.push(
  {k:'cCrit',n:'정밀 조준 모듈',d:l=>`치명타 확률 +${l*3}% (치명타는 2배 피해)`,max:5,c:l=>180+l*120},
  {k:'cRate',n:'과급 냉각기',d:l=>`주무기 연사 +${l*4}%`,max:5,c:l=>200+l*130},
  {k:'cBoss',n:'대함 관통 탄두',d:l=>`보스와 중간 보스에게 주는 피해 +${l*6}%`,max:5,c:l=>220+l*140},
  {k:'cBomb',n:'폭탄 재장전기',d:l=>`${[55,55,45,35][l]}초마다 폭탄 1개 보충`,max:3,c:l=>300+l*200},
  {k:'cGuard',n:'반응 장갑',d:l=>`받는 피해 -${l*4}%`,max:5,c:l=>180+l*120},
  {k:'cRegen',n:'자가 수복 나노막',d:l=>`맞지 않고 5초가 지나면 실드가 10초마다 ${l*5}%씩 회복`,max:5,c:l=>200+l*130},
  {k:'cPhase',n:'위상 잔상',d:l=>`피격 후 무적 시간 +${l*20}%`,max:4,c:l=>160+l*110},
  {k:'cBarrier',n:'긴급 방벽',d:l=>`실드가 25% 아래로 떨어지면 주변 탄을 지우고 잠시 무적 (출격마다 ${l}회)`,max:3,c:l=>350+l*250},
  {k:'cXp',n:'전술 학습 코어',d:l=>`경험치 +${l*8}%`,max:5,c:l=>150+l*100});
})();
const CUP_CAT=[
 {id:'wp',n:'무기 시스템',e:'WEAPON SYSTEMS',col:'#ff9a6a',ks:['cAmp','cCrit','cRate','cBoss','cBomb','cStart']},
 {id:'df',n:'방어 시스템',e:'DEFENSE SYSTEMS',col:'#6fd8ff',ks:['cArmor','cGuard','cRegen','cPhase','cBarrier','cRevive']},
 {id:'sp',n:'보급 · 지원',e:'SUPPORT',col:'#ffd27a',ks:['cGold','cXp']}];
const CUP_IC={
 cAmp:'<path d="M12 3l7 9-7 9-7-9z"/><path d="M5 12h14M12 3v18"/>',cCrit:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
 cRate:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',cBoss:'<path d="M3 12h13M16 8l5 4-5 4z"/><path d="M5 8h6M5 16h6"/>',cBomb:'<circle cx="11" cy="14" r="6.5"/><path d="M15.5 9.5l2.5-2.5M18 4v3M21 7h-3"/>',
 cStart:'<path d="M12 3c3 4 4 8 2.5 12h-5C8 11 9 7 12 3z"/><path d="M9.5 15L7 19M14.5 15l2.5 4M12 17v4"/>',cArmor:'<path d="M12 3l7.5 3v6c0 4.5-3.2 7.5-7.5 9-4.3-1.5-7.5-4.5-7.5-9V6z"/><path d="M12 8l3 4-3 4-3-4z"/>',
 cGuard:'<path d="M12 3l7.5 3v6c0 4.5-3.2 7.5-7.5 9-4.3-1.5-7.5-4.5-7.5-9V6z"/><path d="M8.5 12h7"/>',cRegen:'<path d="M12 3l7.5 3v6c0 4.5-3.2 7.5-7.5 9-4.3-1.5-7.5-4.5-7.5-9V6z"/><path d="M12 8.5v7M8.5 12h7"/>',
 cPhase:'<path d="M9 5l6 7-6 7"/><path d="M4 7l4 5-4 5" opacity=".55"/><path d="M15 5l6 7-6 7" opacity=".55"/>',cBarrier:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5" opacity=".6"/><path d="M12 10v2.5M12 15v.2"/>',
 cRevive:'<path d="M12 21c-4-2-6-5-6-8.5C6 9 9 8 9 5c2 1 3 2.5 3 4.5C13 7 14.5 5 14 3c3 2.5 4 5.5 4 9.5S16 19 12 21z"/>',
 cGold:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5h3.8a1.8 1.8 0 010 3.6h-2.6a1.8 1.8 0 000 3.6h3.8" transform="translate(0 -1.3)"/>',cXp:'<path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/>'};
const cxL=k=>(save.cup&&save.cup[k])||0;
/* ---------- 효과 ---------- */
{const _a=applyCUP;applyCUP=function(){_a.apply(this,arguments);if(!run)return;
  CX.crit=cxL('cCrit')*.03;CX.boss=cxL('cBoss')*.06;CX.rate=cxL('cRate')*.04;CX.guard=cxL('cGuard')*.04;CX.regen=cxL('cRegen')*.005;CX.phase=cxL('cPhase')*.2;
  run.cbar=cxL('cBarrier');const b=cxL('cBomb');CX.bombCd=b?[0,55,45,35][b]:0;CX.bombT=CX.bombCd;CX.bomb0=P.bombs||0;
  const x=cxL('cXp');if(x)P.xpMul=(P.xpMul||1)*(1+.08*x);};}
/* 무기: 치명타 · 보스 피해 */
{const _dt=damageTarget;damageTarget=function(t,dmg,x,y,z){if((CX.crit||CX.boss)&&state==='play'&&t){let m=1;if(CX.boss&&t.kind)m+=CX.boss;
   if(CX.crit&&Math.random()<CX.crit){m*=2;if(x!==undefined&&clock-CX.critT>.07){CX.critT=clock;for(let i=0;i<5;i++)sparks.spawn(x,y,z||0,rnd(-9,9),rnd(-3,12),rnd(-6,6),1,.9,.35,rnd(.25,.45),rnd(.7,1.2),1.2);}}
   if(m!==1)arguments[1]=dmg*m;}return _dt.apply(this,arguments);};}
/* 무기: 연사 */
{const _pf=playerFire;playerFire=function(d){if(CX.rate&&state==='play')arguments[0]=d*(1+CX.rate);return _pf.apply(this,arguments);};}
/* 방어: 피해 감소 · 무적 시간 · 긴급 방벽 */
{const _h=hurt;hurt=function(dmg){const can=P.inv<=0&&P.alive&&state==='play'&&!(run&&run.god);if(can&&CX.guard&&dmg>0)arguments[0]=dmg*(1-CX.guard);const s0=P.shield;const r=_h.apply(this,arguments);
  if(can&&P.alive&&P.shield<s0){if(CX.phase&&P.inv>0)P.inv*=1+CX.phase;
   if(run&&run.cbar>0&&P.shield/P.maxShield<.25){run.cbar--;P.inv=Math.max(P.inv,2.6);try{if(typeof clearEB==='function')clearEB(true);}catch(e){}
    for(let k=0;k<4;k++)ring(P.x,P.y,0,1.6+k*1.3,k%2?0xffffff:0x6fd8ff,.45+k*.12);flare(P.x,P.y,0,26,0x8fe6ff,.45);for(let i=0;i<36;i++){const a=i/36*TAU;sparks.spawn(P.x,P.y,0,Math.cos(a)*20,Math.sin(a)*20,rnd(-4,4),.5,.9,1,.6,.9,1.3);}
    banner(tr('긴급 방벽'),tr('주변 탄 제거')+' · '+tr('잠시 무적'),'#8fe6ff');try{vo('sine',300,900,.4,.05,{lp:4000,rev:.5});}catch(e){}}}
  return r;};}
/* 방어: 실드 회복 · 무기: 폭탄 보충 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);if(!play||!run||!P.alive||d<=0)return;
  if(CX.regen&&P.shield<P.maxShield&&clock-(P.lastHit||0)>5)P.shield=Math.min(P.maxShield,P.shield+P.maxShield*CX.regen*d);
  if(CX.bombCd&&P.bombs<CX.bomb0){CX.bombT-=d;if(CX.bombT<=0){CX.bombT=CX.bombCd;P.bombs++;try{toast(tr('폭탄 재장전 완료'));SFX.good&&SFX.good();}catch(e){}}}};}
/* ---------- 격납고 > 크리스탈 강화 화면 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#hgBody .hgGrid.cx{align-content:start}
#hgBody .cxSum{grid-column:1/-1;display:flex;align-items:center;gap:14px;padding:10px 14px;border:1px solid rgba(180,150,255,.28);background:linear-gradient(100deg,rgba(60,36,120,.5),rgba(10,14,34,.5));clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)}
#hgBody .cxSum .cy{display:flex;align-items:center;gap:7px;font:700 17px "Chakra Petch",sans-serif;color:#f0f6ff}#hgBody .cxSum .cy small{font:600 9px "Chakra Petch",monospace;letter-spacing:.24em;color:#a996d8;margin-right:4px}
#hgBody .cxSum .pg{flex:1;min-width:60px}#hgBody .cxSum .pg span{display:flex;justify-content:space-between;font:600 9.5px "Chakra Petch",monospace;letter-spacing:.2em;color:#a996d8;margin-bottom:5px}
#hgBody .cxSum .pg i{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.1);overflow:hidden}#hgBody .cxSum .pg i b{display:block;height:100%;background:linear-gradient(90deg,#7fe4ff,#b48cff,#ffd27a)}
#hgBody .cxSum button{all:unset;cursor:pointer;padding:7px 14px;border-radius:16px;font:800 12px "Noto Sans KR",sans-serif;color:#071225;background:linear-gradient(90deg,#7fe4ff,#b48cff)}
#hgBody .cxCat{grid-column:1/-1;display:flex;align-items:baseline;gap:10px;margin:10px 2px 0;padding-left:10px;border-left:3px solid var(--cc,#b48cff)}
#hgBody .cxCat b{font:800 15px "Noto Sans KR",sans-serif;color:#f1f6ff}#hgBody .cxCat span{font:600 9.5px "Chakra Petch",monospace;letter-spacing:.3em;color:var(--cc,#b48cff)}
#hgBody .cxCat em{margin-left:auto;font:600 10.5px "Chakra Petch",monospace;font-style:normal;letter-spacing:.14em;color:#8799b8}#hgBody .cxCat::after{content:"";order:3;flex:1;height:1px;margin-left:6px;background:linear-gradient(90deg,var(--cc,#b48cff),transparent);opacity:.4;align-self:center}
#hgBody .cxCat em{order:4;margin-left:0}
#hgBody .hgU.c.cx{position:relative;padding-left:58px!important;min-height:64px;box-sizing:border-box}
#hgBody .hgU.c.cx .icn{position:absolute;left:12px;top:12px;width:36px;height:36px;display:grid;place-items:center;border-radius:9px;background:linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.02));border:1px solid var(--cc,#b48cff);color:var(--cc,#b48cff)}
#hgBody .hgU.c.cx .icn svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
#hgBody .hgU.c.cx .pips{display:flex;gap:3px;margin:5px 0 6px}#hgBody .hgU.c.cx .pips i{flex:1;max-width:22px;height:4px;border-radius:2px;background:rgba(255,255,255,.12)}#hgBody .hgU.c.cx .pips i.on{background:var(--cc,#b48cff);box-shadow:0 0 6px var(--cc,#b48cff)}
#hgBody .hgU.c.cx>span{grid-column:1/3;white-space:normal;overflow:visible;text-overflow:clip;line-height:1.4;font-size:11.5px}#hgBody .hgU.c.cx>button{grid-row:1/3;align-self:start;margin-top:2px}#hgBody .hgU.c.cx{align-content:start;padding-top:10px!important;padding-bottom:10px!important}
#hgBody .hgU.c.cx.mx{border-color:var(--cc,#b48cff)!important}#hgBody .hgU.c.cx .now{display:block;font-size:11px;color:#8ea4c4;margin-bottom:2px}
#hgBody .hgU.c.cx.new b::after{content:"NEW";margin-left:6px;padding:1px 5px;border-radius:7px;font:800 8.5px "Chakra Petch",monospace;letter-spacing:.12em;color:#071225;background:#ffd27a;vertical-align:2px}
#hgBody .hgU.c.cx button.poor{opacity:.75;filter:saturate(.5)}`;document.head.appendChild(st);
 const NEW=new Set(['cCrit','cRate','cBoss','cBomb','cGuard','cRegen','cPhase','cBarrier','cXp']);
 function tile(u,col){const l=cxL(u.k),mx=l>=u.max,c=u.c(l),poor=!mx&&(save.crystals||0)<c;
  return`<div class="hgU c cx${mx?' mx':''}${NEW.has(u.k)&&!l?' new':''}" style="--cc:${col}"><i class="icn"><svg viewBox="0 0 24 24">${CUP_IC[u.k]||''}</svg></i><b>${esc(u.n)}<small>Lv ${l}/${u.max}</small></b><div class="pips">${'<i class="on"></i>'.repeat(l)}${'<i></i>'.repeat(u.max-l)}</div>${l&&!mx?`<span class="now">${esc(u.d(l))}</span>`:''}<span>${mx?esc(u.d(l)):'다음: '+esc(u.d(l+1))}</span><button type="button" data-act="cup" data-k="${u.k}" ${mx?'disabled':''} class="${poor?'poor':''}">${mx?'최대':'◆ '+c.toLocaleString()}</button></div>`;}
 const _ru=renderUpg;renderUpg=function(){_ru.apply(this,arguments);if(typeof HGS==='undefined'||HGS.ut==='cr')return;const grid=$('hgBody')&&$('hgBody').querySelector('.hgGrid');if(!grid)return;
  const tot=CUPG.reduce((a,u)=>a+u.max,0),cur=CUPG.reduce((a,u)=>a+cxL(u.k),0);const used=new Set();let h=`<div class="cxSum"><div class="cy"><small>CRYSTAL</small>${typeof CRY_SVG==='function'?CRY_SVG(18):'◆'} <span class="cryN">${(save.crystals||0).toLocaleString()}</span></div><div class="pg"><span><em style="font-style:normal">UPGRADE</em><em style="font-style:normal">${cur} / ${tot}</em></span><i><b style="width:${cur/tot*100}%"></b></i></div><button type="button" data-cxshop="1">+ 충전</button></div>`;
  for(const C of CUP_CAT){const us=C.ks.map(k=>CUPG.find(u=>u.k===k)).filter(Boolean);us.forEach(u=>used.add(u.k));const a=us.reduce((s,u)=>s+cxL(u.k),0),b=us.reduce((s,u)=>s+u.max,0);
   h+=`<div class="cxCat" style="--cc:${C.col}"><b>${C.n}</b><span>${C.e}</span><em>${a} / ${b}</em></div>`+us.map(u=>tile(u,C.col)).join('');}
  const rest=CUPG.filter(u=>!used.has(u.k));if(rest.length)h+=rest.map(u=>tile(u,'#b48cff')).join('');
  grid.classList.add('cx');grid.innerHTML=h;};
 $('hangar').addEventListener('click',e=>{const t=e.target.closest('[data-cxshop]');if(!t)return;e.stopPropagation();SFX.click&&SFX.click();if(typeof openShop==='function')openShop();});
})();
