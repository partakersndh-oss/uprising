/* v28.8 — 관문이 31년 만에 열린 이유 「문을 연 이름」 (스토리 17장 뒤 GATE FILE)
   · 관문은 안쪽에서만 잠긴다. 바깥에서는 닫은 사람의 이름으로 봉인할 뿐이다.
   · 열아홉 살 소위 레이븐은 규정대로 자기 이름으로 문을 봉했다.
   · 제독의 두 번째 편지: "문 앞에서 자네 이름을 말하지 마라. 미안해하지도 마라. 사과는 이름을 부르게 만든다."
   · 레이븐은 31년 동안 해마다 같은 날, 관문에 같은 보고를 보냈다 — "제7함대, 레이븐. 문은 아직 닫혀 있습니다. 죄송합니다."
   · 메아리가 점호를 배우는 데는 11,323번이 걸렸지만, 한 사람의 이름을 배우는 데는 31번이면 충분했다.
     31번째 송신 다음 날, 관문 쪽에서 레이븐의 목소리로 "제7함대, 레이븐." → 봉인이 풀렸다. 사과가 열쇠였다.
   · 두 번째 반전: 제독의 자리에서는 시간이 거의 흐르지 않아, 31번의 보고가 제독에게는 21분마다 한 번씩 도착했다.
     같은 목소리가 문을 연 열쇠였고, 동시에 문을 붙잡은 손이 놓지 않은 이유였다.
   · 끝: 레이븐은 서른두 번째 송신을 보내지 않는다. 대신 함교 전원이 4,012개의 이름을 나누어 부른다. 「등불」의 인계 사항 "이름을 아끼십시오". */
'use strict';
try{
 const gS=(w,e,ko,en,o)=>Object.assign({t:'say',w,e,x:[ko,en]},o||{}),gN=(ko,en,bg)=>{const b={t:'nar',x:[ko,en]};if(bg)b.bg=bg;return b;};
 const gF=()=>{try{return (cmSave().flags)||{};}catch(e){return {};}};
 CS_EPS.push({id:'gate_key',kk:'GATE FILE',bg:['polaris','bridge'],w:'raven',t:['문을 연 이름','The Name That Opened the Door'],need:()=>!!gF().f17,hint:['스토리 17장','Story chapter 17'],S:[
  {t:'card',bg:'polaris',k:['GATE FILE · 봉인 문서 2매','GATE FILE · TWO SEALED PAGES'],h:['문을 연 이름','The Name That Opened the Door'],s:['관문은 왜 31년 만에 열렸나','Why the Gate opened after thirty-one years'],d:3400},
  gN('「북극성」의 보관소에서 나온 편지는 두 장이었다. 첫 장은 교대자에게. 두 번째 장의 봉투에는 다른 수신인이 적혀 있었다. "문을 닫을 소위에게."','The Polaris archive held two pages. The first was for the relief. The second envelope had a different name on it. "To the ensign who will close the door."'),
  gN('제독은 그 소위가 누가 될지 몰랐다. 누군가는 닫아야 한다는 것만 알았다.','The Admiral had not known who that ensign would be. Only that someone would have to close it.'),
  gS('sera','worry','사령관님 앞으로 온 거예요. 31년 전에 쓰인. …읽어 드릴까요?','It\'s addressed to you, Commander. Written thirty-one years ago. ...Shall I read it?'),
  gS('raven','base','읽어라.','Read it.'),
  gN('「소위. 규정상 자네는 문을 닫은 뒤, 자네 이름으로 봉인하게 될 것이다. 그 봉인은 강하다. 단 하나 앞에서만 약하다. 같은 이름 앞에서.」','"Ensign. Regulations will have you seal the door with your own name once it is shut. That seal is strong. It is weak before only one thing. The same name."'),
  gN('「문 안쪽의 그것은 이름을 배운다. 들은 만큼 배운다. 그러니 부탁한다. 문 앞에서 자네 이름을 말하지 마라. 미안해하지도 마라. 사과는 이름을 부르게 만든다.」','"The thing inside the door learns names. It learns as much as it hears. So I am asking you. Do not say your name before that door. Do not be sorry, either. Apologies make a man say his name."'),
  gN('세라는 거기서 읽기를 멈췄다. 함교의 모두가 알고 있었다. 해마다 한 번, 같은 날 같은 시각에 레이븐이 관문으로 보내는 송신이 있다는 것을. 31년 동안 아무도 그 내용을 묻지 않았다.','Sera stopped reading there. Everyone on the bridge knew. Once a year, on the same day at the same hour, Raven sent one transmission toward the Gate. In thirty-one years no one had ever asked what it said.','bridge'),
  gS('aria','focus','송신 기록 31건입니다. 매년 그날입니다. 내용은 매번 같습니다.','Thirty-one transmissions on record. Every year, on that day. The content is identical each time.'),
  gS('raven','resolve','…"제7함대, 레이븐. 문은 아직 닫혀 있습니다. 죄송합니다."','..."Seventh Fleet, Raven. The door is still closed. I am sorry."'),
  gS('raven','base','닫은 사람이 할 수 있는 건 그것뿐이었다. 해마다 가서, 아직 여기 있다고, 잊지 않았다고 말하는 것.','It was all the one who closed it could do. Go every year and say I am still here. I have not forgotten.'),
  gS('sera','focus','관문이 열린 날을 다시 맞춰 봤어요. 서른한 번째 송신 다음 날이에요. 관문 쪽에서 신호가 하나 나왔고, 그 직후에 봉인이 풀렸어요.','I checked the day the Gate opened again. It was the day after the thirty-first transmission. One signal came out from the Gate, and the seal broke right after.'),
  gS('sera','alert','신호 내용은… "제7함대, 레이븐." 사령관님 목소리였어요.','The signal said... "Seventh Fleet, Raven." In your voice, Commander.'),
  {t:'glitch'},
  gN('메아리가 점호를 배우는 데는 11,323번이 걸렸다. 한 사람의 이름을 배우는 데는 31번이면 충분했다. 그 이름은 해마다, 진심으로, 문 앞에서 불렸으니까.','It took the Echo eleven thousand three hundred twenty-three roll calls to learn the roll. To learn one man\'s name took thirty-one. That name had been spoken before the door every year, and meant every time.'),
  gS('luna','worry','그럼… 사령관님이 31년 동안 한 사과가…','Then... the apology you made for thirty-one years...'),
  gS('raven','resolve','열쇠였다.','Was the key.'),
  gN('레이븐은 웃지도 화내지도 않았다. 31년 동안 들고 다닌 무게가 무엇이었는지, 이제야 알았다는 얼굴이었다.','Raven neither laughed nor raged. He wore the face of a man who had finally learned what he had been carrying for thirty-one years.'),
  gS('aria','worry','사령관님. 한 가지 더 계산했습니다. 제독님의 자리에서는 시간이 거의 흐르지 않습니다. 31번의 송신은 제독님께 21분마다 한 번씩 도착했을 겁니다.','Commander. I ran one more calculation. Time barely moves where the Admiral stood. Your thirty-one transmissions would have reached him once every twenty-one minutes.'),
  gS('aria','focus','열한 시간 동안, 21분마다 한 번. 같은 목소리로, "문은 아직 닫혀 있습니다."','Eleven hours. Once every twenty-one minutes. The same voice. "The door is still closed."'),
  gS('sera','smile','…제독님은 그걸 들으면서 문을 붙잡고 계셨던 거예요. 바깥에 아직 누가 있다는 걸, 21분마다 확인하면서요.','...He was holding the door while he listened to that. Making sure, every twenty-one minutes, that someone was still out here.'),
  gN('같은 목소리가 문을 연 열쇠였고, 동시에 문을 붙잡은 손이 끝까지 놓지 않은 이유였다. 레이븐은 오래 아무 말도 하지 않았다.','The same voice had been the key that opened the door, and the reason the hand on it never let go. For a long time, Raven said nothing.'),
  gS('raven','command','…앞으로 관문 앞에서 내 이름은 쓰지 않는다. 이름은 부르는 것이지, 바치는 게 아니다.','...From now on, my name is not spoken before that Gate. A name is for calling. Not for offering up.'),
  gS('luna','smile','그럼 저희가 불러 드릴게요. 4,012명, 한 사람씩 나눠서요.','Then we\'ll do the calling. All four thousand and twelve, one each, shared out.'),
  gN('그해 레이븐은 서른두 번째 송신을 보내지 않았다. 대신 함교 전원이 돌아가며 4,012개의 이름을 불렀다. 마지막 이름 뒤에는 11초의 침묵이 있었다. 아무도 그 자리에 다른 이름을 넣지 않았다.','That year Raven did not send a thirty-second transmission. Instead the whole bridge took turns calling four thousand and twelve names. After the last one came eleven seconds of silence. No one put another name in that place.'),
  {t:'card',bg:'voidgate',k:['「등불」의 인계 사항','LANTERN\'S HANDOVER'],h:['이름을 아끼십시오','Be Sparing with Names'],s:['GATE FILE · END','GATE FILE · END'],d:3400}]});
}catch(e){console.warn('gate143',e);}
