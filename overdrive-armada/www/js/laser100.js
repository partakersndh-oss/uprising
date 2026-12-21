/* v23.8 — 광선 공격을 진짜 함포 레이저처럼
   · 직선 광선(가로·세로·X자·회전 광선 등): 납작한 상자 두 겹(딱딱한 외곽선) → 가운데가 하얗게 타고 가장자리로 갈수록 색이 옅어지며 사라지는 빛기둥.
     에너지 줄기가 광선을 따라 빠르게 흐르고, 미세하게 떨리며, 양 끝은 부드럽게 사라짐
   · 대구경 주포(정면으로 날아오는 원형 광선): 딱딱한 원통 → 가장자리가 부드럽게 번지는 빛기둥 + 중심 섬광
   · 맞는 범위(판정)는 그대로. 빛이 눈에 띄게 밝은 부분이 곧 맞는 범위 */
'use strict';
const LZ={vs:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fs:`varying vec2 vUv;uniform vec3 uCol;uniform float uT,uA,uL;
float h(float n){return fract(sin(n)*43758.5453);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float v=vUv.y*2.-1.,u=vUv.x;float wob=1.+.06*sin(uT*47.+u*uL*.9)+.04*sin(uT*31.-u*uL*2.3);float a=abs(v)*wob;
 float core=exp(-a*a*70.);float mid=exp(-a*a*9.);float halo=pow(max(0.,1.-a),3.)*.22;
 float flow=n1(u*uL*1.7-uT*26.)*.6+n1(u*uL*5.3-uT*61.+v*3.)*.4;float streak=.7+.55*flow;
 float pulse=.92+.08*sin(uT*90.);float ends=smoothstep(0.,.035,u)*smoothstep(0.,.035,1.-u);
 vec3 c=vec3(1.,.97,.92)*core*.5+uCol*(mid*streak*.42+halo*.5)+vec3(1.)*core*flow*.12;
 float al=uA*pulse*ends*.36;gl_FragColor=vec4(c*al,al);}`,
 fsCyl:`varying vec3 vN;varying vec3 vV;varying vec2 vUv;uniform vec3 uCol;uniform float uT,uA,uCore;
void main(){float f=abs(dot(normalize(vN),normalize(vV)));float soft=pow(f,1.6);float flow=.8+.2*sin(vUv.y*60.-uT*50.)+.1*sin(vUv.y*23.+uT*33.);
 vec3 c=mix(uCol,vec3(1.,.97,.92),uCore*.7)*(.22+.3*soft)*flow;float al=soft*uA*(.85+.15*sin(uT*80.));gl_FragColor=vec4(c*al,al);}`,
 vsCyl:'varying vec3 vN;varying vec3 vV;varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}'};
function lzMat(col){return new THREE.ShaderMaterial({uniforms:{uCol:{value:new THREE.Color(col)},uT:{value:0},uA:{value:0},uL:{value:26}},vertexShader:LZ.vs,fragmentShader:LZ.fs,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,side:THREE.DoubleSide,fog:false});}
{const _bl=beamLine;beamLine=function(src,cx,cy,ang,o={}){const b=_bl.apply(this,arguments);try{const m=new THREE.Mesh(planeG(1,1),lzMat(o.color||0xff2f74));m.visible=false;m.position.z=.08;m.renderOrder=6;b.g.add(m);b.lz=m;}catch(e){}return b;};}
{const _ub=updateBeams;updateBeams=function(d){_ub.apply(this,arguments);for(const b of beams){const m=b.lz;if(!m)continue;if(b.st!==1){m.visible=false;continue;}
   const k=Math.min(1,b.t/.09),out=Math.max(0,1-(b.t-(b.ft-.18))/.18),H=(b.w+(typeof BEAM_HIT==='number'?BEAM_HIT:.35))*1.9;
   m.visible=true;m.scale.set(b.L,H*2*(.55+.45*k),1);const u=m.material.uniforms;u.uT.value=clock;u.uA.value=out*(.35+.65*k);u.uL.value=b.L;
   /* 예전의 납작한 상자 두 겹은 끔 */b.core.material.opacity=0;b.hot.material.opacity=0;b.edge1.material.opacity=0;b.edge2.material.opacity=0;b.strip.material.opacity*=.15;}};}
/* 대구경 주포 */
function lzCyl(col,core){return new THREE.ShaderMaterial({uniforms:{uCol:{value:new THREE.Color(col)},uT:{value:0},uA:{value:.9},uCore:{value:core}},vertexShader:LZ.vsCyl,fragmentShader:LZ.fsCyl,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,side:THREE.DoubleSide,fog:false});}
{const _bb=bigBeam;bigBeam=function(from,x,y,r,dur,color){const n=bigBeams.length;const R=_bb.apply(this,arguments);try{const b=bigBeams[bigBeams.length-1];if(b&&bigBeams.length>n){const ch=b.g.children;if(ch[0])ch[0].material=lzCyl(color,0);if(ch[1])ch[1].material=lzCyl(color,1);
    const halo=glow(color,r*4.2,.3,true);halo.position.z=3-b.g.position.z-.2;b.g.add(halo);const hot=glow(0xffffff,r*1.6,.4,true);hot.position.z=halo.position.z+.05;b.g.add(hot);b.lzS=[halo,hot];b.lzM=[ch[0].material,ch[1].material];}}catch(e){}return R;};}
{const _ubb=updateBigBeams;updateBigBeams=function(d){_ubb.apply(this,arguments);for(const b of bigBeams){if(!b.lzM)continue;const k=b.t/b.dur,a=Math.min(.95,(1-k)*2);for(const m of b.lzM){m.uniforms.uT.value=clock;m.uniforms.uA.value=a;}
   b.lzS[0].material.opacity=.3*a*(.85+.15*Math.sin(clock*70));b.lzS[1].material.opacity=.4*a;}};}
window.__armada.lz=LZ;
