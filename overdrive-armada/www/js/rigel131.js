/* v27.2 — 라이벌 리겔: 첫 등장 전신 컷신 · 함께 성장 · 가끔 나타나 돕고 떠나는 엄호 이벤트
   ① 첫 등장: 뒤에서 나타나 선회한 뒤 정면에 서는 순간 게임이 멈추고 전신 컷신(리겔·아리아·레이븐) → VS → 결투
   ② 성장: 만날 때마다 「레이스」가 개조됨 (Mk.I → Mk.VI)
      · 겉모습: 날개 끝 칼날 → 날개 밑 쌍포 → 두 번째 꼬리 칼날·오라 강화 → 날개 금빛 테 → 등 뒤 진홍 고리 · 크기도 조금씩
      · 실력: 회피·반응 +3.5%씩, Mk.IV부터 4연사, Mk.V부터 7방향 부채꼴, 체력 +5%씩
      · 개조될 때마다 한 번, 리겔이 달라진 점을 통신으로 말함(반복 없음) · 결투 화면에 Mk 표시
   ③ 엄호(v28.2: 출격 3번에 한 번까지, 정말 위급할 때만 — 보스전 실드 35% 미만 또는 적 8기 이상+실드 50% 미만 · 19초 동안 엄호): 한 번이라도 만난 뒤, 한 출격에 한 번까지 — 보스전에서 실드가 45% 아래이거나, 적이 7기 이상 몰려 실드가 70% 아래일 때
      (또는 적이 많을 때 낮은 확률로) 뒤에서 날아와 약 7초 동안 적을 쏘아 떨어뜨리고 내 주변으로 오는 적탄을 쳐냄
      → 옆으로 와서 날개를 흔들고 한마디 → 애프터버너로 떠남 */
'use strict';
const RG={lv:0,as:null};
const RG_ROMAN=['I','II','III','IV','V','VI'];
function rgLv(){const s=save.rv||{};return Math.max(0,Math.min(5,(s.n||0)));}
function rgS(){return save.rv||(save.rv={n:0,w:0});}
/* ---------- ② 성장: 기체 개조 ---------- */
{const _rm=rdModel;rdModel=function(){const g=_rm.apply(this,arguments),lv=RG.mlv!==undefined?RG.mlv:(RD.lv||0);RG.mlv=undefined;if(!lv)return g;const M=rdMats();
  const s0=g.scale.x;g.scale.setScalar(1);g.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(g),sz=new THREE.Vector3(),c=new THREE.Vector3();bx.getSize(sz);bx.getCenter(c);const W=sz.x/2,zN=bx.min.z,zT=bx.max.z,yT=bx.max.y;
  for(const s of[-1,1]){
   if(lv>=1){/* 날개 끝 칼날 */g.add(B(.04,.42,sz.z*.3,M.D,s*W*.97,.05,c.z+sz.z*.08));g.add(B(.025,.36,sz.z*.26,M.R,s*W*.99,.06,c.z+sz.z*.08));}
   if(lv>=2){/* 날개 밑 쌍포 */g.add(Cz(.07,.06,sz.z*.34,M.D,s*W*.55,-.16,zN+sz.z*.3,8));const mz=glow(0xff4058,.9,.9,true);mz.position.set(s*W*.55,-.16,zN+sz.z*.12);g.add(mz);}
   if(lv>=3){/* 두 번째 꼬리 칼날 */g.add(B(.05,sz.y*.7,sz.z*.2,M.D,s*W*.55,yT*.4,zT-sz.z*.12));g.add(B(.03,sz.y*.66,.05,M.G,s*W*.55,yT*.42,zT-sz.z*.22));}
   if(lv>=4){/* 날개 앞전 금빛 테 */g.add(B(W*.8,.035,.06,M.G,s*W*.52,.1,c.z-sz.z*.02,0,s*.32,0));}}
  if(lv>=3&&g.userData.aura){g.userData.aura.material.opacity=.08;g.userData.aura.scale.multiplyScalar(1.15);}
  if(lv>=5){/* 등 뒤 진홍 고리 */const r=new THREE.Mesh(cachedG('rgHalo',()=>new THREE.TorusGeometry(1,.05,6,40)),M.R);r.scale.setScalar(W*.46);r.position.set(0,yT*.6,zT-sz.z*.06);g.add(r);g.userData.halo=r;}
  g.scale.setScalar(s0*(1+.035*lv));return g;};}
{const _st=rdStart;rdStart=function(){RD.lv=rgLv();const r=_st.apply(this,arguments);if(!RD.on)return r;const ko=cmKo(),mk='Mk.'+RG_ROMAN[RD.lv],s=rgS(),up=RD.lv>(s.lvSeen||0)&&RD.lv>0;
  banner(ko?'라이벌 접근':'RIVAL INBOUND',(ko?'리겔 · 요격기 「레이스」 ':'Rigel · interceptor "Wraith" ')+mk+(up?(ko?' — 개조됨':' — REFITTED'):''),'#ff5a4a');
  const hb=document.querySelector('#rdHud .s.R b');if(hb)hb.textContent='RIGEL · 「WRAITH」 '+mk;RG.up=up;RD.introDone=!!s.intro;return r;};}
const RG_UP=[null,
 [['기체를 좀 손봤다. 날개 끝에 칼날을 달았지. 지난번 네 기동, 나도 써 보고 싶어서.','Tuned my machine. Blades on the wingtips. Wanted to try that maneuver of yours.'],'smirk'],
 [['날개 밑에 포를 하나씩 더 달았다. 너 때문이야, 교대.','Bolted a cannon under each wing. Your fault, Relief.'],'smirk'],
 [['교대를 검증하려고 회랑 바깥쪽으로 나와 있거든. 여기선 내 시계도 너희랑 같이 간다. …나이 먹는 게 이렇게 반가울 줄은 몰랐어.','I\'ve moved out to the edge of the corridor to train the relief. Out here my clock runs with yours. ...Never thought getting older would feel this good.'],'base'],
 [['너도 컸고, 나도 컸다. 이제야 검증다운 검증이 되겠군.','You\'ve grown, and so have I. Finally, a trial worth the name.'],'serious'],
 [['레이스 마지막 개조다. 더는 손댈 데가 없어. …그러니 전력으로 와.','Wraith\'s final refit. Nothing left to tune. ...So come at me with everything.'],'serious']];
/* ---------- ① 첫 등장 전신 컷신 ---------- */
function rgIntroScript(){const ko=cmKo(),N=(typeof pnGet==='function'&&pnGet())||(ko?'조종사':'Pilot');
 const R=(e,x)=>({t:'say',w:'rigel',side:'r',e,x}),S=(w,e,x)=>({t:'say',w,e,x}),Nr=x=>({t:'nar',x});
 return[{t:'card',k:['FIRST FLEET CONTACT','FIRST FLEET CONTACT'],h:['리겔','RIGEL'],s:['제1함대 요격대장 · 31년 전 실종','First Fleet Interceptor Lead · Missing for 31 years'],d:2600},
  Nr(['후방 레이더에 점 하나가 떴다. 그 점은 아군 식별 코드를 쓰고 있었다. 31년 전에 폐기된 코드였다.','A single blip on the rear radar. It was broadcasting a friendly ID code — one retired thirty-one years ago.']),
  S('aria','alert',['후방에서 고속 접근! 식별 코드는… 제1함대입니다. 31년 전에 폐기된 코드예요.','High-speed contact from behind! The ID code is... First Fleet. A code retired thirty-one years ago.']),
  R('smirk',['꼬리를 그렇게 내주면 곤란하지, 교대. 방금 네 뒤를 지나는 동안 세 번은 떨어뜨릴 수 있었다.','Leaving your tail that open won\'t do, Relief. I could have dropped you three times just now.']),
  S('raven','alert',['진홍색 요격기… 리겔의 도장이다. 목소리도 31년 전 그대로야. 그럴 리가 없는데.','A crimson interceptor... Rigel\'s livery. And that voice hasn\'t aged a day in thirty-one years. That\'s impossible.']),
  R('base',[`통신 기록에 찍힌 이름이 「${N}」이더군. 그게 이번 교대의 이름인가.`,`Your comm log says "${N}". So that's the name of the relief.`]),
  R('serious',['방어선을 넘겨받을 사람이 어떤 실력인지, 내 눈으로 봐야겠어. 인사는 그다음이다.','I need to see with my own eyes what the one inheriting the line can do. Introductions can wait.']),
  S('aria','focus',[`${N} 님, 상대는 정면으로 옵니다. 회피 기동이 아주 좋아요. 침착하게 받아 주세요.`,`${N}, it\'s coming head-on. Its evasion is excellent. Stay calm and meet it.`]),
  R('smirk',['간다. 따라와 봐.','Here I come. Keep up.'])];}
function rgIntro(){const s=rgS();s.intro=1;try{persist();}catch(e){}RD.introDone=true;let fz=false;
 if(state==='play'){state='pause';fz=true;try{SFX.laser&&SFX.laser(false);}catch(e){}}
 csPlay(rgIntroScript(),{bg:['duel','ffhangar'],done:()=>{if(fz&&state==='pause'){state='play';last=performance.now();}}});}
{const _um=updateMid;updateMid=function(d){const b=mid;if(b&&b.rvx&&b.st==='rvin'&&!RD.introDone&&b.t+d>3.45&&state==='play'&&!(typeof CS!=='undefined'&&CS.on)){b.t=3.45;try{rgIntro();}catch(e){RD.introDone=true;}return;}
  const r=_um.apply(this,arguments);
  if(b&&b.rvx&&b.st==='fight'&&RG.up&&b.t>2.2){RG.up=false;const L=RG_UP[RD.lv];if(L){try{rvSay('rg_up'+RD.lv,'rigel',L[0],L[1],{pri:6,dur:4.6});}catch(e){}}const s=rgS();s.lvSeen=Math.max(s.lvSeen||0,RD.lv);try{persist();}catch(e){}}
  if(b&&b.rvx&&b.g&&b.g.userData.halo)b.g.userData.halo.rotation.z+=d*1.4;return r;};}
/* ---------- ③ 엄호 이벤트 ---------- */
const RA={on:null,chk:1,beams:[],el:null};
(function(){const st=document.createElement('style');st.textContent=`#raTag{position:fixed;left:0;top:0;pointer-events:none;z-index:16;display:none}
#raTag i{position:absolute;left:-26px;top:-26px;width:52px;height:52px;border:2px solid #ff6a58;border-radius:50%;box-shadow:0 0 12px rgba(255,80,70,.8),inset 0 0 10px rgba(255,80,70,.5);animation:raP 1.1s ease-in-out infinite}
#raTag b{position:absolute;left:32px;top:-30px;white-space:nowrap;padding:3px 8px 4px;font:700 12px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.14em;color:#ffe0d8;background:linear-gradient(90deg,rgba(90,10,14,.85),rgba(90,10,14,0));border-left:2px solid #ffc35a;text-shadow:0 0 6px rgba(255,60,60,.9)}
#raTag b small{display:block;font-size:9px;letter-spacing:.28em;color:#ffc35a;margin-top:1px}
@keyframes raP{50%{transform:scale(1.18);opacity:.6}}`;document.head.appendChild(st);const e=document.createElement('div');e.id='raTag';e.innerHTML='<i></i><b></b>';document.body.appendChild(e);RA.el=e;})();
const RA_IN=[['고개 숙여, 교대. 뒤가 비었잖아.','Head down, Relief. Your six is wide open.'],['혼자 다 하려고 하지 마. 나도 3년 해 봤는데, 별로였어.','Don\'t try to do it all alone. I tried it for three years. Wouldn\'t recommend it.'],
 ['지나가던 길이다. 진짜로.','Just passing through. Really.'],['같이 문 지킬 사람이 이런 데서 떨어지면 곤란하거든.','Can\'t have my partner at the door going down out here.'],['앞은 내가 쓸어 준다. 너는 숨 좀 돌려.','I\'ll sweep the front. Catch your breath.']];
const RA_OUT=[['빚 하나다. 다음 검증에서 갚아.','That\'s one you owe me. Pay it back at the next trial.'],['같은 문을 지키는 사이다. 네 등 뒤는 내가 본다. 잊지 마.','We guard the same door. I\'ve got your back. Don\'t forget it.'],['…나쁘지 않은 편대였다. 간다.','...Not a bad formation. I\'m off.'],
 ['고맙다는 말은 넣어 둬. 낯간지러워.','Keep the thank-you. It makes me itch.'],['등불이 부른다. 먼저 간다, 교대.','Lantern\'s calling. Going on ahead, Relief.']];
/* v28.5: 엄호 대사는 리겔이 있을 때만(떠나면 대기 중인 대사 폐기) · 보스전 전용 대사 */
const RA_ALIVE=()=>!!RA.on;
const RA_IN_B=[[n=>`${n}의 포격 범위 안이다. 고개 숙여, 교대. 장갑은 내가 긁어 둔다.`,n=>`You're inside ${n}'s firing arc. Head down, Relief. I'll scratch its armor.`],
 [n=>`덩치 큰 놈이군. ${n}… 혼자 상대하기엔 아깝지. 나도 끼자.`,n=>`Big one. ${n}... too much fun to take alone. Count me in.`],
 [n=>`실드가 바닥이잖아. ${n}의 탄막은 내가 쳐낸다. 너는 약점만 노려.`,n=>`Your shield's scraping bottom. I'll knock down ${n}'s fire. You hit the weak points.`]];
const RA_MID_B=[['포문 하나 막았다. 지금이 틈이다, 쏴!','One gun port down. That\'s your opening. Fire!'],['저놈 공격 리듬 봤지? 세 번 쏘고 한 번 쉰다. 쉴 때 파고들어.','See its rhythm? Three volleys, one breath. Dive in on the breath.'],['탄막은 내가 맡는다. 너는 몸통만 봐.','I\'ve got the barrage. You watch the hull.']];
const RA_MID2_B=[['장갑이 갈라지고 있다. 조금만 더 밀어붙여!','Its armor is cracking. Push a little harder!'],['10초만 더 붙어 있지. 쓰러지는 건 봐야 하니까.','Ten more seconds. I want to see it fall.'],['이 정도 덩치는 관문 안에서 질리도록 봤다. 겁먹을 거 없어.','I saw plenty this size inside the Gate. Nothing to fear.']];
const RA_OUT_B=[['저놈 숨이 넘어가기 직전이다. 마무리는 네 몫이다, 교대.','It\'s on its last breath. The finish is yours, Relief.'],['내 몫은 여기까지. 보스는 교대가 쓰러뜨려야 기록에 남지.','That\'s my share. The relief has to land the kill for the record.'],['연료가 바닥이다. 끝까지 버텨. 같은 문 지키는 사이잖아.','Fuel\'s gone. Hold to the end. We guard the same door.']];
function raBoss(){return !!(boss&&!boss.dead);}
function raBN(){try{return tr(boss.def.name);}catch(e){return cmKo()?'보스':'the boss';}}
function raBeam(a,b){let m=RA.beams.find(x=>!x.visible);if(!m){if(RA.beams.length>=6)return;m=new THREE.Mesh(lineGeo,basicAdd(0xff5060,.9));scene.add(m);RA.beams.push(m);}m.visible=true;m.userData.t=.14;placeLine(m,a,b,.16);m.material.opacity=.95;}
function raWant(){if(RA.on||state!=='play'||!run||!P.alive)return false;if((save.rv&&save.rv.n||0)<1||(run.raN||0)>=1)return false;if(save.rv&&save.rv.raAt!=null&&(save.runs||0)-save.rv.raAt<3)return false;
 if(RD.on||(mid&&mid.rvx)||(typeof CS!=='undefined'&&CS.on)||(typeof TURN!=='undefined'&&TURN)||(run.st||0)<25)return false;
 const ms=run.msn&&!run.msn.done;let n=0;for(const e of enemies)if(e.alive&&e.pos.z>-130&&e.pos.z<-8&&e.type!=='rock'&&e.type!=='wreck')n++;const sh=P.shield/P.maxShield;
 if(boss&&!boss.dead&&sh<.35)return true;if(n>=8&&sh<.5)return true;return false;}
function raStart(){run.raN=(run.raN||0)+1;try{rgS().raAt=save.runs||0;persist();}catch(e){}RG.mlv=rgLv();const g=rdModel();g.scale.multiplyScalar(.95);const au=glow(0xff2a40,9,.32,true);g.add(au);g.userData.raAura=au;scene.add(g);const side=P.x>0?-1:1;
 RA.on={g,t:0,ph:'in',side,fire:.4,clr:.3,kills:0,tr:rdTrailMake(g),ax:P.x,ay:P.y,k:0,boss:raBoss()};
 const s=rgS(),i=(s.as||0)%RA_IN.length;s.as=(s.as||0)+1;try{persist();}catch(e){}RA.on.oi=(s.as-1)%RA_OUT.length;
 const ko=cmKo();banner(ko?'리겔 합류':'RIGEL JOINS',ko?'라이벌이 엄호하러 왔다 — 붉은 기체는 아군':'Your rival is covering you — the crimson fighter is friendly','#ff5a4a');try{SFX.whoosh&&SFX.whoosh(0);}catch(e){}
 setTimeout(()=>{if(RA.on)try{let X=RA_IN[i];if(RA.on.boss){const B=RA_IN_B[(s.as-1)%RA_IN_B.length],n=raBN();X=[B[0](n),B[1](n)];}rvSay('ra_in','rigel',X,'smirk',{pri:8,dur:4.2,crit:true,alive:RA_ALIVE});}catch(e){}},500);
 setTimeout(()=>{if(RA.on&&state==='play')try{cmSay('ra_aria_'+Math.round(clock),'aria',(RA.on.boss&&raBoss())?['리겔 대위가 보스의 탄막을 막아 주고 있습니다. 지금 화력을 보스에게 집중하세요!','Captain Rigel is blocking the boss\'s barrage. Focus all fire on the boss now!']:['리겔 대위가 바로 옆에서 엄호하고 있습니다. 붉은 기체는 아군이에요. 지금이 기회예요!','Captain Rigel is covering us right alongside. Now is our chance!'],{pri:6,dur:3.4,ex:'focus',cat:'mission',cd:1,alive:RA_ALIVE});}catch(e){}},5000);}
function raEnd(){const A=RA.on;if(RA.el)RA.el.style.display='none';if(!A)return;scene.remove(A.g);rdTrailKill(A.tr);RA.on=null;}
function raTick(d){const A=RA.on,g=A.g,p=g.position;A.t+=d;
 if(A.ph==='in'){const k=Math.min(1,A.t/1.5),e=1-(1-k)**3;const tx=A.side*5.5,ty=clamp(A.ay+3,0,5.5);p.set(_bz(A.ax-A.side*4,A.ax+A.side*1.5,A.ax+A.side*4,clamp(P.x+A.side*4.6,-10.5,10.5),e),_bz(A.ay+6,A.ay+4,P.y+2.6,clamp(P.y+1.6,-1,6),e),_bz(26,6,-10,-13,e));
  g.rotation.set(0,0,0);g.rotation.z=-A.side*(1-k)*1.1;if(!A.pass&&p.z<4){A.pass=1;shake(.4);flare(p.x,p.y,p.z,22,0xff5060,.3);}if(k>=1){A.ph='help';A.t=0;}}
 else if(A.ph==='help'){const tx=clamp(P.x+A.side*(4.4+Math.sin(A.t*1.1)*1.2),-11,11),ty=clamp(P.y+1.5+Math.sin(A.t*1.7)*.9,-1.5,6.2),tz=-13+Math.sin(A.t*.8)*2.5;const px=p.x;
  p.x+=(tx-p.x)*Math.min(1,d*2.2);p.y+=(ty-p.y)*Math.min(1,d*2.2);p.z+=(tz-p.z)*Math.min(1,d*1.6);g.rotation.set(0,0,0);g.rotation.z=clamp(-(p.x-px)/Math.max(d,1e-3)*.06,-.8,.8);
  A.fire-=d;if(A.fire<=0){A.fire=.3;let best=null,bd=1e9;for(const e of enemies){if(!e.alive||e.pos.z<-160||e.pos.z>-6)continue;const dd=(e.pos.x-p.x)**2+(e.pos.y-p.y)**2+((e.pos.z-p.z)*.3)**2;if(dd<bd){bd=dd;best=e;}}
   if(best){const a=V3(p.x,p.y,p.z-1.6);raBeam(a,best.pos);flare(a.x,a.y,a.z,6,0xff8070,.35);sparks.spawn(best.pos.x,best.pos.y,best.pos.z,0,2,0,1.8,.6,.5,.3,.4,1);flare(a.x,a.y,a.z,3,0xff6070,.15);best.hp-=Math.max(best.max*.2,1.6);
    if(best.hp<=0){A.kills++;killEnemy(best,true);}try{SFX.eshot&&SFX.eshot(p.x);}catch(e){}}}
  A.clr-=d;if(A.clr<=0){A.clr=.28;for(const b of ebs){if(!b.on)continue;const q=b.s.position;if(q.z>-34&&q.z<2&&Math.abs(q.x-P.x)<7&&Math.abs(q.y-P.y)<5.5&&Math.random()<.55){b.on=false;b.s.visible=false;sparks.spawn(q.x,q.y,q.z,rnd(-3,3),rnd(-3,3),rnd(-2,2),1.8,.5,.5,.3,.35,1);}}}
  if(!A.mid&&A.t>4.2){A.mid=1;const L=[['왼쪽 둘, 처리했다. 다음.','Two on the left, handled. Next.'],['탄막은 내가 쳐낸다. 너는 앞만 봐.','I\'ll knock down the fire. Eyes front.'],['교대, 아직 멀쩡하지?','Still in one piece, Relief?']];try{rvSay('ra_mid','rigel',(A.boss&&raBoss()?RA_MID_B:L)[(rgS().as||1)%3],'serious',{pri:8,dur:3,alive:RA_ALIVE});}catch(x){}}
  if(!A.mid2&&A.t>12.5){A.mid2=1;const L2=[['아직 안 끝났다. 10초만 더 붙어 있어 주지.','Not done yet. I\'ll stick around ten more seconds.'],['네 오른쪽 날개, 연기 난다. 루나한테 혼나겠군.','Your right wing is smoking. Luna will have words.'],['이렇게 나란히 나는 것도 나쁘지 않네. …검증 때는 봐주지 않는다.','Flying side by side isn\'t bad. ...No mercy at the next trial, though.']];try{rvSay('ra_mid2','rigel',(A.boss&&raBoss()?RA_MID2_B:L2)[(rgS().as||1)%3],'smirk',{pri:8,dur:3.2,alive:RA_ALIVE});}catch(x){}}
  if(A.t>=19){A.ph='out';A.t=0;A.ox=p.x;A.oy=p.y;A.oz=p.z;}}
 else{const k=Math.min(1,A.t/1.6),e=k*k*(3-2*k);
  if(A.t<2.8){const tx=clamp(P.x+A.side*3.6,-10.5,10.5),ty=P.y+.7,tz=-4.5;p.set(A.ox+(tx-A.ox)*e,A.oy+(ty-A.oy)*e,A.oz+(tz-A.oz)*e);g.rotation.set(0,0,0);g.rotation.z=A.t>1.2?Math.sin((A.t-1.2)*7.5)*.45:0;
   if(!A.said&&A.t>1.3){A.said=1;try{rvSay('ra_out','rigel',(A.boss&&raBoss())?RA_OUT_B[A.oi%RA_OUT_B.length]:RA_OUT[A.oi],A.kills>=4?'smirk':'base',{pri:8,dur:3.8,crit:true,alive:RA_ALIVE});}catch(x){}}}
  else{if(!A.go){A.go=1;A.v=8;ring(p.x,p.y,p.z+2,2.6,0xff6070,.45);try{SFX.whoosh&&SFX.whoosh(p.x);}catch(x){}}A.v+=d*170;p.z-=A.v*d;g.rotation.z*=.9;
   if(p.z<-260){flare(p.x,p.y,p.z,40,0xff6070,.5);raEnd();return;}}}
 rdTrail(A.tr,g,A.ph==='out'&&A.t>2.8||A.ph==='in');
 if(g.userData.raAura)g.userData.raAura.material.opacity=.22+.12*Math.sin(clock*6);
 const v=_rdv.copy(p);v.y+=1.2;v.project(cam);const el=RA.el;if(v.z>1||(A.ph==='out'&&A.t>3.2)){el.style.display='none';}else{el.style.display='block';el.style.transform=`translate(${(v.x*.5+.5)*innerWidth}px,${(-v.y*.5+.5)*innerHeight}px)`;
  const ko=cmKo();el.querySelector('b').innerHTML='RIGEL · '+(ko?'아군':'ALLY')+'<small>'+(A.ph==='out'?(ko?'이탈':'BREAKING OFF'):(ko?'엄호 중':'COVERING'))+' · '+A.kills+(ko?'기 격추':' KILLS')+'</small>';}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);for(const m of RA.beams){if(!m.visible)continue;m.userData.t-=d;m.material.opacity=Math.max(0,m.userData.t/.12)*.95;if(m.userData.t<=0)m.visible=false;}
  if(RA.on){if(state!=='play'&&state!=='pause'){raEnd();return;}if(play)try{raTick(d);}catch(e){console.warn('ra',e);raEnd();}return;}
  if(!play)return;RA.chk-=d;if(RA.chk<=0){RA.chk=1;try{if(raWant())raStart();}catch(e){}}};}
{const _cw=clearWorld;clearWorld=function(){raEnd();for(const m of RA.beams)m.visible=false;return _cw.apply(this,arguments);};}
window.__armada&&(window.__armada.rg=RG,window.__armada.ra=RA);

/* v28.5: 조건부 통신 — alive()가 거짓이면(리겔이 떠난 뒤) 대기열에서 꺼낼 때 버린다 */
{const _cs=cmShow;cmShow=function(m){if(m&&m.alive){let ok=true;try{ok=m.alive();}catch(e){ok=false;}if(!ok)return cmNext();}return _cs.apply(this,arguments);};}
{const _re=raEnd;raEnd=function(){const r=_re.apply(this,arguments);try{for(let i=CM.q.length-1;i>=0;i--)if(CM.q[i].alive&&!CM.q[i].alive())CM.q.splice(i,1);if(CM.cur&&CM.cur.alive&&!CM.cur.alive()&&CM.t>1.2){CM.t=1.2;}}catch(e){}return r;};}
