/* v31.5 — 수석과 차석
   · 주인공: 우주비행 사관학교 수석 졸업, 무인기 연계 기동 역대 최고 기록 → 함대에 한 대뿐인 무인기 연계 신형기 배정
   · 테오: 차석 졸업, 고속 기동 역대 최고 기록. 둘 다 실전은 오늘이 처음이라 떤다
   · 반전: 베가는 "수석이라서"가 아니라 "무인기를 잃을 때마다 손이 반 박자 멈추는 생도"라서 주인공을 골랐다
   · 카타르시스: 베가의 기동 기록 마흔여덟 건이 무인기 연계망에 올라간다 — "소령님이 아직 편대에 있습니다."
   · 승무원 · 통신 화면이 열리지 않던 문제(주인공 항목에 소개·표정 목록이 없었음) 수정 */
'use strict';
/* ---------- 승무원 도감: 주인공 · 테오 ---------- */
try{
 Object.assign(CREW.hero,{
  per:['말보다 손이 먼저 나가는 조종사. 무인기 여러 대를 한 몸처럼 다루지만, 한 대를 잃을 때마다 손이 반 박자 멈춘다.','A pilot whose hands move before the words do. Flies a whole wing of drones like one body, and stops for half a beat every time one is lost.'],
  bg:['우주비행 사관학교 수석 졸업. 무인기 연계 기동 역대 최고 기록. 함대에 한 대뿐인 무인기 연계 신형기를 배정받았다. 실전은 성운 항로 정찰이 처음이었다.','Top graduate of the Space Flight Academy, with the highest drone-link maneuver score on record. Assigned the only drone-link prototype in the fleet. The nebula lane recon was the first real sortie.'],
  ex:['base','focus','smile','worry','alert','resolve','sad','joy']});
 if(CREW.teo){CREW.teo.bg=['우주비행 사관학교 차석 졸업. 고속 기동 역대 최고 기록. 네 해 동안 수석의 꼬리만 보고 날았다. 오늘이 첫 실전.','Runner-up graduate of the Space Flight Academy, with the highest high-speed maneuver score on record. Flew four years looking at the top graduate\'s tail. Today is his first real sortie.'];}
}catch(e){console.warn('s157 crew',e);}

/* ---------- 출격 전 컷신: 수석과 차석, 그리고 떨리는 손 ---------- */
{const _fl=fsLaunch;fsLaunch=function(){const a=_fl.apply(this,arguments);try{
  const at=s=>a.findIndex(x=>x&&JSON.stringify(x).includes(s));
  let i=at('정찰은 눈이 많을수록 좋으니까요');
  if(i>=0)a.splice(i+1,0,
   fN('신병 둘의 서류는 한 장씩이었다. {N} 소위, 우주비행 사관학교 수석 졸업, 무인기 연계 기동 역대 최고 기록. 테오 소위, 차석 졸업, 고속 기동 역대 최고 기록. 실전 출격 횟수는 둘이 같았다. 없음.','Each rookie\'s file was one page. Ensign {N}: top graduate of the Space Flight Academy, highest drone-link maneuver score on record. Ensign Teo: runner-up, highest high-speed maneuver score on record. Their combat sortie counts matched. None.'),
   fS('raven','base','수석과 차석이다. 서류로는 지난 십 년 중 최고의 기수다.','Top of the class and the runner-up. On paper, the best year in a decade.'),
   fR('vega','base','서류는 탄을 안 맞습니다, 사령관님. 그래서 제가 데리고 나가는 겁니다.','Paper doesn\'t take fire, sir. That is why I am the one taking them out.'));
  i=at('조종간을 너무 꽉 쥐어요');
  if(i>=0)a.splice(i+1,0,
   fR('luna','smile','그리고 그 기체, 함대에 한 대뿐인 무인기 연계 신형이에요. 호위 무인기들이 {N} 씨 손끝을 따라 움직여요. 수석한테만 맡긴다고 해서 제가 밤새 닦았어요.','And that ship is the only drone-link prototype in the fleet. The escort drones follow your fingertips. They said only the top graduate gets it, so I polished it all night.'),
   fS('teo','smile','난 제일 빠른 걸 받았어. 차석은 빠르기라도 해야지.','I got the fastest one. A runner-up has to be fast, at least.'),
   fS('teo','worry','…{N}. 솔직히 말해 봐. 손 떨리지.','...{N}. Be honest. Your hands are shaking.'),
   fR('hero','worry','…시뮬레이터에서는 무인기를 잃어도 다시 시작하면 됐어. 오늘은 다시 시작이 없잖아.','...In the simulator, if I lost a drone I just restarted. There is no restart today.'),
   fS('teo','base','수석도 떠는구나. 다행이다. 나만 그런 줄 알고 아까 화장실에 세 번 갔어.','So even the top graduate shakes. Good. I thought it was only me. I have been to the bathroom three times.'),
   fR('vega','base','둘 다 들린다. 떠는 건 괜찮다. 안 떠는 신병은 내가 안 태운다.','I can hear you both. Shaking is fine. I don\'t fly with rookies who don\'t.'));
 }catch(e){console.warn('s157 launch',e);}return a;};}

/* ---------- 비행 중: 테오가 앞으로 나가는 이유 ---------- */
try{const L=FS_LINES.find(x=>x&&x[1]==='teo'&&String(x[3]).includes('저기 셋!'));
 if(L){L[3]='저기 셋! 속도만큼은 제가 수석이었어요. 금방 와요!';L[4]='Three of them, there! In speed, I was the top of the class. Be right back!';}}catch(e){}

/* ---------- 에필로그: 차석의 고백 · 베가의 전입 요청서 ---------- */
{const _ep=fsEpilogue;fsEpilogue=function(){const a=_ep.apply(this,arguments);try{
  const at=s=>a.findIndex(x=>x&&JSON.stringify(x).includes(s));
  let i=at('살아남는 법.');
  if(i>=0)a.splice(i+1,0,
   fS('teo','worry','…네 해 내내 네 꼬리만 보고 날았어. 차석이니까. 그래서 오늘 한 번은 앞에 나가 보고 싶었어. 내가 안 나갔으면—','...Four years I flew looking at your tail. Runner-up. So today, just once, I wanted to be out front. If I hadn\'t—'),
   fR('hero','base','네가 앞에 나가서 그 전함이 먼저 보였어. 정찰 기록 절반은 네 거야, 테오.','Because you were out front, we saw that battleship first. Half the recon log is yours, Teo.'),
   fS('teo','smile','…그럼 공구는 내가 닦을게. 내기는 내가 졌으니까. 목발 짚고 닦으면 루나 씨도 봐주겠지.','...Then I will polish the tools. I lost the bet. Luna will go easy on a guy with a crutch, right?'));
  i=at('오늘도 잃지 않았다');
  if(i>=0)a.splice(i+1,0,
   fS('luna','worry','사령관님. 소령님 사물함에… 봉투가 하나 있었어요. 졸업식 전날 날짜예요. 전입 요청서 사본이요.','Commander. In the Major\'s locker... there was an envelope. Dated the day before graduation. A copy of a transfer request.'),
   fS('raven','base','…읽어라.','...Read it.'),
   fN('「신병 둘을 블루 편대로 요청함. 수석이라서가 아님. 졸업 시험 기록을 전부 보았음. 무인기를 한 대 잃을 때마다 손이 반 박자 멈추는 생도가 있었음. 교관들은 그것을 감점했음. 나는 그 반 박자 때문에 고름.」','"Requesting both rookies for Blue Flight. Not because one is top of the class. I watched every exam record. There was one cadet whose hands stopped for half a beat each time a drone was lost. The instructors marked it down. I am choosing that cadet for the half beat."'),
   fN('「잃는 것을 세는 사람만 편대장이 될 수 있음. 그 손은 언젠가 실전에서 멈출 것임. 그때는 내가 앞에 설 것임. 그다음에는 그 아이가 설 것임. — 베가」','"Only someone who counts what is lost can lead a flight. Those hands will stop one day in real combat. When they do, I will stand in front. After that, the cadet will. — Vega"'),
   fR('hero','sad','…알고 계셨습니다. 제가 멈출 걸. 알고도 데려가셨습니다.','...She knew. That I would freeze. She knew, and she took me anyway.'),
   fS('raven','resolve','멈출 걸 안 게 아니다. 멈췄다가 다시 움직일 걸 안 거다. 베가는 사람을 잘못 고른 적이 없다.','She did not know you would freeze. She knew you would freeze and then move again. Vega never once chose wrong.'));
 }catch(e){console.warn('s157 epi',e);}return a;};}

/* 러시아어 · 폴란드어 여성형 */
try{if(window.I18N_FEM){
 I18N_FEM.ru["...In the simulator, if I lost a drone I just restarted. There is no restart today."]="...На тренажёре, если я теряла дрон, я просто начинала заново. Сегодня «заново» не будет.";
 I18N_FEM.pl["...In the simulator, if I lost a drone I just restarted. There is no restart today."]="...Na symulatorze, kiedy traciłam drona, po prostu zaczynałam od nowa. Dziś nie ma „od nowa”.";}}catch(e){}
window.__armada.story157=1;
