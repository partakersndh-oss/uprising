/* 오버드라이브 아마다 — 시각 언어 정리 + 첫 등장 안내
   · 적 탄환 = 붉은/자홍/보라 "위험" 디자인(가시 테두리 + 붉은 고리) — 초록·청록·금색 계열 제거
   · 먹는 아이템 = 흰 윤곽 크리스탈 + 색 후광 + 위쪽 이름표 + 빛기둥 (크레딧은 금화)
   · 통과 링 = 초록 고리 + 안쪽을 가리키는 화살표 8개 + "통과" 이름표
   · 처음 등장할 때 화면에 안내 말풍선 (각 2회까지) */
'use strict';
/* ---------- 적 탄환: 위험 디자인 ---------- */
function dangerTex(hex,spike){const c=mkCanvas(64,64),g=c.getContext('2d');const R=rgba;
 const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.18,'#fff');r.addColorStop(.3,R(hex,1));r.addColorStop(.5,R(hex,.55));r.addColorStop(1,R(hex,0));g.fillStyle=r;g.fillRect(0,0,64,64);
 g.strokeStyle=R(0xff2030,.95);g.lineWidth=3;g.beginPath();g.arc(32,32,14,0,TAU);g.stroke();
 if(spike){g.fillStyle=R(hex,.9);for(let k=0;k<spike;k++){const a=k/spike*TAU;g.beginPath();g.moveTo(32+Math.cos(a)*24,32+Math.sin(a)*24);g.lineTo(32+Math.cos(a+.22)*15,32+Math.sin(a+.22)*15);g.lineTo(32+Math.cos(a-.22)*15,32+Math.sin(a-.22)*15);g.fill();}}return c;}
{const spec={e:[0xff2f74,6],b:[0xff5a20,8],v:[0xc040ff,4],f:[0xff3020,10]};for(const k in spec){const cv=dangerTex(...spec[k]);const t=new THREE.CanvasTexture(cv);ebTex[k].dispose();ebTex[k]=t;ebMat[k].map=t;ebMat[k].needsUpdate=true;if(typeof EBP!=='undefined'&&EBP[k]){EBP[k].p.material.map=t;EBP[k].p.material.needsUpdate=true;}}}

/* ---------- 먹는 아이템: 크리스탈 + 이름표 ---------- */
const PICK_ICON={P:['▲','화력'],F:['✈','호위기'],S:['⛨','실드'],B:['✹','폭탄'],C:['＄','크레딧']};
const labelTex={};function pickLabel(t){if(labelTex[t])return labelTex[t];const c=mkCanvas(160,64),g=c.getContext('2d'),col=PICK[t].c;
 g.fillStyle='rgba(6,14,24,.78)';g.strokeStyle=rgba(col,1);g.lineWidth=3;const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};rr(4,6,152,52,24);g.fill();g.stroke();
 g.fillStyle=rgba(col,1);g.font='900 30px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(PICK_ICON[t][0],34,33);g.fillStyle='#fff';g.font='800 24px "Noto Sans KR",system-ui,sans-serif';g.fillText(PICK_ICON[t][1],96,34);
 const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;return labelTex[t]=new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,depthTest:false,fog:false});}
const PK_EDGE=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.95,fog:false});const PK_EDGE_G=new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1,0));
const PK_HALO_G=new THREE.TorusGeometry(1,.06,6,40);const PK_BEAM_G=new THREE.CylinderGeometry(.05,.05,1,6,1,true);
dropPickup=function(x,y,z,type){const g=new THREE.Group(),col=PICK[type].c;const core=new THREE.Group();g.add(core);
 if(type==='C'){core.add(mesh(cylG(.42,.42,.12,18),pickMats.C,0,0,0,PI/2,0,0));core.add(mesh(GEO.tor,basicAdd(0xffffff,.9),0,0,0,0,0,0,[.44,.44,.44]));}
 else{core.add(mesh(GEO.oct,pickMats[type],0,0,0,0,0,0,[.55,.85,.55]));const e=new THREE.LineSegments(PK_EDGE_G,PK_EDGE);e.scale.set(.6,.92,.6);core.add(e);}
 const halo=new THREE.Mesh(PK_HALO_G,basicAdd(col,.85));halo.scale.setScalar(type==='C'?.75:1.05);g.add(halo);g.add(glow(col,type==='C'?1.6:3));
 if(type!=='C'){const bm=new THREE.Mesh(PK_BEAM_G,basicAdd(col,.35));bm.scale.set(1,3.2,1);bm.position.y=1.9;g.add(bm);}
 const lb=new THREE.Sprite(pickLabel(type));lb.scale.set(type==='C'?1.6:2.2,(type==='C'?1.6:2.2)*.4,1);lb.position.y=type==='C'?.9:1.35;lb.renderOrder=5;g.add(lb);
 g.userData={halo,lb,t:rnd(0,6)};g.position.set(x,y,z);scene.add(g);pickups.push({g,type});noteSeen('item',g);};
function updPickVis(d){for(const k of pickups){const u=k.g.userData;if(!u||!u.halo)continue;u.t+=d;u.halo.rotation.z+=d*2.4;u.halo.scale.setScalar((k.type==='C'?.75:1.05)*(1+Math.sin(u.t*6)*.12));u.lb.position.y=(k.type==='C'?.9:1.35)+Math.sin(u.t*3)*.08;}}

/* ---------- 통과 링: 초록 + 안쪽 화살표 ---------- */
const RING_C=0x1fd860;const passLabel=(()=>{const c=mkCanvas(256,72),g=c.getContext('2d');g.fillStyle='rgba(4,24,12,.75)';g.strokeStyle='#5aff8a';g.lineWidth=4;g.beginPath();g.roundRect?g.roundRect(4,6,248,60,30):g.rect(4,6,248,60);g.fill();g.stroke();
 g.fillStyle='#fff';g.font='900 30px "Noto Sans KR",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('⟶ 통과 +500',128,38);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false});})();
const CHEV_G=(()=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(.55,.45);s.lineTo(.55,.2);s.lineTo(.2,0);s.lineTo(.55,-.2);s.lineTo(.55,-.45);s.closePath();return new THREE.ShapeGeometry(s);})();
for(const r of boostRings){const g=r.g;g.children.slice().forEach(c=>g.remove(c));
 g.add(mesh(GEO.tor,basicAdd(RING_C,.75),0,0,0,0,0,0,[3.3,3.3,3.3]));g.add(mesh(GEO.tor,basicAdd(0x0a8a3a,.6),0,0,0,0,0,0,[3.6,3.6,3.6]));
 const disc=mesh(new THREE.CircleGeometry(3.1,40),basicAdd(RING_C,.1));g.add(disc);
 const ch=new THREE.Group();for(let k=0;k<8;k++){const a=k/8*TAU,m=new THREE.Mesh(CHEV_G,new THREE.MeshBasicMaterial({color:RING_C,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.position.set(Math.cos(a)*4.3,Math.sin(a)*4.3,0);m.rotation.z=a+PI;m.scale.setScalar(1.1);ch.add(m);}g.add(ch);
 const lb=new THREE.Sprite(passLabel);lb.scale.set(4.4,1.24,1);lb.position.y=4.9;g.add(lb);g.userData={ch,t:0};}
function updRingVis(d){for(const r of boostRings){if(!r.on)continue;const u=r.g.userData;u.t+=d;u.ch.children.forEach((m,k)=>{const a=k/8*TAU,rr=4.3-((u.t*2.2)%1)*.7;m.position.set(Math.cos(a)*rr,Math.sin(a)*rr,0);});if(!r.seen&&r.g.position.z>-150){r.seen=true;noteSeen('ring',r.g);}}}
/* 가속 링 외에도 쓰일 수 있도록 링 판정 안내만 공통 */

/* ---------- 첫 등장 안내 말풍선 ---------- */
{const st=document.createElement('style');st.textContent=`.callout{position:fixed;z-index:8;pointer-events:none;transform:translate(-50%,-100%);opacity:0;transition:opacity .25s}
.callout.on{opacity:1}.callout .bx{padding:8px 12px;border-radius:10px;background:rgba(6,12,22,.88);border:2px solid currentColor;font:700 13px/1.4 "Noto Sans KR",system-ui,sans-serif;color:#fff;white-space:nowrap;box-shadow:0 0 16px currentColor}
.callout .bx b{color:currentColor}.callout .ar{width:0;height:0;margin:0 auto;border:9px solid transparent;border-top-color:currentColor}`;document.head.appendChild(st);}
const callouts=[];
function callout(obj,html,color,dur=4.2,dy=2.6){const el=document.createElement('div');el.className='callout';el.style.color=color;el.innerHTML=`<div class="bx">${html}</div><div class="ar"></div>`;document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));callouts.push({el,obj,t:dur,dy});}
function updCallouts(rd){for(let i=callouts.length-1;i>=0;i--){const c=callouts[i];c.t-=rd;const o=c.obj;let p=null;if(o&&o.isObject3D){if(o.parent)p=o.getWorldPosition(_v);}else if(o)p=_v.copy(o);
  if(p){_v2.set(p.x,p.y+c.dy,p.z).project(cam);if(_v2.z<1){c.el.style.left=((_v2.x*.5+.5)*innerWidth)+'px';c.el.style.top=((-_v2.y*.5+.5)*innerHeight)+'px';}}
  if(c.t<=0||state!=='play'||(o&&o.isObject3D&&!o.parent)){c.el.classList.remove('on');const el=c.el;setTimeout(()=>el.remove(),300);callouts.splice(i,1);}}}
save.hints=save.hints||{};
const HINT={ring:['<b>초록 링</b>을 통과하면 <b>점수 +500 · 실드 +5</b> 보너스!',0x5aff8a],item:['<b>크리스탈 아이템</b>을 먹으면 화력·호위기·실드·폭탄이 늘어납니다',0x46e6ff],bullet:['<b>붉은 가시 탄환</b>은 적의 공격 — 피하세요! (맞으면 실드 감소)',0xff4a6a]};
function noteSeen(kind,obj){if(!run||state!=='play')return;const n=save.hints[kind]||0;if(n>=2||noteSeen.cool>0)return;save.hints[kind]=n+1;persist&&persist();noteSeen.cool=1.5;const[h,c]=HINT[kind];
 const show=()=>{if(!obj||(obj.isObject3D&&!obj.parent)){toast(h.replace(/<[^>]+>/g,''),false);return;}callout(obj,h,'#'+c.toString(16).padStart(6,'0'),4.5,kind==='ring'?6:2.4);};
 if(kind==='item'){const t0=performance.now();const w=()=>{if(!obj.parent)return;if(obj.position.z>-70||performance.now()-t0>4000)show();else setTimeout(w,120);};w();}else show();}
noteSeen.cool=0;
function checkBulletHint(){if((save.hints.bullet||0)>=2||!run||state!=='play')return;for(const b of ebs){if(b.on&&b.s.position.z>-25){noteSeen('bullet',b.s.position.clone());return;}}}

/* ---------- 갱신 ---------- */
const _extUpdateH10=extUpdate;extUpdate=function(d,spd,play){_extUpdateH10(d,spd,play);const rd=Math.min(.1,d/Math.max(.05,timeScale));noteSeen.cool-=rd;updPickVis(d);updRingVis(d);updCallouts(rd);if(play&&Math.random()<.2)checkBulletHint();};
const _clearWorldH10=clearWorld;clearWorld=function(){_clearWorldH10();callouts.forEach(c=>c.el.remove());callouts.length=0;};
/* 범례: 조작법 카드에 아이콘 구분 추가 */
const _helpHTMLH10=helpHTML;helpHTML=function(mode){const h=_helpHTMLH10(mode);if(mode==='mini')return h;return h.replace('<div class="tip">','<div class="tip" style="color:#cfe8f5;margin-top:10px"><span style="color:#5aff8a">● 초록 링 = 통과</span> · <span style="color:#46e6ff">◆ 크리스탈 = 먹기</span> · <span style="color:#ff4a6a">✹ 붉은 가시탄 = 피하기</span></div><div class="tip">');};
