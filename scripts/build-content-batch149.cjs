// Eight dense lessons in shorter sentences, checked section by section against the text they replace.
require('./build-content-batch148.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');

applyRealPriceBatch({
  batch:149, date:'2026-12-24', stamp:'20261224', figures:{}, sources:[],
  notes:{
    'community-three-bar-notes':'正文改寫成較短的句子，並補上全幅與實體怎麼算；數字與條件不變。',
    'school4-comparison':'五節改寫成較短的句子，補上 Bid／Ask 成交分類的意思。',
    'pa3-anti-playbook':'正文改寫成較短的句子，拒絕條件與例外不變。',
    'community-failed-followthrough':'正文改寫成較短的句子，門檻、期限與缺資料的處理不變。',
    'practice-plan-not-stop-only':'六節改寫成較短的句子，條件與限制不變。',
    'practice-replay-evidence':'七節改寫成較短的句子，四種畫面的差別不變。',
    'brooks-order-intent':'六節改寫成較短的句子，停損與進場的分別不變。',
    'louie-context-pairs':'五節改寫成較短的句子，比較的規則不變。',
    'pp2-signal-gap':'補充：等拉回再買的例子，和〈交易計畫〉裡的例子用的是同一段行情，不能算成兩份證據。',
  },
  description:'改寫八篇較難讀的文章，和改寫前逐節對照；補充說明兩個相近的例子不是兩份獨立的證據。',
  updateNotes:[
    '挑選方式：依句子長度與生硬用語排序，處理排在前面、不是授權翻譯的八篇。',
    '更正：v1.112.0 新增的「等拉回再買」，和既有的「等回檔才買」用的是同一段台積電行情，原本沒有說明，這次補上。',
    '沒有新增來源。TradingView 沒有取得開啟的許可，Reddit、PTT 與 Dcard 無法讀取。',
  ],
});
