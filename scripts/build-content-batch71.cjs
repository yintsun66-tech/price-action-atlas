require('./build-content-batch70.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-44.json');

const dist = path.join(__dirname, '../dist');
const date = '2026-12-11';
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  id: 'content-batch71-20261211',
  collected: date,
  updated: date,
  timezone: 'Asia/Taipei',
  description: '重算收線後追蹤停損、釐清威科夫量價用語及主觀判斷的共同基準。',
  articles: [],
  referencedArticles: ['pp2-target-trailing', 'wyckoff-effort', 'practice-discretion-audit', 'pa3-anti-playbook'],
  sources: reviews.map(review => review.url),
  notes: ['原文日期、選讀範圍與略過原因見 docs/content-batch71.md。'],
};
updates.batches = [entry, ...updates.batches.filter(batch => batch.id !== entry.id)];
fs.writeFileSync(updatesFile, JSON.stringify(updates, null, 2) + '\n');

function updateArticle(id, edit) {
  const file = path.join(dist, 'reading/articles', id + '.json');
  const article = JSON.parse(fs.readFileSync(file, 'utf8'));
  edit(article);
  article.revision = date;
  fs.writeFileSync(file, JSON.stringify(article, null, 2) + '\n');
}

updateArticle('pp2-target-trailing', article => {
  article.sections[1].paragraphs = [
    'B 版以 96 作為初始停損。第二根收線時，最近兩棒低點是 99 與 102，候選停損為 99 − 0.2＝98.8。假設它在第三根的價格變動前已生效，第三根低點 98.9 高於 98.8，這一棒沒有觸價。',
    '第三根收線後，用最近兩棒低點 102 與 98.9 重算，候選值降到 98.7。依本站只上移的規則，停損仍為 98.8。盤中檢查的是當時已生效的停損。收線後計算的候選值要另記，不回填先前的退出。',
    '若用 TradingView 重做，先確認選的是收線更新的自訂規則或內建追蹤停損。內建版本的歷史結果用模擬價格路徑，更新時點可能與本站例子不同。',
  ];
  const pine = reviews.find(review => review.resourceId === 'source-b71-pine-trailing-faq');
  article.sources = article.sources.filter(source => source.url !== pine.url);
  article.sources.push({
    title: pine.sourceTitleZh, originalTitle: pine.sourceTitle, author: pine.authorConfirmed,
    language: '英文', url: pine.url, checked: pine.checked,
    access: '公開原文', scope: pine.readScope, license: '摘要與原文連結。',
  });
});

updateArticle('wyckoff-effort', article => {
  article.sections[0].heading = '一、威科夫公開教材：比較投入與價格進展';
  article.sections[0].paragraphs = [
    'Fraser 的公開導讀以成交量代表努力（effort），以價格進展代表結果（result）。價格進展可以觀察收盤位移或價格棒幅度（spread，這裡指高低價差）。開始比較前，要先說清楚自己採用哪一項。',
    '量增但跌勢放慢，或者經過盤整後量縮但價格明顯上升，都要回頭看先前的走勢。圖中的甲、乙只提供收盤與成交總量，能比較 6 點和 1 點的淨進展。要比較棒幅，還需要各棒的最高價和最低價。',
  ];
});

updateArticle('practice-discretion-audit', article => {
  const heading = '進階｜用同一批候選檢查人工略過規則';
  article.sections = article.sections.filter(section => section.heading !== heading);
  article.sections.push({
    heading,
    paragraphs: [
      '沿用原圖的十筆候選。三筆接受、七筆略過；其中一筆略過候選缺報價，所以只有九筆能做配對比較。用同一套模擬規則算出每筆「全部接受」的結果，再和「允許人工略過」比較。略過且未持倉的版本以零計入該候選，缺報價那筆保留缺值。',
      '反例｜只比較三筆接受的平均與六筆可計算略過的平均，回答的是兩組表現有何不同。要知道略過對研究結果的影響，須在共同候選逐筆相減，包含避開的虧損及錯過的獲利。若持倉可能影響後續訊號，還需跑一次完整的持倉序列。',
    ],
  });
  const question = '略過七筆，其中一筆缺報價。共同候選紀錄和能配對計算的樣本各有幾筆？';
  article.caseQuiz = [...(article.caseQuiz || []).filter(quiz => quiz.question !== question), {
    question, choices: ['都是九筆', '共同候選十筆，可配對九筆', '共同候選十筆，可配對十筆，缺報價填零'],
    answerIndex: 1,
    explanation: '十筆都應保留。三筆接受加上六筆報價可核對的略過，合計九筆可配對。沒有下單的零部位，和缺行情而無法估算，是兩個欄位。',
  }];
});
