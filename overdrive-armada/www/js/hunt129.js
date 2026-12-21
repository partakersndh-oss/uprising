/* v27.1 — 호위 임무 강화: 함선 사냥꾼
   · 임무 7초쯤, 그리고 20초쯤(남은 시간이 넉넉할 때) 붉은 「사냥꾼」 기체가 나타남
   · 함선 위쪽 앞으로 파고들어 → 기체를 크게 기울이며 기수를 함선에 겨누는 공격 자세(엔진·포구가 달아오르고 붉은 조준선이 함선에 꽂힘)
     → 3연사를 끈질기게 반복. 격추될 때까지 함선 곁을 맴돌며 계속 공격 (함선 이탈·임무 종료 때만 물러남)
   · 화면 표식: 회전하는 붉은 조준 괄호 + 「제거 대상」 + 사냥꾼→함선 위협선
   · 민간 조종사(다니엘/엘레나)가 통신으로 위험을 호소 — 시간이 갈수록 다급해짐(같은 말 반복 없음), 격추하면 감사 통신 */
'use strict';
const HU={on:null,n:0,said:0,line:null,el:null};
(function(){const st=document.createElement('style');st.textContent=`
#esHunt{position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:16;display:none}
#esHunt .rt{position:absolute;left:-30px;top:-30px;width:60px;height:60px;animation:huR 2.4s linear infinite}
#esHunt .rt i{position:absolute;width:15px;height:15px;border:2px solid #ff3a4a;filter:drop-shadow(0 0 4px #ff2030)}
#esHunt .rt i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}#esHunt .rt i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}
#esHunt .rt i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}#esHunt .rt i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
#esHunt .dot{position:absolute;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:#ff3a4a;box-shadow:0 0 8px #ff2030;animation:huP .5s ease-in-out infinite alternate}
#esHunt b{position:absolute;left:38px;top:-24px;padding:3px 7px 4px;background:linear-gradient(90deg,rgba(40,0,6,.78),rgba(40,0,6,0));border-left:2px solid #ff3a4a;white-space:nowrap;font:700 12px "Chakra Petch",monospace;letter-spacing:.18em;color:#ff5a64;text-shadow:0 0 6px rgba(255,30,50,.8)}
#esHunt b small{display:block;font-size:9px;letter-spacing:.3em;color:rgba(255,190,190,.8);margin-top:2px}
#esHunt .hp{position:absolute;left:38px;top:14px;width:64px;height:3px;background:rgba(255,60,70,.2)}#esHunt .hp u{display:block;height:100%;background:#ff3a4a;box-shadow:0 0 6px #ff2030}
#esHunt.lock .rt{animation-duration:.7s}#esHunt.lock .rt i{border-color:#ffd0d0}
@keyframes huR{to{transform:rotate(360deg)}}@keyframes huP{to{transform:scale(1.8);opacity:.5}}`;document.head.appendChild(st);
 const e=document.createElement('div');e.id='esHunt';e.innerHTML='<div class="rt"><i></i><i></i><i></i><i></i></div><div class="dot"></div><b></b><div class="hp"><u></u></div>';document.body.appendChild(e);HU.el=e;})();
ENEMY.hunter={r:1.5,hp:24,score:900,xp:10,build(){const g=ENEMY.fighter.build();const a=glow(0xff2a3a,4.2,.35,true);g.add(a);g.userData.aura=a;
  const eg=glow(0xff4030,1.8,.8,true);eg.position.z=-1.9;g.add(eg);g.userData.ef=eg;return g;}};
const HU_PLEAD={daniel:[['저 녀석이 저만 노려요! 제발 저것 좀 떼어 주세요!','That one is locking onto me! Please get it off me!'],['계속 쏘고 있어요! 선체가 버티질 못해요!','It keeps firing! The hull can\'t take much more!'],['편대장님! 표시된 저 기체요, 저거부터요!','Flight leader! The marked one — that one first!'],['경보가 멈추질 않아요… 부탁이에요, 빨리요!','The alarms won\'t stop... please, hurry!']],
 elena:[['한 대가 우리 배를 조준하고 있어요… 승객들이 보고 있어요, 제발요.','One of them is aiming at us... the passengers can see it. Please.'],['집중 사격이에요! 방어막이 오래 못 버텨요!','Concentrated fire! Our shield won\'t hold long!'],['표시된 기체예요! 저것만 떼어 주시면 돼요!','The marked fighter! Just get that one off us!'],['아이들이 울고 있어요… 조종사님, 제발요.','The children are crying... pilot, please.']]};
const HU_THX={daniel:[['떨어졌다! 살았어요, 진짜로!','It\'s down! We\'re alive, for real!'],['와… 한 방이네요. 평생 잊지 않을게요!','Wow... one clean shot. I\'ll never forget it!']],elena:[['…고마워요. 승객들이 다시 숨을 쉬어요.','...Thank you. The passengers can breathe again.'],['해냈군요. 객실에서 환호가 들려요.','You did it. I can hear cheering from the cabins.']]};
function huGuest(m){return (typeof MS93!=='undefined'&&MS93[m.type]&&MS93[m.type].guest)||(m.type==='sos'?'elena':'daniel');}
function huSpawn(m){const sp=m.ship.position,side=-m.es.side;const e=addEnemy('hunter',clamp(sp.x+side*9,-12,12),sp.y+6,-230,{scale:1.5,hold:-34});if(!e)return;
 const dps=(window.__armada.sc65&&window.__armada.sc65.dps)||0;e.hp=e.max=Math.max(e.max*hpMul(),dps*2.1);e.hu={st:0,t:0,side,burst:0,shots:0,ph:rnd(0,6),cd:2.2};HU.on=e;HU.n++;HU.pl=0;HU.plT=2.6;
 const ko=cmKo();toast(ko?'함선 사냥꾼 접근 — 표시된 기체를 먼저 제거하라!':'Ship hunter inbound — eliminate the marked fighter first!',true);try{SFX.alarm&&SFX.alarm();}catch(x){}
 cmSay('hu_in_'+HU.n,'aria',HU.n===1?['함선을 노리는 사냥꾼 기체를 확인했습니다. 붉게 표시된 기체를 최우선으로 제거해 주세요.','A hunter is targeting the ship. Please eliminate the fighter marked in red first.']:['사냥꾼이 한 기 더 접근합니다. 이번에도 표시된 기체가 우선입니다.','Another hunter is closing in. Again, the marked fighter is your priority.'],{pri:6,dur:3.8,ex:'alert',cat:'mission',cd:1});}
ENEMY.hunter.upd=function(e,d){const H=e.hu,p=e.pos,m=run&&run.msn,ud=e.m.userData;if(!H)return;H.t+=d;
 const sh=m&&!m.done&&m.ship?m.ship.position:null;ud.aura.material.opacity=.25+.15*Math.sin(clock*9);
 if(!sh||H.st===9){H.st=9;p.z+=55*d;p.y+=5*d;e.m.rotation.z+=d*4;return;}
 if(H.st===0){/* 진입: 함선 쪽으로 크게 휘어 들어옴 */p.z+=95*d;p.x+=(sh.x+H.side*3.5-p.x)*Math.min(1,d*1.2);p.y+=(sh.y+5-p.y)*Math.min(1,d*1.2);e.m.rotation.z=-H.side*.9;
  if(p.z>=-40){H.st=1;H.t=0;try{SFX.charge&&SFX.charge(1.2,p.x,.06);}catch(x){}}return;}
 /* 함선 위 앞쪽을 맴돌며 자리 잡기 */const tx=clamp(sh.x+Math.sin(H.t*.65+H.ph)*4.2,-12,12),ty=sh.y+4.4+Math.sin(H.t*1.1+H.ph)*1.1,tz=-31+Math.sin(H.t*.5+H.ph)*4;
 p.x+=(tx-p.x)*Math.min(1,d*1.5);p.y+=(ty-p.y)*Math.min(1,d*1.5);p.z+=(tz-p.z)*Math.min(1,d*1.2);
 /* 기수를 함선에 겨눔 + 크게 기울임 */e.m.lookAt(sh.x,sh.y,sh.z);const lean=clamp((sh.x-p.x)*.22,-1.1,1.1);e.m.rotateZ(-lean+(H.st===1?Math.sin(H.t*18)*.06:0));
 const ef=ud.ef;
 if(H.st===1){/* 공격 자세 */const k=Math.min(1,H.t/1.25);if(ef){ef.scale.setScalar(1.8+k*2.2);ef.material.opacity=.6+.4*k;}e.chg.material.opacity=.3+.7*k;e.chg.scale.setScalar(.6+k*3);
  if(!H.tl){H.tl=teleLine(muzzleW(e,V3()),sh.clone(),1.25,0xff2a3a,.05,null,t=>{t.a.copy(muzzleW(e));t.b.set(sh.x,sh.y+.2,sh.z);});}
  if(H.t>=1.25){H.st=2;H.t=0;H.tl=null;H.cd=0;}return;}
 /* 집중 사격: 짧은 조준(0.45초) → 3연사 반복 */H.cd-=d;if(ef)ef.scale.setScalar(2.2+Math.sin(clock*30)*.3);
 if(H.cd<=0&&H.shots===0){H.cd=.45;H.shots=3;H.k=0;e.chg.material.opacity=1;teleLine(muzzleW(e,V3()),sh.clone(),.45,0xff2a3a,.035,null,t=>{t.a.copy(muzzleW(e));t.b.set(sh.x,sh.y+.2,sh.z);});}
 if(H.shots>0&&H.cd<=0){H.k-=d;if(H.k<=0){H.k=.09;H.shots--;const a=muzzleW(e,V3());_v.set(sh.x+rnd(-.5,.5)-a.x,sh.y+.2-a.y,sh.z+rnd(-1,1)-a.z).normalize().multiplyScalar(30);fireEB(a.x,a.y,a.z,_v.x,_v.y,_v.z,'e');
   for(let k=0;k<5;k++)sparks.spawn(a.x,a.y,a.z,_v.x*.25+rnd(-2,2),_v.y*.25+rnd(-2,2),_v.z*.25,1.8,.5,.4,.25,.25,1);try{SFX.eshot&&SFX.eshot(a.x);}catch(x){}
   if(H.shots===0){H.cd=rnd(1.35,1.75);e.chg.material.opacity=.2;}}}};
/* 임무 진행에 끼워 넣기 */
{const _et=esTick;esTick=function(m,d){_et.apply(this,arguments);if(!m.ship||m.done||!m.es)return;const E=m.es,left=m.lim-m.t;
  if(HU.on&&!HU.on.alive)HU.on=null;
  if(!HU.on){if((!E.hu1&&m.t>7)||(!E.hu2&&E.hu1&&m.t>20&&left>12)){if(!E.hu1)E.hu1=1;else E.hu2=1;huSpawn(m);}return;}
  /* 사냥꾼이 살아 있는 동안 돌격기 파도는 절반 속도 */E.spT+=d*.5;
  const H=HU.on.hu;if(H&&H.st>=1){HU.plT-=d;if(HU.plT<=0){const g=huGuest(m),L=HU_PLEAD[g];if(HU.pl<L.length){cmSay('hu_pl_'+HU.n+'_'+HU.pl,g,L[HU.pl],{pri:5,dur:3.2,ex:HU.pl>1?'worry':'alert',cat:'mission',cd:1});HU.pl++;}HU.plT=HU.pl<2?5.5:7.5;}}};}
{const _ef=esFlee;esFlee=function(){if(HU.on&&HU.on.hu)HU.on.hu.st=9;HU.on=null;return _ef.apply(this,arguments);};}
{const _ke=killEnemy;killEnemy=function(e,reward){const was=e&&e.alive;const r=_ke.apply(this,arguments);
  try{if(was&&e.type==='hunter'){if(HU.on===e)HU.on=null;if(reward){const p=e.pos;ring(p.x,p.y,p.z,3,0xff5a64,.5);flare(p.x,p.y,p.z,22,0xff8080,.4);pop(p.x,p.y+1.8,p.z,(cmKo()?'사냥꾼 격추! ':'Hunter down! ')+'+900','#ffd760',true);
     const m=run&&run.msn;if(m&&!m.done){const g=huGuest(m);cmSay('hu_thx_'+HU.n,g,HU_THX[g][(HU.n-1)%2],{pri:6,dur:3.4,ex:'joy',cat:'mission',cd:1});}}}}catch(x){}return r;};}
/* 표식 */
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const el=HU.el,e=HU.on;
  if(!e||!e.alive||!play||state!=='play'){if(el.style.display!=='none')el.style.display='none';if(HU.line)HU.line.visible=false;return;}
  const v=ES.v.copy(e.pos);v.project(cam);if(v.z>1){el.style.display='none';}else{el.style.display='block';el.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px)`;
   const ko=cmKo();el.querySelector('b').innerHTML=(ko?'제거 대상':'ELIMINATE')+'<small>'+(ko?'함선 사냥꾼':'SHIP HUNTER')+'</small>';el.querySelector('u').style.width=Math.max(0,e.hp/e.max*100)+'%';el.classList.toggle('lock',e.hu&&e.hu.st>=1);}
  const m=run&&run.msn;if(m&&m.ship&&e.hu&&e.hu.st>=1){if(!HU.line){HU.line=new THREE.Mesh(lineGeo,basicAdd(0xff2a3a,.25));scene.add(HU.line);}HU.line.visible=true;placeLine(HU.line,e.pos,m.ship.position,.03);HU.line.material.opacity=.12+.12*Math.sin(clock*14);}
  else if(HU.line)HU.line.visible=false;};}
{const _cw=clearWorld;clearWorld=function(){HU.on=null;if(HU.line)HU.line.visible=false;HU.el.style.display='none';return _cw.apply(this,arguments);};}
window.__armada&&(window.__armada.hu=HU);
