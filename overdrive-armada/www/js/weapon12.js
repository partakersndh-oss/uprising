/* 오버드라이브 아마다 — 보스 무기 연출 + 통과 구간 피드백
   · 보스 포탄·레이저가 실제 포대(포탑)에서 발사: 포구 섬광, 레이저 충전 구체, 포탑 반동
   · 공격 이름표: 패턴 시작 시 보스 위에 무기 이름 표시 (레이저 포대 격자 사격, CIWS 정밀 연사 …)
   · 위험 구역 표시 정리: 평평한 분홍 판 → 얇은 점멸 경계 + 옅은 사선 무늬
   · 안전 구역(초록)·통과 링 점멸, 카메라 근처에서는 링이 사라져 시야를 가리지 않음
   · 링 통과 콤보(보너스 증가), 레이저 근접 회피 콤보 */
'use strict';
/* ---------- 포구 선택 ---------- */
const MZ_FL=[];for(let i=0;i<16;i++){const s=glow(0xffd0a0,3,0,true);s.visible=false;scene.add(s);MZ_FL.push({s,t:0});}
function muzzleFlash(p,c=0xffc890,sz=3.2){const f=MZ_FL.find(x=>x.t<=0);if(!f)return;f.s.position.copy(p);f.s.material.color.setHex(c);f.s.scale.setScalar(sz);f.s.visible=true;f.t=.12;}
let mzI=0,mzLast=0;
function bossMuzzle(b){const g=gunsOf(b);if(!g.length)return null;const p=g[mzI++%g.length];if(p.obj.userData.ch)p.obj.userData.ch.material.opacity=1;p.kick=.12;return p.wp;}
/* 보스 본체 중심에서 나오는 탄을 포탑에서 나오도록 */
const _fireEBW=fireEB;fireEB=function(x,y,z,vx,vy,vz,kind='e',o={}){const b=boss;if(b&&b.st==='fight'&&b.core&&Math.abs(x-b.core.wp.x)<1.2&&Math.abs(y-b.core.wp.y)<1.2&&Math.abs(z-b.core.wp.z)<3){
  const now=clock;if(now-mzLast>.045||!b._mzp){b._mzp=bossMuzzle(b);mzLast=now;if(b._mzp)muzzleFlash(b._mzp,kind==='v'?0xd890ff:0xffc890);}
  const m=b._mzp;if(m){x=m.x;y=m.y;z=m.z+1;}}
 return _fireEBW(x,y,z,vx,vy,vz,kind,o);};
/* 레이저도 포탑에서 + 충전 구체 */
const CH_POOL=[];for(let i=0;i<10;i++){const s=glow(0xff4a8a,2,0,true);s.visible=false;scene.add(s);const r=mesh(GEO.tor,basicAdd(0xffffff,0));r.visible=false;scene.add(r);CH_POOL.push({s,r,b:null});}
const _beamLineW=beamLine;beamLine=function(src,cx,cy,ang,o={}){const b=boss;if(b&&b.core&&src===b.core.wp){const g=gunsOf(b);if(g.length){const p=g[mzI++%g.length];src=p.wp;}}
 const bm=_beamLineW(src,cx,cy,ang,o);const c=CH_POOL.find(x=>!x.b);if(c&&!bm.solar){c.b=bm;c.col=o.color||0xff2f74;c.s.material.color.setHex(c.col);c.r.material.color.setHex(c.col);c.s.visible=c.r.visible=true;}return bm;};
function updCharges(d){for(const c of CH_POOL){if(!c.b)continue;const b=c.b;if(!beams.includes(b)||b.g.visible===false){c.b=null;c.s.visible=c.r.visible=false;continue;}const p=b.src;
  if(b.st===0){const k=Math.min(1,b.t/b.tt);c.s.position.copy(p);c.s.scale.setScalar(1+k*4.5+Math.sin(clock*40)*.3);c.s.material.opacity=.4+.6*k;c.r.position.copy(p);c.r.scale.setScalar(3.5-k*2.8);c.r.material.opacity=.7*k;c.r.lookAt(cam.position);
   if(Math.random()<.5){rndDir(_v);sparks.spawn(p.x+_v.x*2.5,p.y+_v.y*2.5,p.z+_v.z*2.5,-_v.x*6,-_v.y*6,-_v.z*6,1.6,.6,1,.3,.35,0);}}
  else{c.s.position.copy(p);c.s.scale.setScalar(5.5+Math.sin(clock*60)*.6);c.s.material.opacity=.9;c.r.material.opacity=0;if(!c.fl){c.fl=1;muzzleFlash(p,0xffffff,7);shake(.15);}}}}
/* 포탑 반동 + 포구광 감쇠 */
function updTurretKick(d){const b=boss;if(!b)return;for(const p of b.parts){if(p.kick>0){p.kick-=d;const ch=p.obj.userData.ch;if(ch)ch.material.opacity=Math.max(0,ch.material.opacity-d*6);}}for(const f of MZ_FL){if(f.t<=0)continue;f.t-=d;f.s.material.opacity=Math.max(0,f.t/.12);if(f.t<=0)f.s.visible=false;}}

/* ---------- 공격 이름표 ---------- */
const WNAME={volley:'포탑 일제사격',flak:'대공 산탄',curtain:'포열 탄막',impact:'궤도 포격',zones:'융단 폭격',lattice:'레이저 포대 격자 사격',latticeH:'수평 레이저 포열',sweep:'주포 광역 레이저',spiral:'회전 포탑 연사',spokes:'방사 레이저 포대',nova:'충격파 방출',homing:'유도 미사일 발사',burst:'근접 방어 산탄',fan:'부채꼴 포격',broadside:'현측 일제사격',dash:'돌격 기동',minefield:'기뢰 살포',
 flower:'전 포대 방사 사격',spiral2:'쌍열 회전 포대',rain:'포열 탄막',petalStorm:'전 포대 회전 일제사격',curtainWave:'현측 포열 파상 포격',streamAim:'CIWS 정밀 연사',broadFan:'좌우 현측 일제사격',mineDelay:'지연 신관 포탄',crossRain:'교차 사격',
 segVolley:'분절 포탑 순차 사격',crossfire:'교차 레이저 포화',swarmDive:'분절체 돌격',segBurst:'분절 산탄',ringLattice:'고리 레이저 격자',armBeams:'양팔 주포 협공',pincer:'상하 협공 광선',splitDash:'분리 유닛 돌격',
 focus:'집속 태양광 포',prismLattice:'굴절 레이저 격자',solarWind:'태양풍 포격',megaBeam:'함수 축포',deckLattice:'갑판 레이저 격자',launch2:'함재기 사출',barrage:'함포 일제사격',launch:'함재기 사출',megacannon:'프로우 메가캐논',railgun:'레일 주포',lockon:'락온 미사일'};
function watchPattern(){const b=boss;if(!b||b.st!=='fight')return;if(b.cur&&b.cur!=='hold'&&b.cur!==b._lc){const n=WNAME[b.cur];if(n&&typeof callout==='function'){const o=b.core.obj;setTimeout(()=>{const tt=$('toast');if(tt&&tt.textContent.includes(n)&&!tt.hidden)return;if(boss&&o.parent)callout(o,`<b>⚠ ${n}</b>`,'#ff8aa0',1.8,6);},40);}}b._lc=b.cur;}

/* ---------- 위험/안전 구역 표시 정리 ---------- */
const HATCH=(()=>{const c=mkCanvas(64,64),g=c.getContext('2d');g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=6;for(let i=-64;i<128;i+=20){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.stroke();}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;})();
const isSafeCol=c=>{const r=(c>>16)&255,g=(c>>8)&255;return g>200&&r<120;};
const _teleZoneW=teleZone;teleZone=function(x,y,w,h,dur,onDone,color=0xff2050){const t=_teleZoneW(x,y,w,h,dur,onDone,color);t.safe=isSafeCol(color);
 if(!t.safe){t.fill.material.map=HATCH;HATCH.repeat.set(1,1);t.fill.material.needsUpdate=true;t.fill.scale.set(1,1,1);}else{const lb=new THREE.Sprite(SAFE_LB);lb.scale.set(2.6,.75,1);lb.position.set(0,h/2+.6,.1);t.m.add(lb);t.lb=lb;}return t;};
const SAFE_LB=(()=>{const c=mkCanvas(200,58),g=c.getContext('2d');g.fillStyle='rgba(0,40,24,.8)';g.strokeStyle='#40ffb0';g.lineWidth=4;g.beginPath();g.rect(3,3,194,52);g.fill();g.stroke();g.fillStyle='#fff';g.font='800 28px "Noto Sans KR",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('▼ 안전 구역',100,31);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false});})();
const _updateTelesW=updateTeles;updateTeles=function(d){_updateTelesW(d);const bl=Math.sin(clock*TAU*3)>0?1:0;HATCH.offset.x-=d*.6;
 for(const t of teles){if(t.type!=='zone')continue;const edge=t.m.children[2];if(t.safe){t.fill.material.opacity=.05+.16*bl;t.inner.material.opacity=.08;if(edge)edge.material.opacity=.35+.65*bl;if(t.lb)t.lb.material.opacity=.5+.5*bl;}
  else{t.fill.material.opacity=Math.min(t.fill.material.opacity,.07)*.9;t.inner.material.opacity=.06;if(edge)edge.material.opacity=.4+.5*Math.abs(Math.sin(clock*12));}}};
/* 레이저 위험 띠: 넓은 분홍 판을 옅게 */
const _updateBeamsW2=updateBeams;updateBeams=function(d){const before=beams.slice();_updateBeamsW2(d);
 for(const b of beams){b.strip.material.opacity*=.3;if(b.st===0){const bl=.4+.6*Math.abs(Math.sin(clock*14));b.edge1.material.opacity*=bl;b.edge2.material.opacity*=bl;}
  if(b.st===1&&P.alive){const sn=Math.sin(b.ang),cs=Math.cos(b.ang);const dx=P.x-b.cx,dy=P.y-b.cy,dd=Math.abs(-sn*dx+cs*dy);if(dd<b.w+2.2)b.near=true;if(b.hit0===undefined)b.hit0=P.lastHit||0;}}
 for(const b of before){if(beams.includes(b)||!b.near)continue;if(b.near&&(P.lastHit||0)===b.hit0&&P.alive)dodgeOK(b);}};

/* ---------- 콤보 표시 ---------- */
{const st=document.createElement('style');st.textContent=`#cmbBox{position:fixed;right:22px;top:38%;z-index:6;pointer-events:none;text-align:right;opacity:0;transition:opacity .3s}#cmbBox.on{opacity:1}
#cmbBox b{display:block;font:900 40px/1 "Chakra Petch",system-ui,sans-serif;color:#5aff8a;text-shadow:0 0 14px #20d060}#cmbBox small{display:block;font:700 12px/1.3 system-ui,sans-serif;letter-spacing:3px;color:#c8ffd8}
#cmbBox.pop b{animation:cmbp .35s ease-out}@keyframes cmbp{0%{transform:scale(1.6)}100%{transform:scale(1)}}`;document.head.appendChild(st);const e=document.createElement('div');e.id='cmbBox';e.innerHTML='<b></b><small></small>';document.body.appendChild(e);}
let cmbT=0;function showCombo(n,label,col='#5aff8a'){const e=$('cmbBox');e.querySelector('b').textContent='×'+n;e.querySelector('b').style.color=col;e.querySelector('small').textContent=label;e.classList.add('on');e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');cmbT=2.6;}
function dodgeOK(b){run.dodgeC=(run.dodgeC||0)+1;const n=run.dodgeC,bonus=150*n;addScore(bonus);pop(P.x,P.y+1.4,0,`근접 회피 +${bonus}`,'#9af0ff');showCombo(n,'회피 콤보 · 다음 +'+(150*(n+1)),'#7fe8ff');SFX.pick&&SFX.pick('S');ring(P.x,P.y,0,1.4,0x7fe8ff,.5);}
const _hurtW=hurt;hurt=function(dmg){const before=P.shield;_hurtW(dmg);if(P.shield<before&&run){if((run.dodgeC||0)>=3)pop(P.x,P.y+1.6,0,'회피 콤보 끊김','#ff8aa0');run.dodgeC=0;}};

/* ---------- 통과 링: 점멸 · 근접 페이드 · 콤보 ---------- */
updBoostRings=function(d,spd){for(const r of boostRings){if(!r.on)continue;r.g.position.z+=spd*d;r.g.rotation.z+=d*1.2;const p=r.g.position;
  const bl=.55+.45*Math.sin(clock*TAU*2.5),fade=clamp(-p.z/14,0,1);r.g.traverse(o=>{if(o.material&&o.material.opacity!==undefined&&!o.isSprite){o.material._b=o.material._b??o.material.opacity;o.material.opacity=o.material._b*bl*fade;}});
  if(!r.hit&&p.z>-1&&p.z<1.5){if(Math.hypot(P.x-p.x,P.y-p.y)<3.1){r.hit=true;run.ringC=(run.ringC||0)+1;const n=run.ringC,bonus=500*n;addScore(bonus);P.shield=Math.min(P.maxShield,P.shield+5*n);
    pop(p.x,p.y+1.2,0,`링 통과 +${bonus}`,'#5aff8a',true);showCombo(n,`링 콤보 · 다음 +${500*(n+1)}`);if(typeof absorbFX==='function')absorbFX(0x40ff80,1+n*.15);if(typeof bigText==='function'&&n>=2)bigText('링 콤보 ×'+n,'+'+bonus+' 점 · 실드 +'+5*n,0x40ff80);
    if(AU.ctx){const t0=AU.ctx.currentTime,f=520*Math.pow(1.12,Math.min(n,10));vo('triangle',f,f,.2,.09,{at:t0,must:true});vo('triangle',f*1.5,f*1.5,.25,.08,{at:t0+.07,must:true});vo('sine',f*2,f*2,.3,.04,{at:t0+.07});}}}
  if(p.z>2&&!r.hit&&!r.miss){r.miss=true;if((run.ringC||0)>=2)pop(P.x,P.y+1.4,0,'링 콤보 끊김','#ff8aa0');run.ringC=0;}
  if(p.z>20){r.on=false;r.hit=false;r.miss=false;r.seen=false;r.g.visible=false;r.g.traverse(o=>{if(o.material&&o.material._b!==undefined)o.material.opacity=o.material._b;});}}};

/* ---------- 갱신 ---------- */
const _extUpdateW12=extUpdate;extUpdate=function(d,spd,play){_extUpdateW12(d,spd,play);updCharges(d);updTurretKick(d);if(play)watchPattern();if(cmbT>0){cmbT-=Math.min(.1,d/Math.max(.05,timeScale));if(cmbT<=0)$('cmbBox').classList.remove('on');}};
const _clearWorldW12=clearWorld;clearWorld=function(){_clearWorldW12();CH_POOL.forEach(c=>{c.b=null;c.s.visible=c.r.visible=false;});$('cmbBox').classList.remove('on');};
