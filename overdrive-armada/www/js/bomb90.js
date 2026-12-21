/* v22.0 — 폭탄 연출 강화 (화면을 가리거나 번쩍이지 않게)
   · 번쩍임 0.8 → 0.15로 줄이고, 대신 '충격파가 퍼져 나가는 과정'을 보여 줌
   · 순간 정지(0.2초 슬로모션) → 기체에서 테두리만 빛나는 충격파 구체가 퍼짐 + 가로·세로 얇은 고리
   · 충격파가 닿는 순서대로 적 탄환이 하나씩 불꽃으로 부서짐, 적에게는 도착 순간 타격 불꽃
   · 시야가 살짝 넓어졌다 돌아오는 카메라 반동, 화면 가장자리만 은은하게 물드는 잔광, 잔불
   · 저음이 떨어지는 폭발음 추가, 소거한 탄환 수 표시 */
'use strict';
const BMB={fx:[],q:[],fovT:0};
const BM_SHELL=new THREE.ShaderMaterial({uniforms:{uC:{value:new THREE.Color(0xffc890)},uO:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
 vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform vec3 uC;uniform float uO;varying vec3 vN;varying vec3 vV;void main(){float f=1.-abs(dot(normalize(vN),normalize(vV)));f=pow(f,3.2);gl_FragColor=vec4(uC*(.6+f),f*uO);}'});
const BM_SG=new THREE.SphereGeometry(1,40,20),BM_RG=new THREE.RingGeometry(.965,1,72);
(function(){const e=document.createElement('div');e.id='bmEdge';e.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;box-shadow:inset 0 0 140px 30px rgba(255,150,70,.55)';document.body.appendChild(e);})();
function bmSound(){if(!AU.ctx||AU.muted)return;const t=AU.ctx.currentTime;vo('sine',130,28,1.3,.4,{at:t,atk:.01,must:true});nz(1.4,.16,900,70,'lowpass',{at:t+.02,atk:.02,rev:.9,must:true});nz(.5,.1,300,5000,'bandpass',{at:t,q:1.2,atk:.3,must:true});vo('triangle',880,220,.5,.05,{at:t+.05,rev:1,must:true});}
{const _bm=bomb;bomb=function(){const can=state==='play'&&P.alive&&P.bombs>0;if(!can)return _bm.apply(this,arguments);
  /* 소거 전 탄환·적 위치 기록 */
  const px=P.x,py=P.y;const bl=[];for(const b of ebs){if(b.on&&bl.length<150){const p=b.s.position;bl.push([p.x,p.y,p.z]);}}let nb=0;for(const b of ebs)if(b.on)nb++;
  const tg=[];try{for(const t of targetsList()){const p=tpos(t);if(tg.length<40)tg.push([p.x,p.y,p.z]);}}catch(e){}
  /* 기존의 두꺼운 고리·큰 섬광은 빼고 실행 */const _rg=ring,_fl=flare;ring=function(){};flare=function(){};let r;try{r=_bm.apply(this,arguments);}finally{ring=_rg;flare=_fl;}try{flashA=Math.min(flashA,.15);}catch(e){}
  slowmo(.25,.2);bmSound();
  /* 충격파 */
  const g=new THREE.Group();g.position.set(px,py,-1);const shell=new THREE.Mesh(BM_SG,BM_SHELL.clone());shell.material.uniforms.uC={value:new THREE.Color(0xffc890)};shell.material.uniforms.uO={value:1};g.add(shell);
  const rings=[];for(const[rx,ry,c,dl]of[[0,0,0xfff0d8,0],[PI/2,0,0xff9a50,.05],[0,0,0xff9a50,.14]]){const m=new THREE.Mesh(BM_RG,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.rotation.set(rx,ry,0);g.add(m);rings.push([m,dl]);}
  const core=glow(0xffe0b0,4,1,true);g.add(core);scene.add(g);BMB.fx.push({g,shell,rings,core,t:0});
  const SPD=85;for(const[x,y,z]of bl)BMB.q.push({t:Math.hypot(x-px,y-py,z)/SPD,x,y,z,k:0});for(const[x,y,z]of tg)BMB.q.push({t:Math.hypot(x-px,y-py,z)/SPD,x,y,z,k:1});
  for(let i=0;i<40;i++)sparks.spawn(px+rnd(-2,2),py+rnd(-1.5,1.5),rnd(-6,0),rnd(-3,3),rnd(.5,3),rnd(2,7),1,.6,.25,.35,rnd(1.2,2.2),1);
  try{fovKick=Math.max(fovKick,7);}catch(e){}
  const e=document.getElementById('bmEdge');e.style.transition='none';e.style.opacity=.9;void e.offsetWidth;e.style.transition='opacity .9s ease-out';e.style.opacity=0;
  if(nb>0)pop(px,py+2,0,tr(`탄환 ${nb}발 소거`),'#ffd0a0',true);
  return r;};}
{const _ex=extUpdate;extUpdate=function(d,spd,play){_ex(d,spd,play);
  for(let i=BMB.fx.length-1;i>=0;i--){const f=BMB.fx[i];f.t+=d;const u=Math.min(1,f.t/.95),e=1-Math.pow(1-u,3);const R=2+e*72;f.shell.scale.setScalar(R);f.shell.material.uniforms.uO.value=(1-u)*(1-u)*1.1;
   for(const[m,dl]of f.rings){const v=clamp((f.t-dl)/.8,0,1),ev=1-Math.pow(1-v,3);m.scale.setScalar(1.5+ev*56);m.material.opacity=v>0?(1-v)*.9:0;}
   f.core.scale.setScalar(4+u*10);f.core.material.opacity=Math.max(0,1-u*3.5);if(u>=1){scene.remove(f.g);BMB.fx.splice(i,1);}}
  for(let i=BMB.q.length-1;i>=0;i--){const q=BMB.q[i];q.t-=d;if(q.t>0)continue;BMB.q.splice(i,1);
   if(q.k===0){for(let s=0;s<3;s++)sparks.spawn(q.x,q.y,q.z,rnd(-4,4),rnd(-4,4),rnd(-6,-1),1,.75,.4,.4,.45,1);flare(q.x,q.y,q.z,2.2,0xffd0a0,.14);}
   else{for(let s=0;s<10;s++)sparks.spawn(q.x,q.y,q.z,rnd(-9,9),rnd(-9,9),rnd(-12,2),1,.55,.2,.5,.9,1.3);ring(q.x,q.y,q.z,2.4,0xffb070,.35);}}
};}
{const _cw=clearWorld;clearWorld=function(){for(const f of BMB.fx)scene.remove(f.g);BMB.fx.length=0;BMB.q.length=0;return _cw.apply(this,arguments);};}
window.__armada.bm=BMB;
