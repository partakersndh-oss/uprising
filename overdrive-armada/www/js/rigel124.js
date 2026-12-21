/* v27.1 — 리겔 결투 이벤트
   · 등장: 카메라 뒤에서 나타나 주인공 머리 위를 스쳐 지나간 뒤, 멀리 앞에서 크게 선회해 마주 봄 → VS 카드
   · 기체 「레이스」: 주인공 기체(랜서 최상위)를 바탕으로 건메탈·진홍 발광 도색, 금빛 등불 문장, 진홍 엔진 꼬리
   · 1대1: 호위기 없음. 사선 피하기·연속 사격을 받으면 배럴 롤로 회피, 조준 연사·진홍 부채탄(예고 있음)·가로지르며 탄막(틈 있음)
   · 실력 맞춤: 누가 앞서는지에 따라 리겔의 공격성·회피·맷집을 몰래 조절 → 대부분 아슬아슬하게 승부가 남
   · 결투로는 죽지 않음: 정해진 만큼 맞으면 리겔의 판정승. 70초가 지나면 남은 비율로 판정
   · 끝나면 이기든 지든 옆으로 붙어 편대 비행 → 실드 전송(완전 회복) → 날개 인사 → 애프터버너로 이탈 */
'use strict';
const RD={on:false,res:null,s0:0,th:1,time:0,limit:70,wpT:0,tx:0,ty:2,tz:-38,vx:0,vy:0,vz:0,alignT:0,dcd:0,roll:0,rollDir:1,fireT:2,atk:0,q:[],tele:0,dash:null,passFx:false,vsDone:false,tr:null,beam:null,skill:.5,rf:0};
window.RD=RD;
let RDM=null;
function rdMats(){if(RDM)return RDM;RDM={H:hullMat(0x3a4256,TX_SHIP,{em:0xff2034,ei:1.05,m:.86,r:.26}),D:hullMat(0x10131c,TX_SHIP,{m:.78,r:.42}),T:glowM(0xff3a4e,3.8),G:glowM(0xffc35a,4.2),R:glowM(0xff2a40,3.2)};return RDM;}
function rdModel(){const M=rdMats(),g=buildShip('lancer',3),S=smat('lancer',false);
 g.traverse(o=>{if(!o.isMesh)return;if(o.material===S.H)o.material=M.H;else if(o.material===S.D)o.material=M.D;else if(o.material===S.T)o.material=M.T;});
 g.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(g),sz=new THREE.Vector3(),c=new THREE.Vector3();bx.getSize(sz);bx.getCenter(c);
 const W=sz.x/2,zN=bx.min.z,zT=bx.max.z,yT=bx.max.y;
 /* 금빛 등불 문장 (기수 위) */
 const em=new THREE.Group();em.position.set(0,yT*.7+.05,zN+sz.z*.28);em.add(mesh(GEO.sph,M.G,0,0,0,0,0,0,[.16,.16,.16]));const eg=glow(0xffc35a,1.6);em.add(eg);g.add(em);
 /* 꼬리 칼날 두 장 + 등줄 진홍 발광선 */
 for(const s of[-1,1]){g.add(B(.05,sz.y*.9,sz.z*.26,M.D,s*W*.32,yT*.55,zT-sz.z*.16));g.add(B(.03,sz.y*.86,.05,M.R,s*W*.32,yT*.57,zT-sz.z*.29));
  const t=glow(0xff2a40,1.3,1,true);t.position.set(s*W*.98,0,c.z+sz.z*.12);g.add(t);g.userData.tips=(g.userData.tips||[]).concat(t);}
 g.add(B(.06,.05,sz.z*.62,M.R,0,yT*.62,c.z+sz.z*.05));
 const aura=glow(0xff2a40,sz.z*.8,.05,true);aura.position.copy(c);g.add(aura);g.userData.aura=aura;
 g.scale.setScalar(1.75);return g;}
/* ---------- 엔진 꼬리 ---------- */
function rdTrailMake(g){const n=16,T={pts:[],sp:[],hist:[]};const src=(g.userData.tr||[]).slice(0,2);if(!src.length)src.push(V3(0,0,1));
 for(const p of src){T.pts.push(p.clone());const row=[];for(let i=0;i<n;i++){const s=glow(i<2?0xffd0c0:0xff3048,1,1,true);s.visible=false;scene.add(s);row.push(s);}T.sp.push(row);T.hist.push([]);}return T;}
const _rdv=new THREE.Vector3();
function rdTrail(T,g,boost){if(!T)return;T.pts.forEach((p,k)=>{_rdv.copy(p);g.localToWorld(_rdv);const H=T.hist[k];H.unshift(_rdv.clone());if(H.length>16)H.pop();
  T.sp[k].forEach((s,i)=>{const h=H[Math.min(H.length-1,i)];if(!h){s.visible=false;return;}s.visible=true;s.position.copy(h);const f=1-i/16;s.scale.setScalar((boost?3.2:2.1)*f+.2);s.material.opacity=.75*f*f;});});}
function rdTrailKill(T){if(!T)return;for(const row of T.sp)for(const s of row){scene.remove(s);s.material.dispose();}}
/* ---------- 결투 화면 ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#rdHud{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translate(-50%,-20px);width:min(640px,92vw);z-index:22;pointer-events:none;opacity:0;transition:opacity .35s,transform .35s;font-family:"Chakra Petch","Noto Sans KR",sans-serif}
#rdHud.on{opacity:1;transform:translate(-50%,0)}
#rdHud .k{text-align:center;font:600 10px "Chakra Petch",monospace;letter-spacing:.42em;color:#ff8a8a;text-shadow:0 0 10px rgba(255,60,70,.7)}
#rdHud .r{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin-top:5px}
#rdHud .s{position:relative}#rdHud .s b{display:block;font:700 12px "Chakra Petch","Noto Sans KR",sans-serif;letter-spacing:.08em;color:#e8f7ff;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rdHud .s.R b{text-align:right;color:#ffd6d6}
#rdHud .bar{height:9px;background:rgba(10,18,32,.75);border:1px solid rgba(140,210,255,.35);clip-path:polygon(0 0,100% 0,calc(100% - 6px) 100%,0 100%);overflow:hidden}
#rdHud .s.R .bar{clip-path:polygon(0 0,100% 0,100% 100%,6px 100%);border-color:rgba(255,120,120,.4)}
#rdHud .bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#2fb8ff,#9af0ff);box-shadow:0 0 12px #5ae6ff;transform-origin:left;transition:transform .18s}
#rdHud .s.R .bar i{background:linear-gradient(270deg,#ff3048,#ffb0a0);box-shadow:0 0 12px #ff3048;transform-origin:right}
#rdHud .c{text-align:center;min-width:64px}#rdHud .c em{display:block;font:900 22px "Chakra Petch",sans-serif;font-style:italic;color:#fff;text-shadow:0 0 12px #ff5a4a,0 0 4px #fff;line-height:1}#rdHud .c span{display:block;font:700 13px "Chakra Petch",monospace;color:#cfe6ff;margin-top:2px}
#rdHud .c span.lo{color:#ff8a8a}
@media (max-width:760px){#rdHud{top:calc(54px + env(safe-area-inset-top))}#rdHud .c em{font-size:18px}}`;document.head.appendChild(st);
 const h=document.createElement('div');h.id='rdHud';h.innerHTML='<div class="k">RIVAL DUEL · 1 VS 1</div><div class="r"><div class="s L"><b class="ln"></b><div class="bar"><i class="lb"></i></div></div><div class="c"><em>VS</em><span class="tm">1:10</span></div><div class="s R"><b>RIGEL · 「WRAITH」</b><div class="bar"><i class="rb"></i></div></div></div>';document.body.appendChild(h);})();
function rdHud(on){const h=document.getElementById('rdHud');h.classList.toggle('on',!!on);if(on)h.querySelector('.ln').textContent=(typeof pnGet==='function'&&pnGet())||(cmKo()?'조종사':'PILOT');}
const rdPF=()=>1-Math.max(0,Math.min(1,(RD.s0-P.shield)/RD.th)),rdRF=()=>mid?Math.max(0,mid.hp/mid.max):0;
/* ---------- 시작 ---------- */
function rdStart(){const b=mid;if(!b||b.key!=='ace')return;
 for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.type==='interceptor'&&e.m&&e.m.position.z<-200){scene.remove(e.m);enemies.splice(i,1);}}
 scene.remove(b.g);const g=rdModel();scene.add(g);b.g=g;b.core.obj=g;b.core.r=2.4;b.rvx=1;b.max=b.hp=Math.round(b.max*(.6+.05*(RD.lv||0)));b.st='rvin';b.t=0;
 Object.assign(RD,{on:true,res:null,time:0,alignT:0,dcd:0,roll:0,fireT:1.4,atk:0,q:[],tele:0,dash:null,passFx:false,vsDone:false,vx:0,vy:0,vz:0,ax:P.x,ay:P.y});
 RD.tr=rdTrailMake(g);$('bossbar').hidden=true;{const ko=cmKo();banner(ko?'라이벌 접근':'RIVAL INBOUND',ko?'리겔 · 요격기 「레이스」':'Rigel · interceptor "Wraith"','#ff5a4a');}try{SFX.whoosh&&SFX.whoosh(0);}catch(e){}
 rdPose(0);}
const _bz=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;};
function rdPath(T){const ax=RD.ax,ay=RD.ay;
 if(T<1.5){const t=T/1.5;return[_bz(ax-9,ax-6,ax+3,ax+5,t),_bz(ay+5,ay+4.5,ay+3.5,ay+3,t),_bz(34,10,-40,-70,t)];}
 if(T<3.7){const t=(T-1.5)/2.2;return[_bz(ax+5,26,-26,0,t),_bz(ay+3,10,10,2.5,t),_bz(-70,-175,-175,-88,t)];}
 const t=Math.min(1,(T-3.7)/1.3),e=1-(1-t)**3;return[0,2.5-.5*e,-88+(88-38)*e];}
const _rdq=new THREE.Vector3(),_rddir=new THREE.Vector3();let rdPrevYaw=0;
function rdPose(T){const g=mid.g,p=rdPath(T),p2=rdPath(T+.03);g.position.set(p[0],p[1],p[2]);_rddir.set(p2[0]-p[0],p2[1]-p[1],p2[2]-p[2]);
 if(T>=3.7){_rddir.set(0,0,1);}if(_rddir.lengthSq()<1e-6)_rddir.set(0,0,-1);_rddir.normalize();
 const yaw=Math.atan2(_rddir.x,_rddir.z);let dy=yaw-rdPrevYaw;while(dy>PI)dy-=TAU;while(dy<-PI)dy+=TAU;rdPrevYaw=yaw;
 _rdq.copy(g.position).sub(_rddir);g.lookAt(_rdq);const bank=clamp(-dy*22,-1.35,1.35);RD.bank=(RD.bank||0)+(bank-(RD.bank||0))*.15;g.rotateZ(RD.bank);}
/* ---------- 사격 ---------- */
function rdNose(){const g=mid.g;return[g.position.x,g.position.y,g.position.z+2.4];}
function rdAim(x,y,z,sp,lead){const tx=P.x+(P.vx||0)*lead,ty=P.y+(P.vy||0)*lead;_rdq.set(tx-x,ty-y,-z).normalize().multiplyScalar(sp);return _rdq;}
function rdAttack(){const sk=RD.skill;RD.atk++;const n=RD.atk;
 if(n%6===0){RD.dash={t:0,from:mid.g.position.x<0?-11:11,drop:0};RD.dash.to=-RD.dash.from;try{SFX.whoosh&&SFX.whoosh(0);}catch(e){}return;}
 if(n%4===0){RD.tele=.6;try{SFX.lockon&&SFX.lockon(1);}catch(e){}return;}
 const shots=(RD.lv||0)>=3?4:3,gap=.09;for(let i=0;i<shots;i++)RD.q.push({t:i*gap,k:'b'});}
function rdFan(){const[x,y,z]=rdNose(),base=rdAim(x,y,z,34,0).clone(),ang=(RD.lv||0)>=4?[-.36,-.24,-.12,0,.12,.24,.36]:[-.24,-.12,0,.12,.24];for(const a of ang){const c=Math.cos(a),s=Math.sin(a);fireEB(x,y,z,base.x*c+base.z*s,base.y,-base.x*s+base.z*c,'f');}
 flare(x,y,z,10,0xff5060,.3);ring(x,y,z,2.4,0xff3048,.4);try{SFX.boom&&SFX.boom(.5);}catch(e){}}
/* ---------- 결투 AI ---------- */
function rdFight(d){const b=mid,g=b.g;RD.time+=d;
 const pf=rdPF(),rf=rdRF();RD.rf=clamp((pf-rf)*2.2,-1,1);RD.skill=clamp(.5+.36*RD.rf+.035*(RD.lv||0),.14,.92);const sk=RD.skill;
 /* 이동 */
 RD.wpT-=d;if(RD.wpT<=0||RD.dash){if(!RD.dash){RD.wpT=rnd(1.1,2.1);let tx=rnd(-10,10);if(Math.abs(tx-P.x)<4&&Math.random()<.85)tx=clamp(P.x+(tx<P.x?-1:1)*rnd(4.5,8),-10.5,10.5);RD.tx=tx;RD.ty=rnd(-1.2,5);RD.tz=rnd(-46,-32);}}
 if(RD.dash){const D=RD.dash;D.t+=d;const k=Math.min(1,D.t/.85);RD.tx=D.from+(D.to-D.from)*k;RD.ty=3.2;
  if(D.t>.12&&D.drop<6&&D.t>.12+D.drop*.11){D.drop++;const[x,y,z]=rdNose();if(D.drop!==3+(RD.atk%2))fireEB(x,y-.4,z,0,-.4,22,'v');}if(k>=1)RD.dash=null;}
 const kk=RD.dash?22:10,cc=RD.dash?6:4.6,p=g.position;
 RD.vx+=((RD.tx-p.x)*kk-RD.vx*cc)*d;RD.vy+=((RD.ty-p.y)*8-RD.vy*4.4)*d;RD.vz+=((RD.tz-p.z)*3-RD.vz*3)*d;RD.vx=clamp(RD.vx,-34,34);
 /* 회피: 주인공 사선에 오래 머물면 배럴 롤 */
 RD.dcd-=d;const al=Math.abs(p.x-P.x)<2&&Math.abs(p.y-P.y)<2.2;
 if(al&&!RD.dash){RD.alignT+=d;const react=.36-.2*sk;if(RD.alignT>react&&RD.dcd<=0){if(Math.random()<.32+.52*sk){const dir=p.x>P.x?1:p.x<P.x?-1:(Math.random()<.5?-1:1);const room=dir>0?10.5-p.x:p.x+10.5;const dd=room<3?-dir:dir;
     RD.vx=dd*30;RD.tx=clamp(p.x+dd*rnd(5,8),-10.5,10.5);RD.wpT=rnd(.9,1.4);RD.roll=1;RD.rollDir=dd;RD.dcd=1.15-.55*sk;flare(p.x,p.y,p.z,9,0xff5a5a,.25);try{SFX.whoosh&&SFX.whoosh(0);}catch(e){}}
    else{RD.dcd=.7;}RD.alignT=-.25-(1-sk)*.5;}}else RD.alignT=Math.max(0,RD.alignT-d*2);
 p.x+=RD.vx*d;p.y+=RD.vy*d;p.z+=RD.vz*d;p.x=clamp(p.x,-11.5,11.5);p.y=clamp(p.y,-2,6.5);
 /* 자세: 마주 보며 기울기, 회피할 때 한 바퀴 */
 g.rotation.set(0,PI,0);g.rotation.z=clamp(RD.vx*.045,-.9,.9);g.rotation.x=clamp(-RD.vy*.03,-.35,.35);
 if(RD.roll>0){RD.roll=Math.max(0,RD.roll-d/.5);g.rotation.z+=RD.rollDir*(1-RD.roll)*TAU;}
 /* 사격 */
 if(RD.tele>0){RD.tele-=d;const[x,y,z]=rdNose();if(Math.random()<.5)flare(x,y,z,4+8*(1-RD.tele/.6),0xff3048,.12);if(RD.tele<=0)rdFan();}
 else if(!RD.dash){RD.fireT-=d;if(RD.fireT<=0){RD.fireT=(1.55-.55*sk)*rnd(.85,1.15);rdAttack();}}
 for(let i=RD.q.length-1;i>=0;i--){const s=RD.q[i];s.t-=d;if(s.t<=0){RD.q.splice(i,1);const[x,y,z]=rdNose(),v=rdAim(x,y,z,36+8*sk,.35*sk);fireEB(x,y,z,v.x,v.y,v.z,'e');flare(x,y,z,3,0xff6070,.12);}}
 /* 시간 판정 */
 if(RD.time>=RD.limit)rdEnd(pf>=rf?'win':'lose',true);}
/* ---------- 끝 ---------- */
const RD_WINL=[['내가 이겼다. …아슬아슬했지만. 실드 채워 줄 테니 표정 풀어.',"I win. ...Barely. I'll top up your shield, so lose the frown."],['판정승이다, 교대. 네 선회가 반 박자만 빨랐어도 내가 졌다.',"A win on points, Relief. Half a beat faster on that turn and I'd have lost."],['오늘은 내 차례였군. 실드 채워 놨다. 다음 판은 네가 가져가 봐.',"My turn today. Shield's topped up. Take the next one."]];
const RD_HEAL=['실드 전송한다. 방어선 지키는 놈이 구멍 난 채로 다니면 안 되지.',"Sending you a shield transfer. Can't have the keeper of the line flying around full of holes."];
function rdEnd(res,timeup){const b=mid;if(!b||b.st!=='fight')return;b.st='rvend';b.t=0;RD.res=res;RD.q.length=0;RD.tele=0;RD.dash=null;clearEB(true);try{RV.on=false;}catch(e){}
 const s=save.rv||(save.rv={n:0,w:0});if(res==='win')s.w=(s.w||0)+1;else s.l=(s.l||0)+1;try{persist();}catch(e){}
 const ko=cmKo();
 if(res==='win'){banner(ko?'라이벌 격퇴!':'RIVAL DOWN!',timeup?(ko?'판정승 — 리겔 「레이스」':'Win on points — Rigel'):(ko?'리겔 「레이스」 결투 승리':'Duel won — Rigel'),'#ff5a4a');slowmo(.35,.8);flash(.5);shake(.8);const p=b.g.position;flare(p.x,p.y,p.z,26,0xffa080,.5);ring(p.x,p.y,p.z,4,0xff5a4a,.6);
  const L=(typeof RV_LOSE!=='undefined'&&RV_LOSE.length)?RV_LOSE[(s.w-1)%RV_LOSE.length]:null;if(L)setTimeout(()=>{try{rvSay('rv_lose','rigel',L[0],L[1],{pri:6,dur:4.6});}catch(e){}},700);}
 else{banner(ko?'결투 패배':'DUEL LOST',timeup?(ko?'리겔의 판정승':'Rigel wins on points'):(ko?'리겔의 승리':'Rigel takes it'),'#ff5a4a');const L=RD_WINL[(s.l-1)%RD_WINL.length];setTimeout(()=>{try{rvSay('rv_win','rigel',L,'smirk',{pri:6,dur:4.6});}catch(e){}},500);}
 setTimeout(()=>rdHud(false),1200);try{musMode(sector.music,1);}catch(e){}}
function rdOut(d){const b=mid,g=b.g,T=b.t,p=g.position;P.inv=Math.max(P.inv,.3);
 if(T<.9){if(RD.res==='win'){if(Math.random()<.6)sparkHit(p.x+rnd(-1,1),p.y,p.z,[1.6,.5,.3]);if(Math.random()<.4)try{smoke.spawn(p.x,p.y,p.z+1,rnd(-1,1),1,4,.5,.5,.5,.6,1.2,2);}catch(e){}g.rotation.set(0,PI,Math.sin(T*9)*.7);p.z+=d*6;}
  else{g.rotation.set(0,PI,(T/.9)*TAU);}RD.fx=p.x;RD.fy=p.y;RD.fz=p.z;}
 else if(T<2.2){const k=(T-.9)/1.3,e=k*k*(3-2*k),tx=P.x+6.5,ty=P.y+1.6,tz=-7;p.set(RD.fx+(tx-RD.fx)*e,RD.fy+(ty-RD.fy)*e,RD.fz+(tz-RD.fz)*e);g.rotation.set(0,PI*(1-e),Math.sin(e*PI)*-.9);}
 else{const tx=P.x+6.5,ty=P.y+1.6;p.x+=(tx-p.x)*Math.min(1,d*6);p.y+=(ty-p.y)*Math.min(1,d*6);
  if(T<4.5){g.rotation.set(0,0,Math.sin(T*1.3)*.08);
   if(!RD.beam){const geo=new THREE.CylinderGeometry(.09,.09,1,8,1,true);geo.translate(0,.5,0);geo.rotateX(PI/2);const mat=new THREE.MeshBasicMaterial({color:0x9dffcf,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false});RD.beam=new THREE.Mesh(geo,mat);scene.add(RD.beam);
    try{rvSay('rv_heal','rigel',RD_HEAL,'smirk',{pri:5,dur:4});}catch(e){}try{SFX.shield&&SFX.shield();}catch(e){}}
   const B=RD.beam;B.position.copy(p);_rdq.set(P.x,P.y,0);B.lookAt(_rdq);B.scale.set(1+Math.sin(T*30)*.3,1+Math.sin(T*30)*.3,p.distanceTo(_rdq));B.material.opacity=.5+Math.sin(T*24)*.25;
   P.shield=Math.min(P.maxShield,P.shield+P.maxShield*.55*d);if(Math.random()<.35)sparkHit(P.x+rnd(-.6,.6),P.y+rnd(-.4,.4),0,[.5,1.6,1]);if(Math.random()<.08)ring(P.x,P.y,0,1.6,0x9dffcf,.4);}
  else{if(RD.beam){scene.remove(RD.beam);RD.beam.geometry.dispose();RD.beam.material.dispose();RD.beam=null;P.shield=P.maxShield;ring(P.x,P.y,0,3,0x9dffcf,.6);try{toast(cmKo()?'실드 완전 회복 — 리겔의 실드 전송':'Shield fully restored — transfer from Rigel');}catch(e){}}
   if(T<5.2)g.rotation.set(0,0,Math.sin((T-4.5)*9)*.55);
   else{g.rotation.set(-.08,0,0);p.z-=d*(40+(T-5.2)*260);p.y+=d*2;if(!RD.boost){RD.boost=1;flare(p.x,p.y,p.z+2,16,0xff6070,.4);try{SFX.whoosh&&SFX.whoosh(0);}catch(e){}}}}}
 if(T>6.6)rdFinish();}
function rdFinish(){const b=mid;if(!b)return;const win=RD.res==='win';rdTrailKill(RD.tr);RD.tr=null;RD.boost=0;RD.on=false;scene.remove(b.g);mid=null;$('bossbar').hidden=true;
 if(win){run.mids++;try{msProgress('mids',1);}catch(e){}addScore(8000*stage);setTimeout(()=>{if(state==='play'&&P.alive)openCards(cmKo()?'라이벌 결투 승리 보상':'Rival duel reward');},700);}}
/* ---------- 연결 ---------- */
{const _u=updateMid;updateMid=function(d){const b=mid;if(!b||!b.rvx)return _u.apply(this,arguments);b.t+=d;
  if(b.st==='rvin'){rdPose(b.t);const z=b.g.position.z;if(!RD.passFx&&z<4){RD.passFx=true;shake(.7);flare(b.g.position.x,b.g.position.y,z,30,0xff5060,.35);try{SFX.whoosh&&SFX.whoosh(0);SFX.boom&&SFX.boom(.4);}catch(e){}}
   if(!RD.vsDone&&b.t>3.6){RD.vsDone=true;try{rvBegin();}catch(e){}}
   if(b.t>=5){b.st='fight';b.t=0;RD.s0=P.shield;RD.th=Math.max(12,Math.min(P.maxShield*.55,P.shield-1));RD.time=0;RD.wpT=0;RD.fireT=1.2;rdHud(true);}}
  else if(b.st==='fight')rdFight(d);else if(b.st==='rvend')rdOut(d);
  if(!mid)return;updParts(b);rdTrail(RD.tr,b.g,b.st==='rvend'&&b.t>5.2);
  const tip=b.g.userData.tips;if(tip)for(const t of tip)t.material.opacity=.6+Math.sin(clock*12+t.position.x)*.4;
  if(b.st==='fight'){const h=document.getElementById('rdHud'),pf=rdPF(),rf=rdRF(),left=Math.max(0,RD.limit-RD.time);h.querySelector('.lb').style.transform=`scaleX(${pf})`;h.querySelector('.rb').style.transform=`scaleX(${rf})`;
   const tm=h.querySelector('.tm');tm.textContent=Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0');tm.classList.toggle('lo',left<10);}};}
{const _md=midDown;midDown=function(){const b=mid;if(b&&b.rvx){if(b.st==='fight')rdEnd('win');return;}return _md.apply(this,arguments);};}
{const _dt=damageTarget;damageTarget=function(t,dmg){if(mid&&mid.rvx&&t&&mid.parts&&mid.parts.indexOf(t)>=0){if(mid.st!=='fight')return;arguments[1]=dmg*(1-.26*RD.rf);}return _dt.apply(this,arguments);};}
{const _h=hurt;hurt=function(dmg){if(mid&&mid.rvx&&mid.st==='fight'&&P.inv<=0&&P.alive&&state==='play'){const floor=RD.s0-RD.th;if(P.shield-dmg<=floor){const r=_h.call(this,Math.max(0,P.shield-floor));rdEnd('lose');return r;}}
  if(mid&&mid.rvx&&mid.st!=='fight')return;return _h.apply(this,arguments);};}
{const _cw=clearWorld;clearWorld=function(){try{if(RD.on){rdTrailKill(RD.tr);RD.tr=null;if(RD.beam){scene.remove(RD.beam);RD.beam=null;}RD.on=false;rdHud(false);}}catch(e){}return _cw.apply(this,arguments);};}
window.__armada&&(window.__armada.rd={RD,rdStart,rdEnd,rdModel});
