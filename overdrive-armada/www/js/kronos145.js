/* v29.6 — 시간 포식자 크로노스: 이름에 어울리는 「시간 정지」
   · 금색 시간 정지탄에 맞으면 주인공 기체의 시간이 멈춤(이동·사격 불가) — 화면이 바래고 기체 둘레에 시계판이 돌며 째깍 소리
   · 새 공격 「시간 포식」: 금색 시계 원이 조준한 자리에 펼쳐짐 → 원이 닫힐 때 안에 있으면 시간이 멈추고, 그 자리로 탄이 쏟아짐
   · 정지가 풀리면 잠깐(1.8초) 다시 멈추지 않음 */
'use strict';
const TSX={on:false,t:0,dur:0,cool:0,x:0,y:0,g:null,ov:null,ticks:0,n:0,said:0};
(function(){const st=document.createElement('style');st.textContent=`
#tsOv{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .18s;
 backdrop-filter:grayscale(.92) sepia(.35) brightness(.92);-webkit-backdrop-filter:grayscale(.92) sepia(.35) brightness(.92);
 background:radial-gradient(ellipse at center,rgba(0,0,0,0) 38%,rgba(60,40,0,.38) 100%)}
#tsOv.on{opacity:1}
#tsOv .tc{position:absolute;left:50%;top:22%;transform:translateX(-50%);font:600 15px/1.2 system-ui,sans-serif;letter-spacing:.32em;color:#ffe3a0;text-shadow:0 0 12px rgba(255,200,90,.6)}
#tsOv .tb{position:absolute;left:50%;top:calc(22% + 26px);transform:translateX(-50%);width:180px;height:3px;background:rgba(255,220,140,.18);border-radius:2px;overflow:hidden}
#tsOv .tb i{display:block;height:100%;width:100%;background:#ffd36a;transform-origin:left}`;document.head.appendChild(st);
 const d=document.createElement('div');d.id='tsOv';d.innerHTML='<div class="tc"></div><div class="tb"><i></i></div>';document.body.appendChild(d);TSX.ov=d;})();
const tsKo=()=>{try{return cmKo();}catch(e){return true;}};

function tsDial(){const g=new THREE.Group(),gold=0xffd36a;
 const add=(geo,c,o)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));g.add(m);return m;};
 add(new THREE.RingGeometry(2.05,2.2,64),gold,.85);add(new THREE.RingGeometry(1.55,1.6,64),gold,.35);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2,big=i%3===0;const t=add(new THREE.PlaneGeometry(big?.12:.07,big?.42:.24),gold,.9);t.position.set(Math.sin(a)*1.8,Math.cos(a)*1.8,0);t.rotation.z=-a;}
 const hand=new THREE.Group();const h=add(new THREE.PlaneGeometry(.09,1.5),0xfff2c8,.95);g.remove(h);h.position.y=.72;hand.add(h);g.add(hand);
 const hand2=new THREE.Group();const h2=add(new THREE.PlaneGeometry(.13,1),gold,.9);g.remove(h2);h2.position.y=.47;hand2.add(h2);g.add(hand2);
 g.userData={hand,hand2};return g;}

function tsFreeze(dur,src){if(!P.alive||state!=='play'||TSX.on||TSX.cool>0)return false;try{if(typeof FSQ!=='undefined'&&FSQ.on)return false;}catch(e){}
 TSX.on=true;TSX.t=0;TSX.dur=dur;TSX.x=P.x;TSX.y=P.y;TSX.ticks=0;TSX.n++;
 if(!TSX.g){TSX.g=tsDial();scene.add(TSX.g);}TSX.g.visible=true;TSX.g.position.set(P.x,P.y,.4);TSX.g.scale.setScalar(.2);
 TSX.ov.querySelector('.tc').textContent=tsKo()?'시 간 정 지':'TIME STOPPED';TSX.ov.classList.add('on');try{const c=$('c');TSX.cf=c.style.filter;c.style.transition='filter .18s';c.style.filter='grayscale(.88) sepia(.38) brightness(.95)';}catch(e){}
 try{ring(P.x,P.y,0,1.2,0xffd36a,.45);shake(.35);}catch(e){}
 try{vo('sine',520,70,.7,.09,{must:1});vo('triangle',1760,1760,.05,.05,{must:1});}catch(e){}
 const lines=[['하나. 네 1초는 이제 내 것이다.',"One. Your second is mine now."],['멈춘 것은 셀 수 있다. 가만히 있어라, 세는 동안.',"What stops can be counted. Hold still while I count."],['네 시간은 너무 빨리 흐른다. 조금 덜어 주마.',"Your time runs too fast. I will take a little."]];
 try{if(boss&&boss.def&&boss.def.key==='kronos'){const l=lines[TSX.n%lines.length];cmSay('ts_k'+TSX.n,'counter',l,{pri:4,dur:2.6,ex:'base',cd:6});}}catch(e){}
 if(!TSX.said){TSX.said=1;setTimeout(()=>{try{cmSay('ts_aria','aria',['조종사님, 기체의 시간이 멈췄습니다. 조종이 듣지 않아요— 풀릴 때까지만 버티세요.',"Pilot, your craft's time has stopped. Controls aren't responding— hold until it releases."],{pri:4,dur:3,ex:'alert',cd:60});}catch(e){}},500);}
 return true;}

function tsRelease(){TSX.on=false;TSX.cool=1.8;TSX.ov.classList.remove('on');try{$('c').style.filter=TSX.cf||'';}catch(e){}if(TSX.g)TSX.g.visible=false;
 try{ring(P.x,P.y,0,.6,0xfff2c8,.4);vo('triangle',380,1500,.28,.06,{must:1});}catch(e){}}

function tsUpdate(d){if(TSX.cool>0)TSX.cool-=d;if(!TSX.on)return;
 if(!P.alive||state!=='play'){tsRelease();return;}
 TSX.t+=d;const k=TSX.t/TSX.dur;P.x=TSX.x;P.y=TSX.y;P.vx=0;P.vy=0;
 const g=TSX.g;g.position.set(P.x,P.y,.4);g.scale.setScalar(Math.min(1,.2+TSX.t*6));const u=g.userData;u.hand.rotation.z=-k*Math.PI*2;u.hand2.rotation.z=-k*Math.PI/3;
 const bar=TSX.ov.querySelector('.tb i');bar.style.transform='scaleX('+Math.max(0,1-k)+')';
 const tk=Math.floor(TSX.t/.25);if(tk>TSX.ticks){TSX.ticks=tk;try{vo('square',2600,2600,.025,.035,{must:1});}catch(e){}}
 if(TSX.t>=TSX.dur)tsRelease();}

/* 이동·사격 막기 (extUpdate는 매 프레임 이동 뒤에 불림) */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{if(play)tsUpdate(d);else if(TSX.on&&state!=='play')tsRelease();}catch(e){}};}
{const _pf=playerFire;playerFire=function(d){if(TSX.on)return;return _pf.apply(this,arguments);};}

/* 금색 시간 정지탄(크로노스)에 맞으면 정지 */
{const _h=hurt;hurt=function(dmg){let frz=false;try{if(P.inv<=0&&P.alive&&state==='play'){for(const b of ebs){if(b.on&&b.k49&&b.k49.frz){const p=b.s.position;if((p.x-P.x)**2+(p.y-P.y)**2+p.z*p.z<.6){frz=true;break;}}}}}catch(e){}
 const s0=P.shield;const r=_h.apply(this,arguments);if(frz&&P.alive&&P.shield<s0)tsFreeze(boss&&boss.core&&boss.core.hp<boss.core.max*.5?1.25:1.05,'shot');return r;};}

/* 새 공격: 시간 포식 */
PAT.timeEat=function(b,d,ph){b.ct+=d;if(b.n===0){b.n=1;b.ct=0;const x=clamp(P.x,-10,10),y=clamp(P.y,-6,7),R=3.4,T=1.25/Math.max(.8,rDk());b.te={x,y};
  try{toast(tsKo()?'시간 포식 — 금색 시계 원 밖으로!':'TIME EATER — get out of the golden clock!',true);}catch(e){}
  if(!TSX.tip){TSX.tip=1;try{cmSay('ts_sera','sera',['금색 원이 닫히는 순간 안에 있으면 시간이 멈춰요! 그 자리로 탄이 몰려와요— 빠져나가요!',"If you're inside the golden ring when it closes, your time stops! Shots will pour into that spot— get out!"],{pri:4,dur:3.2,ex:'alert',cd:60});}catch(e){}}
  teleCircle(x,y,R,T,t=>{const tx=t&&t.x!=null?t.x:x,ty=t&&t.y!=null?t.y:y;
   try{ring(tx,ty,0,R/4,0xffd36a,.55);vo('sine',300,90,.5,.07);}catch(e){}
   if(Math.hypot(P.x-tx,P.y-ty)<R)tsFreeze(ph?1.45:1.25,'eat');
   const w=b.core&&b.core.wp;if(!w)return;const n=ph?14:10;
   for(let i=0;i<n;i++){const a=i/n*Math.PI*2,ox=tx+Math.cos(a)*1.3,oy=ty+Math.sin(a)*1.1;const dx=ox-w.x,dy=oy-w.y,dz=-w.z,L=Math.hypot(dx,dy,dz),sp=L/(.85+i%3*.12);
    setTimeout(()=>{try{if(boss===b&&state==='play')fireEB(w.x,w.y,w.z,dx/L*sp,dy/L*sp,dz/L*sp,'f');}catch(e){}},i*35);}
  },null,0xffd36a);}
 return b.ct>2.6;};
try{WNAME.timeEat='시간 포식';}catch(e){}
for(const L of[PL_K1,PL_K2])if(!L.includes('timeEat'))L.splice(2,0,'timeEat');
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);try{if(boss&&boss.def&&boss.def.key==='kronos'){const L=PATLIST.kronos;if(Array.isArray(L)&&!L.includes('timeEat'))L.splice(Math.min(2,L.length),0,'timeEat');}}catch(e){}if(TSX.on)tsRelease();return r;};}
window.__armada&&(window.__armada.tsx=TSX);
