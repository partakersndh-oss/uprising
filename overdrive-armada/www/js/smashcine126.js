/* v27.1 — 보스가 지형물을 부술 때 영화 같은 파괴 연출
   큰 구조물(높이 9 이상 또는 반지름 2.6 이상)이 주인공 가까이(앞뒤 90 이내)에서 부서질 때만, 5초에 한 번까지:
   시간이 4분의 1로 느려짐 → 위아래 검은 띠(시네마 비율) → 흰 섬광·불꽃 → 충격파 고리 3겹 → 큰 파편·먼지가 천천히 흩어짐 → 깊은 폭음과 여진
   모든 효과는 미리 만들어 둔 풀(파편·고리·섬광)을 다시 써서 새 물체를 만들지 않음 */
'use strict';
const SC6={last:-99,n:0};
(function(){const st=document.createElement('style');st.textContent=`
#scBars{position:fixed;inset:0;pointer-events:none;z-index:18}#scBars::before,#scBars::after{content:'';position:absolute;left:0;right:0;height:9vh;background:#000;transform:scaleY(0);transition:transform .28s cubic-bezier(.3,.8,.3,1)}
#scBars::before{top:0;transform-origin:top}#scBars::after{bottom:0;transform-origin:bottom}#scBars.on::before,#scBars.on::after{transform:scaleY(1)}
#scBars i{position:absolute;left:50%;bottom:calc(9vh + 10px);transform:translateX(-50%);font:600 10px "Chakra Petch",monospace;letter-spacing:.5em;color:rgba(255,200,170,.85);opacity:0;transition:opacity .3s;white-space:nowrap}#scBars.on i{opacity:1}`;document.head.appendChild(st);
 const b=document.createElement('div');b.id='scBars';b.innerHTML='<i>IMPACT</i>';document.body.appendChild(b);})();
function scCine(x,y0,h,z,r,palKey,B){const now=performance.now()/1000;if(now-SC6.last<5||state!=='play')return;if(typeof RD!=='undefined'&&RD.on)return;SC6.last=now;SC6.n++;
 const hh=Math.min(h||8,18),cy=y0+hh*.45,Pl=(SM.pal&&SM.pal[palKey])||SM.pal.rock,col=Pl.ring||0xffa060;
 const L=Math.hypot(B.vx||0,B.vz||0)||1,dx=(B.vx||0)/L*20,dz=(B.vz||0)/L*14;
 slowmo(.24,.95);try{caKick=.035;}catch(e){}
 const bars=document.getElementById('scBars');bars.classList.add('on');clearTimeout(SC6.bt);SC6.bt=setTimeout(()=>bars.classList.remove('on'),1500);
 flash(.28);shake(1.1);flare(x,cy,z,44,0xffffff,.45);flare(x,cy,z,26,col,.7);
 for(let i=0;i<46;i++){rndDir(_v);sparks.spawn(x,cy,z,_v.x*26+dx*.4,Math.abs(_v.y)*24+6,_v.z*26+dz*.4,1.8,1.2,.7,.5,1.4,3);}
 smBurst(x,y0,z,palKey,{n:30,size:clamp(r*.85,1.1,3.2),up:24+hh*.6,spread:14+r*1.5,dx,dz,gy:y0,h:hh,dust:16,life:3.4});
 [0,140,300].forEach((ms,k)=>setTimeout(()=>{if(state!=='play')return;ring(x,y0+.3,z,clamp(r*(2.2+k*1.6),3,14),col,.9+k*.25,true);ring(x,cy,z,clamp(r*(1.4+k),2.4,9),k?col:0xffffff,.6+k*.2);},ms));
 try{SFX.boom&&SFX.boom(1.4);}catch(e){}setTimeout(()=>{try{SFX.boom&&SFX.boom(.55);}catch(e){}shake(.5);},420);}
{const _b=smBreak;smBreak=function(B,x,y0,h,z,r,palKey,it,kind){const first=it&&!it._sb;const res=_b.apply(this,arguments);
  try{if(first&&((h||0)>=9||(r||0)>=2.6)&&Math.abs(z)<90&&(boss||mid))scCine(x,y0,h,z,r,palKey,B);}catch(e){}return res;};}
window.__armada&&(window.__armada.sc6=SC6);
