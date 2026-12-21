/* v20.9 — 좌우 갈림길 무작위 강화
   매번 8가지 구간 중 두 개를 뽑아 좌우에 무작위 배치한다. 구간마다 표지판 색·이름·힌트, 벽 조명, 내용물, 보상이 다르다.
   · 안전형: 보급 협곡(보급품 비) · 수리 정거장(통과 시 실드 회복)
   · 위험형: 포대 회랑(적 편대 · 크레딧 ×2) · 금고 수송로(금고선 호위대 · 크레딧 ×3) · 기뢰 지대(기뢰밭 · 화력+호위기) · 운석 폭풍(빠른 운석 · 폭탄+크레딧)
   · 함정: 고요한 항로(표지판은 평온 — 들어가면 매복 정예기)
   · 미지형: 미지의 신호(들어가기 전엔 내용이 보이지 않음 — 대박 / 매복 / 허탕)
   조합은 '안전 vs 위험'이 가장 잦고, 위험 vs 위험·미지 섞임·드물게 안전 vs 안전도 나온다. 직전 갈림길과 같은 구간은 잘 안 나오게 한다. */
'use strict';
const FR={hist:[]};
const frX=s=>s*rnd(3.5,11),frY=()=>rnd(-2.5,5.5);
const frCred=k=>Math.round(30*k*(1+(loop||0)*.5)*(1+.15*((stage||1)-1)));
const FR_ROUTES={
 supply:{name:'보급 협곡',hint:'보급품 다수',col:0x40f0ff,css:'#5ff4ff',cat:'safe',
  spawn(n,s){if(n%3===0)dropPickup(frX(s),frY(),-70,pick(['C','C','P','S','F','B','C']));if(n%4===0)addEnemy('rock',frX(s),frY(),-200,{amp:rnd(-.6,.6),scale:rnd(1,1.4)});},
  end(){pop(P.x,P.y+1.5,0,tr('보급 협곡 통과'),'#5ff4ff',true);}},
 repair:{name:'수리 정거장',hint:'실드 회복',col:0x80ff9a,css:'#8dffa6',cat:'safe',
  spawn(n,s){if(n%5===0)dropPickup(frX(s),frY(),-70,'S');if(n%6===1)addEnemy('fighter',frX(s),frY(),-215,{hold:rnd(-62,-46)});},
  end(){const a=Math.round(P.maxShield*.35);P.shield=Math.min(P.maxShield,P.shield+a);pop(P.x,P.y+1.5,0,tr(`실드 수리 +${a}`),'#8dffa6',true);ring&&ring(P.x,P.y,0,2.4,0x80ff9a,.5);}},
 gauntlet:{name:'포대 회랑',hint:'적 밀집 · 크레딧 ×2',col:0xff3040,css:'#ff5a60',cat:'risk',
  spawn(n,s){if(n%3===1){const t=pick(['rammer','fighter','missileer','fighter','interceptor']);const c=t==='missileer'?1:3;for(let q=0;q<c;q++)addEnemy(t,frX(s),frY(),-215-q*6,{hold:rnd(-62,-46)});}},
  end(){const c=frCred(2);run.coins+=c;pop(P.x,P.y+1.5,0,tr(`포대 회랑 돌파 · 크레딧 +${c}`),'#ffd760',true);}},
 vault:{name:'금고 수송로',hint:'호위대 · 크레딧 ×3',col:0xffc040,css:'#ffd060',cat:'risk',
  spawn(n,s){if(n%4===1){addEnemy(pick(['bulwark','hbomber','bulwark']),frX(s),frY(),-220,{hold:rnd(-66,-52)});addEnemy('interceptor',frX(s),frY(),-226,{hold:rnd(-60,-46)});}if(n%3===0)dropPickup(frX(s),frY(),-70,'C');},
  end(){const c=frCred(3);run.coins+=c;pop(P.x,P.y+1.5,0,tr(`금고 확보 · 크레딧 +${c}`),'#ffd760',true);}},
 mines:{name:'기뢰 지대',hint:'기뢰 · 화력+호위기',col:0xff8a30,css:'#ffa050',cat:'risk',
  spawn(n,s){if(n%2===0)for(let q=0;q<2;q++)addEnemy('mine',frX(s),frY(),-200-q*9,{});},
  end(){dropPickup(P.x,P.y+2,-14,'P');dropPickup(P.x+(P.x<0?2:-2),P.y+1,-18,'F');pop(P.x,P.y+1.5,0,tr('기뢰 지대 돌파 · 화력·호위기 보급'),'#ffa050',true);}},
 storm:{name:'운석 폭풍',hint:'빠른 운석 · 폭탄+크레딧',col:0xc08a60,css:'#e0a878',cat:'risk',
  spawn(n,s){addEnemy(Math.random()<.15?'rockgun':'rock',frX(s),frY(),-200,{amp:rnd(-2.5,2.5),scale:rnd(.8,1.8)});},
  end(){const c=frCred(1.2);run.coins+=c;dropPickup(P.x,P.y+2,-14,'B');pop(P.x,P.y+1.5,0,tr(`운석 폭풍 돌파 · 크레딧 +${c}`),'#e0a878',true);}},
 calm:{name:'고요한 항로',hint:'위협 없음?',col:0x9ab8ff,css:'#b0c8ff',cat:'trap',hidden:true,
  reveal(){banner(tr('매복!'),tr('고요한 항로는 함정이었다 — 정예기 출현'),'#ff5a60');SFX.alarm&&SFX.alarm();},
  spawn(n,s,rev){if(rev&&n%3===0){const t=pick(['interceptor','missileer','rammer']);for(let q=0;q<2;q++)addEnemy(t,frX(s),frY(),-215-q*6,{hold:rnd(-60,-44)});}},
  end(){const c=frCred(1.6);run.coins+=c;pop(P.x,P.y+1.5,0,tr(`매복 돌파 · 크레딧 +${c}`),'#ffd760',true);}},
 myst:{name:'미지의 신호',hint:'???',col:0xc070ff,css:'#d08aff',cat:'myst',hidden:true,
  roll(){this.o=pick(['jackpot','jackpot','ambush','empty']);},
  reveal(){const o=this.o;if(o==='jackpot')banner(tr('대박!'),tr('버려진 보급 함대 발견'),'#ffd760');else if(o==='ambush'){banner(tr('매복!'),tr('신호는 미끼였다 — 정예 편대'),'#ff5a60');SFX.alarm&&SFX.alarm();}else banner(tr('허탕'),tr('신호의 흔적만 남아 있다'),'#b0b8c8');},
  spawn(n,s,rev){if(!rev)return;const o=this.o;if(o==='jackpot'){if(n%2===0)dropPickup(frX(s),frY(),-70,pick(['C','C','P','F','S','B']));}
   else if(o==='ambush'){if(n%3===1){const t=pick(['interceptor','missileer','bulwark','rammer']);for(let q=0;q<(t==='bulwark'?1:2);q++)addEnemy(t,frX(s),frY(),-215-q*6,{hold:rnd(-60,-44)});}}},
  end(){const o=this.o;if(o==='jackpot'){const c=frCred(3);run.coins+=c;pop(P.x,P.y+1.5,0,tr(`보급 함대 회수 · 크레딧 +${c}`),'#ffd760',true);}else if(o==='ambush'){const c=frCred(2.5);run.coins+=c;pop(P.x,P.y+1.5,0,tr(`정예 편대 격파 · 크레딧 +${c}`),'#ffd760',true);}else{dropPickup(P.x,P.y+2,-14,pick(['P','S','B']));pop(P.x,P.y+1.5,0,tr('작은 보급품 하나'),'#b0b8c8',true);}}}
};
function frPick(){const safe=['supply','repair'],risk=['gauntlet','vault','mines','storm'],odd=['calm','myst'];
 const r=Math.random();let A,Bp;if(r<.42){A=safe;Bp=risk;}else if(r<.62){A=risk;Bp=risk;}else if(r<.76){A=safe;Bp=odd;}else if(r<.92){A=risk;Bp=odd;}else{A=safe;Bp=safe;}
 const w=k=>FR.hist.includes(k)?.15:1;const wp=(arr,ex)=>{const c=arr.filter(k=>k!==ex);let s=c.reduce((a,k)=>a+w(k),0),x=Math.random()*s;for(const k of c){x-=w(k);if(x<=0)return k;}return c[0];};
 const a=wp(A),b=wp(Bp,a);FR.hist.push(a,b);while(FR.hist.length>4)FR.hist.shift();return Math.random()<.5?[a,b]:[b,a];}
fkMats=function(){if(FK.mats)return FK.mats;const RL=FK.rt.L,RR=FK.rt.R;
 const mk=(r,left)=>{const c=document.createElement('canvas');c.width=512;c.height=168;const g=c.getContext('2d');g.fillStyle='rgba(6,10,18,.86)';g.fillRect(0,0,512,168);g.strokeStyle=r.css;g.lineWidth=6;g.strokeRect(6,6,500,156);
  g.fillStyle=r.css;g.font='700 50px "Chakra Petch",sans-serif';g.textAlign='center';g.textBaseline='middle';const nm=tr(r.name);g.fillText(left?'◀ '+nm:nm+' ▶',256,62);
  g.globalAlpha=.85;g.font='600 30px "Chakra Petch",sans-serif';g.fillStyle='#e8f0ff';g.fillText(tr(r.hint),256,122);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  return new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false,side:THREE.DoubleSide});};
 const cur=col=>new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.17,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide});
 FR.wall=FR.wall||hullMat(0x2a2f3a,TX_CAP,{m:.8,r:.45});
 return FK.mats={wall:FR.wall,L:glowM(RL.col,3.2),R:glowM(RR.col,3.2),signL:mk(RL,true),signR:mk(RR,false),curL:cur(RL.col),curR:cur(RR.col)};};
/* 조명 색도 구간 색으로 */
{const _b=fkBuild;fkBuild=function(){const g=_b.apply(this,arguments);try{FK.pl.color.setHex(FK.rt.L.col);FK.pr.color.setHex(FK.rt.R.col);g.traverse(o=>{if(o.isSprite||(o.material&&o.material.map&&o.material.blending===THREE.AdditiveBlending)){const x=o.position.x;if(Math.abs(x)>1&&Math.abs(x)<4&&o.material.color)o.material.color.setHex(x<0?FK.rt.L.col:FK.rt.R.col);}});}catch(e){}return g;};}
fkStart=function(){if(FK.on)return;const[a,b]=frPick();FK.rt={L:Object.create(FR_ROUTES[a]),R:Object.create(FR_ROUTES[b]),rev:{L:!FR_ROUTES[a].hidden,R:!FR_ROUTES[b].hidden}};FK.rt.L.k=a;FK.rt.R.k=b;
 for(const s of['L','R'])if(FK.rt[s].roll)FK.rt[s].roll();
 if(FK.mats){FK.mats=null;}FK.on=true;FK.g=fkBuild();FK.side=0;FK.acc=0;FK.hitT=0;FK.spawnT=0;FK.stage=0;FK.lastLane=0;
 banner(tr('갈림길'),`◀ ${tr(FK.rt.L.name)} (${tr(FK.rt.L.hint)})   ·   ${tr(FK.rt.R.name)} (${tr(FK.rt.R.hint)}) ▶`,'#9fe8ff');SFX.alarm&&SFX.alarm();toast(tr('통로가 둘로 갈라진다 — 한쪽을 골라라!'),true);};
fkEnd=function(){const side=FK.acc<0?-1:1;const r=side<0?FK.rt.L:FK.rt.R;if(FK.g){scene.remove(FK.g);FK.g=null;}FK.lights.length=0;if(FK.pl){scene.remove(FK.pl,FK.pr);FK.pl=FK.pr=null;}FK.on=false;
 if(run){try{r.end();}catch(e){console.warn(e);}setTimeout(()=>{if(state==='play'&&!TURN&&!boss&&!mid)startTurn(side<0?'left':'right');},250);}};
fkUpdate=function(d){const g=FK.g;if(!g)return;const spd=42*(sector&&sector.spd||1)*(typeof boostMul==='number'?boostMul:1);g.position.z+=spd*d;const zf=g.position.z,zb=zf-FK_LEN;
 const span=zf>-2&&zb<2;if(span){FK.acc+=Math.sign(P.x||.01)*d;}
 for(const l of FK.lights)l.material.opacity=.45+.55*Math.max(0,Math.sin(clock*6+l.position.z*.2));
 const near=zf>-60&&zb<20;const k=near?1:0;const side=P.x<0?-1:1;FK.pl.position.set(-6,4,2);FK.pr.position.set(6,4,2);FK.pl.intensity+=((side<0?1.9:.4)*k-FK.pl.intensity)*Math.min(1,d*3);FK.pr.intensity+=((side>0?1.9:.4)*k-FK.pr.intensity)*Math.min(1,d*3);
 /* 숨은 구간: 플레이어가 그쪽으로 들어서면 정체 공개 */
 if(zf>-30){for(const s of['L','R']){if(FK.rt.rev[s])continue;const sg=s==='L'?-1:1;if(Math.sign(P.x||.01)===sg&&Math.abs(P.x)>FK_W){FK.rt.rev[s]=true;try{FK.rt[s].reveal();}catch(e){}}}}
 FK.hitT-=d;if(span&&P.alive&&Math.abs(P.x)<FK_W+.9&&FK.hitT<=0){FK.hitT=.6;const s0=P.shield;P.inv=0;hurt(16);crashFX&&crashFX(P.x,P.y,Math.max(8,s0-P.shield),0x9fb0c8);P.x=(P.x<0?-1:1)*(FK_W+2.6);explode(P.x,P.y,0,1,[1,.8,.6],0xffffff);shake(.6);}
 for(let j=wing.length-1;j>=0;j--){const m=wing[j].m.position;if(span&&Math.abs(m.x)<FK_W*.8&&Math.abs(m.z)<3){removeWing(j);}}
 if(zf>-150&&zb<-30){FK.spawnT-=d;if(FK.spawnT<=0){FK.spawnT=.55;FK.stage++;const n=FK.stage;
   for(const s of['L','R']){const sg=s==='L'?-1:1,r=FK.rt[s];try{r.spawn(n,sg,FK.rt.rev[s]);}catch(e){}
    const c=new THREE.Color(r.hidden&&!FK.rt.rev[s]?0x8a8aa0:r.col);for(let q=0;q<3;q++)sparks.spawn(sg*rnd(2.5,12),rnd(-4,8),rnd(-40,-5),0,rnd(-1,1),rnd(10,20),c.r,c.g,c.b,.6,1.2,1);}}}
 for(const e of enemies){if(!e.alive)continue;if(span&&e.pos.z<-4&&e.pos.z>zb&&Math.abs(e.pos.x)<FK_W+1.2)e.pos.x=(e.pos.x<0?-1:1)*(FK_W+1.2);}
 if(zb>24)fkEnd();};
/* 갈림길 빈도: 스테이지마다 1회 + 40% 확률로 이른 갈림길 추가 */
{const _mp=makePlan;makePlan=function(sc){const p=_mp(sc);if(sc===SECTORS.hyper||sc===SECTORS.behemoth||sc===SECTORS.vortex)return p;if(Math.random()<.4&&!p.some(e=>e.ev==='fork'&&e.t<36)){p.push({t:33+rnd(0,3),ev:'fork'});p.sort((a,b)=>a.t-b.t);}return p;};}
window.__armada.fr=FR;
