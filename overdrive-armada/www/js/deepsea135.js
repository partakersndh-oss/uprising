/* v27.6 — 심해 행성 탈라사: 고래 무리 · 고래 무리 회피 · 해저 협곡 탐험
   ① 고래 무리: 멀리 지나가는 고래가 어미+새끼 한 쌍 → 어른 4마리+새끼 2마리 무리로 함께 헤엄
   ② 고래 무리 회피: 「거대 고래 접근」 → 「고래 무리 접근」 — 거대 고래 3~5마리가 다른 줄(왼쪽·오른쪽·가운데·위·아래)로 연달아 밀려옴
      → 사이사이 틈으로 빠져나가야 함. 마리마다 회피 점수, 전부 피하면 보너스
   ③ 해저 협곡: 양쪽에 높이 솟은 암벽(바위 무더기·안쪽으로 기운 절벽), 머리 위를 가로지르는 바위 아치, 암벽에 박힌 발광 수정과 발광 생물 점,
      가끔 지나가는 고대 유적(부서진 기둥·빛나는 문양 고리) — 처음 지나갈 때 세라가 탐사 통신
   ④ 탐사 계기판: 오른쪽에 수심계(계속 깊어짐)
   · 협곡은 560 길이 구간 2개를 번갈아 이어 붙여 재사용(바위·수정은 인스턴스 → 그리기 호출 몇 번) */
'use strict';
const CY={ok:false,tiles:[],ruins:[],seen:0,el:null,depth:0};
function cyRock(r,sq,seed){const g=new THREE.IcosahedronGeometry(r,1),p=g.attributes.position;const h=(x,y,z)=>{const s=Math.sin(x*12.9898+y*78.233+z*37.719+seed)*43758.5453;return s-Math.floor(s);};
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=1+(h(Math.round(x*30),Math.round(y*30),Math.round(z*30))-.5)*.42;p.setXYZ(i,x*f,y*f*sq,z*f);}g.computeVertexNormals();return g;}
function cyBuild(){if(CY.ok)return;CY.ok=true;
 const rockM=new THREE.MeshStandardMaterial({color:0x183642,emissive:0x03141c,emissiveIntensity:.8,roughness:.95,metalness:0,flatShading:true});
 const crysM=new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false});
 const G=[cyRock(1,1,1),cyRock(1,.72,7)],crysG=new THREE.OctahedronGeometry(1,0);const L=560;
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),pos=new THREE.Vector3(),sc=new THREE.Vector3(),col=new THREE.Color();
 /* 바위 배치(한 번 만들어 두 구간이 공유) */
 const rocks=[[],[]];
 for(const s of[-1,1])for(let k=0;k<96;k++){const y=-17+Math.pow(Math.random(),.8)*58,inward=Math.max(0,(y-8))*.22;const x=s*(31+rnd(-2,10)-inward+(y<-8?6:0));
  rocks[k%2].push([x,y,-rnd(0,L),rnd(5,11),rnd(4,9),rnd(5,10)]);}
 /* 아치 2개 */
 for(const az of[-140,-420])for(let k=0;k<=12;k++){const a=k/12*PI,x=Math.cos(a)*36,y=-17+Math.sin(a)*40;rocks[k%2].push([x,y,az+rnd(-3,3),rnd(5,7),rnd(4,6),rnd(5,8)]);}
 /* 수정 */
 const crys=[];for(const s of[-1,1])for(let k=0;k<34;k++){const y=rnd(-15,26),inward=Math.max(0,(y-8))*.22;crys.push([s*(26.5+rnd(0,4)-inward),y,-rnd(0,L),rnd(.35,.7),rnd(1.2,2.6),s*rnd(.2,.7),Math.random()<.6?0x40ffe0:Math.random()<.5?0xb070ff:0x60a0ff]);}
 /* 발광 점 */
 const dn=320,dp=new Float32Array(dn*3),dc=new Float32Array(dn*3);for(let i=0;i<dn;i++){const s=i%2?1:-1,y=rnd(-16,30),inward=Math.max(0,(y-8))*.22;dp[i*3]=s*(25.5+rnd(0,6)-inward);dp[i*3+1]=y;dp[i*3+2]=-rnd(0,L);col.setHex(pick([0x40ffd0,0x80c0ff,0xc080ff,0x40ffd0]));dc[i*3]=col.r;dc[i*3+1]=col.g;dc[i*3+2]=col.b;}
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));dg.setAttribute('color',new THREE.BufferAttribute(dc,3));
 const dm=new THREE.PointsMaterial({size:1.1,vertexColors:true,map:glowTex,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
 const IM=[];for(let v=0;v<2;v++){const im=new THREE.InstancedMesh(G[v],rockM,rocks[v].length);rocks[v].forEach((r,i)=>{e.set(rnd(0,TAU),rnd(0,TAU),rnd(0,TAU));q.setFromEuler(e);m4.compose(pos.set(r[0],r[1],r[2]),q,sc.set(r[3],r[4],r[5]));im.setMatrixAt(i,m4);});im.instanceMatrix.needsUpdate=true;IM.push(im);}
 const CI=new THREE.InstancedMesh(crysG,crysM,crys.length);crys.forEach((c,i)=>{e.set(0,rnd(0,TAU),c[5]);q.setFromEuler(e);m4.compose(pos.set(c[0],c[1],c[2]),q,sc.set(c[3],c[4],c[3]));CI.setMatrixAt(i,m4);CI.setColorAt(i,col.setHex(c[6]));});CI.instanceMatrix.needsUpdate=true;if(CI.instanceColor)CI.instanceColor.needsUpdate=true;
 /* 유적 재료 */
 const ruM=new THREE.MeshStandardMaterial({color:0x3a5a5c,emissive:0x0a2a2a,emissiveIntensity:.7,roughness:.8,flatShading:true}),glyM=new THREE.MeshBasicMaterial({color:0x60ffe0,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
 const pilG=new THREE.CylinderGeometry(1.1,1.3,1,6),ringG=new THREE.TorusGeometry(3.2,.18,6,32),blkG=new THREE.BoxGeometry(1,1,1);
 function ruin(){const g=new THREE.Group();const hs=[14,9,17,6,12];for(let k=0;k<5;k++){const h=hs[k]*rnd(.8,1.1),p=new THREE.Mesh(pilG,ruM);p.scale.set(1,h,1);p.position.set((k-2)*4.6,-17+h/2,rnd(-2,2));p.rotation.z=rnd(-.08,.08);g.add(p);
   const cap=new THREE.Mesh(blkG,ruM);cap.scale.set(3,1,3);cap.position.set(p.position.x,-17+h+.5,p.position.z);g.add(cap);}
  const lt=new THREE.Mesh(blkG,ruM);lt.scale.set(11,1.4,2.6);lt.position.set(-4.6,-17+14+1.6,0);lt.rotation.z=.06;g.add(lt);const fb=new THREE.Mesh(blkG,ruM);fb.scale.set(9,1.6,2.4);fb.position.set(6,-16,4);fb.rotation.set(.2,.5,.15);g.add(fb);
  const r1=new THREE.Mesh(ringG,glyM);r1.position.set(0,-6,0);g.add(r1);const r2=new THREE.Mesh(ringG,glyM);r2.scale.setScalar(.62);r2.position.set(0,-6,0);g.add(r2);g.userData.rings=[r1,r2];
  const lg=glow(0x60ffe0,14,.35,true);lg.position.set(0,-6,0);g.add(lg);g.userData.lg=lg;return g;}
 for(let t=0;t<2;t++){const T=new THREE.Group();for(const im of IM){const c=t?new THREE.InstancedMesh(im.geometry,im.material,im.count):im;if(t){c.instanceMatrix=im.instanceMatrix;}c.frustumCulled=false;T.add(c);}
  const c2=t?new THREE.InstancedMesh(crysG,crysM,CI.count):CI;if(t){c2.instanceMatrix=CI.instanceMatrix;c2.instanceColor=CI.instanceColor;}c2.frustumCulled=false;T.add(c2);
  const pts=new THREE.Points(dg,dm);pts.frustumCulled=false;T.add(pts);
  const ru=ruin();const side=t?1:-1;ru.position.set(side*21,0,-rnd(180,380));ru.rotation.y=side*-.35;T.add(ru);CY.ruins.push({g:ru,tile:T,seen:false});
  T.position.z=40-t*L;T.visible=false;DP.g.add(T);CY.tiles.push(T);}
 CY.L=L;
 /* 수심계 */
 const st=document.createElement('style');st.textContent=`#dpDepth{position:fixed;right:calc(18px + env(safe-area-inset-right));top:50%;transform:translateY(-50%);z-index:9;pointer-events:none;font-family:"Chakra Petch",monospace;color:#9ff6ff;text-align:right;opacity:0;transition:opacity .6s;text-shadow:0 0 8px rgba(60,220,255,.6)}
#dpDepth.on{opacity:.88}#dpDepth small{display:block;font-size:9px;letter-spacing:.35em;color:rgba(160,240,255,.7)}#dpDepth b{display:block;font-size:17px;font-weight:700;letter-spacing:.04em}
#dpDepth i{display:block;margin:6px 0 0 auto;width:4px;height:90px;background:linear-gradient(#0a3040,#40e0ff);border-radius:2px;position:relative;overflow:hidden}#dpDepth i::after{content:'';position:absolute;left:-3px;right:-3px;height:3px;background:#fff;top:var(--k,0%);box-shadow:0 0 6px #7ff}
#dpDepth em{display:block;font-style:normal;font-size:9px;letter-spacing:.2em;color:#ffd27a;margin-top:5px}
@media (max-width:760px){#dpDepth{top:auto;bottom:calc(120px + env(safe-area-inset-bottom));transform:none}#dpDepth i{display:none}}`;document.head.appendChild(st);
 const el=document.createElement('div');el.id='dpDepth';el.innerHTML='<small>DEPTH</small><b>0 m</b><i></i><em></em>';document.body.appendChild(el);CY.el=el;}
function cyUpdate(d,play){if(!DP.on){if(CY.ok&&CY.tiles[0].visible){for(const T of CY.tiles)T.visible=false;}if(CY.el)CY.el.classList.remove('on');return;}cyBuild();
 const f=42*SECTORS.deep.spd*(typeof boostMul==='number'?boostMul:1)*(boss?.3:1);
 for(const T of CY.tiles){T.visible=true;if(play)T.position.z+=f*d;if(T.position.z-CY.L>70)T.position.z-=CY.L*2;}
 for(const R of CY.ruins){const rr=R.g.userData.rings;rr[0].rotation.z+=d*.4;rr[1].rotation.z-=d*.7;R.g.userData.lg.material.opacity=.25+.15*Math.sin(clock*2+R.g.position.z);
  const wz=R.tile.position.z+R.g.position.z;if(wz<-200)R.seen=false;
  if(play&&!R.seen&&wz>-70&&wz<-20&&!boss){R.seen=true;CY.seen++;if(CY.seen<=3){const L=[['저 기둥들, 이시르 유적이에요. 수심 기록과 함께 저장할게요.','Those pillars — Ithir ruins. Logging them with the depth record.'],['또 유적이에요. 문양 고리가 아직 빛나고 있어요. 누군가 여기 살았던 거예요.','More ruins. The glyph rings are still glowing. Someone lived down here.'],['세 번째 유적. 바다 밑에 도시가 하나 통째로 가라앉아 있나 봐요.','A third ruin. There must be an entire city sunk under this sea.']][CY.seen-1];
    try{cmSay('cy_ruin'+CY.seen+'_'+Math.round(clock),'sera',L,{pri:5,dur:3.6,ex:'focus',cat:'info',cd:1});}catch(e){}toast((cmKo()?'탐사 기록 +1 · 고대 유적 ':'Survey log +1 · Ancient ruin ')+'#'+CY.seen,false);try{run.score+=500;}catch(e){}}}}
 const el=CY.el;if(state==='play'&&run){if(!el.classList.contains('on'))el.classList.add('on');if(play)CY.depth+=d*(boss?6:34);const m=Math.round(1800+CY.depth);
  if(!CY.lastM||Math.abs(m-CY.lastM)>=5){CY.lastM=m;el.querySelector('b').textContent=m.toLocaleString()+' m';el.querySelector('i').style.setProperty('--k',Math.min(96,(CY.depth%1200)/12)+'%');
   el.querySelector('em').textContent=(cmKo()?'유적 ':'RUINS ')+CY.seen;}}else el.classList.remove('on');}
{const _as=applySector;applySector=function(sc){_as.apply(this,arguments);if(sc===SECTORS.deep){CY.depth=(stage||1)*180;CY.lastM=0;}};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{cyUpdate(d,play);}catch(e){console.warn('cy',e);}try{hdUpdate(d);}catch(e){}};}
{const _cw=clearWorld;clearWorld=function(){CY.seen=0;if(CY.el)CY.el.classList.remove('on');return _cw.apply(this,arguments);};}
/* ---------- ① 고래 무리 (배경) ---------- */
const HD={made:false,m:[]};
const HD_OFF=[[-28,7,-16,.92,2.3],[24,-5,15,.84,4.1],[52,4,-8,.78,5.6],[70,-7,10,.88,1.1],[40,-9,22,.34,3.3],[86,2,-18,.3,6.2]];
function hdUpdate(d){if(typeof WH==='undefined'||!WH.ok||!WH.v2)return;if(!HD.made){HD.made=true;for(const o of HD_OFF){const w=whMake(o[3],o[4]);HD.m.push({w,o});}}
 const on=WH.on&&DP.on;for(const H of HD.m){const g=H.w.g;g.visible=on;if(!on)continue;const a=WH.adult.g,o=H.o;const t=clock*.3+o[4];
  g.position.set(a.position.x-WH.dir*o[0]+Math.sin(t)*2,a.position.y+o[1]+Math.sin(t*1.3)*1.4,a.position.z+o[2]+Math.cos(t*.8)*2.5);g.rotation.copy(a.rotation);g.rotation.z+=Math.sin(t*1.1)*.06;g.rotation.x+=Math.sin(t*.9)*.05;}}
/* ---------- ② 고래 무리 회피 ---------- */
const POD_PAT=[
 /* 지그재그: 좌 → 우 → 좌 → 우 */ ()=>{const s=P.x<0?-1:1;return[[s*5.4,1.2,.62],[-s*5.4,1.8,.62],[s*5.4,.6,.62],[-s*5.4,1.4,.62]];},
 /* 가운데 틈 → 가운데 막힘 → 다시 틈 */ ()=>[[-6.6,1.4,.6],[6.6,1.4,.6,0],[0,1,.62],[-6.6,1.6,.6],[6.6,1.6,.6,0]],
 /* 위 → 아래 → 한쪽 */ ()=>{const s=Math.random()<.5?-1:1;return[[0,4.6,.58],[0,-2.6,.58],[s*5.6,1.2,.6],[-s*5.6,1.2,.6]];}];
function podStart(){if(ST.big||typeof WH==='undefined'||!WH.ok||!DP.on)return;const grp=new THREE.Group();DP.g.add(grp);const pat=pick(POD_PAT)(),W=[];let z=-430,k=0;
 for(const sp of pat){const g=new THREE.Group();const body=new THREE.Mesh(WH.geo,whMat(.9+k*.7));g.add(body);g.scale.setScalar(sp[2]);g.rotation.y=-PI/2;if(sp[3]!==0&&k)z-=52;g.position.set(sp[0],sp[1],z);grp.add(g);W.push({g,S:sp[2],cx:sp[0],cy:sp[1],t:rnd(0,3),hit:false,near:false,done:false});k++;}
 ST.big={pod:true,g:grp,W,t:0,hit:false,done:false,near:false,side:0,cx:0,cy:0};
 const ko=cmKo();banner(ko?'고래 무리 접근':'WHALE POD INBOUND',ko?`거대 고래 ${W.length}마리가 줄지어 밀려온다 — 사이 틈으로 빠져나가라`:`${W.length} giant whales coming in waves — slip through the gaps`,'#7fe8ff');
 try{cmSay('pod_'+Math.round(clock),'sera',['고래 무리예요! 적이 아니라 생명체예요 — 몸에 부딪히지 않게 사이로 빠져나가세요.','A whale pod! They\'re not hostile — slip between them without touching.'],{pri:6,dur:3.6,ex:'alert',cat:'mission',cd:1});}catch(e){}try{whCall(-.5);setTimeout(()=>whCall(.5),700);setTimeout(()=>whCall(0),1500);}catch(e){}shake(.4);}
function podUpdate(d){const B=ST.big;B.t+=d;let nextNose=-1e9,allGone=true;
 for(const w of B.W){const L=60*w.S,nose=w.g.position.z+L/2,tail=w.g.position.z-L/2;if(tail<4&&nose>nextNose)nextNose=nose;if(tail<=90)allGone=false;}
 const v=nextNose<-60?120:34;
 for(const w of B.W){w.t+=d;const L=60*w.S;w.g.position.z+=v*d;w.g.position.y=w.cy+Math.sin(w.t*.8)*.4;w.g.rotation.z=Math.sin(w.t*.5)*.05;w.g.rotation.x=Math.sin(w.t*.6)*.06;
  const nose=w.g.position.z+L/2,tail=w.g.position.z-L/2;
  if(nose>0&&tail<0){const t=clamp(nose/L,0,1),r=stProf(t)*w.S;const dx=(P.x-w.cx)/r,dy=(P.y-w.g.position.y)/(r*.82),qq=Math.hypot(dx,dy);ST.hitT-=d;
   if(qq<1&&P.alive&&ST.hitT<=0){ST.hitT=.7;w.hit=B.hit=true;const s0=P.shield;P.inv=0;hurt(18);try{crashFX&&crashFX(P.x,P.y,Math.max(8,s0-P.shield),0x7fe8ff);}catch(e){}
    const ang=Math.atan2(dy,dx);P.x=clamp(w.cx+Math.cos(ang)*(r+1.3),-BX,BX);P.y=clamp(w.g.position.y+Math.sin(ang)*(r*.82+1.1),BYL,BYH);shake(.9);SFX.megaBoom&&SFX.megaBoom();}
   else if(qq<1.3&&!w.hit)w.near=true;
   if(Math.random()<.4){const a=rnd(0,TAU);sparks.spawn(w.cx+Math.cos(a)*r,w.g.position.y+Math.sin(a)*r*.82,rnd(-2,2),rnd(-3,3),rnd(-1,2),rnd(6,14),.6,1,1,.5,.8,1);}
   if(!w.rb||w.t-w.rb>.5){w.rb=w.t;shake(.14);if(AU.ctx&&!AU.muted)vo('sine',44,36,.6,.12,{atk:.1,must:true});}}
  if(tail>4&&!w.done){w.done=true;if(!w.hit&&P.alive){const bonus=w.near?500:200;run.score+=bonus;pop(P.x,P.y+1.6,0,(cmKo()?(w.near?'아슬아슬!':'회피'):(w.near?'Close call!':'Dodged'))+' +'+bonus,'#7fffc0');if(w.near)SFX.nearPass&&SFX.nearPass(P.x);}}}
 if(!B.done&&B.W.every(w=>w.done)){B.done=true;if(!B.hit&&P.alive){run.score+=1500;pop(P.x,P.y+2.4,0,(cmKo()?'고래 무리 완벽 회피':'Pod cleared clean')+' +1500','#7fffc0',true);}}
 if(allGone){DP.g.remove(B.g);ST.big=null;}}
{const _ws=stWhaleStart;stWhaleStart=function(){if(typeof DP!=='undefined'&&DP.on&&typeof WH!=='undefined'&&WH.ok)return podStart();return _ws.apply(this,arguments);};}
{const _wu=stWhaleUpdate;stWhaleUpdate=function(d){if(ST.big&&ST.big.pod){try{podUpdate(d);}catch(e){console.warn('pod',e);DP.g.remove(ST.big.g);ST.big=null;}return;}return _wu.apply(this,arguments);};}
window.__armada&&(window.__armada.cy=CY,window.__armada.hd=HD);
/* 첫 진입 끊김 방지: 불러온 직후 한가할 때 협곡을 미리 만들고 셰이더를 준비 */
setTimeout(()=>{try{cyBuild();const tmp=new THREE.Scene();tmp.fog=scene.fog;for(const T of CY.tiles){const c=T.clone();c.visible=true;tmp.add(c);}tmp.add(new THREE.HemisphereLight(0xffffff,0x223344,1));R.compile(tmp,cam);}catch(e){}},1800);
