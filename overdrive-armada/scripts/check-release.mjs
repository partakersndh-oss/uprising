// 출시 전 자동 검사 — 결과를 빌드 로그 맨 앞에 찍고, 출시 빌드(RELEASE=true)에서 하나라도 틀리면 멈춤
import fs from 'node:fs';
const env = process.env, RELEASE = env.RELEASE === 'true' || env.RELEASE === '1';
const html = fs.readFileSync('www/index.html', 'utf8'), cap = JSON.parse(fs.readFileSync('capacitor.config.json', 'utf8'));
const TEST_PUB = 'ca-app-pub-3940256099942544', out = [], bad = [];
const ok = (cond, msg) => { out.push((cond ? '  ✔ ' : '  ✘ ') + msg); if (!cond) bad.push(msg); };
const v = k => (env[k] || '').trim(), pub = s => (s || '').split(/[~/]/)[0];
const appId = v('ADMOB_APP_ID'), inter = v('OA_AD_INTER'), reward = v('OA_AD_REWARD');
let gs = null; try { gs = JSON.parse(fs.readFileSync('android-config/google-services.json', 'utf8')); } catch (e) { }
const gsPkgs = gs ? (gs.client || []).map(c => c.client_info && c.client_info.android_client_info && c.client_info.android_client_info.package_name) : [];
const ver = (/v:'v([0-9.]+)'/.exec(fs.readFileSync('www/js/version.js', 'utf8')) || [])[1];
console.log('[check-release] 출시 빌드: ' + (RELEASE ? '예' : '아니오(비공개 테스트 — 테스트 광고)') + ' · 패키지: ' + cap.appId + ' · 게임 v' + ver);
ok(!!appId && pub(appId) !== TEST_PUB, 'AdMob 앱 ID(변수 OA_ADMOB_APP_ID): ' + (appId || '비어 있음 → 테스트 앱 ID'));
ok(!!inter && !!reward && pub(inter) !== TEST_PUB && pub(reward) !== TEST_PUB, '광고 단위(변수 OA_AD_INTER / OA_AD_REWARD): ' + (inter || '비어 있음') + ' / ' + (reward || '비어 있음'));
ok(!appId || !reward || pub(appId) === pub(reward), '앱 ID와 광고 단위가 같은 AdMob 계정');
ok(!!gs && gsPkgs.includes(cap.appId), 'Firebase google-services.json: ' + (gs ? '있음 · 패키지 ' + gsPkgs.join(',') : '없음 → 분석 이벤트 전송 안 됨'));
ok(/billing167\.js/.test(html), '구글 플레이 결제 연결(billing167.js) — Play Console 인앱 상품 등록 필요');
ok(!/fonts\.googleapis\.com\/css2[^"']*"\s+rel="stylesheet">/.test(html.replace(/<noscript>[\s\S]*?<\/noscript>/g,'')), '글꼴이 첫 화면을 막지 않음');
ok(html.length < 10 * 1048576, 'index.html 크기 ' + (html.length / 1048576).toFixed(2) + 'MB');
console.log(out.join('\n'));
if (RELEASE && bad.length) { console.error('::error::출시 빌드를 멈췄어요 — 위의 ✘ 항목을 고쳐 주세요'); process.exit(1); }
if (!RELEASE && bad.length) console.log('[check-release] 비공개 테스트 빌드라 계속 진행(✘ 항목은 출시 전에 꼭 고치기)');
