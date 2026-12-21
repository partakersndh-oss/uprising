/* v24.0 — 오로라 빙하 강화: 남극 대륙을 비행하는 느낌
   · 빙하(빙붕 절벽): 양옆 멀리 층이 진 거대한 얼음 절벽이 이어짐 — 위는 희고 아래로 갈수록 짙은 푸른색
   · 크고 작은 유빙·빙탑: 조약돌만 한 것부터 기체의 몇 배 되는 것까지 크기와 모양이 모두 다름
   · 크레바스 통과: 두 얼음 절벽 사이 좁은 틈을 세 번 연속 통과(부딪히면 피해). 틈에 맞추면 기체가 90도로 서서 통과
   · 분위기: 낮게 깔려 흐르는 얼음 안개, 지평선의 창백한 달, 얼음 속에서 비치는 푸른 빛 */
'use strict';
const ICE={obs:[],t:20,np:0,g:new THREE.Group(),cl:[],bergs:null,B:[],fog:[]};ICE.g.visible=false;scene.add(ICE.g);
const iceSpd=()=>42*((sector&&sector.spd)||1)*(typeof boostMul==='number'?boostMul:1);
function iceGeo(w,h,d,seed){const g=new THREE.BoxGeometry(w,h,d,5,6,3),p=g.attributes.position,col=new Float32Array(p.count*3);let s=seed*97.13;const rn=()=>{s=Math.sin(s*12.9898+78.233)*43758.5453;return s-Math.floor(s);};const J={};
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=[x.toFixed(2),y.toFixed(2),z.toFixed(2)].join();if(!J[k])J[k]=[(rn()-.5)*w*.09,(y>h*.49?(rn()-.2)*h*.16:(rn()-.5)*h*.04),(rn()-.5)*d*.12];const j=J[k];p.setXYZ(i,x+j[0],y+j[1],z+j[2]);
  const t=clamp((y+h/2)/h,0,1),band=.5+.5*Math.sin(t*26+rn()*.6),c=[.1+.62*t*t+.08*band,.34+.56*t+.06*band,.5+.48*t];col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2];}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();return g;}
const ICE_MT=new THREE.MeshStandardMaterial({vertexColors:true,emissive:0x0a4a6c,emissiveIntensity:.75,roughness:.22,metalness:.05,flatShading:true});
const ICE_WALL=new THREE.MeshStandardMaterial({vertexColors:true,color:0x4f7f98,emissive:0x06283c,emissiveIntensity:.55,roughness:.35,metalness:.05,flatShading:true});
(function(){/* 빙하 절벽 */for(let i=0;i<14;i++){const side=i%2?1:-1,w=rnd(26,44),h=rnd(12,30),d=rnd(60,120);const m=new THREE.Mesh(iceGeo(w,h,d,i+1),ICE_MT);m.position.set(side*(rnd(48,80)+w/2),-7+h/2,-60-i*62);ICE.g.add(m);ICE.cl.push({m,side,d});}
 /* 크고 작은 유빙 */const N=90,geo=new THREE.IcosahedronGeometry(1,0);const cols=new Float32Array(geo.attributes.position.count*3);for(let i=0;i<cols.length;i+=3){const t=clamp((geo.attributes.position.getY(i/3)+1)/2,0,1);cols[i]=.25+.6*t;cols[i+1]=.55+.4*t;cols[i+2]=.7+.3*t;}geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
 const im=new THREE.InstancedMesh(geo,ICE_MT,N);im.frustumCulled=false;ICE.g.add(im);ICE.bergs=im;ICE.o=new THREE.Object3D();
 for(let i=0;i<N;i++){const big=Math.random();const s=big<.5?rnd(.4,1.4):big<.85?rnd(1.6,4):rnd(5,11);const side=Math.random()<.5?-1:1;ICE.B.push({x:side*(rnd(13,22)+s*1.6+rnd(0,26)),z:rnd(-820,30),s,sx:rnd(.7,1.5),sy:rnd(.5,1.9),sz:rnd(.7,1.6),ry:rnd(0,6),rx:rnd(-.3,.3)});}
 /* 얼음 안개 · 달 */for(let i=0;i<12;i++){const f=glow(0x9fe0ff,rnd(40,80),.07,true);f.position.set(rnd(-70,70),rnd(-6.5,-3),rnd(-500,-20));f.scale.y*=.22;ICE.g.add(f);ICE.fog.push(f);}
 const moon=glow(0xdff4ff,90,.5,true);moon.position.set(-150,58,-900);ICE.g.add(moon);const md=new THREE.Mesh(new THREE.CircleGeometry(21,48),new THREE.MeshBasicMaterial({color:0xd8ecf6,fog:false}));md.position.set(-150,58,-898);ICE.g.add(md);})();
function iceWall(x0,x1,z,gapSide){const w=x1-x0,h=46,dp=12,g=new THREE.Group();const m=new THREE.Mesh(iceGeo(w,h,dp,Math.abs(x0*7+z)),ICE_WALL);m.position.set((x0+x1)/2,6,0);g.add(m);
 /* 틈 쪽 모서리: 얼음 속에서 비치는 푸른 빛(선이 아닌 번지는 빛) */const ex=gapSide>0?x1:x0;for(const y of[-4,2,8]){const b=glow(0x50e8ff,4.2,.26,true);b.position.set(ex,y,dp/2+.3);b.scale.x*=.35;g.add(b);}
 g.position.z=z;ICE.g.add(g);ICE.obs.push({g,kind:'pillar',x0,x1,y0:-30,y1:40,dp,hit:false,minM:9,done:false});}
function iceCrevasse(){if(ICE.obs.length)return;let gx=clamp(P.x+rnd(-3,3),-6,6);for(let k=0;k<3;k++){const hw=3.5;iceWall(-30,gx-hw,-260-k*72,1);iceWall(gx+hw,30,-260-k*72,-1);gx=clamp(gx+(Math.random()<.5?-1:1)*rnd(3.5,6),-6.5,6.5);}
 banner(tr('크레바스'),tr('얼음 절벽 사이 좁은 틈 — 맞춰 들어가면 기체가 세로로 선다'),'#7fe8ff');try{SFX.alarm&&SFX.alarm();}catch(e){}
 cmSay('crev','aria',['전방에 크레바스입니다! 틈의 한가운데로 들어가세요. 제가 간격을 불러 드리겠습니다.','Crevasse ahead! Take the center of the gap. I will call the spacing for you.'],{pri:5,dur:3,ex:'alert',cat:'event',cd:10});}
function iceUpd(d,play){const on=typeof S101!=='undefined'&&S101.au.on;ICE.g.visible=on;if(!on){if(ICE.obs.length){for(const o of ICE.obs)ICE.g.remove(o.g);ICE.obs.length=0;}return;}const f=iceSpd()*(boss?.3:1);
 for(const c of ICE.cl){c.m.position.z+=f*d*.8;if(c.m.position.z>c.d/2+40)c.m.position.z-=14*62;}
 const o=ICE.o;for(let i=0;i<ICE.B.length;i++){const b=ICE.B[i];b.z+=f*d;if(b.z>40){b.z-=850;}o.position.set(b.x,-6.6+b.s*b.sy*.45,b.z);o.rotation.set(b.rx,b.ry,0);o.scale.set(b.s*b.sx,b.s*b.sy,b.s*b.sz);o.updateMatrix();ICE.bergs.setMatrixAt(i,o.matrix);}ICE.bergs.instanceMatrix.needsUpdate=true;
 for(const s of ICE.fog){s.position.z+=f*d*.9;s.position.x+=d*3;if(s.position.z>30){s.position.z=-500;s.position.x=rnd(-70,70);}}
 if(!play)return;
 /* 크레바스 */ICE.hitT=(ICE.hitT||0)-d;for(let i=ICE.obs.length-1;i>=0;i--){const ob=ICE.obs[i];ob.g.position.z+=iceSpd()*d;const z=ob.g.position.z;
  if(Math.abs(z)<ob.dp/2+.6&&P.alive){const m=Math.max(ob.x0-P.x,P.x-ob.x1)-.55;if(m<ob.minM)ob.minM=m;if(m<0&&ICE.hitT<=0){ICE.hitT=.7;ob.hit=true;P.inv=0;hurt(20);shake(.9);try{explode(P.x,P.y,0,1.6,[.6,.9,1.2],0x7fe8ff);}catch(e){}P.x=clamp(ob.x1>13?ob.x0-1.4:ob.x1+1.4,-BX,BX);}}
  if(!ob.done&&z>ob.dp/2+.6){ob.done=true;if(!ob.hit&&P.alive&&ob.minM<1.3&&clock-ICE.np>.4){ICE.np=clock;run.score+=250;pop(P.x,P.y+1.5,0,tr('아슬아슬 통과')+' +250','#7fffc0');try{SFX.nearPass&&SFX.nearPass(P.x);}catch(e){}}}
  if(z>46){ICE.g.remove(ob.g);ICE.obs.splice(i,1);}}
 if(!boss&&!mid&&!(bossDelay>0)&&!(typeof FK!=='undefined'&&FK.on)&&!(typeof TURN!=='undefined'&&TURN)&&!run.msn){ICE.t-=d;if(ICE.t<=0){ICE.t=rnd(20,27);iceCrevasse();}}}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);try{iceUpd(d,play);}catch(e){SF87.err.ice=(SF87.err.ice||0)+1;}};}
{const _ss=startStage;startStage=function(){const r=_ss.apply(this,arguments);ICE.t=rnd(13,17);return r;};}
{const _cw=clearWorld;clearWorld=function(){for(const o of ICE.obs)ICE.g.remove(o.g);ICE.obs.length=0;return _cw.apply(this,arguments);};}
window.__armada.ice=ICE;
