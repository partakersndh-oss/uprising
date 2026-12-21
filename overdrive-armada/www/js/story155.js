/* v31.1 — 베가의 조작 훈련(따라 하기) · 긴장 연출(심박·붉은 깜빡임·떨림·시야 암전) · 베가 대사 다듬기 · 헬리오스 장면 보강 · 베가 기체 강화
   실제 조종사 자료 반영:
   · 긴장한 초보는 조종간을 죽어라 쥔다(death grip) → 교관은 "깊게 숨 쉬고 손가락·발가락을 움직여라", "세 손가락으로만 쥐어라"고 가르친다
   · 과부하로 머리가 멈추는 상태를 전투기 조종사들은 "헬멧에 불났다(helmet fire)"고 부른다 → 한 번에 하나만
   · 심박 145↑ 복합 조작 저하, 175↑ 시야 협착(터널 시야)·소리가 멀어짐, 그 이상은 얼어붙음
   · 넷을 세는 전술 호흡 */
'use strict';
let S5_LT=performance.now();

/* ================= 1. 긴장 연출 ================= */
const NV2={cap:1,bpm:172,cur:80,beat:0,dub:-1,red:0,blk:0,blkT:1.6,freeze:false,mus:1,on:false,el:{}};
{const st=document.createElement('style');st.textContent=`body.fsq-cine .callout{display:none!important}
#fsq.nar img{display:none!important}
#nvRed,#nvBlk{position:fixed;inset:0;pointer-events:none;opacity:0}
#nvRed{z-index:3;background:radial-gradient(ellipse at center,rgba(255,30,50,.18) 0%,rgba(255,10,30,.55) 70%,rgba(200,0,20,.85) 100%)}
#nvBlk{z-index:6;background:#000}
#nvHR{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:8;pointer-events:none;display:none;font:800 20px/1 "Chakra Petch",ui-monospace,monospace;letter-spacing:3px;color:#ff5a70;text-shadow:0 0 12px rgba(255,40,70,.9);white-space:nowrap}
#nvHR small{font:700 9px/1 ui-monospace,monospace;letter-spacing:4px;color:#ffb0bc;display:block;text-align:center;margin-bottom:5px;opacity:.85}
#nvHR i{display:inline-block;font-style:normal;margin-right:8px;transform-origin:center}
#tuHint{position:fixed;left:50%;bottom:calc(9vh + 128px);transform:translateX(-50%);z-index:59;pointer-events:none;display:none;padding:9px 16px;border-radius:12px;background:rgba(6,14,28,.78);border:1px solid rgba(143,227,255,.45);box-shadow:0 0 24px rgba(80,200,255,.25);font:700 13px/1 "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:2px;color:#cfeeff;white-space:nowrap}
#tuHint kbd{display:inline-block;min-width:30px;padding:7px 9px;margin:0 3px;border-radius:7px;background:#0d2238;border:1px solid #58c8ff;color:#eaf8ff;font:800 15px/1 ui-monospace,monospace;text-align:center;box-shadow:0 2px 0 #062033}
#tuHint.pulse{animation:tuP 0.9s ease-in-out infinite}#tuHint.ok{border-color:#7dffb0;color:#b9ffd6}
@keyframes tuP{50%{box-shadow:0 0 34px rgba(120,220,255,.7);transform:translateX(-50%) scale(1.05)}}`;document.head.appendChild(st);
 for(const id of['nvRed','nvBlk','nvHR','tuHint']){const e=document.createElement('div');e.id=id;document.body.appendChild(e);NV2.el[id]=e;}
 NV2.el.nvHR.innerHTML='<small>HEART RATE</small><i>♥</i><b>80</b>';}
{const _mt=musTarget;musTarget=function(){return _mt.apply(this,arguments)*NV2.mus;};}
nvStart=function(sec,o){o=o||{};NV.t=Math.max(NV.t,sec);NV.max=Math.max(NV.max,sec);if(o.bpm)NV2.bpm=o.bpm;NV2.freeze=!!o.freeze;NV2.cap=1;if(!NV2.on){NV2.cur=Math.max(NV2.cur,112);NV2.beat=0;NV2.blkT=o.freeze?.5:1.4;}NV2.on=true;};
function nvOff(){NV2.on=false;NV2.red=0;NV2.blk=0;NV2.mus=1;NV2.cur=80;const E=NV2.el;E.nvRed.style.opacity=0;E.nvBlk.style.opacity=0;E.nvHR.style.display='none';try{NV.el.style.opacity=0;canvas.style.transform='';}catch(e){}}
nvTick=function(d){const now=performance.now(),rd=Math.min(.05,(now-S5_LT)/1000);S5_LT=now;
 if(NV.t<=0||state==='title'||state==='over'||!run||!P.alive){if(NV2.on){NV.t=0;NV.max=0;nvOff();}return;}
 if(state!=='play'){if(state!=='pause'){NV.t=0;NV.max=0;nvOff();}else{try{canvas.style.transform='';}catch(e){}}return;}NV.t-=rd;const E=NV2.el,k=Math.max(0,Math.min(1,NV.t/5,NV2.cap));
 /* 심박수: 올라갈 때는 빠르게, 가라앉을 때는 천천히 */
 const tg=84+(NV2.bpm-84)*k;NV2.cur+=(tg-NV2.cur)*Math.min(1,rd*(tg>NV2.cur?1.5:.5));
 NV2.beat-=rd;if(NV2.beat<=0){NV2.beat=60/Math.max(60,NV2.cur);NV2.red=1;NV2.dub=.17;try{SFX.heartbeat&&SFX.heartbeat();}catch(e){}if(k>.2)shake(.22*k);}
 if(NV2.dub>0){NV2.dub-=rd;if(NV2.dub<=0){NV2.red=Math.max(NV2.red,.7);try{SFX.heartbeat&&SFX.heartbeat();}catch(e){}}}
 NV2.red*=Math.exp(-rd*8);
 E.nvRed.style.opacity=((NV2.red*.5+.07)*k).toFixed(3);
 /* 터널 시야: 가장자리부터 닫힌다 */
 const r0=(58-34*k)|0;NV.el.style.background=`radial-gradient(ellipse at center,rgba(0,0,0,0) ${r0}%,rgba(40,0,8,.72) ${r0+24}%,rgba(8,0,0,.96) 100%)`;NV.el.style.opacity=Math.min(1,k*1.2).toFixed(3);
 /* 눈앞이 깜깜해졌다 돌아온다 */
 if(k>.5){NV2.blkT-=rd;if(NV2.blkT<=0&&NV2.blk<=0){NV2.blk=1;NV2.blkT=rnd(1.1,2.1)*(NV2.freeze?.55:1);}}
 if(NV2.blk>0){NV2.blk-=rd/(NV2.freeze?.7:.5);E.nvBlk.style.opacity=(Math.sin(Math.PI*Math.max(0,Math.min(1,1-NV2.blk)))*(NV2.freeze?.97:.9)*Math.min(1,k*1.6)).toFixed(3);}else E.nvBlk.style.opacity=0;
 /* 손 떨림: 화면과 기체가 함께 떤다 */
 try{canvas.style.transform=k>.05?`translate(${(rnd(-1,1)*5*k).toFixed(1)}px,${(rnd(-1,1)*4*k).toFixed(1)}px)`:'';}catch(e){}
 if(!FS.lockP){P.x=clamp(P.x+(Math.sin(clock*21)*.5+rnd(-.5,.5))*k*.12,-BX,BX);P.y=clamp(P.y+(Math.cos(clock*17)*.5+rnd(-.5,.5))*k*.09,BYL,BYH);}
 NV2.mus=1-.6*k;
 E.nvHR.style.display='block';E.nvHR.lastChild.textContent=Math.round(NV2.cur);E.nvHR.querySelector('i').style.transform='scale('+(1+NV2.red*.5).toFixed(2)+')';E.nvHR.style.opacity=Math.min(1,.35+k).toFixed(2);
 if(NV.t<=0){NV.max=0;nvOff();}};
{const _cw=clearWorld;clearWorld=function(){NV.t=0;nvOff();tuEnd(true);TU.tried=false;vsKill();return _cw.apply(this,arguments);};}

/* ================= 2. 베가의 조작 훈련 ================= */
const TU={on:false,q:[],cur:null,t:0,ph:0,demo:null,done:false,tried:false,b0:0};
function tuPending(){try{return !!(typeof FS!=='undefined'&&fsActive()&&!save.tuDone);}catch(e){return false;}}
{const _sh=showHelp;showHelp=function(){if(TU.on||tuPending())return;return _sh.apply(this,arguments);};}
function tuK(a){return a.map(x=>'<kbd>'+x+'</kbd>').join('');}
function tuHint(pc,touch,cls){const e=NV2.el.tuHint;if(!pc){e.style.display='none';return;}e.innerHTML=isTouch()?touch:pc;e.className=cls||'';e.style.display='block';}
function tuSay(L){let en=L[2];try{if(window.trS)en=window.trS(en);}catch(e){}fsqShow({say:['vega',L[0],L[1],en]});}
function tuSteps(){const R={x0:0,y0:0,lo:0,hi:0,l:false,r:false};
 return[
 {say:['focus','블루 스리. 관문까지 2분 남았다. 그 전에 손부터 풀자. 내가 하는 걸 보고 그대로 따라 해.','Blue Three. 2 minutes to the gate. Let\'s loosen your hands first. Watch me, then do exactly what I do.'],hold:3.4},
 {say:['base','좌우부터. 왼쪽으로 갔다가, 오른쪽으로.','Left and right first. Go left, then right.'],hint:[tuK(['←','→']),'DRAG ◀ ▶'],demo:'lr',
  begin:()=>{R.x0=P.x;R.lo=R.hi=P.x;},need:()=>{R.lo=Math.min(R.lo,P.x);R.hi=Math.max(R.hi,P.x);return R.lo<R.x0-1.8&&R.hi>R.x0+1.8||(R.hi-R.lo)>5;},
  ok:['smile','좋아. 조종간은 세 손가락으로 쥔 거 맞지? 그 정도 힘이면 충분해.','Good. Three fingers on the stick, right? That\'s all the force you need.']},
 {say:['base','위, 아래.','Up, then down.'],hint:[tuK(['↑','↓']),'DRAG ▲ ▼'],demo:'ud',
  begin:()=>{R.y0=P.y;R.lo=R.hi=P.y;},need:()=>{R.lo=Math.min(R.lo,P.y);R.hi=Math.max(R.hi,P.y);return (R.hi-R.lo)>2.6;},
  ok:['base','그래. 급하게 꺾지 말고 지금처럼 부드럽게.','Right. No yanking. Smooth, like that.']},
 {say:['focus','이번엔 회피 기동. 같은 방향을 빠르게 두 번 친다. 잘 봐.','Now the evasive roll. Tap the same direction twice, fast. Watch.'],hint:[tuK(['←','←'])+' / '+tuK(['→','→']),'TAP TAP'],demo:'roll',hold:3.2},
 {say:['base','왼쪽으로 해 봐.','Try it to the left.'],hint:[tuK(['←','←']),'◀ TAP TAP'],begin:()=>{R.l=false;},need:()=>{if(ROLL.t>0&&ROLL.dir<0)R.l=true;return R.l&&ROLL.t<=0;},
  ok:['smile','그거야.','That\'s it.'],okHold:1.1},
 {say:['base','이번엔 오른쪽.','Now to the right.'],hint:[tuK(['→','→']),'TAP TAP ▶'],begin:()=>{R.r=false;},need:()=>{if(ROLL.t>0&&ROLL.dir>0)R.r=true;return R.r&&ROLL.t<=0;},
  ok:['smile','잘했다. 도는 동안은 탄이 널 못 잡는다. 대신 연달아는 못 쓰니까, 정말 급할 때만.','Well done. Nothing can hit you mid-roll. But you can\'t chain them, so save it for when you really need it.']},
 {say:['base','사격은 기체가 알아서 한다. 넌 좋은 자리를 잡는 데만 신경 써.','The ship handles the shooting. You only worry about being in a good position.'],hold:3.2},
 {say:['focus','마지막, 폭탄. 탄이 하늘을 다 덮어서 길이 안 보일 때 쓰는 거다. 한 발 줄 테니 지금 눌러 봐.','Last one, the bomb. It\'s for when rounds cover the sky and you can\'t see a way out. I\'ll spot you one. Press it now.'],hint:[tuK(['Space']),'BOMB ●'],
  begin:()=>{TU.b0=P.bombs;P.bombs+=1;try{updateHUD&&updateHUD();}catch(e){}},need:()=>P.bombs<=TU.b0,skip:()=>{P.bombs=TU.b0;},
  ok:['smile','됐다. 방금처럼 주변 탄이 전부 지워진다. 몇 발 없으니까 아껴.','That\'s it. It wipes every round around you, like just now. You only carry a few, so be stingy.']},
 {say:['resolve','이상. 조작은 그게 전부다. 나머지는 가면서 내가 가르친다. 모르면 물어. 묻는 건 부끄러운 게 아니야.','That\'s all there is to the controls. The rest I\'ll teach you on the way. If you don\'t know, ask. There\'s no shame in asking.'],hold:4}];}
function tuStart(){TU.buf=[];TU.on=true;TU.tried=true;TU.q=tuSteps();TU.cur=null;TU.t=0;try{$('helpCard').classList.remove('on');}catch(e){}tuNext();}
function tuNext(){const s=TU.q.shift();TU.demo=null;if(!s){tuEnd(false);return;}TU.cur=s;TU.t=0;TU.ph=0;TU.rem=false;tuSay(s.say);if(s.hint)tuHint(s.hint[0],s.hint[1],'pulse');else tuHint(null);
 if(s.begin)try{s.begin();}catch(e){}if(s.demo)TU.demo={k:s.demo,t:0,o:0,e:0};}
function tuEnd(abort){if(!TU.on)return;TU.on=false;try{const B=TU.buf||[];TU.buf=[];B.forEach((x,i)=>setTimeout(()=>{try{if(state==='play'&&run)cmSay.apply(null,x);}catch(e){}},600+i*400));}catch(e){}TU.cur=null;TU.demo=null;tuHint(null);try{if(!(typeof FSQ!=='undefined'&&FSQ.on))fsqShow(null);}catch(e){}
 if(!abort){TU.done=true;try{save.tuDone=1;persist&&persist();}catch(e){}}}
function tuTick(rd){
 if(!TU.on){if(!TU.tried&&tuPending()&&state==='play'&&FS.on&&fsMate('vega')&&!(typeof CS!=='undefined'&&CS.on)&&!FSQ.on&&(run.st||0)>.9&&(run.st||0)<4)tuStart();return;}
 if(state!=='play'||!fsMate('vega')||FSQ.on){if(state!=='play'&&state!=='pause')tuEnd(true);return;}
 /* 훈련 중에는 스테이지 시계를 멈춰 적이 오지 않게 */
 run.st=Math.min(run.st,1.2);run.waveT=Math.max(run.waveT||0,2.5);
 if(enemies.length){for(const e of enemies){e.alive=false;try{scene.remove(e.m);}catch(x){}}enemies.length=0;}try{if(ebs.some(b=>b.on))clearEB();}catch(x){}
 const s=TU.cur;if(!s)return;TU.t+=rd;
 if(TU.ph===0){if(!s.need){if(TU.t>=(s.hold||2.6))tuNext();return;}
  let ok=false;try{ok=TU.t>1&&s.need();}catch(e){ok=true;}
  if(ok){TU.ph=1;TU.t=0;NV2.el.tuHint.className='ok';try{SFX.select&&SFX.select();}catch(e){}if(s.ok)tuSay(s.ok);return;}
  if(TU.t>11&&!TU.rem){TU.rem=true;tuSay(['smile','천천히 해도 된다. 급할 것 없어.','Take your time. There\'s no rush.']);setTimeout(()=>{if(TU.on&&TU.cur===s&&TU.ph===0)tuSay(s.say);},2300);}
  if(TU.t>24){if(s.skip)try{s.skip();}catch(e){}TU.ph=1;TU.t=0;tuHint(null);tuSay(['base','괜찮아. 그건 가면서 다시 해 보자.','It\'s fine. We\'ll try that again on the way.']);}}
 else if(TU.t>=(s.okHold||(s.ok?3:1.8)))tuNext();}
{const _cs=cmSay;cmSay=function(id,who){
 /* 첫 스테이지는 정찰 임무: '돌파·무력화' 작전 지시를 정찰 지시로 */
 try{const t=arguments[2];if(who==='raven'&&Array.isArray(t)&&typeof t[0]==='string'&&t[0].indexOf('작전명')===0&&typeof fsActive==='function'&&fsActive()){arguments[2]=['블루 편대, 임무는 정찰이다. 관문 앞까지 가서 보고, 기록하고, 돌아온다. 교전은 피하라.','Blue Flight, your mission is reconnaissance. Reach the gate, look, record, come back. Avoid contact.'];}}catch(e){}
 if(TU.on&&who!=='vega'){(TU.buf=TU.buf||[]).length<12&&TU.buf.push(Array.from(arguments));return;}return _cs.apply(this,arguments);};}
/* 베가가 먼저 시범을 보인다 */
{const _mt=fsMateTick;fsMateTick=function(m,d){_mt.apply(this,arguments);try{const D=TU.demo;if(!D||m.id!=='vega'||m.st!=='fly')return;const p=m.g.position;D.t+=d;
  if(D.k==='lr'){const o=Math.sin(D.t*2.4)*2.6;p.x+=o-D.o;D.o=o;m.g.rotation.z=-Math.cos(D.t*2.4)*.45;}
  else if(D.k==='ud'){const o=Math.sin(D.t*2.4)*1.5;p.y+=o-D.o;D.o=o;}
  else if(D.k==='roll'){const seg=D.t<1.5?[.35,-1]:[1.75,1],u=(D.t-seg[0])/.55;if(u>0&&u<1){const e=1-(1-u)**3;if(D.sg!==seg[1]){D.sg=seg[1];D.e=0;try{SFX.flyby&&SFX.flyby(seg[1]*4);}catch(x){}}p.x+=seg[1]*3*(e-D.e);D.e=e;m.g.rotation.z=-seg[1]*TAU*(u*u*(3-2*u));
     if(Math.random()<.8)sparks.spawn(p.x,p.y,p.z,-seg[1]*rnd(3,8),rnd(-1,1),rnd(2,5),.7,1.1,1.4,.4,.45,1);}}}catch(e){}};}

/* ================= 3. 베가 기체 — 편대장기답게 ================= */
const VSH5={V:null,tr:[],tips:[],lights:[],t:0};
function vsKill(){for(const t of VSH5.tr)try{t.dispose();}catch(e){}VSH5.tr=[];VSH5.V=null;VSH5.lights=[];}
function vsDress(V){vsKill();const g=V.g;const sc=g.scale.x;g.scale.setScalar(1);const p0=g.position.clone();g.position.set(0,0,0);g.rotation.set(0,0,0);g.updateMatrixWorld(true);
 const bb=new THREE.Box3();g.traverse(o=>{if(o.isMesh&&o.geometry&&o.material&&!o.material.transparent){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);bb.union(b);}});
 const hw=Math.max(.8,(bb.max.x-bb.min.x)/2),zf=bb.min.z,zb=bb.max.z,L=zb-zf;
 const gold=new THREE.MeshBasicMaterial({color:0xffcf5a,fog:false}),ice=new THREE.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
 const hull=(typeof FSM!=='undefined'&&FSM.v&&FSM.v.H)||gold;
 for(const s of[-1,1]){
  /* 금색 편대장 띠 (주익 앞전) */
  const st=new THREE.Mesh(new THREE.BoxGeometry(hw*.62,.035,.09),gold);st.position.set(s*hw*.56,.09,zf+L*.62);st.rotation.y=-s*.38;g.add(st);
  const st2=new THREE.Mesh(new THREE.BoxGeometry(hw*.3,.035,.06),gold);st2.position.set(s*hw*.52,.09,zf+L*.74);st2.rotation.y=-s*.38;g.add(st2);
  /* 귀날개(카나드) + 긴 날개 끝 */
  const cn=new THREE.Mesh(new THREE.BoxGeometry(hw*.46,.04,.34),hull);cn.position.set(s*hw*.34,.04,zf+L*.3);cn.rotation.y=-s*.5;g.add(cn);
  const wt=new THREE.Mesh(new THREE.BoxGeometry(.07,.05,L*.42),hull);wt.position.set(s*hw*1.02,.05,zf+L*.72);g.add(wt);
  const fin=new THREE.Mesh(new THREE.BoxGeometry(.04,.42,L*.2),hull);fin.position.set(s*hw*.3,.28,zf+L*.86);fin.rotation.z=-s*.3;g.add(fin);
  /* 날개 끝 점멸등 + 얼음빛 날 */
  const li=glow(0xffffff,.7,1,true);li.position.set(s*hw*1.02,.07,zf+L*.56);g.add(li);VSH5.lights.push(li);
  const ed=new THREE.Mesh(new THREE.BoxGeometry(hw*.9,.015,.035),ice);ed.position.set(s*hw*.55,.06,zf+L*.83);ed.rotation.y=s*.12;g.add(ed);
  /* 쌍발 긴 엔진 불꽃 */
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(.2,L*.9),new THREE.MeshBasicMaterial({color:0xbfeaff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));fl.rotation.x=-Math.PI/2;fl.position.set(s*.3,.03,zb+L*.42);g.add(fl);VSH5.lights.push(fl);
  VSH5.tips.push(new THREE.Vector3(s*hw*1.02,.06,zf+L*.9));}
 const nose=glow(0x8fe3ff,1.1,.95,true);nose.position.set(0,.06,zf-.1);g.add(nose);VSH5.lights.push(nose);
 const halo=glow(0x6fd0ff,6.5,.16,true);halo.position.set(0,0,zf+L*.5);g.add(halo);VSH5.halo=halo;
 g.scale.setScalar(Math.max(sc,.96));g.position.copy(p0);VSH5.V=V;VSH5.tr=[new Trail(26,.075,0xbfeaff,.8),new Trail(26,.075,0xbfeaff,.8)];}
{const _mk=fsMakeMates;fsMakeMates=function(){const r=_mk.apply(this,arguments);try{const V=fsMate('vega');if(V)vsDress(V);}catch(e){console.warn('vsDress',e);}return r;};}
{const _fk=fsKill;fsKill=function(){vsKill();return _fk.apply(this,arguments);};}
const _vsW=new THREE.Vector3();
function vsTick(d,spd){const V=VSH5.V;if(!V)return;if(!V.g||!V.g.parent||V.st==='gone'){vsKill();return;}VSH5.t+=d;const t=VSH5.t;
 V.g.updateMatrixWorld();for(let i=0;i<2;i++){_vsW.copy(VSH5.tips[i]);V.g.localToWorld(_vsW);VSH5.tr[i].update(_vsW.x,_vsW.y,_vsW.z,V.st==='fly'?1:.35,(spd||20)*.4);}
 const strobe=(t*1.6%1)<.12?1:.25;VSH5.lights[0].material.opacity=strobe;VSH5.lights[2].material.opacity=strobe;
 for(const i of[1,3]){const f=VSH5.lights[i];f.scale.y=.85+.25*Math.sin(t*23+i);f.material.opacity=.55+.25*Math.sin(t*31+i);}
 if(VSH5.halo)VSH5.halo.material.opacity=.13+.05*Math.sin(t*2.2);}

/* ================= 4. 대사 다듬기 — 엄격하지만 친절하고 유능한 편대장 ================= */
{const _fl=fsLaunch;fsLaunch=function(){const a=_fl.apply(this,arguments);try{
  const iL=a.findIndex(x=>x&&JSON.stringify(x).includes('조종간을 너무 꽉 쥐어요'));
  if(iL>=0)a.splice(iL+1,0,fR('vega','base','루나 말이 맞다. {N}, 조종간은 세 손가락으로 잡는 거야. 주먹으로 쥐면 네 심장 박자가 그대로 기체에 실린다.','Luna\'s right. {N}, you hold a stick with three fingers. Make a fist and your heartbeat goes straight into the airframe.'));
  const iR=a.findIndex(x=>x&&JSON.stringify(x).includes('발진 허가'));
  if(iR>=0)a.splice(iR,0,fR('vega','focus','둘 다 들어. 첫 출격이 무서운 건 정상이다. 안 무서운 놈이 제일 먼저 떨어져. 무서워지면 다른 건 다 잊고 내 날개만 봐.','Both of you, listen. Being scared on a first sortie is normal. The ones who aren\'t scared fall first. When it hits you, forget everything else and watch my wing.'));
 }catch(e){}return a;};}
FS_LINES.length=0;
FS_LINES.push(
 [4,'vega','focus','대형 유지. 블루 스리 오른쪽, 블루 투 왼쪽. 간격 두 기체. …좋아, 그대로.','Hold formation. Blue Three on my right, Blue Two on my left. Two ship-lengths. ...Good. Just like that.'],
 [9,'aria','focus','정찰 기록 시작. 관문까지 거리 1,900. 블루 편대, 함대가 지켜보고 있습니다.','Recon log running. Distance to the gate, 1,900. Blue Flight, the fleet is watching.'],
 [13,'teo','joy','와… 성운 안이 이렇게 예쁜 줄 몰랐어요.','Whoa... I did not know a nebula looked this good inside.'],
 [17,'vega','base','블루 투, 경치에 한눈팔지 마. 예쁜 곳일수록 많이 떨어진다. 경치는 돌아가서 봐. 돌아가서 보는 경치가 제일 좋다.','Blue Two, eyes off the scenery. The prettier the place, the more pilots it drops. Sightsee when you are home. The view is best from there.'],
 [22,'teo','joy','저기 셋! 블루 투가 잡을게요, 금방 와요!','Three of them, there! Blue Two\'s got them, be right back!'],
 [27.5,'vega','alert','블루 투, 혼자 너무 앞으로 나가지 마. 정찰이다, 사냥이 아니야. 앞에 나간 놈부터 표적이 된다.','Blue Two, don\'t get that far out on your own. This is recon, not a hunt. Whoever\'s out front gets targeted first.'],
 [31,'teo','worry','…네. 블루 투, 대형 복귀. 스치기만 했어요. 진짜예요.','...Yes, ma\'am. Blue Two, rejoining. It only grazed me. Really.'],
 [34.5,'vega','base','블루 투. 의욕은 좋다. 그 의욕을 내 날개 옆에서 써. 거기가 제일 오래 사는 자리야.','Blue Two. I like the drive. Spend it off my wing. That\'s the spot where people live longest.'],
 [39,'vega','focus','블루 스리, 사격 좋다. 쏘고 나면 바로 자리 옮겨. 멈춰 있는 건 과녁이야.','Blue Three, good shooting. Fire, then move. Anything holding still is a target.'],
 [43.5,'teo','base','{N}, 돌아가면 뭐 먹을 거야? 난—','{N}, what are you eating when we get back? I\'m—'],
 [46,'vega','focus','블루 투. 호출부호.','Blue Two. Callsign.'],
 [48.5,'teo','worry','…블루 스리, 돌아가면 뭐 먹을 거야? 난 식당 아줌마가 숨겨 둔 진짜 달걀. 위치 알아.','...Blue Three, what are you eating when we get back? I\'m going for the real eggs the cook hides. I know where.'],
 [53.5,'vega','smile','…블루 투. 그 위치, 돌아가면 나한테도 알려 줘.','...Blue Two. When we\'re home, tell me where too.']);
CO_HIT.length=0;
CO_HIT.push(
 ['vega','focus','블루 스리, 맞았다. 괜찮아, 보호막이 받았어. 맞는 건 맞아 봐야 안다. 대신 같은 자리에서 두 번은 맞지 마.','Blue Three, you took one. It\'s fine, the shield ate it. You only learn hits by taking them. Just don\'t take two in the same spot.'],
 ['vega','base','조종간을 주먹으로 쥐고 있지. 세 손가락. 네가 쥐는 만큼 기체도 굳는다.','You\'ve got a fist on that stick. Three fingers. The ship stiffens exactly as hard as you grip.'],
 ['vega','focus','탄을 보지 말고 탄 사이를 봐. 길은 늘 비어 있는 데 있다.','Don\'t watch the rounds, watch the gaps between them. The way out is always where nothing is.'],
 ['aria','worry','조종사님의 조종 입력이 평균보다 1.8배 많습니다. …조금 덜 움직이셔도 됩니다.','Pilot, your control inputs are 1.8 times the average. ...You can move a little less.'],
 ['vega','smile','블루 스리, 또 그 자리다. 그 자리는 이제 네 자리가 아니야. 옮겨. …그래, 거기.','Blue Three, same spot again. That spot isn\'t yours anymore. Move. ...There, that\'s it.'],
 ['vega','base','숨 참고 있지. 발가락 한번 움직여 봐. 발가락이 풀리면 손도 풀린다. 교관들이 백 년째 쓰는 방법이야.','You\'re holding your breath. Wiggle your toes. When the toes loosen, the hands follow. Instructors have used that trick for a hundred years.'],
 ['vega','focus','좋아. 아까보다 반 박자 빨랐어. 봤지, 너 할 수 있는 놈이야.','Good. Half a beat faster than before. See? You can do this.']);

/* ---------- 테오 격추 → 주인공의 긴장 ---------- */
fsTeoStart=function(){const T=fsMate('teo');if(!T||T.st!=='fly'||!mid)return;FS.teoDone=true;fsS().seen.teo=1;try{persist();}catch(e){}TP.done=true;tuEnd(true);
 const src=()=>{const w=mid&&mid.core?mid.core.wp:V3(0,3,-40);return V3(w.x,w.y,w.z);};
 fsqRun([
  {fn:()=>{fsHold(true);tsTarget=.7;T.push=true;},say:['teo','joy','중형기 코어 보여요! 지금이면 잡아요— 블루 투, 들어갑니다!','I can see its core! We can get it now— Blue Two, going in!'],dur:2.2},
  {say:['vega','alert','블루 투, 안 돼! 대형으로 돌아와!','Blue Two, no! Get back in formation!'],dur:1.5},
  {fn:()=>{tsTarget=.55;teleLine(src(),T.g.position.clone(),1.1,0xff3040,.1,null,t=>{t.b.copy(T.g.position);});},say:['aria','alert','블루 투, 조준당했습니다! 회피하세요!','Blue Two, you are being targeted! Evade!'],dur:1.25},
  {fn:()=>{const p=T.g.position,w=src();fsBeam(w,V3(p.x,p.y,p.z),0xff3040,.55,.45);explode(p.x,p.y,p.z,2.2,[1,.6,.2],0xff8040);flare(p.x,p.y,p.z,20,0xffa060,.5);shake(.9);tsTarget=.4;try{SFX.boom&&SFX.boom(p.x);}catch(e){}T.push=false;T.st='hurt';
    /* 눈앞에서 동료가 맞는 순간부터 심박이 오른다 */nvStart(60,{bpm:150});},wait:.5},
  {say:['teo','alert','맞았어요! 엔진 출력이 안 올라가요! 조종간이— 말을 안 들어요!','I\'m hit! Engine won\'t spool! The stick— it won\'t answer!']},
  {say:['vega','alert','블루 투, 탈출해.','Blue Two, eject.'],dur:1.8},
  {say:['teo','worry','아직 날 수 있어요! 한 바퀴만 더 돌면—','I can still fly! One more turn and—'],dur:2.4},
  {say:['vega','resolve','블루 투. 명령이다. 손잡이 당겨.','Blue Two. That\'s an order. Pull the handle.'],dur:2.4},
  {fn:()=>{fsTeoEject(T);nvStart(60,{bpm:176});},hide:1,wait:1.4},
  {say:['teo','smile','…종이별이 먼저 나갔어요. 길 안내는 쟤가 하겠죠.','...The paper star went first. Guess it\'s leading the way.']},
  {say:['sera','focus','탈출 포드 신호 확인. 생체 신호 정상이에요. …살아 있어요.','Escape pod beacon confirmed. Vitals normal. ...He\'s alive.']},
  {say:['aria','alert','조종사님 심박 수 176. 145를 넘으면 손이 말을 안 듣고, 175를 넘으면 시야가 좁아집니다. …지금 좁아지고 있습니다.','Pilot, heart rate 176. Past 145 the hands stop obeying. Past 175 the vision narrows. ...Yours is narrowing now.'],dur:4.6},
  {say:['vega','focus','블루 스리. 내 목소리 들리지. 대답 안 해도 돼. 듣기만 해.','Blue Three. You can hear me. Don\'t answer. Just listen.'],dur:3},
  {say:['vega','base','시야가 좁아지고 소리가 멀어지지. 고장 난 게 아니야. 몸이 널 살리려고 그러는 거다. 나도 첫 출격 때 그랬어.','Your vision\'s closing in and the sound\'s going far away. Nothing\'s broken. That\'s your body trying to keep you alive. Mine did the same on my first sortie.'],dur:5},
  {say:['vega','focus','머릿속이 꽉 찼을 거다. 조종사들은 그걸 "헬멧에 불났다"고 해. 불 끄는 법은 하나야. 한 번에 하나만 해. 지금은 숨만 쉬어.','Your head is jammed full. Pilots call it a helmet fire. There\'s one way to put it out. One thing at a time. Right now, just breathe.'],dur:5.4},
  {fn:()=>{NV2.bpm=150;},say:['vega','base','넷 셀 동안 들이마셔. …넷 멈추고. …넷 내쉬어. 그래, 그거야.','In for four. ...Hold for four. ...Out for four. Yes. That\'s it.'],dur:5},
  {fn:()=>{NV.t=Math.min(NV.t,9);NV2.bpm=128;},say:['vega','focus','테오는 살아 있다. 포드는 함대가 줍는다. 넌 돌아보지 말고 내 날개만 봐. 저놈은 내가 맡는다.','Teo is alive. The fleet picks up pods. Don\'t look back, just watch my wing. That thing is mine.'],dur:4.4}
 ],()=>{fsHold(false);mdTo(1);NV.t=Math.min(NV.t,7);NV2.cap=.45;});};

/* ---------- 테오 이후 ~ 헬리오스 전 ---------- */
FS_AFTER.length=0;
FS_AFTER.push(
 [7,'vega','base','블루 스리. 이제 둘이다. 둘이면 편대가 아니라 짝이야. 내 꼬리는 네가 보고, 네 꼬리는 내가 본다.','Blue Three. Two of us now. Two isn\'t a flight, it\'s a pair. You watch my tail, I watch yours.'],
 [14,'vega','smile','아까 손 떨린 거, 부끄러워할 거 없다. 나는 첫 출격 때 조종석에 토했어. 정비사가 한 달 동안 말을 안 걸더라.','Your hands shaking back there, nothing to be ashamed of. I threw up in my cockpit on my first sortie. My mechanic didn\'t speak to me for a month.'],
 [21,'vega','base','얼어붙는 건 겁쟁이라서가 아니야. 몸이 아직 이 일을 모르는 거다. 열 번 나가면 몸이 먼저 안다. 그때까지는 내가 대신 안다.','Freezing up doesn\'t make you a coward. Your body just doesn\'t know this job yet. Ten sorties in, it\'ll know before you do. Until then, I know it for you.'],
 [27,'sera','doubt','관문 쪽 중력파 급증. 큰 게 넘어오고 있어요. …형상 대조 중이에요.','Gravity spike at the gate. Something big is coming through. ...Running a silhouette match.'],
 [32,'sera','alert','헬리오스급 전함이에요. 함대가 아니라… 전함 한 척이 혼자 넘어왔어요.','It\'s a Helios-class battleship. Not a fleet... one battleship, alone.'],
 [37,'raven','command','블루 편대, 정찰은 거기까지다. 기록 전송하고 즉시 귀환해라. 교전 금지.','Blue Flight, recon is over. Send the logs and return at once. Do not engage.'],
 [42,'vega','focus','블루 원 수신. 블루 스리, 귀환한다. 내 오른쪽에 붙어.','Blue One copies. Blue Three, we\'re going home. Stay on my right.'],
 [48,'aria','alert','귀환 항로에 적 차단 편대. …헬리오스가 퇴로를 막고 있습니다.','Enemy blocking flight on our return lane. ...The Helios is cutting off our retreat.'],
 [53,'vega','focus','…늦었네. 블루 스리, 잘 들어. 저건 이길 상대가 아니야. 틈이 열리면 빠져나간다. 그게 이번 싸움의 전부다.','...Too late. Blue Three, listen. That\'s not something we beat. When a gap opens, we slip through. That\'s the whole fight.'],
 [59.5,'vega','base','그리고 긴장하지 마. 긴장은 내가 한다. 넌 숨 쉬고, 발가락 움직이고, 내 날개만 봐. 셋만 해.','And don\'t tense up. I\'ll do the worrying. You breathe, wiggle your toes, and watch my wing. Just those three.']);
/* 헬리오스 교전 중에도 베가는 계속 긴장을 풀어 준다 */
const HB={t:0,i:0};
const HB_L=[
 [13,'vega','base','블루 스리, 어깨가 귀까지 올라가 있을 거다. 내려. 긴장하지 마. 넌 지금 잘하고 있어.','Blue Three, your shoulders are up by your ears. Drop them. Don\'t tense up. You\'re doing fine.'],
 [25,'vega','focus','좋아, 그 박자야. 긴장하지 말고 그대로. 오늘 네 탓인 건 하나도 없다. 신병 둘을 데리고 나온 건 나야.','Good, that\'s the rhythm. Stay loose, just like that. Nothing today is on you. I\'m the one who brought two rookies out here.'],
 [37,'vega','base','손에 힘 들어갔지. 세 손가락. 숨. 발가락. 순서대로 해.','Your grip\'s creeping back. Three fingers. Breath. Toes. In that order.']];
function hbTick(d){if(!boss||boss.st!=='fight'||FS.vegaDone||FSQ.on||!FS.on||!fsMate('vega')||fsMate('vega').st!=='fly'){if(!boss){HB.t=0;HB.i=0;}return;}HB.t+=d;
 const L=HB_L[HB.i];if(L&&HB.t>=L[0]){HB.i++;fsSay('hb'+HB.i,L[1],L[2],L[3],L[4],{pri:6,dur:4.6});}}

/* ---------- 베가 — 헬리오스 ---------- */
fsVegaStart=function(){const V=fsMate('vega');if(!V||V.st!=='fly'||!boss)return;FS.vegaDone=true;fsS().seen.vega=1;try{persist();}catch(e){}tuEnd(true);
 const E=FS.vq={V,prow:fsProw()};
 fsqRun([
  /* ① 와이드: 거대한 함수 주포가 숨을 들이마신다 — 그 순간 긴장이 되돌아온다 */
  {fn:()=>{fsHold(true);tsTarget=.45;E.prow=fsProw();FS.lockP={x:P.x,y:P.y};FS.cam=E.want='wideH';mdTo(.35);vgOrb(E);nvStart(90,{bpm:184,freeze:true});
    E.ret=fsReticle();E.sight=fsBeam(E.prow,V3(P.x,P.y,0),0xff2020,.07,99);
    fsqFx(d=>{if(!E.sight)return false;E.sight.material.opacity=.45+.4*Math.abs(Math.sin(performance.now()*.012));placeLine(E.sight,E.prow,V3(P.x,P.y,0),.07);});
    try{SFX.charge&&SFX.charge(2.4,0,.1);SFX.alarm&&SFX.alarm();SFX.misLock&&SFX.misLock();}catch(e){}},
   say:['sera','alert','헬리오스 함수 주포 충전— 조준 대상… 블루 스리예요!','Helios prow cannon charging— target is... Blue Three!'],dur:2.4},
  /* ② 조종석: 손이 다시 굳는다 */
  {fn:()=>{FS.cam=E.want='cockpit';},say:['aria','alert','조종사님 심박 수 184! 시야 협착, 조종 입력 없음— 조종사님, 손이 굳었습니다!','Pilot, heart rate 184! Tunnel vision, no control input— Pilot, your hands have locked!'],dur:3},
  /* ③ 베가: 끝까지 긴장을 풀어 주려 한다 */
  {fn:()=>{FS.cam=E.want='vegaCU';mdTo(.2);},say:['vega','focus','블루 스리, 긴장 풀어. 발가락. 발가락부터 움직여.','Blue Three, ease off. Toes. Move your toes first.'],dur:2.4},
  {say:['vega','base','…안 움직이지. 괜찮아. 처음엔 다 그래. 네 잘못이 아니야.','...They won\'t move. It\'s all right. Everyone\'s first time goes like this. It isn\'t your fault.'],dur:3.2},
  {fn:()=>{FS.cam=E.want='cockpit';},say:['vega','focus','넷 세. 들이마셔.','Count four. Breathe in.'],dur:2},
  {fn:()=>{FS.cam=E.want='vegaCU';},say:['vega','resolve','…내쉬어. 손 놔도 돼. 이번 건 내가 맡는다.','...And out. You can let go. I\'ve got this one.'],dur:2.6},
  /* ④ 측면 추적: 발사 · 가로막기 */
  {fn:()=>{mdTo(0);E.want=null;FS.cam='side';NV2.blk=0;NV2.blkT=9;fsFireIntercept(E);},hide:1,wait:2.7},
  /* ⑤ 불타는 베가 */
  {fn:()=>{fsqShow(null);FS.cam=E.want='vegaCU';tsTarget=.4;NV2.freeze=false;NV2.bpm=160;NV2.blkT=2.5;},say:['vega','worry','…들이마시면 쏘고, 내쉬면 피한다고 가르쳤지. 미안. 선생이 먼저 규칙을 어겼네.','...Inhale, it fires. Exhale, you dodge. That\'s what I taught you. Sorry. Teacher broke her own rule first.'],dur:4.2},
  {fn:()=>{V.burn=true;},say:['sera','alert','블루 원 손상 92퍼센트! 사출 장치가 반응하지 않아요!','Blue One, ninety-two percent damage! The ejector isn\'t responding!']},
  /* ⑥ 어깨 너머 — 반전 */
  {fn:()=>{FS.cam=E.want='ots';mdTo(.25);NV2.cap=.42;NV2.bpm=156;},say:['aria','focus','…블루 원의 피격 기록을 다시 확인했습니다. 열두 해 동안 한 번도 안 맞은 게 아닙니다.','...I have re-checked Blue One\'s damage record. It is not zero in twelve years.'],dur:3.6},
  {say:['aria','worry','편대원 대신 맞은 기록이 마흔일곱 번. 전부 본인의 「기동 실수」로 보고되어 있었습니다. …오늘이 마흔여덟 번째입니다.','Forty-seven hits taken in place of a wingman. Every one filed as her own "maneuvering error." ...Today is the forty-eighth.'],dur:5.2},
  {say:['raven','alert','베가. 탈출해라. 명령이다.','Vega. Eject. That is an order.'],dur:2.2},
  {say:['vega','smile','사령관님 명령은 12년 동안 늘 "돌아와라"였죠. 오늘 처음으로 못 지키네요.','For twelve years your order was always "come home," sir. Today\'s the first time I can\'t keep it.']},
  {fn:()=>{FS.cam=E.want='vegaCU';},say:['vega','base','블루 스리, 방금 얼어붙은 거, 부끄러워하지 마. 다음엔 발가락부터 움직여. 그럼 손이 따라온다. 그거 하나만 기억해.','Blue Three, don\'t be ashamed that you froze. Next time, move your toes first. The hands will follow. Remember just that one thing.'],dur:5.2},
  {say:['vega','focus','그리고 정찰 기록 갖고 있지. 넌 그걸 들고 돌아가. 그게 임무야. 내 몫까지.','And you have the recon log. You carry it home. That\'s the mission. Mine too.'],dur:3.8},
  /* ⑦ 로우 앵글: 잔탄 전부 포구로 */
  {fn:()=>{FS.cam=E.want='lowH';mdTo(.45);},say:['vega','focus','잔탄 전부 포구에 넣겠습니다. 앞니 좀 빼 드리죠.','Putting everything I have left down its muzzle. Let\'s knock out a few teeth.'],dur:2.4},
  {fn:()=>fsVegaSalvo(E),hide:1,wait:2.4},
  {say:['vega','base','…들어갔다. 보호막도 같이 날아갔어.','...It went in. Took the shield with it.'],dur:2.6},
  /* ⑧ 이름 */
  {fn:()=>{FS.cam=E.want='name';mdTo(.12);tsTarget=.18;NV2.cap=.22;NV2.bpm=132;},say:['vega','focus','블루 스리.','Blue Three.'],dur:1.9},
  {say:['vega','smile','규칙 기억하지. 이름은 돌아와서 부른다.','You remember the rule. Names are for when we get home.'],dur:3},
  {say:['vega','resolve','난 못 돌아가니까, 지금 부를게. {N}.','I\'m not getting home, so I\'ll say it now. {N}.'],dur:4},
  {say:['vega','smile','좋은 이름이네. 오래 써.','Good name. Wear it a long time.'],dur:3.2},
  /* ⑨ 폭발 → 롱숏 */
  {fn:()=>{const p=V.g.position.clone();E.dash=false;scene.remove(V.g);V.st='gone';fsqShow(null);tsTarget=.25;mdTo(0);NV.t=0;
    explode(p.x,p.y,p.z,4.4,[1,.85,.7],0xffffff);for(let i=0;i<5;i++)ring(p.x,p.y,p.z,2+i*1.7,i%2?0x8fe3ff:0xffffff,.7+i*.22);flare(p.x,p.y,p.z,70,0xffe0c0,1);spawnDebris(p.x,p.y,p.z,26,3);flash(.7);shake(1.8);try{SFX.boom&&SFX.boom(0);}catch(e){}},hide:1,wait:2},
  {fn:()=>{FS.cam=E.want='wideAfter';},nar:['통신이 끊겼다. 블루 원의 불빛이 꺼졌다. 성운은 아무 일도 없었다는 듯 계속 아름다웠다.','The channel went dead. Blue One\'s light went out. The nebula went on being beautiful, as if nothing had happened.'],dur:4.8},
  {fn:()=>{mdTo(.6);},say:['raven','resolve','…블루 스리. 지금부터 네가 블루 원이다. 끝내라.','...Blue Three. As of now, you are Blue One. Finish it.'],dur:3.4}
 ],()=>{E.want=null;fsHold(false);FS.buff=true;mdTo(1);NV.t=0;try{if(E.tl&&E.tl.m)E.tl.m.visible=false;}catch(e){}
  banner(cmKo()?'호출부호 계승 · 블루 원':'CALLSIGN INHERITED · BLUE ONE',cmKo()?'헬리오스 보호막 붕괴 — 화력 +30%':'Helios shield down — firepower +30%','#8fe3ff');try{SFX.tierUp&&SFX.tierUp();}catch(e){}
  if(boss)boss.ultT=Math.max(boss.ultT||0,12);
  setTimeout(()=>{if(boss&&FS.buff)fsSay('teo_mb','teo','worry','블루 스리… 아니, 블루 원. 나 의무실이야. 편대장님 신호가 안 잡혀. …부탁이야. 끝내 줘.','Blue Three... no, Blue One. I\'m in medbay. I can\'t raise the Major. ...Please. Finish it.',{pri:7,dur:4.8});},5500);});};

/* ---------- 이야기 탭 다시 보기 ---------- */
fsTeoScript=function(){return[
 fS('teo','joy','중형기 코어 보여요! 지금이면 잡아요— 블루 투, 들어갑니다!','I can see its core! We can get it now— Blue Two, going in!'),
 fR('vega','alert','블루 투, 안 돼! 대형으로 돌아와!','Blue Two, no! Get back in formation!'),
 fS('aria','alert','블루 투, 조준당했습니다! 회피하세요!','Blue Two, you are being targeted! Evade!'),
 fS('teo','alert','맞았어요! 엔진 출력이 안 올라가요! 조종간이— 말을 안 들어요!','I\'m hit! Engine won\'t spool! The stick— it won\'t answer!'),
 fR('vega','alert','블루 투, 탈출해.','Blue Two, eject.'),
 fS('teo','worry','아직 날 수 있어요! 한 바퀴만 더 돌면—','I can still fly! One more turn and—'),
 fR('vega','resolve','블루 투. 명령이다. 손잡이 당겨.','Blue Two. That\'s an order. Pull the handle.'),
 fN('조종석 덮개가 날아갔다. 종이별 하나가 먼저 빠져나가 성운 속으로 사라졌고, 그 뒤를 탈출 포드가 따랐다.','The canopy blew. A paper star slipped out first and vanished into the nebula. The escape pod followed.'),
 fS('teo','smile','…종이별이 먼저 나갔어요. 길 안내는 쟤가 하겠죠.','...The paper star went first. Guess it\'s leading the way.'),
 fS('sera','focus','탈출 포드 신호 확인. 생체 신호 정상이에요. …살아 있어요.','Escape pod beacon confirmed. Vitals normal. ...He\'s alive.'),
 fS('aria','alert','조종사님 심박 수 176. 145를 넘으면 손이 말을 안 듣고, 175를 넘으면 시야가 좁아집니다. …지금 좁아지고 있습니다.','Pilot, heart rate 176. Past 145 the hands stop obeying. Past 175 the vision narrows. ...Yours is narrowing now.'),
 fR('vega','focus','블루 스리. 내 목소리 들리지. 대답 안 해도 돼. 듣기만 해.','Blue Three. You can hear me. Don\'t answer. Just listen.'),
 fR('vega','base','시야가 좁아지고 소리가 멀어지지. 고장 난 게 아니야. 몸이 널 살리려고 그러는 거다. 나도 첫 출격 때 그랬어.','Your vision\'s closing in and the sound\'s going far away. Nothing\'s broken. That\'s your body trying to keep you alive. Mine did the same on my first sortie.'),
 fR('vega','focus','머릿속이 꽉 찼을 거다. 조종사들은 그걸 "헬멧에 불났다"고 해. 불 끄는 법은 하나야. 한 번에 하나만 해. 지금은 숨만 쉬어.','Your head is jammed full. Pilots call it a helmet fire. There\'s one way to put it out. One thing at a time. Right now, just breathe.'),
 fR('vega','base','넷 셀 동안 들이마셔. …넷 멈추고. …넷 내쉬어. 그래, 그거야.','In for four. ...Hold for four. ...Out for four. Yes. That\'s it.'),
 fR('vega','focus','테오는 살아 있다. 포드는 함대가 줍는다. 넌 돌아보지 말고 내 날개만 봐. 저놈은 내가 맡는다.','Teo is alive. The fleet picks up pods. Don\'t look back, just watch my wing. That thing is mine.')];};
fsVegaScript=function(){return[
 fS('sera','alert','헬리오스 함수 주포 충전— 조준 대상… 블루 스리예요!','Helios prow cannon charging— target is... Blue Three!'),
 fS('aria','alert','조종사님 심박 수 184! 시야 협착, 조종 입력 없음— 조종사님, 손이 굳었습니다!','Pilot, heart rate 184! Tunnel vision, no control input— Pilot, your hands have locked!'),
 fR('vega','focus','블루 스리, 긴장 풀어. 발가락. 발가락부터 움직여.','Blue Three, ease off. Toes. Move your toes first.'),
 fR('vega','base','…안 움직이지. 괜찮아. 처음엔 다 그래. 네 잘못이 아니야.','...They won\'t move. It\'s all right. Everyone\'s first time goes like this. It isn\'t your fault.'),
 fR('vega','focus','넷 세. 들이마셔.','Count four. Breathe in.'),
 fR('vega','resolve','…내쉬어. 손 놔도 돼. 이번 건 내가 맡는다.','...And out. You can let go. I\'ve got this one.'),
 fN('헬리오스의 함수 주포가 숨을 내쉬었다. 그 앞에, 블루 원이 있었다.','Helios\'s prow cannon breathed out. Blue One was in front of it.'),
 fR('vega','worry','…들이마시면 쏘고, 내쉬면 피한다고 가르쳤지. 미안. 선생이 먼저 규칙을 어겼네.','...Inhale, it fires. Exhale, you dodge. That\'s what I taught you. Sorry. Teacher broke her own rule first.'),
 fS('sera','alert','블루 원 손상 92퍼센트! 사출 장치가 반응하지 않아요!','Blue One, ninety-two percent damage! The ejector isn\'t responding!'),
 fS('aria','focus','…블루 원의 피격 기록을 다시 확인했습니다. 열두 해 동안 한 번도 안 맞은 게 아닙니다.','...I have re-checked Blue One\'s damage record. It is not zero in twelve years.'),
 fS('aria','worry','편대원 대신 맞은 기록이 마흔일곱 번. 전부 본인의 「기동 실수」로 보고되어 있었습니다. …오늘이 마흔여덟 번째입니다.','Forty-seven hits taken in place of a wingman. Every one filed as her own "maneuvering error." ...Today is the forty-eighth.'),
 fS('raven','alert','베가. 탈출해라. 명령이다.','Vega. Eject. That is an order.'),
 fR('vega','smile','사령관님 명령은 12년 동안 늘 "돌아와라"였죠. 오늘 처음으로 못 지키네요.','For twelve years your order was always "come home," sir. Today\'s the first time I can\'t keep it.'),
 fR('vega','base','블루 스리, 방금 얼어붙은 거, 부끄러워하지 마. 다음엔 발가락부터 움직여. 그럼 손이 따라온다. 그거 하나만 기억해.','Blue Three, don\'t be ashamed that you froze. Next time, move your toes first. The hands will follow. Remember just that one thing.'),
 fR('vega','focus','그리고 정찰 기록 갖고 있지. 넌 그걸 들고 돌아가. 그게 임무야. 내 몫까지.','And you have the recon log. You carry it home. That\'s the mission. Mine too.'),
 fR('vega','focus','잔탄 전부 포구에 넣겠습니다. 앞니 좀 빼 드리죠.','Putting everything I have left down its muzzle. Let\'s knock out a few teeth.'),
 fR('vega','focus','블루 스리.','Blue Three.'),
 fR('vega','smile','규칙 기억하지. 이름은 돌아와서 부른다.','You remember the rule. Names are for when we get home.'),
 fR('vega','resolve','난 못 돌아가니까, 지금 부를게. {N}.','I\'m not getting home, so I\'ll say it now. {N}.'),
 fR('vega','smile','좋은 이름이네. 오래 써.','Good name. Wear it a long time.'),
 fN('통신이 끊겼다. 블루 원의 불빛이 꺼졌다. 성운은 아무 일도 없었다는 듯 계속 아름다웠다.','The channel went dead. Blue One\'s light went out. The nebula went on being beautiful, as if nothing had happened.'),
 fS('raven','resolve','…블루 스리. 지금부터 네가 블루 원이다. 끝내라.','...Blue Three. As of now, you are Blue One. Finish it.')];};

/* ================= 매 프레임 ================= */
let S5_T=performance.now();
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);const now=performance.now(),rd=Math.min(.05,(now-S5_T)/1000);S5_T=now;
 try{tuTick(rd);}catch(e){console.warn('tu',e);tuEnd(true);}
 try{vsTick(d,spd);}catch(e){console.warn('vs',e);vsKill();}
 try{if(play)hbTick(d);}catch(e){}};}
window.__armada.story155={TU,NV2,VSH5,HB};
