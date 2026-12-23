// Real TSMC (2330) prices, sixth group: chart notes, order validity, replay audit, position, journal, effort and result.
// Also corrects the 12/22 volume and four sentences whose English term was shown twice in Chinese.
require('./build-content-batch130.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
applyRealPriceBatch({
  batch:131, date:'2026-12-23', stamp:'20261223',
  figures:require('./tsmc-figures-batch131.cjs').figures,
  sources:require('./zh-core-source-reviews-99.json').map(review => review.url),
  notes:{
    'louie-chart-notes':'筆記範例換成台積電 12/21 收 2,195、12/22 收 2,145，上緣 2,165。',
    'louie-wait-cancel':'候選 A、B 換成 11/30 的突破；委託效期的例子改用台股的張數與當日有效，補上證交所交易制度頁。',
    'louie-replay-audit':'複盤例換成台積電 11/17：同一天越過 2,265 與 2,160；兩個事前目標的先後仍是假設。',
    'louie-context-pairs':'配對的兩根棒換成 12/16 與 12/21；等隔天開盤再算空間與風險。補上 Brad Wolff 兩篇日報。',
    'practice-journal-before-after':'識別碼與價格換成台積電 12/21、12/22；資料取得時間改用開放資料檔的更新時間。',
    'practice-plan-not-stop-only':'開頭例題換成 11/30 與 12/10 兩個真實交易日。',
    'wyckoff-effort':'量價比較全部改用台積電的真實成交股數：兩段量相近而進展不同、同收 2,000 而棒幅不同、相對量與同進度比較。',
    'school4-comparison':'共用的一根棒換成台積電 12/16，跌破 1,970 後收 2,020；棒幅與真實波幅改用 12/17。',
    'pp2-signal-gap':'補上 Brad Wolff 2025-04-03 日報對開盤大跳空的說明。',
    'bp2-breakout-followthrough':'更正 12/22 成交股數：約 2,371 萬股，是前一天的 82.2%。先前用的是當天下午尚未更新完的檔案。',
    'ict-structure':'改寫 BOS 的說明，避免中文介面把同一個詞顯示兩次。',
    'licensed-trends':'改寫一句重點，避免中文介面把同一個詞顯示兩次。',
    'licensed-continuation-reversal':'改寫一句校對說明，避免中文介面把同一個詞顯示兩次。',
  },
  description:'第六組八篇的例子換成台積電（2330）真實日線：看圖筆記四篇、交易日誌、交易計畫、努力與結果、四種讀圖方式。另更正 12/22 的成交量，並實讀三篇 Brad Wolff 日報。',
  updateNotes:[
    '更正：12/22 的成交股數改為 23,705,444。先前的 23,081,444 取自當天下午的檔案，隔天清晨更新後股數較多；開高低收沒有變。',
    '委託簿張數、盤中先後、成交回報與帳戶仍是假設。',
    '三篇日報都沒有附樣本，文中的機率說法不當作台積電的機率。',
  ],
});
