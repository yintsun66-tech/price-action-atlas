// Descriptions that lagged behind their figures, three guide figures with the numbers of their tables,
// and quizzes for the three lessons that had none.
require('./build-content-batch134.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
applyRealPriceBatch({
  batch:135, date:'2026-12-23', stamp:'20261223',
  figures:require('./tsmc-figures-batch135.cjs').figures,
  notes:{
    'louie-chart-notes':'開頭的整理圖改成和表格同一天、同一組價格：上緣 2,165、12/21 收 2,195。',
    'louie-wait-cancel':'開頭的整理圖改成候選 A、B 的時間與價格，和表格一致。',
    'practice-plan-not-stop-only':'開頭的整理圖改成甲、乙兩個計畫的真實日線與可接受價格。',
    'brooks-psychology-audit':'新增兩題附理由的測驗：漏設保護算不算符合計畫、四筆能不能比較做法。',
    'licensed-price-forecasting':'新增兩題附理由的測驗：預測值與誤差、和簡單規則比較。譯文沒有改動。',
    'practice-context-hypothesis':'新增兩題附理由的測驗：收盤當下知道什麼、兩個例子能不能下結論。',
    'school-same-chart':'首頁的四流派對照改用同一段台積電行情的數字；修正一處多餘空格。',
  },
  description:'更正社群選讀卡與首頁的圖片說明：圖已換成台積電真實股價，說明文字先前還停在舊的虛構數字。三篇補上測驗，三張導讀圖改成和表格相同的數字。',
  updateNotes:[
    '更正：引用台積電圖的選讀卡，圖片說明改由圖的紀錄帶入，不再寫「合成」或 25000 至 25120 等舊數字。',
    '更正：首頁先前寫「所有圖均為合成教學」，已改成股價圖用台積電真實日線、假設另外標明。',
    '「本輪」「本批」這類看不出日期的說法改成確切日期或「查核時」。',
    '本批沒有新增英文來源。',
  ],
});
