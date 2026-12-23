// Real TSMC (2330) prices, fourth group: three-bar gaps, fill rates, swing points and weekly against daily bars.
// The wording was edited directly in dist/reading/articles/*.json and scripts/reading-guides-batch129.json;
// prices come from dist/reading/tsmc-2330-daily.json.
require('./build-content-batch128.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
applyRealPriceBatch({
  batch:129, date:'2026-12-23', stamp:'20261223',
  figures:require('./tsmc-figures-batch129.cjs').figures,
  titles:{'pp2-closed-higher-frame':['較高週期看背景，十分鐘看觸發：先對齊兩個週期的時間', '較高週期看背景，較低週期看觸發：先對齊兩個週期的時間']},
  notes:{
    'ict-fvg':'三棒例子換成台積電 11/26 至 11/30 的真實日線；未收線的候選改用 12/10 開盤與週線，回踩棒改用 12/07 的開高低收。',
    'ict-event-rates':'虛構的十個候選換成台積電 28 根日線裡的全部三棒缺口：15 個看滿三根，10 個觸及、8 個到中線、6 個完整回補；另兩個示範觀察未完成。',
    'ict-structure':'結構改變的例子換成 12/11 至 12/17；擺動高點用 11/30 至 12/04 與 12/16 至 12/22 兩段真實高點；等價例改用兩天最低都是 1,970。',
    'pp2-closed-higher-frame':'三十分鐘與十分鐘換成台積電週線與日線；資料延遲改用證交所開放資料檔的更新時間。標題同步改為較低週期。',
    'brooks-context-first':'三欄筆記改用 12/18 與 12/21 的真實日線，上緣是 12/10 最高價 2,160；兩個週期的例子改為日線與週線。',
  },
  description:'第四組五篇的例子換成台積電（2330）真實日線：FVG 三棒失衡、回補率的分母、市場結構、較高週期與較低週期，以及主線第一篇的背景筆記。',
  updateNotes:[
    '股價來自證交所「上市個股日成交資訊」，依政府資料開放授權條款第 1 版使用；資料檔為 reading/tsmc-2330-daily.json。',
    '回補率由 28 根日線算出，觀察窗互相重疊，不是獨立樣本，也不是交易勝率。',
    '逐筆順序與盤中時間沒有公開資料，仍是假設。',
  ],
});
