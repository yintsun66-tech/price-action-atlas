require('./build-content-batch94.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [may, dec, quant] = require('./zh-core-source-reviews-68.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function updateLesson(id, {heading, paragraphs, quiz, reviews, figure}) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== heading), {heading, paragraphs}];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const review of reviews) {
    if (article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
      author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
      access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
      license: '本站繁中選段摘要，附英文原文。',
    });
  }
  article.revision = date;
  write(file, article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: figure.synthetic ?? true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const additions = [
  updateLesson('pa3-bayes-evidence', {
    heading: '進階｜同一篇日報出現 20%，數字修飾哪個事件？',
    paragraphs: [
      'Brad Wolff 在 2023-12-19 的 E-mini 日報，日線段提出未來一兩天可能回測前一週五的內包棒高點 4,779.25，沒有為該回測報出機率。五分鐘段落另以 20% 說明他對自開盤起形成趨勢的估計。原文未附這個百分比的統計分母，也沒給出「從開盤起的趨勢」必須維持多久的可重現規則。',
      '反例｜把 20% 填給日線回測，會改變事件與觀察時間。同一篇日報還提到日線離均線多根後回測均線的可能性增加；Jayjay Feng 在當天留言指出用字方向，Brad 回覆已修正。要保存的是現行原文方向、原發布日及作者更正紀錄。',
      '再比較 Brad 2023-05-22 的報告：他基於先前兩根突破棒偏向第二段上漲，同時寫出會令盤整預期提高的條件。這則用了 odds favor，意思是當時較偏向該情境，原段未標百分比。盤中更新的區間判讀要另記時間，不回填為盤前判斷。',
    ],
    quiz: {
      question: '同一篇 2023-12-19 日報提到 4,779.25 與 20%。應如何記錄兩者？',
      choices: ['回測 4,779.25 的機率為 20%', '4,779.25 是日線回測價位；20% 對應自開盤起形成趨勢的估計', '回測 4,779.25 後的交易成本為 20%'],
      answerIndex: 1,
      explanation: '日線回測有價位和一兩天的時間，但未標百分比。20% 屬五分鐘開盤情境，對象是自開盤起形成趨勢，原文未交代統計分母。',
    },
    reviews: [may, dec],
    figure: {
      id: 'probability-brad-two-events', title: '同一篇日報，先分開兩個事件',
      src: 'images/study/probability-brad-two-events.svg', width: 360, height: 300, synthetic: false,
      caption: '本站整理 Brad Wolff 2023-12-19 公開日報文字。圖上是原作者兩種情境的內容摘記，未重畫原行情圖。',
      alt: '日線預期一兩天回測 4,779.25，未標百分比。五分鐘的 20% 是開盤起形成趨勢的作者估計。',
    },
  }),
  updateLesson('pa3-winrate-uncertainty', {
    heading: '進階｜觀察 5、10、20 棒，分母也換了嗎？',
    paragraphs: [
      '先固定同一組 10 個合成突破事件，每個都觀察完整 20 根。約定突破後第一次收回原區間為事件達成。假設前 5 根內有 4 個達成，第 6–10 根再有 2 個，第 11–20 根再有 2 個。累計分別是 4／10、6／10、8／10。每個事件只計一次。',
      '反例｜如果期限一拉長，入選條件也變了，兩個比例相減只會得到兩個集合的百分點差。要回答「原本那批有幾件在第 6–10 根才失敗」，先確認是同一批事件、每筆觀察完整，且失敗條件一致。',
      'Quant Data 的公開案例使用 2010–2026 年 ES 日間五分鐘資料。作者的事實核對表按 5、10、20 棒各報 52.0%、62.4%、69.7%，並明說各觀察窗的突破事件數不同；方法頁另一張盤別表另以每日第一筆事件計算。本站核對了公開口徑和數字，未取得逐事件資料或獨立重跑。這些是該團隊的歷史量測，不能取代本站合成圖，也無法直接推知交易勝率。',
    ],
    quiz: {
      question: '固定 10 個完整事件，5 根內失敗 4 個，10 根內累計 6 個。第 6–10 根首次失敗幾個？若兩個分母取自不同事件集合呢？',
      choices: ['2 個；若事件集合不同，無法用兩個比例直接推回個數', '6 個；即使事件集合不同也可相減', '10 個，因為觀察期限是 10 根'],
      answerIndex: 0,
      explanation: '同一批完整樣本可以用 6 − 4＝2，且同一事件只計一次。若入選事件已換過，就先核對各窗的原始事件、失敗定義與分母。',
    },
    reviews: [quant],
    figure: {
      id: 'failure-window-same-cohort', title: '同一批 10 個事件，延長期限才可累加',
      src: 'images/study/failure-window-same-cohort.svg', width: 360, height: 290,
      caption: '本站合成例。累計 4、6、8 個，三次分母均為 10。文章的外部報告另有自己的事件分母。',
      alt: '相同十個事件均可看滿二十根。五根內首次失敗累計四個，十根六個，二十根八個。',
    },
  }),
];

const figures = read('reading/figures.json');
const ids = new Set(additions.map(figure => figure.id));
figures.checked = date;
figures.figures = [...figures.figures.filter(figure => !ids.has(figure.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const articleIds = new Set(additions.map(figure => figure.article));
for (const article of manifest.articles.filter(item => articleIds.has(item.id))) {
  article.figureCount = figures.figures.filter(figure => figure.article === article.id).length;
  article.hasCases = true;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch95-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補機率語境、觀察期限及兩種來源篩選。',
  articles: [], referencedArticles: [...articleIds],
  sources: [may, dec, quant].map(review => review.url),
  notes: ['兩篇待整理日報轉選段摘要，新增第三方研究說明的閱讀入口。查核範圍與略過見 docs/content-batch95.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
