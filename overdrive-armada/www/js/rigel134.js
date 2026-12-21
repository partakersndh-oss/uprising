/* v27.5 — 리겔 강화: 「교대 검증 훈련」 · 주인공 강화도만큼 강해짐 · 유도 미사일 · 다중 레이저 · 시그니처 「진홍 성좌」
   ① 도전하는 이유: 제1함대 규정 제7조 — 방어선은 검증을 통과한 교대에게만 넘긴다. 검증관은 살아남은 마지막 요격대장 리겔.
      결투 = 「교대 검증 훈련 제N차」. 차수마다 과목(기초 → 탄막 → 유도탄 → 다중 광선 → 시그니처 → 종합)이 있고,
      시작할 때 과목을 말해 주고, 끝나면 평가(S~C)와 다음 과목을 알려 주고 떠남 → 그래서 계속 다시 찾아옴
   ② 강화도 맞춤: 주인공의 실제 화력(초당 피해)에 맞춰 리겔 체력을 잡고, 함급·무기 레벨·편대·업그레이드로 「강화도」를 계산해
      공격 간격·미사일 수·레이저 수가 늘어남
   ③ 새 공격: 유도 미사일 일제 발사(4~10발, 좌우로 퍼졌다가 따라옴) · 다중 레이저(3~6줄 동시, 사이에 피할 틈)
   ④ 시그니처 「진홍 성좌」: 체력 55%(그리고 2차 이후 22%)에서 — 붉은 별 7개가 주인공 주위에 박히고 별을 잇는 광선이 두 번(별 모양이 바뀜)
      → 마무리 미사일 일제 발사. 가운데와 바깥 모서리에 피할 자리가 있음 */
'use strict';
const RK={beams:[],sig:null,busy:0,n:0,stars:[],trial:0};
const RK_SUBJ=[['기초 — 사격과 회피','Basics — fire & evade'],['탄막 — 부채꼴 사이의 틈','Spread fire — the gaps'],['유도탄 — 끝까지 따라오는 것','Homing — what follows you'],['다중 광선 — 동시에 오는 빛','Multi-laser — light all at once'],['시그니처 — 진홍 성좌','Signature — Crimson Constellation'],['종합 — 전부','Final — everything']];
const RK_BRIEF=[['교대 검증 제1차. 과목은 기초다. 쏘고, 피하고, 살아남아. 그게 전부야.','Relief trial one. Basics. Shoot, dodge, survive. That\'s all.'],
 ['제2차 검증. 과목은 탄막이다. 탄을 보지 말고 탄 사이를 봐.','Trial two. Spread fire. Don\'t look at the bullets — look between them.'],
 ['제3차. 과목은 유도탄. 끝까지 따라온다. 마지막 순간에 꺾어.','Trial three. Homing missiles. They follow to the end. Break at the last second.'],
 ['제4차. 과목은 다중 광선. 빛은 한 줄로 오지 않아. 틈은 늘 하나 남겨 둔다.','Trial four. Multi-laser. Light never comes one beam at a time. I always leave one gap.'],
 ['제5차. 과목은 내 시그니처, 진홍 성좌다. 별이 박히면 가운데를 찾아.','Trial five. My signature — Crimson Constellation. When the stars land, find the center.'],
 ['종합 검증이다. 배운 거 전부 꺼내. 나도 전부 꺼낸다.','Final trial. Bring out everything you learned. So will I.']];
function rkPw(){let up=0;try{for(const k in save.up)up+=save.up[k]||0;}catch(e){}
 return clamp(((P.tier||1)-1)/3*.3+((P.wlv||1)-1)/7*.28+Math.min(1,(wing.length||0)/16)*.2+Math.min(1,up/34)*.22,0,1);}
/* ---------- 시작: 차수·과목·체력 맞춤 ---------- */
{const _st=rdStart;rdStart=function(){const r=_st.apply(this,arguments);if(!RD.on||!mid)return r;const b=mid,s=save.rv||{};
  RK.trial=(s.n||0)+1;RD.pw=rkPw();RK.sig=null;RK.busy=0;RK.n=0;RK.s55=RK.s22=false;rkHide();
  const dps=(window.__armada&&window.__armada.sc65&&window.__armada.sc65.dps)||0,lv=RD.lv||0;
  const want=dps*(24+3*lv)*(1+.35*RD.pw);if(want>b.max){b.max=b.hp=Math.round(Math.min(want,b.max*4.5));}
  const ko=cmKo(),S=RK_SUBJ[Math.min(5,RK.trial-1)],k=document.querySelector('#rdHud .k');if(k)k.textContent=(ko?'교대 검증 훈련 ':'RELIEF TRIAL ')+'№'+RK.trial+' · '+(ko?S[0]:S[1]);
  RK.briefed=false;return r;};}
/* ---------- 공격 선택 ---------- */
{const _ra=rdAttack;rdAttack=function(){if(RK.busy||RK.sig)return;RK.n++;const lv=RD.lv||0,pw=RD.pw||0,t=RK.trial;
  const canM=lv>=1||pw>.22||t>=3,canL=lv>=2||pw>.38||t>=4;const n=RK.n;let k='orig';
  if(canL&&n%5===4)k='laser';else if(canM&&n%3===2)k='missile';else if(canL&&pw>.6&&n%4===1)k='laser';else if(canM&&pw>.5&&n%4===3)k='missile';
  if(k==='missile')rkMissiles(4+Math.round(pw*4)+(lv>=3?2:0));else if(k==='laser')rkLasers(3+Math.round(pw*2)+(lv>=4?1:0));else _ra.apply(this,arguments);
  RD.fireT*=(1-.38*pw);};}
/* 유도 미사일 */
function rkMissiles(N){RK.busy=.5+N*.07;try{SFX.lockon&&SFX.lockon(.6);}catch(e){}ring(P.x,P.y,0,1.6,0xff6a40,.35);const g=mid.g;
 for(let i=0;i<N;i++)setTimeout(()=>{if(!RD.on||!mid||mid.st!=='fight'||state!=='play')return;const p=mid.g.position,s=i%2?1:-1,sp=rnd(.6,1);
  const x=p.x+s*1.6,y=p.y-.3,z=p.z+1;fireEB(x,y,z,s*(9+i*1.2)*sp,rnd(2,7)*(i%3?1:-1),14,'b',{home:1.05});flare(x,y,z,4,0xffa050,.2);for(let q=0;q<5;q++)sparks.spawn(x,y,z,s*rnd(2,6),rnd(-2,2),rnd(0,4),1.8,.8,.3,.25,.35,1);try{SFX.eshot&&SFX.eshot(x);}catch(e){}},i*70);
 if(!RK.mSaid){RK.mSaid=1;try{rvSay('rk_m','rigel',['유도탄이다. 꺾어 봐.','Missiles. Shake them.'],'smirk',{pri:5,dur:2.4});}catch(e){}}}
/* 다중 레이저 */
function rkBeam(a,b,w,col,t){let m=RK.beams.find(x=>!x.visible);if(!m){if(RK.beams.length>=24)return;m=new THREE.Mesh(lineGeo,basicAdd(0xff3048,.95));scene.add(m);RK.beams.push(m);}m.visible=true;m.userData.sig=0;m.material.color.setHex(col);m.userData.t=t;m.userData.t0=t;placeLine(m,a,b,w);m.material.opacity=.95;return m;}
function rkLasers(N){RK.busy=1.3;const vert=Math.random()<.35,gap=3.4,c0=vert?P.y:P.x;const off=Math.random()<.5?0:gap/2;try{SFX.charge&&SFX.charge(.9,mid.g.position.x,.06);}catch(e){}
 for(let i=0;i<N;i++){const o=(i-(N-1)/2)*gap+off,tx=vert?clamp(P.x+rnd(-1,1),-BX,BX):clamp(c0+o,-BX-1,BX+1),ty=vert?clamp(c0+o*.6,BYL-1,BYH+1):clamp(P.y+rnd(-.5,.5),BYL,BYH);
  const[nx,ny,nz]=rdNose();teleLine(V3(nx,ny,nz),V3(tx,ty,0),.85,0xff2a40,.045,()=>{if(!RD.on||!mid||mid.st!=='fight')return;const[ax,ay,az]=rdNose();const A=V3(ax,ay,az),Bp=V3(tx,ty,0);_v.subVectors(Bp,A).normalize();const E=Bp.clone().addScaledVector(_v,8);
    rkBeam(A,E,.32,0xff3048,.28);rkBeam(A,E,.11,0xffffff,.28);flare(ax,ay,az,8,0xff5060,.25);try{SFX.rail&&SFX.rail(ax);}catch(e){}
    if(P.alive&&Math.abs(P.x-tx)<1.05&&Math.abs(P.y-ty)<1.05)hurt(18);for(let j=wing.length-1;j>=0;j--){const w=wing[j].m.position;if(Math.abs(w.x-tx)<.9&&Math.abs(w.y-ty)<.9)removeWing(j);}},
   t=>{const[ax,ay,az]=rdNose();t.a.set(ax,ay,az);});}
 if(!RK.lSaid){RK.lSaid=1;try{rvSay('rk_l','rigel',['빛은 한 줄로 오지 않아.','Light doesn\'t come one beam at a time.'],'serious',{pri:5,dur:2.4});}catch(e){}}}
/* ---------- 시그니처 「진홍 성좌」 ---------- */
function rkStarsMake(){if(RK.stars.length)return;for(let i=0;i<7;i++){const s=glow(0xff4058,3,1,true);s.visible=false;scene.add(s);const c=glow(0xffffff,1.2,1,true);c.visible=false;scene.add(c);RK.stars.push({s,c});}}
function rkHide(){for(const m of RK.beams)m.visible=false;for(const st of RK.stars){st.s.visible=st.c.visible=false;}}
function rkSigStart(){RK.sig={t:0,ph:0,a0:rnd(0,TAU),cx:clamp(P.x,-3,3),cy:clamp(P.y,0,3),hitT:0};RK.busy=99;RD.q.length=0;RD.tele=0;RD.dash=null;RD.wpT=99;RD.tx=0;RD.ty=3;RD.tz=-54;rkStarsMake();
 const ko=cmKo();banner(ko?'시그니처 · 진홍 성좌':'SIGNATURE · CRIMSON CONSTELLATION',ko?'별이 박히면 별을 잇는 광선이 온다 — 가운데나 바깥 모서리로':'Beams will link the stars — find the center or the outer corners','#ff3a4a');
 flash(.22);shake(.6);slowmo(.45,.6);try{SFX.alarm&&SFX.alarm();}catch(e){}
 try{rvSay('rk_sig'+(RK.s22?'2':'1'),'rigel',RK.s22?['한 번 더. 이번엔 별이 더 촘촘하다.','Once more. The stars are tighter this time.']:['보여 주지. 3년 동안 혼자 그린 별자리다.','Let me show you. A constellation I drew alone for three years.'],'serious',{pri:7,dur:3.4});}catch(e){}}
function rkStarPos(i,sig,step){const a=sig.a0+sig.t*.22+i*TAU/7;return[sig.cx+Math.cos(a)*6.4*1.3,sig.cy+Math.sin(a)*6.4];}
function rkSeg(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy;let t=((px-ax)*dx+(py-ay)*dy)/L2;t=clamp(t,0,1);return Math.hypot(px-ax-dx*t,py-ay-dy*t);}
function rkSigTick(d){const S=RK.sig;S.t+=d;S.hitT-=d;
 /* 단계: 0 별 박힘(1.0) → 1 예고 {7/2}(1.1) → 2 발사(1.2) → 3 쉼(.4) → 4 예고 {7/3}(1.0) → 5 발사(1.2) → 6 마무리 미사일 → 끝 */
 const D=[1,1.1,1.2,.4,1,1.2,1];let acc=0,ph=0;for(;ph<D.length;ph++){if(S.t<acc+D[ph])break;acc+=D[ph];}const k=(S.t-acc)/(D[ph]||1);
 if(ph>=D.length){rkHide();RK.sig=null;RK.busy=.8;RD.wpT=0;RD.fireT=1.2;return;}
 if(ph!==S.ph){S.ph=ph;if(ph===2||ph===5){shake(.5);flash(.12);try{SFX.beam&&SFX.beam(1.2,0);}catch(e){}}if(ph===6)rkMissiles(6+Math.round((RD.pw||0)*4));if(ph===4){S.a0+=PI/7;}}
 const pts=[];for(let i=0;i<7;i++){const[x,y]=rkStarPos(i,S);pts.push([x,y]);const st=RK.stars[i];const show=ph<6;st.s.visible=st.c.visible=show;if(show){st.s.position.set(x,y,-.4);st.c.position.set(x,y,-.3);const sc=ph===0?k*3.2:3+Math.sin(clock*14+i)*.5;st.s.scale.setScalar(sc);st.c.scale.setScalar(sc*.4);}}
 if(ph===0&&k<.1&&!S.landed){S.landed=1;for(const[x,y]of pts)ring(x,y,-.3,1.4,0xff4058,.4);}
 for(const m of RK.beams)if(m.userData.sig)m.visible=false;
 const step=ph<=3?2:3,tele=ph===1||ph===4,fire=ph===2||ph===5;
 if(tele||fire){for(let i=0;i<7;i++){const A=pts[i],B=pts[(i+step)%7];const a=V3(A[0],A[1],-.35),b=V3(B[0],B[1],-.35);
   const m1=rkBeam(a,b,fire?.34:.05+.04*k,fire?0xff3048:0xff6070,99);if(m1){m1.userData.sig=1;m1.material.opacity=fire?.95:(.35+.4*Math.abs(Math.sin(clock*24)));}
   if(fire){const m2=rkBeam(a,b,.12,0xffffff,99);if(m2)m2.userData.sig=1;}}
  if(fire&&P.alive&&S.hitT<=0){for(let i=0;i<7;i++){const A=pts[i],B=pts[(i+step)%7];if(rkSeg(P.x,P.y,A[0],A[1],B[0],B[1])<.6){S.hitT=.5;hurt(22);break;}}
   for(let j=wing.length-1;j>=0;j--){const w=wing[j].m.position;for(let i=0;i<7;i++){const A=pts[i],B=pts[(i+step)%7];if(rkSeg(w.x,w.y,A[0],A[1],B[0],B[1])<.45){removeWing(j);break;}}}}}}
/* ---------- 매 프레임 ---------- */
{const _rf=rdFight;rdFight=function(d){const b=mid;if(!b)return;
  if(!RK.briefed&&RD.time>1.2){RK.briefed=true;const B=RK_BRIEF[Math.min(5,RK.trial-1)];try{rvSay('rk_brief'+RK.trial,'rigel',B,'serious',{pri:7,dur:4.2});}catch(e){}}
  if(RK.sig){RD.fireT=9;RD.wpT=9;RD.tx=0;RD.ty=3;RD.tz=-54;}
  _rf.apply(this,arguments);if(!mid||mid.st!=='fight')return;
  if(RK.busy>0&&!RK.sig)RK.busy=Math.max(0,RK.busy-d);
  if(RK.sig)rkSigTick(d);
  else{const h=mid.hp/mid.max;if(!RK.s55&&h<.55){RK.s55=true;rkSigStart();}else if(!RK.s22&&h<.22&&((RD.lv||0)>=1||(RD.pw||0)>.4||RK.trial>=2)){RK.s22=true;rkSigStart();}}};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);for(const m of RK.beams){if(!m.visible||m.userData.sig)continue;m.userData.t-=d;m.material.opacity=Math.max(0,m.userData.t/(m.userData.t0||.28))*.95;if(m.userData.t<=0)m.visible=false;}
  if(!(mid&&mid.rvx&&mid.st==='fight')){if(RK.sig)RK.sig=null;if(RK.beams.some(m=>m.visible)||RK.stars.some(x=>x.s.visible))rkHide();}};}
/* ---------- 끝: 평가 + 다음 과목 ---------- */
{const _re=rdEnd;rdEnd=function(res,timeup){const b=mid,ok=b&&b.st==='fight';const lost=ok?Math.max(0,(RD.s0-P.shield)/Math.max(1,RD.th)):1;const tm=RD.time;
  if(RK.sig){RK.sig=null;}rkHide();const r=_re.apply(this,arguments);if(!ok)return r;
  const gr=res==='win'?(lost<.25&&tm<55?'S':lost<.55?'A':'B'):(lost<1&&tm>50?'C+':'C');const ko=cmKo(),nx=RK_SUBJ[Math.min(5,RK.trial)];
  setTimeout(()=>{try{toast((ko?'교대 검증 №':'RELIEF TRIAL №')+RK.trial+(ko?' · 평가 ':' · GRADE ')+gr,res!=='win');}catch(e){}},1400);
  const L=res==='win'?{S:['평가 S. …솔직히 놀랐다. 다음은 ','Grade S. ...Honestly, I\'m impressed. Next: '],A:['평가 A. 합격이다. 다음 과목은 ','Grade A. You pass. Next subject: '],B:['평가 B. 합격선이다. 다음 과목은 ','Grade B. Just passing. Next subject: ']}[gr]:['불합격. 하지만 방금 그 회피는 좋았다. 다음에도 과목은 ','Fail. But that last dodge was good. Next time, the subject is still: '];
  const sub=res==='win'?nx:RK_SUBJ[Math.min(5,RK.trial-1)];
  setTimeout(()=>{if(state==='play')try{rvSay('rk_grade'+RK.trial,'rigel',[L[0]+'「'+sub[0]+'」.',L[1]+'"'+sub[1]+'".'],res==='win'?'smirk':'base',{pri:7,dur:4.4});}catch(e){}},5200);
  return r;};}
{const _cw=clearWorld;clearWorld=function(){RK.sig=null;RK.busy=0;rkHide();return _cw.apply(this,arguments);};}
/* 첫 만남 컷신에 이유 한 줄 */
{const _is=rgIntroScript;rgIntroScript=function(){const L=_is.apply(this,arguments);const i=L.findIndex(b=>b.t==='say'&&b.w==='rigel'&&b.e==='serious');
  if(i>=0)L.splice(i+1,0,{t:'say',w:'rigel',side:'r',e:'base',x:['제1함대 규정 제7조. 방어선은 검증을 통과한 교대에게만 넘긴다. 검증관은 살아남은 마지막 요격대장, 나다. 오늘이 제1차 검증이다.','First Fleet Regulation Seven: the line passes only to a relief who passes the trials. The examiner is the last surviving interceptor lead — me. Today is trial one.']},
   {t:'say',w:'raven',e:'command',x:['…규정대로 하자는 건가. 좋다. 받아 줘, 조종사.','...By the book, then. Fine. Take it, pilot.']});return L;};}
window.__armada&&(window.__armada.rk=RK);
