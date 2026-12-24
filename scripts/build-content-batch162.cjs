// The table of common claims. The rows live in claims.json and are built by build-claims.cjs; this only records the change.
require('./build-content-batch161.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');

applyRealPriceBatch({
  batch:162, date:'2026-12-24', stamp:'20261224', figures:{}, sources:[], notes:{},
  description:'把散在 25 篇文章裡的查證整理成一張表：35 個常見說法，每個都直接連到查證的章節。',
  updateNotes:[
    '表格只整理本站已有的查證，沒有新增來源；每一列的數字都由建置程式核對，必須出現在對應的章節裡。',
    '文章連結現在可以直達章節；從查證表打開的文章，關閉後會回到查證表。',
    '沒有列入：只有算法示範、沒有資料可以比較的章節。',
  ],
});
