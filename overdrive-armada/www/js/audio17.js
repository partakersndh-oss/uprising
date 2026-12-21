/* 오버드라이브 아마다 — v13 사운드 엔진 정비 + SF 우주전 사운드 리디자인
   [노이즈 해결]
   · 마스터 체인: 글루 컴프레서 → 소프트 클리퍼 → 브릭월 리미터 (겹쳐도 0dB 초과·찢어짐 없음)
   · 노이즈 소스 루프 재생 (긴 효과음이 버퍼 끝에서 뚝 끊기며 나던 '틱' 제거)
   · 동시 발음 상한 70 → 40 (필수음 56) + 50ms 당 신규 발음 제한 (모바일 오디오 끊김 방지)
   · 패너·리버브 송신 노드 풀링 (발음당 노드 수 절반 이하), 음소거 시 발음 생성 생략
   [SF 리디자인]
   · 공간: 초기 반사 + 어두운 꼬리의 스테레오 리버브, 음악용 핑퐁 딜레이, 마스터 EQ
   · 효과음: 레이어드 블래스터·적 플라스마탄·에너지 실드 피격·벨 픽업·대형 폭발(균열음+몸통+서브 낙하+잔해)·워프
   · 음악: 킥 클릭 레이어, 스네어 리버브, 16분 하이햇 강약, 서브 베이스, 좌우 와이드 패드, 딜레이 아르페지오, 4마디 심벌 스웰·탐 필 */
'use strict';
const A17={VMAX:40,VMUST:56,winT:0,winN:0};
AU.mv=0;
function a17admit(must,mus){const c=AU.ctx;if(!c||AU.muted||c.state!=='running')return false;
 if(mus)return AU.mv<50;   /* 음악은 별도 예산 — 효과음이 몰려도 음표가 빠지지 않음 */
 const now=c.currentTime;if(now-A17.winT>.05){A17.winT=now;A17.winN=0;}
 const sv=AU.voices-AU.mv;if(must){if(sv>=A17.VMUST)return false;}else if(sv>=A17.VMAX||A17.winN>=9)return false;A17.winN++;return true;}
function a17out(o){if(o.bus)return o.bus;const B=AU.panB;if(!B)return AU.sfx;const p=clamp(o.pan||0,-1,1);return B[Math.round((p+1)*3)];}
function a17rev(r){const R=AU.revB;if(!R||!r)return null;const L=[.15,.3,.5,.75,1];let bi=0,bd=9;L.forEach((v,i)=>{const d=Math.abs(v-r);if(d<bd){bd=d;bi=i;}});return R[bi];}
vo=function(type,f0,f1,dur,vol,o={}){const mus=!!o.bus;if(!a17admit(o.must,mus)||vol<=.0002)return;const c=AU.ctx;const t=Math.max(c.currentTime,o.at??c.currentTime);
 const osc=c.createOscillator(),g=c.createGain();osc.type=type;osc.frequency.setValueAtTime(Math.max(18,f0),t);if(f1!==f0)osc.frequency.exponentialRampToValueAtTime(Math.max(18,f1),t+dur*(o.sweep||1));if(o.det)osc.detune.value=o.det;
 const a=Math.max(.004,o.atk||.004);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+a);g.gain.setTargetAtTime(.0001,t+Math.max(a,dur*.45),dur*.12);
 let n=osc;if(o.lp){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lp1)f.frequency.exponentialRampToValueAtTime(Math.max(40,o.lp1),t+dur);f.Q.value=o.q||1;osc.connect(f);n=f;}
 n.connect(g);g.connect(a17out(o));const rs=a17rev(o.rev);if(rs)g.connect(rs);osc.start(t);osc.stop(t+dur*1.15+.06);AU.voices++;if(mus)AU.mv++;osc.onended=()=>{AU.voices--;if(mus)AU.mv--;g.disconnect();};};
nz=function(dur,vol,f0,f1,type='lowpass',o={}){const mus=!!o.bus;if(!a17admit(o.must,mus)||vol<=.0002)return;const c=AU.ctx;const t=Math.max(c.currentTime,o.at??c.currentTime);
 const s=c.createBufferSource();s.buffer=AU.noise;s.loop=true;s.playbackRate.value=o.rate||1;const f=c.createBiquadFilter();f.type=type;f.Q.value=o.q||.8;f.frequency.setValueAtTime(Math.max(30,f0),t);if(f1!==f0)f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
 const g=c.createGain(),a=Math.max(.003,o.atk||.003);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+a);g.gain.setTargetAtTime(.0001,t+Math.max(a,dur*.45),dur*.12);
 s.connect(f);f.connect(g);g.connect(a17out(o));const rs=a17rev(o.rev);if(rs)g.connect(rs);s.start(t,Math.random()*1.8);s.stop(t+dur*1.15+.06);AU.voices++;if(mus)AU.mv++;s.onended=()=>{AU.voices--;if(mus)AU.mv--;g.disconnect();};};

/* ---------- 오디오 그래프 재구성 ---------- */
function a17ir(c,sec,bright){const len=Math.floor(c.sampleRate*sec),ir=c.createBuffer(2,len,c.sampleRate);
 for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let lp=0;const er=[.011,.019,.027,.037,.049,.061].map(x=>x+(ch?.004:0));
  for(let i=0;i<len;i++){const tt=i/c.sampleRate;const k=Math.exp(-tt*3.1/sec*2.2);const w=Math.random()*2-1;const cut=bright*(1-tt/sec)+.04;lp+=(w-lp)*cut;d[i]=lp*k*(tt<.006?tt/.006:1);}
  er.forEach((e,j)=>{const ix=Math.floor(e*c.sampleRate);if(ix<len)d[ix]+=(.7-j*.09)*(j%2?-1:1);});}return ir;}
function a17graph(){const c=AU.ctx;if(!c||AU.g17)return;AU.g17=true;
 /* 마스터: EQ → 글루 → 소프트클립 → 리미터 */
 const lo=c.createBiquadFilter();lo.type='lowshelf';lo.frequency.value=110;lo.gain.value=2;
 const hi=c.createBiquadFilter();hi.type='highshelf';hi.frequency.value=7500;hi.gain.value=-2.5;
 const mud=c.createBiquadFilter();mud.type='peaking';mud.frequency.value=320;mud.Q.value=.9;mud.gain.value=-2;
 const glue=c.createDynamicsCompressor();glue.threshold.value=-20;glue.knee.value=10;glue.ratio.value=3;glue.attack.value=.012;glue.release.value=.28;
 const clip=c.createWaveShaper();{const N=2048,cv=new Float32Array(N);for(let i=0;i<N;i++){const x=i/(N-1)*2-1;cv[i]=Math.tanh(x*1.4)/Math.tanh(1.4);}clip.curve=cv;clip.oversample='2x';}
 const pre=c.createGain();pre.gain.value=.55;
 const lim=c.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.001;lim.release.value=.12;
 const out=c.createGain();out.gain.value=.95;
 try{AU.master.disconnect();}catch(e){}AU.master.connect(lo);lo.connect(mud);mud.connect(hi);hi.connect(glue);glue.connect(pre);pre.connect(clip);clip.connect(lim);lim.connect(out);out.connect(c.destination);AU.lim=lim;AU.glue=glue;
 /* 리버브 교체: 저역 컷 + 어두운 꼬리 */
 try{AU.rev.disconnect();}catch(e){}const rhp=c.createBiquadFilter();rhp.type='highpass';rhp.frequency.value=220;const conv=c.createConvolver();conv.buffer=a17ir(c,2.8,.5);const ro=c.createGain();ro.gain.value=.34;AU.rev.connect(rhp);rhp.connect(conv);conv.connect(ro);ro.connect(AU.master);
 /* 패너·송신 풀 */
 AU.panB=[-1,-.66,-.33,0,.33,.66,1].map(p=>{const n=c.createStereoPanner();n.pan.value=p*.85;n.connect(AU.sfx);return n;});
 AU.revB=[.15,.3,.5,.75,1].map(v=>{const g=c.createGain();g.gain.value=v;g.connect(AU.rev);return g;});
 AU.sfx.gain.value=.7;AU.mus.gain.value=.34;
 /* 음악 버스: 와이드 패드 + 핑퐁 딜레이 */
 AU.padL=c.createStereoPanner();AU.padL.pan.value=-.7;AU.padL.connect(AU.pad);AU.padR=c.createStereoPanner();AU.padR.pan.value=.7;AU.padR.connect(AU.pad);
 const dIn=c.createGain();dIn.gain.value=1;const dL=c.createDelay(1.5),dR=c.createDelay(1.5),fb=c.createGain(),dlp=c.createBiquadFilter(),pL=c.createStereoPanner(),pR=c.createStereoPanner(),dOut=c.createGain();
 dlp.type='lowpass';dlp.frequency.value=2600;fb.gain.value=.38;pL.pan.value=-.8;pR.pan.value=.8;dOut.gain.value=.55;
 dIn.connect(dL);dL.connect(dlp);dlp.connect(dR);dR.connect(fb);fb.connect(dL);dL.connect(pL);dR.connect(pR);pL.connect(dOut);pR.connect(dOut);dOut.connect(AU.mus);AU.dly={dIn,dL,dR};
 AU.arpB=c.createGain();AU.arpB.gain.value=1;AU.arpB.connect(AU.mus);AU.arpB.connect(dIn);
 /* 덕킹: 대형 폭발 시 음악 살짝 낮춤 */
 AU.duck=c.createGain();AU.duck.gain.value=1;try{AU.mus.disconnect();}catch(e){}AU.mus.connect(AU.duck);AU.duck.connect(AU.master);const mr=c.createGain();mr.gain.value=.2;AU.mus.connect(mr);mr.connect(AU.rev);
 /* 엔진 험 보강: 서브 + 코러스 */
 {const o=c.createOscillator();o.type='sine';o.frequency.value=36;const g=c.createGain();g.gain.value=.03;o.connect(g);g.connect(AU.sfx);o.start();AU.eng2={o,g};}}
{const _ai=auInit;auInit=function(){_ai.apply(this,arguments);a17graph();};}
function a17duck(amt,dur){if(!AU.duck)return;const t=AU.ctx.currentTime;AU.duck.gain.cancelScheduledValues(t);AU.duck.gain.setTargetAtTime(1-amt,t,.02);AU.duck.gain.setTargetAtTime(1,t+.05,dur);}
{const _es=engineSet;engineSet=function(k,boost){_es(k,boost);if(AU.eng2){const t=AU.ctx.currentTime;AU.eng2.o.frequency.setTargetAtTime(32*k+(boost?14:0),t,.4);AU.eng2.g.gain.setTargetAtTime(boost?.05:.028,t,.3);}};}

/* ---------- 효과음 리디자인 ---------- */
const pv=()=>rnd(.95,1.05);
Object.assign(SFX,{
 blaster(x){if(!throttle('bl',72))return;const p=panX(x),v=pv();vo('square',1600*v,430,.07,.016,{pan:p,lp:5200,lp1:1200});vo('sine',920*v,240,.09,.026,{pan:p});nz(.03,.016,9500,5000,'highpass',{pan:p});},
 rail(x){if(!throttle('rl',90))return;const p=panX(x);vo('sawtooth',3200,160,.12,.03,{pan:p,lp:7000,lp1:900});vo('sine',1800,90,.16,.03,{pan:p});nz(.1,.04,7000,1600,'bandpass',{q:2.5,pan:p,rev:.15});},
 plasma(x){const p=panX(x);vo('sine',360,60,.32,.11,{pan:p});vo('sawtooth',720,140,.2,.03,{pan:p,lp:2400,lp1:300});nz(.24,.06,1500,180,'lowpass',{pan:p,rev:.2});},
 missile(x){if(!throttle('ms',70))return;const p=panX(x);nz(.38,.04,3800,700,'bandpass',{q:2.2,pan:p});vo('sawtooth',180,420,.2,.012,{pan:p,lp:1400});},
 hit(){if(!throttle('ht',45))return;vo('triangle',rnd(2400,3000),1500,.035,.014);nz(.018,.012,9000,7000,'highpass');},
 eshot(x){if(!throttle('es',70))return;const p=panX(x);vo('sawtooth',540*pv(),170,.13,.014,{pan:p,lp:1900,lp1:500});vo('sine',270,110,.13,.02,{pan:p});},
 shield(){vo('sawtooth',340,55,.42,.1,{lp:2200,lp1:220,q:4});vo('square',1250,320,.14,.03,{lp:4000});nz(.32,.14,3600,380,'bandpass',{q:2,rev:.3});vo('sine',90,40,.3,.12);a17duck(.25,.25);},
 pickup(){if(!AU.ctx)return;const t=AU.ctx.currentTime;[0,4,7,12].forEach((n,i)=>{const f=880*2**(n/12);vo('sine',f,f,.5,.045,{at:t+i*.05,rev:.4});vo('sine',f*2.76,f*2.76,.22,.012,{at:t+i*.05});});nz(.35,.03,6000,12000,'bandpass',{q:3,rev:.4});},
 warp(){vo('sawtooth',55,330,2.4,.06,{atk:1.4,lp:300,lp1:3600,must:true,rev:.4});vo('sawtooth',55.4,331,2.4,.05,{atk:1.4,lp:300,lp1:3600,det:14,must:true});nz(2.6,.16,120,7000,'bandpass',{q:1.6,atk:1.3,rev:.6,must:true});vo('sine',40,28,2.6,.18,{atk:1,must:true});
  if(AU.ctx){const t=AU.ctx.currentTime+2.2;nz(.6,.18,9000,300,'lowpass',{at:t,rev:.8,must:true});vo('sine',110,30,.8,.25,{at:t,must:true});}},
 nova(){vo('sine',1100,55,.65,.12,{rev:.3});nz(.55,.16,7000,260,'bandpass',{q:1.2,rev:.5});vo('sawtooth',220,60,.4,.04,{lp:1800,lp1:200});},
 click(){vo('triangle',1300,1700,.05,.05);nz(.015,.02,8000,8000,'highpass');},
 select(){vo('sine',660,990,.14,.06,{rev:.3});vo('triangle',1320,1980,.1,.03);},
});
{const _boom=SFX.boom;SFX.boom=function(size,x=0,z=0){if(!AU.ctx)return;const k=Math.min(size,6),far=clamp(-z/220,0,1),vol=1-far*.7,p=panX(x),t=AU.ctx.currentTime;
 nz(.03,.14*vol,9000,4000,'highpass',{pan:p,must:k>3});                                    /* 균열 */
 nz(.3+.24*k,Math.min(.42,.15+.07*k)*vol,(6000-far*4600)*(.45+k*.09),140,'lowpass',{pan:p,rev:Math.min(.9,.2+k*.1+far*.4),must:k>2}); /* 몸통 */
 vo('sine',95+k*4,24,.45+.2*k,Math.min(.5,.14+.08*k)*vol,{pan:p,must:k>2});                 /* 서브 낙하 */
 const n=Math.min(6,2+k);for(let i=0;i<n;i++)nz(.05+Math.random()*.05,.05*vol,rnd(1600,6000),700,'bandpass',{q:4,pan:p+rnd(-.3,.3),at:t+rnd(.03,.25+k*.07)}); /* 잔해 */
 if(k>=2.5){vo('sawtooth',rnd(60,90),28,1+k*.18,.04*vol,{lp:520,lp1:90,rev:.6,pan:p,at:t+.06});}
 if(k>=3){nz(2+k*.35,.16*vol,480,45,'lowpass',{rev:.95,must:true,atk:.06});a17duck(Math.min(.45,.1+k*.06),.5);}};}

/* ---------- 음악 리디자인 ---------- */
musTick=function(){const c=AU.ctx;if(!c||AU.muted||AU.paused||c.state!=='running')return;if(AU.next<c.currentTime-.05){const sd0=60/((SONGS[AU.mode]||SONGS.stage).bpm)/4;while(AU.next<c.currentTime+.02){AU.next+=sd0;AU.step++;}}
 const S=SONGS[AU.mode]||SONGS.stage,sd=60/S.bpm/4;if(AU.dly){const dt=sd*3;AU.dly.dL.delayTime.setTargetAtTime(dt,c.currentTime,.1);AU.dly.dR.delayTime.setTargetAtTime(dt,c.currentTime,.1);}
 while(AU.next<c.currentTime+.32){const t=AU.next,s=AU.step%16,bar=Math.floor(AU.step/16)%4,ch=S.ch[bar],root=ch[0],third=root+(ch[1]?4:3),I=AU.intensity,M=AU.mus,title=AU.mode==='title';
  /* 킥: 서브 + 클릭 */
  if(S.kick.includes(s)&&(!title||I>0)){vo('sine',150,38,.26,.5,{bus:M,at:t,must:true});nz(.014,.12,6000,3000,'highpass',{bus:M,at:t,must:true});AU.pad.gain.setValueAtTime(.4,t);AU.pad.gain.linearRampToValueAtTime(1,t+.24);}
  /* 스네어: 몸통 + 노이즈 + 리버브 */
  if(S.snare.includes(s)){nz(.18,.18,3400,1300,'bandpass',{bus:M,at:t,q:.8,rev:.4,must:true});vo('triangle',230,150,.1,.1,{bus:M,at:t});}
  /* 하이햇: 16분 강약 + 오픈햇 */
  if(S.hat&&!title){const acc=s%4===2?.05:s%2===0?.026:I>=2?.014:0;if(acc)nz(.03,acc,10000,8000,'highpass',{bus:M,at:t,q:.6});if(I>=1&&s%8===6)nz(.16,.03,9000,7000,'highpass',{bus:M,at:t,q:.6});}
  /* 베이스: 쏘우 + 서브 */
  if(!title&&s%2===0){const bn=root-12+(s%8===6?12:0)+(s===14?7:0);vo('sawtooth',mtof(bn),mtof(bn),sd*1.8,.1,{bus:M,at:t,lp:AU.mode==='boss'?1500:1000,lp1:170,q:6,must:true});vo('sine',mtof(bn-12),mtof(bn-12),sd*1.8,.11,{bus:M,at:t,must:true});}
  /* 와이드 패드 */
  if(s===0){const notes=[root,third,root+7];notes.forEach((n,j)=>{vo('sawtooth',mtof(n),mtof(n),sd*16,.012,{bus:AU.padL,at:t,atk:.5,lp:title?900:1700,det:-11,must:true});vo('sawtooth',mtof(n),mtof(n),sd*16,.012,{bus:AU.padR,at:t,atk:.5,lp:title?900:1700,det:11,must:true});});
   vo('triangle',mtof(root+24),mtof(root+24),sd*14,.008,{bus:AU.padR,at:t+sd*2,atk:1.2,must:true});}
  /* 아르페지오 → 딜레이 */
  if(S.arp&&I>=1&&AU.arpB){const notes=[root+12,third+12,root+19,root+24,third+24,root+19];if(S.arp===2||s%2===0){const n=notes[(AU.step>>(S.arp===2?0:1))%notes.length];vo('square',mtof(n),mtof(n),sd*.8,.014,{bus:AU.arpB,at:t,lp:3400,lp1:1200});}}
  /* 리드 (중간보스·보스) */
  if(S.lead&&I>=1&&(s===0||s===6||s===10||s===12&&bar%2)){const mel=[root+24,root+27,root+31,root+29,third+24];const n=mel[(AU.step/2|0)%mel.length],L=sd*(s===0?5:3);vo('sawtooth',mtof(n),mtof(n),L,.03,{bus:AU.arpB||M,at:t,lp:2800,det:8});vo('sawtooth',mtof(n),mtof(n),L,.024,{bus:AU.arpB||M,at:t,lp:2800,det:-8});}
  /* 4마디 심벌 스웰 · 탐 필 */
  if(!title&&I>=1&&bar===3&&s===8)nz(sd*8,.05,2500,11000,'highpass',{bus:M,at:t,atk:sd*7,rev:.5});
  if(!title&&I>=1&&bar===3&&s>=12&&s%2===0){const f=[180,150,120,95][(s-12)/2|0]||100;vo('sine',f,f*.6,.22,.16,{bus:M,at:t,rev:.3});}
  if(!title&&bar===0&&s===0&&I>=1&&AU.step>0)nz(1.2,.05,7000,4000,'highpass',{bus:M,at:t,rev:.6});
  AU.next+=sd;AU.step++;}};
