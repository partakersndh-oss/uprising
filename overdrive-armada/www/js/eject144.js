/* v29.2 — 기체가 파괴되면 탈출 포드로 탈출
   · 격추 순간: 폭발 속에서 탈출 포드가 위·뒤로 사출(추진 불꽃 꼬리, 깜빡이는 구조 비콘), 배너 「탈출 포드 사출」
   · 아리아: 탈출 장치 작동, 생체 신호 정상 / 루나: 회수선 출발
   · 부활 화면: "기체 파괴 · 탈출 포드 사출 — 조종사는 무사합니다", 부활 = 포드를 예비 기체에 연결(비상 재건)
   · 포기·정산: 결과 화면에 "기체 손실 — 탈출 포드로 귀환" */
'use strict';
const EJ={pod:null};
function ejKo(){try{return cmKo();}catch(e){return true;}}
function ejMakePod(){const g=new THREE.Group();
 const body=new THREE.Mesh(GEO.sph,new THREE.MeshStandardMaterial({color:0xdfe6ee,metalness:.6,roughness:.35,emissive:0x203040,emissiveIntensity:.4}));body.scale.set(.55,.5,.85);g.add(body);
 const win=new THREE.Mesh(GEO.sph,glowM(0x8fe3ff,2.4));win.scale.set(.32,.2,.3);win.position.set(0,.28,.32);g.add(win);
 const ring=new THREE.Mesh(GEO.torT,new THREE.MeshStandardMaterial({color:0xff8a30,metalness:.4,roughness:.5,emissive:0x552200,emissiveIntensity:.6}));ring.scale.setScalar(.58);ring.rotation.x=Math.PI/2;g.add(ring);
 const fl=glow(0xffa040,2.6,.95,true);fl.position.z=-.9;g.add(fl);
 const bc=glow(0xff3030,1.4,1,true);bc.position.y=.55;g.add(bc);
 g.userData={fl,bc};g.scale.setScalar(1.6);return g;}
function ejStart(){try{if(EJ.pod){scene.remove(EJ.pod.g);EJ.pod=null;}
  const g=ejMakePod();g.position.set(P.x,P.y+.3,0);scene.add(g);EJ.pod={g,v:V3(P.x>0?-3:3,9,4),t:0,rt:performance.now()};EJ.t0=performance.now();
  ring(P.x,P.y,0,2.4,0xffa040,.6);flare(P.x,P.y+.4,0,14,0xffc080,.5);try{SFX.dash&&SFX.dash();}catch(e){}
  banner(ejKo()?'탈출 포드 사출':'ESCAPE POD AWAY',ejKo()?'기체 손실 · 조종사 생존':'Ship lost · Pilot alive','#ffb040');
  cmSay('ej_aria','aria',['기체 손실! 탈출 장치 작동했습니다. 조종사님, 포드 사출 확인 — 생체 신호 정상입니다.','Ship lost! Ejection fired. Pilot, pod launch confirmed. Vital signs normal.'],{pri:10,dur:3.4,ex:'alert',crit:true,cd:0});
  setTimeout(()=>{try{cmSay('ej_luna','luna',['포드 회수선 바로 보낼게요! 기체는… 다시 만들면 돼요. 조종사님만 돌아오면 돼요.','Recovery boat launching now! The ship... we can rebuild. You just come back.'],{pri:9,dur:3.6,ex:'worry',crit:true,cd:0});}catch(e){}},1300);
 }catch(e){console.warn('ej',e);}}
function ejEnd(){if(EJ.pod){scene.remove(EJ.pod.g);EJ.pod=null;}}
{const _pd=playerDie;playerDie=function(){const was=P.alive;const r=_pd.apply(this,arguments);if(was&&!P.alive)ejStart();return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{const p=EJ.pod;if(!p)return;const now=performance.now();d=Math.min(.05,(now-p.rt)/1000);p.rt=now;p.t+=d;const g=p.g;
  p.v.y-=d*4;p.v.multiplyScalar(Math.max(0,1-d*.6));g.position.addScaledVector(p.v,d);g.rotation.z+=d*2.4*(p.v.x>0?1:-1);g.rotation.x=-.5;
  g.userData.bc.material.opacity=(Math.sin(p.t*14)>0)?1:.15;g.userData.fl.material.opacity=Math.max(0,.95-p.t*.35);
  if(Math.random()<d*40)sparks.spawn(g.position.x,g.position.y,g.position.z-.6,rnd(-.6,.6),rnd(-1.5,0),rnd(-2,-.5),1.7,1,.4,rnd(.3,.6),.4,1.2);
  if(p.t>6)ejEnd();}catch(e){}};}
{const _rv=revive;revive=function(){ejEnd();const r=_rv.apply(this,arguments);try{cmSay('ej_back','luna',['포드 회수 완료! 예비 기체에 바로 연결했어요. 이번엔 꼭 같이 돌아와요.','Pod recovered! Hooked you straight into the spare airframe. Come home with it this time.'],{pri:8,dur:3.6,ex:'joy',cd:0});}catch(e){}return r;};}
{const _er=endRun;endRun=function(){ejEnd();const died=run&&P&&!P.alive;const r=_er.apply(this,arguments);try{let el=$('ejNote');const host=document.querySelector('#over .panel .big');
  if(!el&&host){el=document.createElement('div');el.id='ejNote';el.style.cssText='margin:-4px 0 10px;font:600 13px "Noto Sans KR",sans-serif;letter-spacing:.06em;color:#ffb36a';host.insertAdjacentElement('afterend',el);}
  if(el){el.hidden=!died;el.textContent=ejKo()?'기체 손실 — 탈출 포드로 귀환했어요':'Ship lost — you made it home in the escape pod';}}catch(e){}return r;};}
{const _cw=clearWorld;clearWorld=function(){ejEnd();return _cw.apply(this,arguments);};}
/* 부활 화면 문구 */
(function(){try{const pn=document.querySelector('#revive .panel');if(!pn)return;const big=pn.querySelector('.big'),lbl=pn.querySelector('.lbl');
 const set=()=>{const ko=ejKo();if(big){big.textContent=ko?'기체 파괴':'SHIP DESTROYED';let sb=$('ejSub');if(!sb){sb=document.createElement('div');sb.id='ejSub';sb.style.cssText='margin:-6px 0 10px;font:700 15px "Noto Sans KR",sans-serif;letter-spacing:.12em;color:#ffb040;text-shadow:0 0 10px rgba(255,160,60,.5)';big.insertAdjacentElement('afterend',sb);}sb.textContent=ko?'탈출 포드 사출 · 조종사 생존':'ESCAPE POD AWAY · PILOT ALIVE';}
  if(lbl)lbl.textContent=ko?'조종사는 무사해요. 포드를 예비 기체에 연결하면 지금 편성 그대로 이어서 싸워요':'You are safe in the pod. Dock it to a spare airframe and keep fighting with your current loadout';
  const f=$('btnReviveFree');if(f)f.textContent=ko?'무료 재출격 (비상 재건)':'Free relaunch (emergency rebuild)';
  const a=$('btnReviveAd');if(a)a.textContent=(save&&save.adFree)?(ko?'즉시 재출격 (광고 제거)':'Relaunch now (ad-free)'):(ko?'광고 보고 재출격':'Watch ad to relaunch');
  const n=$('btnReviveNo');if(n)n.textContent=ko?'포드로 귀환하고 정산':'Return in pod and settle';};
 set();const _or=openRevive;openRevive=function(){const r=_or.apply(this,arguments);set();return r;};}catch(e){console.warn('ej ui',e);}})();

/* 포드가 날아가는 모습을 볼 수 있게 부활·결과 화면을 1.1초 늦춤 */
{const _or2=openRevive;openRevive=function(){const a=arguments,t=this;if(EJ.pod&&EJ.t0&&performance.now()-EJ.t0<2600){setTimeout(()=>{if(!P.alive&&state!=='over')_or2.apply(t,a);},1100);return;}return _or2.apply(this,arguments);};}
{const _er2=endRun;endRun=function(){const a=arguments,t=this;if(EJ.pod&&EJ.t0&&performance.now()-EJ.t0<2600&&state!=='over'){setTimeout(()=>{if(state!=='over')_er2.apply(t,a);},1100);return;}return _er2.apply(this,arguments);};}
