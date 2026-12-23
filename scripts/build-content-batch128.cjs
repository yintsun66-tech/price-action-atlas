// Real TSMC (2330) prices, third group: gaps, time exits, intrabar order, exits, stop fills and labelling.
// The wording was edited directly in dist/reading/articles/*.json and scripts/reading-guides-batch128.json;
// prices come from dist/reading/tsmc-2330-daily.json.
require('./build-content-batch127.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
applyRealPriceBatch({
  batch:128, date:'2026-12-23', stamp:'20261223',
  figures:require('./tsmc-figures-batch128.cjs').figures,
  notes:{
    'pp2-signal-gap':'訊號棒換成台積電 11/27，下一個可用價換成 11/30 開盤 2,225；三個跳空案例用真實開盤價與台股費率重算。平均 K 算例改用 12/16 的日線。',
    'pp2-time-exit':'持有上限與觀察點改用台積電日線：12/01 進場，12/04 第四根到期，12/07 開盤退出。',
    'pp2-intrabar-path':'開高低收換成台積電 11/25 的真實日線；先後順序與時間沒有公開資料，標明是假設。',
    'practice-replay-evidence':'與棒內路徑一篇共用 11/25 的價位；四種證據的價格改在 12/22 的高低範圍內。',
    'pp2-target-trailing':'兩套出場規則改用台積電日線逐日計算，補上早兩天進場、結果相反的對照。',
    'pa3-stop-execution':'停損觸發改用 12/11 的真實跳空：市價退出約 2.31R，限價等待曾到約 3.08R。限價回測與監看口徑也改用真實日線。',
    'pa3-anti-playbook':'跳空取消的案例換成 11/30：距停損 95 元，超過 80 元上限，取消後先漲後跌。',
    'pa3-label-consistency':'盲標練習換成 12/02 至 12/11 的真實日線。',
  },
  description:'第三組八篇的例子換成台積電（2330）真實日線：跳空進場、時間退出、棒內路徑、影片回放證據、固定目標與追蹤停損、停損觸發、拒絕清單與標記一致。',
  updateNotes:[
    '股價來自證交所「上市個股日成交資訊」，依政府資料開放授權條款第 1 版使用；資料檔為 reading/tsmc-2330-daily.json。',
    '進場、停損、限價、張數、棒內先後與成交回報是題目假設，公開日線沒有這些資料。',
    '限價等待的例子假設每天重送同一張委託，因為台股一般委託當天有效。',
  ],
});
