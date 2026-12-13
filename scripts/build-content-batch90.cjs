require('./build-content-batch89.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [sierra, discussion, pine] = require('./zh-core-source-reviews-63.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function fromReview(review) {
  return {
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
    author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope, license: '繁中指定範圍摘要，附英文原文。',
  };
}
const tradingviewZh = {
  title: 'TradingView｜內建指標等待較高週期結束',
  url: 'https://tw.tradingview.com/support/solutions/43000591555/',
  author: 'TradingView', language: '繁體中文', checked: date,
  access: '公開支援說明',
  scope: '實讀「等待時間週期關閉」及支援條件，未觀看內嵌影片。頁未標該段發布或修訂日。',
  license: '本站摘要，附官方繁中原文。',
};
function saveLesson(id, section, quiz, sources, figure) {
  const article = read('reading/articles/' + id + '.json');
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write('reading/articles/' + id + '.json', article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const clockFigure = saveLesson('pp2-closed-higher-frame', {
  heading: '進階｜09:30 已過，圖表還沒有下一根怎麼辦？',
  paragraphs: [
    '沿用 09:00–09:30 的三十分鐘棒。本題的資料在 09:30:02 到齊，09:30:03 算完。另假設 09:30–10:00 的第一筆資料在 09:30:06 才讓圖表新增下一根，檢查程式也於此時再執行。這些時間均為本站假設。',
    '甲規則同時要求固定時間區間已結束、資料完整且運算完成，所以在 09:30:03 可以更新。乙規則還要求舊棒離開圖表最後一格，因此需等到 09:30:06。09:30:04 若只有甲的前提成立，就只能按甲更新；回放時應保留版本，不可把兩種紀錄都補成 09:30:00。',
    'Sierra Chart 說明「最後一棒」的索引判定與固定時間棒的時間判定有不同語意，公開討論也提醒要使用參考圖自己的索引。TradingView 的繁中多週期說明則描述支援該功能的內建指標如何等高週期結束。比較平台時先查條件與收到時間，圖上新增下一棒也無法代替資料品質核對。',
  ],
}, {
  question: '固定區間於 09:30:00 結束，背景在 09:30:03 算完，直到 09:30:06 才新增下一棒。09:30:04 時哪套規則可用？',
  choices: ['甲可更新；乙若還要求新增下一棒就要再等', '兩套都可使用，因為已經是 09:30 之後', '兩套都須回填到 09:30:00'],
  answerIndex: 0,
  explanation: '09:30:04 已晚於算完的 09:30:03，符合甲；它仍早於新增下一棒的 09:30:06，乙尚未符合。這兩者是本站自編、各自先定義的取得方式。',
}, [fromReview(sierra), fromReview(discussion), tradingviewZh], {
  id: 'higher-frame-clock-vs-next-bar', title: '計算完成與新增下一棒是兩個時刻',
  src: 'images/study/higher-frame-clock-vs-next-bar.svg', width: 360, height: 327,
  caption: '本站合成例。09:30:03 可按甲更新；若採乙，須等到 09:30:06 新增下一棒。',
  alt: '09:30:00 區間結束，09:30:02 資料到齊，09:30:03 運算完成，09:30:06 檢查到新一棒。',
});

const fvgFigure = saveLesson('ict-fvg', {
  heading: '進階｜回移第三棒時，第一棒也要一起對齊',
  paragraphs: [
    '沿用十五分鐘第三棒 10:00–10:15 與第一棒最高 101。另設收線版本：第三棒最終低點 102.5，第二棒 09:45–10:00 的最高為 103；與前文低至 100.8 的反例互斥。正確的三棒視窗是 09:30–09:45、09:45–10:00、10:00–10:15。',
    '在 10:15–10:30 的新區間內回看，第三棒是往前一根，第一棒是往前三根。所以應比較第 3 棒低 102.5 與第 1 棒高 101，寬度為 1.5。若只把第三棒往前移一根，第一棒仍按新區間往前兩根取值，讀到的會是第二棒高 103，造成錯誤排除。',
    'TradingView 的 Pine Script v6 文件以請求更高週期的例子說明，應把表達式回移以讀上一根確認值；僅將對齊設定改成向前時，可能把歷史最終值提早拿來用。本站只手算範例的棒序，未執行腳本、快訊或訂單，也未假定外部行情在 10:15:00 已全部收齊。',
  ],
}, {
  question: '目前已進入 10:15–10:30。剛結束的第三棒最低 102.5，第一棒最高 101，第二棒最高 103。要用哪一組判斷原先的多頭三棒缺口？',
  choices: ['用 102.5 與 103，因為應取離新區間較近的最高', '用 102.5 與 101；回看一根、三根各配對到原第三及第一棒', '用 103 與 101 相減，不必看第三棒'],
  answerIndex: 1,
  explanation: '相對目前的 10:15–10:30，第三棒往回一根，第一棒往回三根。102.5 高於 101，本站幾何區間寬 1.5。103 屬於原第二棒，並非待比較的第一棒最高。',
}, [fromReview(pine)], {
  id: 'fvg-align-both-confirmed-bars', title: '用同一個參考時點回看兩個端點',
  src: 'images/study/fvg-align-both-confirmed-bars.svg', width: 360, height: 319,
  caption: '本站合成例。兩個端點相對新區間分別往前一根和三根；第二棒高 103 不代入。',
  alt: '在 10:15–10:30 回看。第三棒 10:00–10:15 的低點 102.5，第一棒 09:30–09:45 的高點 101，兩者相差 1.5。',
});

const figures = read('reading/figures.json');
const additions = [clockFigure, fvgFigure];
figures.checked = date;
figures.figures = [...figures.figures.filter(item => !additions.some(next => next.id === item.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
for (const item of manifest.articles) {
  if (additions.some(figure => figure.article === item.id)) {
    item.hasCases = true;
    item.figureCount = figures.figures.filter(figure => figure.article === item.id).length;
  }
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch90-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補高週期最後一棒與 FVG 兩端取值的時間對照。',
  articles: [], referencedArticles: additions.map(figure => figure.article),
  sources: [sierra.url, discussion.url, pine.url, tradingviewZh.url],
  notes: ['新增兩張本站自編圖、三筆英文選段與一項繁中官方說明。實讀與略過見 docs/content-batch90.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
