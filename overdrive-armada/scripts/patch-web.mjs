// www/index.html 안의 광고 설정(window.OA_ADS_CFG)을 저장소 변수로 바꿉니다.
// 환경 변수: ADMOB_APP_ID, OA_AD_INTER(전면 광고 단위), OA_AD_REWARD(보상형 광고 단위)
//  · 셋 다 비어 있으면 → 구글 테스트 광고(비공개 테스트용, 안전)
//  · 셋 다 실제 값이면 → 실제 광고(useRelease: true)
//  · 일부만 있으면 → 빌드 중단(테스트/실제가 섞이는 사고 방지)
import fs from 'node:fs';
const TEST = 'ca-app-pub-3940256099942544';
const f = 'www/index.html';
let h = fs.readFileSync(f, 'utf8');
const v = k => (process.env[k] || '').trim();
const appId = v('ADMOB_APP_ID'), inter = v('OA_AD_INTER'), reward = v('OA_AD_REWARD');
const real = [appId, inter, reward].filter(x => x && !x.startsWith(TEST)).length;
let cfg;
if (real === 0) cfg = { useRelease: false };
else if (real === 3) {
  if (!/^ca-app-pub-\d+~\d+$/.test(appId)) throw new Error('ADMOB_APP_ID 형식 오류: ' + appId);
  for (const [n, x] of [['OA_AD_INTER', inter], ['OA_AD_REWARD', reward]]) if (!/^ca-app-pub-\d+\/\d+$/.test(x)) throw new Error(n + ' 형식 오류(ca-app-pub-숫자/숫자): ' + x);
  cfg = { useRelease: true, appId, interstitial: inter, rewarded: reward };
} else throw new Error('광고 값이 일부만 들어 있어요. ADMOB_APP_ID · OA_AD_INTER · OA_AD_REWARD 세 개를 모두 넣거나 모두 비우세요.');
const re = /window\.OA_ADS_CFG=\{[^<]*?\};/;
if (!re.test(h)) throw new Error('www/index.html 에서 OA_ADS_CFG 줄을 찾지 못했어요');
h = h.replace(re, 'window.OA_ADS_CFG=' + JSON.stringify(cfg) + ';');
fs.writeFileSync(f, h);
console.log('[patch-web] 광고: ' + (cfg.useRelease ? '실제 광고 ' + JSON.stringify(cfg) : '구글 테스트 광고 (비공개 테스트용)'));
