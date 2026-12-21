/* v31.6 — 심박 그래프 · 중형기 교전 뒤 테오 격추 · 달걀 이야기에 "집중해라"
   · 긴장 연출의 심박수를 숫자만이 아니라 심전도 그래프로 보여 줌(박동 수에 맞춰 파형이 촘촘해지고 색이 초록 → 노랑 → 빨강으로 바뀜)
   · 테오는 중형기가 나오자마자 맞지 않는다: 블루 편대가 두 번 치고 빠진 뒤, 세 번째 돌입에서 격추
   · 테오가 달걀 이야기를 하면 베가가 전투 중에는 집중하라고 말함 */
'use strict';
/* ================= 심전도 그래프 ================= */
const ECG={W:300,H:64,buf:null,x:0,ph:0,amp:1,t:performance.now(),cv:null,g:null};
(function(){try{const hr=NV2.el.nvHR;if(!hr)return;
 const st=document.createElement('style');st.textContent=`
#nvHR{top:54px;padding:8px 14px 9px;border-radius:10px;background:linear-gradient(180deg,rgba(20,4,8,.72),rgba(8,2,4,.55));border:1px solid rgba(255,90,112,.35);box-shadow:0 0 22px rgba(255,40,70,.18)}
#nvHR small{text-align:left;margin-bottom:6px}
#nvHR canvas{display:inline-block;vertical-align:middle;width:300px;height:64px;margin-right:14px;border-radius:6px;background:rgba(0,0,0,.35)}
#nvHR i,#nvHR b{vertical-align:middle}#nvHR b{display:inline-block;min-width:54px;font-size:30px}
@media (max-width:760px){#nvHR canvas{width:170px;height:46px;margin-right:8px}#nvHR b{font-size:22px;min-width:40px}}`;document.head.appendChild(st);
 hr.innerHTML='<small>HEART RATE · BPM</small><canvas width="600" height="128"></canvas><i>♥</i><b>80</b>';
 ECG.cv=hr.querySelector('canvas');ECG.g=ECG.cv.getContext('2d');ECG.buf=new Float32Array(ECG.W);}catch(e){console.warn('ecg',e);}})();
/* 심전도 한 박동(초 단위): P파 → PR 간격 → QRS(Q·R·S) → ST 분절 → T파. 심박이 빨라지면 PR·QT가 짧아지고 박동 사이 평탄 구간이 줄어든다 */
function ecgBeat(tb,B){const G=(c,a,w)=>a*Math.exp(-((tb-c)*(tb-c))/(2*w*w));const q=B.pr;
 const tp=q+B.qt-.075,tw=tb<tp?.048:.03;
 return G(.05,.13*B.pa,.02)+G(q+.008,-.11,.0065)+G(q+.03,1*B.ra,.0088)+G(q+.055,-.26*B.ra,.0085)+B.ta*.3*Math.exp(-((tb-tp)*(tb-tp))/(2*tw*tw));}
function ecgNewBeat(bpm,s){const rr=60/bpm*(1+(Math.random()-.5)*(.05+.09*s));
 ECG.B={rr,pr:Math.max(.11,Math.min(.16,.16-(bpm-80)*.0005)),qt:Math.max(.2,Math.min(.42,.39*Math.sqrt(60/bpm))),ra:1+(Math.random()-.5)*(.08+.3*s),pa:1+(Math.random()-.5)*.3,ta:1+(Math.random()-.5)*.25+s*.2};ECG.tb=0;}
function ecgReset(){ECG.pts=[];ECG.T=0;ECG.acc=0;ECG.B=null;ECG.tb=0;ECG.t=performance.now();}
function ecgTick(){const g=ECG.g;if(!g)return;if(!ECG.pts)ecgReset();const now=performance.now(),rd=Math.min(.05,(now-ECG.t)/1000);ECG.t=now;
 const bpm=Math.max(50,NV2.cur||80),s=Math.max(0,Math.min(1,(bpm-95)/85)),W=ECG.W,H=ECG.H,SP=78,DT=1/300;
 /* 신호 생성: 초당 300점 */
 ECG.acc+=rd;while(ECG.acc>=DT){ECG.acc-=DT;ECG.T+=DT;if(!ECG.B||ECG.tb>=ECG.B.rr)ecgNewBeat(bpm,s);ECG.tb+=DT;
  const resp=Math.sin(ECG.T*2*Math.PI*(.25+.2*s));ECG.pts.push(ECG.T,ecgBeat(ECG.tb,ECG.B)*(1+resp*.05)+resp*.035+(Math.random()-.5)*(.012+.05*s));}
 /* 빈 화면에서 왼쪽부터 그려 나가다가, 오른쪽 끝에 닿으면 종이가 왼쪽으로 흘러간다 */
 const HX=W*.93,hx=Math.min(ECG.T*SP,HX),scroll=Math.max(0,ECG.T*SP-HX),P=ECG.pts;while(P.length&&hx-(ECG.T-P[0])*SP<-4)P.splice(0,2);
 const col=bpm<110?'#5dffb0':bpm<145?'#ffd36a':'#ff5a70';
 g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,W,H);
 g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=1;g.beginPath();const off=scroll%20;for(let x=.5-off;x<W;x+=20){if(x<0)continue;g.moveTo(x,0);g.lineTo(x,H);}for(let y=.5;y<H;y+=16){g.moveTo(0,y);g.lineTo(W,y);}g.stroke();
 const base=H*.68,amp=H*.52;if(P.length>=4){const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,col+'00');gr.addColorStop(.18,col+'aa');gr.addColorStop(1,col);
  g.lineJoin='round';g.lineCap='round';g.strokeStyle=gr;g.shadowColor=col;g.shadowBlur=7;g.lineWidth=1.7;g.beginPath();
  for(let i=0;i<P.length;i+=2){const x=hx-(ECG.T-P[i])*SP,y=base-P[i+1]*amp;if(i)g.lineTo(x,y);else g.moveTo(x,y);}g.stroke();
  const ly=base-P[P.length-1]*amp;g.shadowBlur=14;g.fillStyle='#fff';g.beginPath();g.arc(hx,ly,2.3,0,6.283);g.fill();g.shadowBlur=0;}
 try{const hr=NV2.el.nvHR;hr.style.color=col;hr.style.borderColor=col+'66';}catch(e){}}
{const _nt=nvTick;nvTick=function(d){_nt.apply(this,arguments);try{if(NV2.on&&NV2.el.nvHR.style.display!=='none')ecgTick();else if(ECG.pts)ECG.pts=null;}catch(e){console.warn('ecg',e);}};}

/* ================= 중형기와 몇 차례 교전한 뒤에 테오가 격추된다 ================= */
const MD2={i:0};
function fsMidDuel(d){FS.mT=(FS.mT||0)+d;const T=fsMate('teo');if(!T||T.st!=='fly'){if(FS.mT>30)fsTeoStart();return;}const t=FS.mT;
 const src=()=>{const w=mid&&mid.core?mid.core.wp:V3(0,3,-40);return V3(w.x,w.y,w.z);};
 const pass=(sec)=>{T.push=true;setTimeout(()=>{T.push=false;},sec*1000);};
 const at=(i,when,f)=>{if(MD2.i===i&&t>=when){MD2.i=i+1;try{f();}catch(e){console.warn('duel',e);}}};
 at(0,5,()=>fsSay('md1','vega','focus','중형기다. 정면은 내가 받는다. 블루 투 왼쪽, 블루 스리 오른쪽. 한 번씩 치고 빠진다.','Mid-size contact. I take the front. Blue Two left, Blue Three right. One pass each, then break off.',{pri:7,dur:4.2}));
 at(1,10.5,()=>{pass(2.2);fsSay('md2','teo','focus','블루 투, 첫 번째 들어갑니다! …명중! 장갑에 금 갔어요!','Blue Two, first pass! ...Hit! Its armor is cracking!',{pri:7,dur:3.6});
  setTimeout(()=>{try{if(!mid||T.st!=='fly')return;const p=T.g.position,w=src();fsBeam(w,V3(p.x-3.2,p.y+1.4,p.z+4),0xff3040,.4,.4);}catch(e){}},1500);});
 at(2,15,()=>fsSay('md3','vega','base','좋다. 욕심내지 말고 빠져. 다음은 블루 스리, 네 차례다.','Good. Don\'t get greedy, break off. Blue Three, you are next.',{pri:7,dur:3.6}));
 at(3,20.5,()=>{pass(2.4);fsSay('md4','teo','joy','한 번 더요! 이번엔 더 깊이 들어갑니다!','One more! Going in deeper this time!',{pri:7,dur:3});
  setTimeout(()=>{try{if(!mid||T.st!=='fly')return;const p=T.g.position,w=src();teleLine(w,p.clone(),.5,0xff3040,.08);
    setTimeout(()=>{try{if(!mid||T.st!=='fly')return;const q=T.g.position;fsBeam(src(),V3(q.x+.9,q.y+.3,q.z),0xff3040,.5,.4);explode(q.x+1.2,q.y+.2,q.z,.9,[1,.6,.2],0xff8040);shake(.4);
      fsSay('md5','teo','worry','큭— 왼쪽 날개에 맞았어요! 출력은 그대로예요, 아직 날 수 있어요!','Gh— hit on the left wing! Power is holding, I can still fly!',{pri:8,dur:3.2});}catch(e){}},520);}catch(e){}},1300);});
 at(4,26,()=>fsSay('md6','vega','alert','블루 투, 방금 건 깊었다. 저놈이 네 박자를 읽었어. 다음 돌입은 내 뒤에서 해.','Blue Two, that one was too deep. It has read your rhythm. Make your next pass behind me.',{pri:8,dur:4.2}));
 if(MD2.i>=5&&(t>31&&(mid.hp<mid.max*.62||t>38)))fsTeoStart();}
{const _ss=spawnMid;spawnMid=function(){MD2.i=0;return _ss.apply(this,arguments);};}

/* ================= 달걀 이야기: 전투 중에는 집중 ================= */
try{const L=FS_LINES.find(x=>x&&x[1]==='vega'&&String(x[3]).includes('그 위치, 돌아가면'));
 if(L){L[2]='focus';L[3]='블루 투. 달걀은 돌아가서 찾아. 전투 중에는 눈앞에만 집중해라.';L[4]='Blue Two. Find the eggs when we are home. In combat, keep your mind on what is in front of you.';}}catch(e){}
/* 일상 대화는 중형기 교전 한참 전에 끝낸다 · 같은 말을 되풀이하지 않는다
   (전: 이름으로 한 번, 호출부호로 한 번 같은 질문을 반복했고 중형기 등장 직전까지 이어졌음) */
try{const has=(x,k)=>x&&String(x[3]).includes(k),rm=k=>{const i=FS_LINES.findIndex(x=>has(x,k));if(i>=0)FS_LINES.splice(i,1);},at=(k,t)=>{const L=FS_LINES.find(x=>has(x,k));if(L)L[0]=t;return L;};
 rm('돌아가면 뭐 먹을 거야? 난—');rm('블루 투. 호출부호.');
 const r=at('대형 복귀',31);if(r){r[3]='…네. 블루 투, 대형 복귀. 기체는 멀쩡해요. 진짜예요.';r[4]='...Yes, ma\'am. Blue Two, back in formation. The ship is fine. Really.';}
 at('의욕은 좋다',34.5);at('식당 아줌마가 숨겨 둔',38.5);at('달걀은 돌아가서 찾아',43);at('사격 좋다',47);at('처음으로 숨을 쉰',50.5);
 FS_LINES.sort((a,b)=>a[0]-b[0]);}catch(e){console.warn('s158 lines',e);}
/* 심박수 표시를 장면이 지정한 값으로(화면 어두워짐·떨림의 세기와 따로): 베가가 대신 맞는 순간에 가장 높이 오른다 */
{const _nt2=nvTick;let lt=performance.now();nvTick=function(d){_nt2.apply(this,arguments);try{const now=performance.now(),rd=Math.min(.05,(now-lt)/1000);lt=now;
  if(NV2.on&&NV2.hrSet){NV2.hrC=NV2.hrC||NV2.cur;NV2.hrC+=(NV2.hrSet-NV2.hrC)*Math.min(1,rd*(NV2.hrSet>NV2.hrC?2.6:.7));NV2.cur=NV2.hrC;NV2.el.nvHR.lastChild.textContent=Math.round(NV2.cur);}
  else{NV2.hrC=0;if(!NV2.on)NV2.hrSet=0;}}catch(e){}};}
/* 연출 중에는 주인공 기체가 쏘지 않는다(앞을 가로막은 베가를 쏘는 것처럼 보였음) */
{const _pf=playerFire;playerFire=function(d){try{if(FS.on&&FSQ.on)return;}catch(e){}return _pf.apply(this,arguments);};}
/* 베가 이후의 헬리오스 교전을 조금 더 길게: 코어 체력이 시간에 따라 내려가는 하한 아래로는 깎이지 않는다(최소 약 40초) */
{const _dt=damageTarget;damageTarget=function(t,dmg){try{if(FS.on&&FS.vegaDone&&FS.vT&&boss&&boss.st==='fight'&&t===boss.core&&!FSQ.on){if(!FS.vH||FS.vH<boss.core.hp)FS.vH=boss.core.hp;const el=(performance.now()-FS.vT)/1000,fl=FS.vH*Math.max(0,1-el/42),room=boss.core.hp-fl;
    if(el<42){if(room<=0)arguments[1]=0;else arguments[1]=Math.min(dmg,room/2.5);}}}catch(e){}return _dt.apply(this,arguments);};}
{const _cw=clearWorld;clearWorld=function(){try{NV2.hrSet=0;FS.vT=0;FS.vH=0;mgStop();}catch(e){}return _cw.apply(this,arguments);};}
/* ================= 헬리오스 주포 연출 강화 =================
   충전: 포구로 빨려드는 입자 + 커지는 광구 / 발사: 흰 심 + 주황 외피 + 붉은 후광의 세 겹 광선, 맥동, 광선을 타고 달리는 충격 고리,
   포구 섬광과 조명, 광선 표면에서 튀는 불티 / 착탄: 보호막에서 부서져 퍼지는 불꽃 */
const MG={on:false,ly:[],rings:[],mz:[],t:0,lt:0,q:null,bm:null,chg:null,rT:0,tg:null};
const _mgD=new THREE.Vector3(),_mgP=new THREE.Vector3(),_mgZ=new THREE.Vector3(0,0,1),_mgU=new THREE.Vector3(0,1,0);
function mgLayer(col,op){const m=new THREE.Mesh(lineGeo,basicAdd(col,op));m.frustumCulled=false;scene.add(m);return m;}
function mgCharge(E){mgStop();const q=E.prow.clone(),g=glow(0xff5030,2,.9,true),g2=glow(0xffffff,1,.9,true);g.position.copy(q);g2.position.copy(q);scene.add(g);scene.add(g2);MG.chg={q,g,g2,t:0};MG.lt=performance.now();}
function mgStart(E,bm){const q=E.prow.clone();if(MG.chg){scene.remove(MG.chg.g);scene.remove(MG.chg.g2);MG.chg=null;}MG.on=true;MG.bm=bm;MG.q=q;MG.t=0;MG.lt=performance.now();MG.rT=0;
 MG.ly=[[mgLayer(0xff2a10,.2),5.4],[mgLayer(0xff7a30,.36),3.2],[mgLayer(0xffe2a8,.5),1.9]];
 MG.mz=[glow(0xffffff,16,.95,true),glow(0xff7030,36,.6,true),glow(0xff2a10,64,.26,true)];MG.mz.forEach(g=>{g.position.copy(q);scene.add(g);});
 try{MG.light=new THREE.PointLight(0xff8040,6,220);MG.light.position.copy(q);scene.add(MG.light);}catch(e){MG.light=null;}
 for(let k=0;k<3;k++)ring(q.x,q.y,q.z,5+k*5,k%2?0xffffff:0xff7040,.45+k*.18);try{flash(.75);shake(1.6);}catch(e){}
 for(let i=0;i<90;i++){rndDir(_mgP);sparks.spawn(q.x,q.y,q.z,_mgP.x*26,_mgP.y*26,_mgP.z*26,2,1.2,.5,rnd(.4,1),rnd(.5,1.1),1.4);}}
function mgStop(){for(const[m]of MG.ly)scene.remove(m);MG.ly=[];for(const g of MG.mz)scene.remove(g);MG.mz=[];for(const r of MG.rings)scene.remove(r.m);MG.rings=[];if(MG.light){scene.remove(MG.light);MG.light=null;}
 if(MG.chg){scene.remove(MG.chg.g);scene.remove(MG.chg.g2);MG.chg=null;}MG.on=false;MG.bm=null;}
function mgTick(){const now=performance.now(),rd=Math.min(.05,(now-MG.lt)/1000);MG.lt=now;
 const C=MG.chg;if(C){C.t+=rd;const k=Math.min(1,C.t/6),q=C.q;C.g.scale.setScalar(3+k*13+Math.sin(C.t*30)*.8);C.g2.scale.setScalar(1+k*5+Math.random());C.g.material.opacity=.6+.3*Math.random();
  const n=2+Math.floor(k*5);for(let i=0;i<n;i++){rndDir(_mgP);const R=rnd(7,13);sparks.spawn(q.x+_mgP.x*R,q.y+_mgP.y*R,q.z+_mgP.z*R,-_mgP.x*R*2.4,-_mgP.y*R*2.4,-_mgP.z*R*2.4,2,.9+k*.6,.35,.42,rnd(.35,.7),0);}
  if(Math.random()<rd*(1.5+k*5))ring(q.x,q.y,q.z,1.5+k*3,0xff6a40,.3);if(!FSQ.on||!FS.on){scene.remove(C.g);scene.remove(C.g2);MG.chg=null;}}
 if(!MG.on)return;const bm=MG.bm,q=MG.q;if(!bm||bm.parent!==scene){const e=MG.end;mgStop();if(e){try{flare(e.x,e.y,e.z,40,0xffc090,.6);for(let k=0;k<3;k++)ring(q.x,q.y,q.z,8+k*6,0xff7040,.6+k*.2);}catch(x){}}return;}
 MG.t+=rd;const pulse=1+.16*Math.sin(MG.t*46)+.08*Math.sin(MG.t*17);
 for(const[m,k]of MG.ly){m.position.copy(bm.position);m.quaternion.copy(bm.quaternion);m.scale.set(bm.scale.x*k*pulse,bm.scale.y,bm.scale.z*k*pulse);}
 _mgD.copy(_mgU).applyQuaternion(bm.quaternion);const len=bm.scale.y,hx=q.x+_mgD.x*len,hy=q.y+_mgD.y*len,hz=q.z+_mgD.z*len;MG.end=MG.end||new THREE.Vector3();MG.end.set(hx,hy,hz);
 MG.mz[0].scale.setScalar(14+Math.random()*6);MG.mz[1].scale.setScalar(32+Math.random()*8);MG.mz[2].material.opacity=.2+.12*Math.random();if(MG.light)MG.light.intensity=5+Math.random()*4;
 /* 광선을 타고 달리는 충격 고리 */
 MG.rT-=rd;if(MG.rT<=0&&MG.rings.length<14){MG.rT=.09;MG.tg=MG.tg||new THREE.TorusGeometry(1,.07,6,22);const m=new THREE.Mesh(MG.tg,basicAdd(0xffd8a8,.5));m.frustumCulled=false;m.quaternion.setFromUnitVectors(_mgZ,_mgD);scene.add(m);MG.rings.push({m,s:0});}
 for(let i=MG.rings.length-1;i>=0;i--){const r=MG.rings[i];r.s+=rd*Math.max(60,len*1.6);if(r.s>=len){scene.remove(r.m);MG.rings.splice(i,1);continue;}r.m.position.set(q.x+_mgD.x*r.s,q.y+_mgD.y*r.s,q.z+_mgD.z*r.s);r.m.scale.setScalar(2.6+1.4*Math.sin(r.s*.2+MG.t*8));r.m.material.opacity=.5*(1-r.s/len*.6);}
 /* 광선 표면의 불티 · 선두(착탄점)의 불꽃 */
 for(let i=0;i<5;i++){const s=Math.random()*len;rndDir(_mgP);sparks.spawn(q.x+_mgD.x*s,q.y+_mgD.y*s,q.z+_mgD.z*s,_mgP.x*9,_mgP.y*9,_mgP.z*9,2,.9,.3,rnd(.25,.6),rnd(.3,.6),1.6);}
 for(let i=0;i<7;i++){rndDir(_mgP);sparks.spawn(hx,hy,hz,_mgP.x*20-_mgD.x*10,_mgP.y*20-_mgD.y*10,_mgP.z*20-_mgD.z*10,2,1.4,.8,rnd(.3,.8),rnd(.4,.9),1.5);}
 if(Math.random()<rd*14)fire.spawn(hx+rnd(-.6,.6),hy+rnd(-.6,.6),hz,rnd(-6,6),rnd(-4,8),rnd(-2,8),2,1,.4,rnd(.3,.6),rnd(1.4,2.6),1.5);}
{const _ga=g2Aim;g2Aim=function(E){const r=_ga.apply(this,arguments);try{mgCharge(E);}catch(e){console.warn('mg',e);}return r;};}
{const _gf=g2Fire;g2Fire=function(E){const n0=G2.m.length;const r=_gf.apply(this,arguments);try{const bm=G2.m[n0];if(bm)mgStart(E,bm);}catch(e){console.warn('mg',e);}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{if(MG.on||MG.chg)mgTick();}catch(e){console.warn('mg',e);}};}
/* 조작 훈련 중: 대화 상자가 폭탄 버튼을 덮어 누를 수 없던 문제(휴대폰 세로 화면)
   · 훈련 중에는 대화 상자가 터치를 가로채지 않음 · 폭탄 버튼을 대화 상자보다 위에 그림 · 터치 화면에서는 대화 상자를 버튼 위쪽으로 올림 */
(function(){const st=document.createElement('style');st.textContent=`
body.tu-on #fsq{pointer-events:none!important}
body.tu-on #bombBtn{z-index:61!important}
body.tu-on #bombBtn.tu-need{box-shadow:0 0 0 3px rgba(255,210,122,.9),0 0 26px rgba(255,170,90,.8);animation:tuBomb 1s ease-in-out infinite;background:rgba(90,30,10,.85)!important;color:#fff!important}
@keyframes tuBomb{50%{transform:scale(1.12)}}
@media (pointer:coarse){body.tu-on #fsq{bottom:calc(110px + 76px + 22px + env(safe-area-inset-bottom))!important;width:min(900px,94vw)!important}
 body.tu-on #tuHint{bottom:calc(110px + 76px + 22px + 190px + env(safe-area-inset-bottom))!important}}`;document.head.appendChild(st);})();
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{const on=typeof TU!=='undefined'&&!!TU.on;if(on!==document.body.classList.contains('tu-on'))document.body.classList.toggle('tu-on',on);
  const b=$('bombBtn');if(b){const need=on&&TU.cur&&TU.cur.hint&&/BOMB/.test(String(TU.cur.hint[1]))&&!TU.ph;if(need!==b.classList.contains('tu-need'))b.classList.toggle('tu-need',!!need);}}catch(e){}};}
window.__armada.story158={ECG,MD2,MG};

/* ================= 베가 기체 손상 연출 =================
   주포를 대신 맞은 뒤(V.burn): 그을린 선체 · 한쪽 날개 파손과 파편 · 붉게 달아오른 균열 · 화염과 검은 연기 · 전기 불꽃 ·
   꺼졌다 켜지는 엔진 · 2차 폭발 · 한쪽으로 기운 채 떨리는 자세 */
const VW={on:false,m:null,t:performance.now(),side:1,deb:[],gash:[],glow:[],arcT:0,popT:.6,mx:1,my:.3,acc:0};
function vwInit(m){VW.on=true;VW.m=m;VW.t=performance.now();VW.gash=[];VW.glow=[];VW.arcT=.1;VW.popT=.7;VW.acc=0;
 const g=m.g;g.updateMatrixWorld(true);VW.side=g.position.x<=P.x?-1:1;const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();
 const HM=VW.hm||(VW.hm=hullMat(0x100c0b,TX_SHIP,{em:0xb03006,ei:.85,m:.15,r:.97}));const box=new THREE.Box3(),c=new THREE.Vector3(),ms=[];let mx=.01,my=-1e9;
 g.traverse(o=>{if(!o.isMesh||!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).applyMatrix4(inv);box.getCenter(c);ms.push([o,c.x]);mx=Math.max(mx,Math.abs(box.max.x),Math.abs(box.min.x));my=Math.max(my,box.max.y);});
 VW.mx=mx;VW.my=my;const wp=new THREE.Vector3();let nd=0;
 for(const[o,x]of ms){const mt=o.material;if(!mt)continue;const hot=mt.blending===THREE.AdditiveBlending||(mt.emissiveIntensity||0)>2;
  if(x*VW.side>mx*.42){o.visible=false;if(nd<7){nd++;o.getWorldPosition(wp);vwDebris(wp,HM);}continue;}
  if(hot){o.material=mt.clone();VW.glow.push(o);}else o.material=HM;}
 g.traverse(o=>{if(o.isSprite){if(o.position.x*VW.side>0)o.visible=false;else{o.material=o.material.clone();VW.glow.push(o);}}});
 for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(mx*(.4+.16*i),mx*.03,mx*.07),basicAdd(i%2?0xffb040:0xff5a18,1));
  s.position.set(VW.side*mx*(.05+.1*i),my*(.96-.1*i),mx*(-.45+.3*i));s.rotation.y=.5+i*.55;g.add(s);VW.gash.push(s);const gl=glow(0xff6a20,mx*.9,.75,true);gl.position.copy(s.position);g.add(gl);VW.gash.push(gl);}
 const p=g.position;for(let k=0;k<3;k++)ring(p.x+VW.side*.8,p.y,p.z,1+k*.8,k%2?0xffffff:0xff7a30,.35+k*.1);
 try{explode(p.x+VW.side*1.1,p.y+.1,p.z,.9,[1,.55,.2],0xff8040);shake(.5);SFX.boom&&SFX.boom(p.x);}catch(e){}}
function vwDebris(wp,M){const s=rnd(.16,.42),d=new THREE.Mesh(new THREE.BoxGeometry(s*rnd(.8,2.6),s*.35,s*rnd(.8,1.8)),M);d.position.copy(wp);scene.add(d);
 VW.deb.push({m:d,vx:VW.side*rnd(2.5,7),vy:rnd(-1.5,3),vz:rnd(5,12),rx:rnd(-6,6),rz:rnd(-6,6),t:rnd(2.2,3.4)});}
function vwClear(){for(const b of VW.deb)scene.remove(b.m);VW.deb.length=0;VW.on=false;VW.m=null;}
function vwTick(m){const now=performance.now(),rd=Math.min(.05,(now-VW.t)/1000);VW.t=now;const g=m.g,p=g.position,sd=VW.side;
 /* 기운 자세와 떨림 */
 g.rotation.z=-sd*.42+Math.sin(clock*2.1)*.12+Math.sin(clock*23)*.045;g.rotation.x=.13+Math.sin(clock*17)*.03;g.rotation.y=sd*.08+Math.sin(clock*1.3)*.13;
 p.y+=Math.sin(clock*31)*.012;
 /* 화염 · 연기 · 불티 */
 VW.acc+=rd;const n=Math.min(4,Math.floor(VW.acc/.016));VW.acc-=n*.016;const rx=p.x+sd*.9,ry=p.y+.1,rz=p.z+.1;
 for(let i=0;i<n;i++){fire.spawn(rx+rnd(-.25,.25),ry+rnd(-.1,.2),rz+rnd(-.3,.3),rnd(-1,1),rnd(.6,2.6),rnd(6,13),2,.85+rnd(0,.3),.22,rnd(.28,.6),rnd(.8,1.7),1.4);
  if(i%2===0)fire.spawn(p.x+rnd(-.2,.2),p.y+rnd(-.1,.1),p.z+1.1,rnd(-.6,.6),rnd(.2,1.4),rnd(8,15),2,.6,.15,rnd(.2,.45),rnd(.6,1.1),1.4);
  fire.spawn(p.x+rnd(-.7,.7),p.y+.25,p.z+rnd(-.9,.6),rnd(-.5,.5),rnd(.8,2.2),rnd(5,10),2,.7,.18,rnd(.25,.5),rnd(.6,1.2),1.4);
  if(i%2===1)smoke.spawn(rx+rnd(-.3,.3),ry+.15,rz+.4,rnd(-.8,.8),rnd(.6,1.8),rnd(9,16),.09,.07,.07,rnd(1,1.7),rnd(1.1,1.7),1,rnd(3.4,5),.6);
  if(Math.random()<.5)sparks.spawn(rx,ry,rz,sd*rnd(0,5),rnd(-2,4),rnd(3,12),2,1.1,.3,rnd(.35,.8),rnd(.25,.5),1.6);}
 /* 전기 불꽃 */
 VW.arcT-=rd;if(VW.arcT<=0){VW.arcT=rnd(.14,.5);try{const ax=p.x+rnd(-1.1,1.1),ay=p.y+rnd(-.2,.5),az=p.z+rnd(-1,1);boltLine(ax,ay,az,ax+rnd(-.9,.9),ay+rnd(-.5,.6),az+rnd(-.7,.7),.3);}catch(e){}
  for(let i=0;i<5;i++)sparks.spawn(p.x+rnd(-.8,.8),p.y+rnd(0,.4),p.z+rnd(-.6,.6),rnd(-6,6),rnd(-3,6),rnd(-4,6),.7,1.2,2,rnd(.15,.3),rnd(.3,.5),2);}
 /* 2차 폭발 */
 VW.popT-=rd;if(VW.popT<=0){VW.popT=rnd(1.2,2.3);try{const ex=p.x+rnd(-.9,.9),ey=p.y+rnd(-.2,.4),ez=p.z+rnd(-.8,.8);explode(ex,ey,ez,.32,[1,.55,.2],0xff8040);flare(ex,ey,ez,7,0xffa060,.25);if(FSQ.on)shake(.14);vwDebris(new THREE.Vector3(ex,ey,ez),VW.hm);}catch(e){}}
 /* 달아오른 균열 · 엔진 깜빡임 */
 VW.gash.forEach((s,i)=>{s.material.opacity=(s.isSprite?.45:.6)+.4*Math.sin(clock*(6+i*1.7)+i);});
 for(const o of VW.glow){const k=Math.random()<.16?0:rnd(.35,1);const mt=o.material;if(o.isSprite)mt.opacity=k*.9;else if(mt.emissiveIntensity!==undefined&&mt.emissive)mt.emissiveIntensity=k*3.2;else mt.opacity=k;}
 /* 떨어져 나간 파편 */
 for(let i=VW.deb.length-1;i>=0;i--){const b=VW.deb[i];b.t-=rd;if(b.t<=0){scene.remove(b.m);VW.deb.splice(i,1);continue;}b.m.position.x+=b.vx*rd;b.m.position.y+=b.vy*rd;b.m.position.z+=b.vz*rd;b.vy-=1.5*rd;b.m.rotation.x+=b.rx*rd;b.m.rotation.z+=b.rz*rd;
  if(Math.random()<.2)sparks.spawn(b.m.position.x,b.m.position.y,b.m.position.z,0,0,2,1.6,.7,.2,.25,.3,1.5);}}
{const _mt=fsMateTick;fsMateTick=function(m,d){_mt.apply(this,arguments);try{if(m&&m.id==='vega'&&m.burn&&m.st!=='gone'&&m.st!=='down'&&m.g&&m.g.parent){if(!VW.on||VW.m!==m)vwInit(m);vwTick(m);}else if(VW.on&&VW.m===m)vwClear();}catch(e){console.warn('vw',e);}};}
{const _cw=clearWorld;clearWorld=function(){try{vwClear();}catch(e){}return _cw.apply(this,arguments);};}

/* ================= 헬리오스 격파: 보상을 먼저 고르고, 그 뒤에 컷신을 이어서 =================
   전에는 에필로그 → 보상 → (게임 시작 직후) 다음 구역 컷신 순서라 흐름이 끊겼다.
   이제는 보상 → 항로 선택 → [에필로그 + 다음 구역 컷신] → 전투 */
{const _ss=startStage;startStage=function(sc){const r=_ss.apply(this,arguments);try{if(FS.epiPend){FS.epiPend=false;
   csPlay(fsEpilogue(),{done:()=>{try{const key=typeof stgKey==='function'?stgKey(sector):null,seen=save.secSeen||{};
     if(key&&typeof STG_SC!=='undefined'&&STG_SC[key]&&!seen[key]&&run&&!run.test&&save.cine&&save.cine.pro&&state==='play')stgPlay(key,true);}catch(e){}}});}}catch(e){console.warn('epi',e);}return r;};}
window.__armada.story158.VW=VW;
{const _nr=newRun;newRun=function(){FS.epiPend=false;return _nr.apply(this,arguments);};}

/* ================= 헬리오스급 재회 =================
   첫 스테이지 이야기를 마친 뒤 헬리오스급을 다시 만나면(한 번만):
   떨림 → 베가의 충고를 떠올리며 안정 → 사관학교 시뮬레이터 기억 → "블루 원, 교전." → 격침 */
const HR2={on:false,t:0,i:0,buff:false,lt:performance.now()};
const h2T=(k,e)=>{if(cmKo())return k;try{return window.trS?window.trS(e):e;}catch(x){return e;}};
(function(){const st=document.createElement('style');st.textContent=`
#memO{position:fixed;inset:0;z-index:7;pointer-events:none;opacity:0;transition:opacity .55s;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,rgba(150,200,255,.10) 0%,rgba(40,70,120,.42) 60%,rgba(6,12,28,.82) 100%)}
#memO.on{opacity:1}#memO.sim{background:linear-gradient(rgba(80,230,255,.10) 1px,transparent 1px) 0 0/100% 34px,linear-gradient(90deg,rgba(80,230,255,.10) 1px,transparent 1px) 0 0/34px 100%,radial-gradient(ellipse at center,rgba(20,90,110,.25),rgba(2,14,22,.86))}
#memO .bx{display:flex;gap:18px;align-items:center;max-width:min(760px,88vw);padding:18px 24px;border-left:3px solid #8fe3ff;background:linear-gradient(90deg,rgba(8,18,36,.78),rgba(8,18,36,.25));transform:translateY(-9vh)}
#memO.sim .bx{border-left-color:#5dffe0}#memO img{width:92px;height:112px;object-fit:cover;border-radius:8px;filter:saturate(.55) brightness(1.15);box-shadow:0 0 26px rgba(143,227,255,.45)}
#memO small{display:block;font:700 10px "Chakra Petch",monospace;letter-spacing:.34em;color:#8fe3ff;margin-bottom:8px}#memO.sim small{color:#5dffe0}
#memO p{margin:0;font:500 italic 19px/1.6 "Noto Sans KR",sans-serif;color:#eef7ff;text-shadow:0 0 14px rgba(143,227,255,.5)}
@media (max-width:760px){#memO p{font-size:15px}#memO img{width:64px;height:78px}}`;document.head.appendChild(st);
 const e=document.createElement('div');e.id='memO';e.innerHTML='<div class="bx"><img alt=""><div><small></small><p></p></div></div>';document.body.appendChild(e);})();
function memShow(kind,lab,txt,sec){const e=$('memO');if(!e)return;const im=e.querySelector('img');const src=kind==='sim'?(typeof cmPortrait==='function'?cmPortrait('hero','focus'):''):((window.CREW_IMG&&(CREW_IMG.vega_focus||CREW_IMG.vega_base))||'');
 im.style.display=src?'':'none';if(src)im.src=src;e.querySelector('small').textContent=lab;e.querySelector('p').textContent='“'+txt+'”';e.classList.toggle('sim',kind==='sim');e.classList.add('on');
 clearTimeout(HR2.mh);HR2.mh=setTimeout(()=>e.classList.remove('on'),sec*1000);try{flash(.25);SFX.heartbeat&&SFX.heartbeat();}catch(x){}}
const H2S=[
 [.8,()=>{nvStart(26,{bpm:172});fsSay('h2a','hero','worry','…헬리오스급. 그날과 같은 배입니다. 손이… 또 굳습니다.','...Helios-class. The same ship as that day. My hands... they are locking up again.',{pri:9,dur:4});}],
 [5.2,()=>fsSay('h2b','aria','alert','조종사님, 심박이 급하게 오르고 있습니다. 그날과 같은 반응입니다. 제가 옆에 있습니다.','Pilot, your heart rate is climbing fast. The same response as that day. I am right beside you.',{pri:9,dur:4})],
 [9.6,()=>{NV2.bpm=150;memShow('vega',h2T('기억 · 베가 소령','MEMORY · MAJOR VEGA'),h2T('발가락부터 움직여. 그럼 손이 따라온다. 넷 세는 동안 들이마시고, 넷 내쉬어.','Move your toes first. The hands will follow. In for four, out for four.'),4.6);}],
 [14.6,()=>{NV2.bpm=118;NV2.cap=.5;fsSay('h2c','hero','focus','…발가락. …넷, 들이마시고. …넷, 내쉬고. …손이 움직입니다.','...Toes. ...In for four. ...Out for four. ...My hands are moving.',{pri:9,dur:4.2});}],
 [19.2,()=>{NV2.cap=.3;memShow('vega',h2T('기억 · 베가 소령','MEMORY · MAJOR VEGA'),h2T('저 배 주포는 쏘기 전에 길게 숨을 들이마신다. 들이마시면 쏘고, 내쉬면 피하는 거다.','That ship\'s main gun takes a long breath before it fires. Inhale, it fires. Exhale, you dodge.'),4.6);}],
 [24.2,()=>{NV.t=Math.min(NV.t,2.5);fsSay('h2d','hero','resolve','…압니다, 소령님. 그리고 이 배는 사관학교 시뮬레이터에서 이백 번 넘게 잡았습니다. 주포가 숨 쉬는 박자까지 그대로입니다.','...I know, Major. And I have beaten this ship more than two hundred times in the academy simulator. Even the rhythm of its main gun is the same.',{pri:9,dur:5.4});}],
 [30,()=>memShow('sim',h2T('기억 · 사관학교 시뮬레이터','MEMORY · ACADEMY SIMULATOR'),h2T('무인기를 양쪽으로 벌리고, 주포가 숨을 내쉴 때 가운데로.','Spread the drones wide, and cut through the middle when the main gun exhales.'),4.2)],
 [34.6,()=>{NV.t=0;HR2.buff=true;try{addWing(2);for(const w of wing.slice(-2))ring(w.m.position.x,w.m.position.y,0,1.2,0x5dffe0,.5);SFX.tierUp&&SFX.tierUp();}catch(e){}
   fsSay('h2e','hero','resolve','그때는 지면 다시 시작하면 됐습니다. 오늘은 다시 시작이 필요 없습니다. 블루 원, 교전.','Back then, if I lost, I just restarted. Today I will not need a restart. Blue One, engaging.',{pri:9,dur:5});
   banner(h2T('시뮬레이터 기록 일치','SIMULATOR RECORD MATCHED'),h2T('헬리오스 공격 박자 해독 — 화력 상승 · 무인기 두 기 합류','Helios rhythm decoded — firepower up · two drones joined'),'#5dffe0');}]];
{const _sb=spawnBoss;spawnBoss=function(){const r=_sb.apply(this,arguments);try{HR2.on=false;HR2.buff=false;
  if(boss&&boss.def&&boss.def.key==='helios'&&!FS.on&&fsS().done&&!save.fs2&&run&&!run.test){HR2.on=true;HR2.t=0;HR2.i=0;HR2.lt=performance.now();}}catch(e){}return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex.apply(this,arguments);try{const now=performance.now(),rd=Math.min(.05,(now-HR2.lt)/1000);HR2.lt=now;
  if(!HR2.on||!play||!boss||boss.st!=='fight'||!P.alive)return;HR2.t+=rd;if(HR2.i<H2S.length){boss.ultT=Math.max(boss.ultT||0,8);while(HR2.i<H2S.length&&HR2.t>=H2S[HR2.i][0]){const f=H2S[HR2.i++][1];try{f();}catch(e){console.warn('h2',e);}}}}catch(e){}};}
{const _dt=damageTarget;damageTarget=function(t,dmg){if(HR2.buff&&state==='play'&&t&&boss&&t.owner===boss)arguments[1]=dmg*1.2;return _dt.apply(this,arguments);};}
{const _bd=bossDown;bossDown=function(){const ok=HR2.on&&boss&&boss.st==='fight';const r=_bd.apply(this,arguments);try{if(ok){HR2.on=false;HR2.buff=false;NV.t=0;save.fs2=1;persist();
   setTimeout(()=>fsSay('h2f','hero','resolve','…헬리오스급 격침. 보셨습니까, 소령님. 이번에는 멈추지 않았습니다.','...Helios-class down. Did you see, Major? This time I did not freeze.',{pri:9,dur:4.4}),900);
   setTimeout(()=>fsSay('h2g','raven','base','세라, 기록해 둬라. 블루 원이 헬리오스를 잡았다. 베가가 고른 그대로다.','Sera, log it. Blue One took down a Helios. Exactly as Vega chose.',{pri:9,dur:4.4}),5600);}}catch(e){}return r;};}
{const _cw=clearWorld;clearWorld=function(){HR2.on=false;HR2.buff=false;try{$('memO').classList.remove('on');}catch(e){}return _cw.apply(this,arguments);};}
try{if(window.I18N_FEM){
 I18N_FEM.ru["...I know, Major. And I have beaten this ship more than two hundred times in the academy simulator. Even the rhythm of its main gun is the same."]="...Знаю, майор. И этот корабль я брала на тренажёре академии больше двухсот раз. Даже ритм главного калибра тот же.";
 I18N_FEM.ru["Back then, if I lost, I just restarted. Today I will not need a restart. Blue One, engaging."]="Тогда, если я проигрывала, я просто начинала заново. Сегодня «заново» не понадобится. Синий-один, вступаю в бой.";
 I18N_FEM.ru["...Helios-class down. Did you see, Major? This time I did not freeze."]="...«Гелиос» уничтожен. Вы видели, майор? В этот раз я не замерла.";
 I18N_FEM.pl["...I know, Major. And I have beaten this ship more than two hundred times in the academy simulator. Even the rhythm of its main gun is the same."]="...Wiem, pani major. A ten okręt pokonałam na symulatorze akademii ponad dwieście razy. Nawet rytm głównego działa jest ten sam.";
 I18N_FEM.pl["Back then, if I lost, I just restarted. Today I will not need a restart. Blue One, engaging."]="Wtedy, gdy przegrywałam, po prostu zaczynałam od nowa. Dziś „od nowa” nie będzie potrzebne. Niebieski Jeden, wchodzę do walki.";
 I18N_FEM.pl["...Helios-class down. Did you see, Major? This time I did not freeze."]="...Helios zniszczony. Widziała pani, pani major? Tym razem nie zamarłam.";}}catch(e){}
window.__armada.story158.HR2=HR2;
