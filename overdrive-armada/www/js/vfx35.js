/* 오버드라이브 아마다 — v18.2 경고 구역 · 파동포 리디자인
   [경고 구역] 사각 외곽선 + 사선 줄무늬 → 둥근 모서리의 부드러운 에너지 장(場)
     · 외곽선 없음: 가장자리에서 안쪽으로 서서히 짙어지는 그라데이션
     · 중심에서 바깥으로 차오르는 충전 웨이브 + 일렁이는 플라즈마 간섭무늬
     · 발동 직전 0.25초 급격히 밝아지는 '임계' 신호
   [파동포] 단일 원호 → 다층 에너지 초승달
     · 바깥 보라 글로우 · 자홍 몸체 · 백열 코어 3겹 + 뒤따르는 잔상 2겹
     · 양 끝 날개 섬광, 진행 중 일렁임, 끝에서 흩날리는 입자 */
'use strict';
/* ---------- 경고 구역 ---------- */
const TZ_VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const TZ_FS=`uniform vec3 uC;uniform vec2 uS;uniform float uK;uniform float uT;varying vec2 vU;
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec2 p=(vU-.5)*uS;float rad=min(1.2,min(uS.x,uS.y)*.32);float sd=rr(p,uS*.5,rad);float inside=-sd;if(inside<0.)discard;
 float body=smoothstep(0.,min(1.1,min(uS.x,uS.y)*.28),inside);
 float r=length(p/(uS*.5));float front=uK*1.25;float fill=1.-smoothstep(front-.28,front,r);float wave=exp(-pow((r-front)*7.,2.))*step(.02,uK);
 float n=sin(p.x*2.3+uT*3.1)*sin(p.y*2.7-uT*2.4)+sin((p.x+p.y)*1.6+uT*4.2)*.6;
 float crit=smoothstep(.82,1.,uK);float puls=.75+.25*sin(uT*(10.+uK*22.));
 float a=body*(.05+.16*fill+.05*n*fill+.34*wave+crit*.32*puls);
 vec3 col=mix(uC,vec3(1.),wave*.35+crit*.25);gl_FragColor=vec4(col*a,1.);}`;
const tzG=new THREE.PlaneGeometry(1,1);
const _tzOld=teleZone;
teleZone=function(x,y,w,h,dur,onDone,color=0xff2050){const g=new THREE.Group();g.position.set(x,y,0);
 const mat=new THREE.ShaderMaterial({vertexShader:TZ_VS,fragmentShader:TZ_FS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,side:THREE.DoubleSide,
  uniforms:{uC:{value:new THREE.Color(color)},uS:{value:new THREE.Vector2(w,h)},uK:{value:0},uT:{value:rnd(0,10)}}});
 const m=new THREE.Mesh(tzG,mat);m.scale.set(w,h,1);g.add(m);scene.add(g);
 const dummy=new THREE.Object3D(),fill={material:{opacity:0},scale:new THREE.Vector3(1,1,1)};dummy.material={opacity:0,dispose(){}};
 const t={type:'zone',m:g,inner:dummy,fill,x,y,w,h,t:0,dur,onDone,soft:mat};if(typeof isSafeCol==='function')t.safe=isSafeCol(color);if(t.safe)m.visible=false;teles.push(t);return t;};
{const _ut=updateTeles;updateTeles=function(d){for(const t of teles)if(t.soft){const u=t.soft.uniforms;u.uK.value=Math.min(1,(t.t+d)/t.dur);u.uT.value+=d;}return _ut(d);};}
/* ---------- 파동포 ---------- */
{const arc=(r,tube,seg)=>new THREE.TorusGeometry(1,tube,6,48,PI*.8).rotateZ(PI*.1).translate(0,-.75,0);
 const gOuter=arc(1,.2),gBody=arc(1,.085),gCore=arc(1,.03),gEcho=arc(1,.06);
 for(const o of wavePoolM){const g=o.g;g.children.forEach(c=>{c.visible=false;});
  const outer=new THREE.Mesh(gOuter,basicAdd(0x6a30ff,.3)),body=new THREE.Mesh(gBody,basicAdd(0xa040ff,.8)),core=new THREE.Mesh(gCore,basicAdd(0xf0d8ff,.7));
  const e1=new THREE.Mesh(gEcho,basicAdd(0xa060ff,.35));e1.position.z=1.6;e1.scale.setScalar(.93);const e2=new THREE.Mesh(gEcho,basicAdd(0x8050ff,.18));e2.position.z=3.4;e2.scale.setScalar(.86);
  const tips=[];for(const s of[-1,1]){const a=PI*.1+(s>0?0:PI*.8);const tp=glow(0xe0b0ff,1.1,.8,true);tp.position.set(Math.cos(a),Math.sin(a)-.75,0);g.add(tp);tips.push(tp);}
  const mid=glow(0xd0a0ff,1.2,.5,true);mid.position.set(0,.25,0);g.add(mid);
  g.add(outer,body,core,e1,e2);o.v35={outer,body,core,e1,e2,tips,mid,ph:rnd(0,TAU)};
  /* 기존 updateWaves가 children[0] 투명도를 조절하므로 첫 자식을 바깥 글로우로 교체 */
  g.remove(outer);g.children.unshift(outer);outer.parent=g;}}
{const _uw=updateWaves;updateWaves=function(d){_uw(d);for(const o of wavePoolM){if(!o.on||!o.v35)continue;const v=o.v35,p=o.g.position;const f=Math.min(1,(p.z+240)/60);v.ph+=d*18;
  const fl=.85+.15*Math.sin(v.ph);v.outer.material.opacity=.28*f*fl;v.body.material.opacity=.8*f*(.9+.1*Math.sin(v.ph*1.7));v.core.material.opacity=.7*f;v.e1.material.opacity=.35*f;v.e2.material.opacity=.18*f;
  v.tips.forEach(t=>t.material.opacity=.8*f*fl);v.mid.material.opacity=.55*f*fl;v.outer.scale.y=1+.06*Math.sin(v.ph*.7);
  if(Math.random()<.5){const s=Math.random()<.5?-1:1;const a=PI*.1+(s>0?0:PI*.8);const sx=o.w/2,sy=o.w/2*.45;sparks.spawn(p.x+Math.cos(a)*sx,p.y+(Math.sin(a)-.75)*sy,p.z,s*rnd(1,4),rnd(-1,1),rnd(10,30),.85,.6,1.6,.3,.5,.8);}}};}
/* 원형 경고(teleCircle)도 외곽 링 대신 부드러운 에너지 원판 + 수축하는 충전 링(얇고 흐릿하게) */
const TC_FS=`uniform vec3 uC;uniform float uK;uniform float uT;varying vec2 vU;
void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float body=smoothstep(1.,.78,r);
 float front=1.-uK;float ring=exp(-pow((r-front)*9.,2.))*step(.02,uK);float n=sin(atan(p.y,p.x)*6.+uT*3.)*.5+.5;
 float fill=smoothstep(front+.05,front-.25,r)*0.;float crit=smoothstep(.82,1.,uK);float puls=.75+.25*sin(uT*(10.+uK*22.));
 float core=(1.-smoothstep(0.,1.,r))*(.12+.1*n);
 float a=body*(.06+core+.3*ring*(.7+.3*n)+crit*.3*puls);gl_FragColor=vec4(mix(uC,vec3(1.),ring*.3+crit*.2)*a,1.);}`;
teleCircle=function(x,y,r,dur,onDone,track,color=0xff2050){if(r>1.5)SFX.lockon(Math.min(dur,2));const g=new THREE.Group();g.position.set(x,y,0);
 const mat=new THREE.ShaderMaterial({vertexShader:TZ_VS,fragmentShader:TC_FS,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,side:THREE.DoubleSide,uniforms:{uC:{value:new THREE.Color(color)},uK:{value:0},uT:{value:rnd(0,10)}}});
 const m=new THREE.Mesh(tzG,mat);m.scale.set(r*2,r*2,1);g.add(m);scene.add(g);const ring=new THREE.Object3D();ring.material={opacity:0,dispose(){}};g.add(ring);
 const t={type:'circle',m:g,ring,r,x,y,t:0,dur,onDone,track,soft:mat};teles.push(t);return t;};

/* v18.2 예측 공격 강화: 보스·중간 보스의 예측 원형 타격은 더 빠르게(경고 −28%), 더 넓게(예측 경로·좌우로 추가 타격 2~3개) */
let tcFrame=-1,tcCount=0,tcInner=false;
{const _tc=teleCircle;teleCircle=function(x,y,r,dur,onDone,track,color){if(tcInner||!(boss||mid)||!onDone||track||r>=3.2||state!=='play')return _tc.apply(this,arguments);
  if(tcFrame!==frameN){tcFrame=frameN;tcCount=0;}tcCount++;dur=Math.max(.6,dur*.72);const t=_tc.call(this,x,y,r,dur,onDone,track,color);
  if(tcCount<=2){const vx=P.vx||0,vy=P.vy||0,sp=Math.hypot(vx,vy);let ux,uy;if(sp>2){ux=vx/sp;uy=vy/sp;}else{ux=Math.random()<.5?-1:1;uy=0;}
   const ph=(boss&&boss.core&&boss.core.hp<boss.core.max*.5)||(sector===SECTORS.abyss);const pts=[[x+ux*r*2.1,y+uy*r*2.1],[x-uy*r*2.2,y+ux*r*2.2]];if(ph)pts.push([x+uy*r*2.2,y-ux*r*2.2]);
   tcInner=true;try{pts.forEach(([px,py],i)=>{sched(.06+i*.08,()=>{if(state!=='play'||!(boss||mid))return;tcInner=true;try{_tc.call(this,clamp(px,-BX,BX),clamp(py,BYL,BYH),r,Math.max(.55,dur-.1),onDone,null,color);}finally{tcInner=false;}});});}finally{tcInner=false;}}
  return t;};}
if(typeof frameN==='undefined')var frameN=0;{const _ex=extUpdate;extUpdate=function(d,spd,play){frameN++;return _ex(d,spd,play);};}
