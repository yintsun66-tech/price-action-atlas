require('./build-content-batch87.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [fraser, tradingView] = require('./zh-core-source-reviews-61.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const taifex = {
  title: '期交所｜盤後流動性參考資訊的資料時間',
  url: 'https://www.taifex.com.tw/file/taifex/event/cht/dailyLi/index.html',
  author: '臺灣期貨交易所', language: '繁體中文', checked: date,
  access: '公開說明頁',
  scope: '實讀各商品資訊揭示及多維度流動性參考段落。頁面列有機制起始日，未標個別段落發布或修訂日。',
  license: '繁中摘要與原文連結。',
};
function reviewSource(review) {
  return {
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
    url: review.url, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope, license: '指定範圍繁中摘要，附英文原文。',
  };
}
function saveLesson(article, section, quiz, sources, figure) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write('reading/articles/' + article.id + '.json', article);
  return {
    ...figure, article: article.id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const template = read('reading/articles/wyckoff-template-uncertainty.json');
const templateFigure = saveLesson(template, {
  heading: '進階｜先回到 104，再突破 110。有沒有出現彈簧？',
  paragraphs: [
    '保留原圖 100–110 的觀察區與前五點 100、110、102、109、103。另設第三條路徑丙。第六到第八點依序為 109、104、112，與原圖甲、乙互斥。第七點的 104 回落後仍高於前一個回落點 103，且仍在區間內。停在第七點，可以記下這一點的位置，較高低點是否形成還要看後續。',
    '等第八點到 112，才可在這條折線追加「104 為所觀察點的局部低點，隨後越過 110」。各觀察點都未低於 100，所以按本題資料沒有觀察到下破回收。這是可能的區間內測試分支；圖無完整 K 棒和成交量，盤中未取樣價位與價量確認仍未知。',
    'Bruce Fraser 以較高低點示範不含彈簧（Spring）的累積圖式，並稱圖中位置為最後支撐點（Last Point of Support，LPS）。Wyckoff Analytics 的事件定義也指出測試可以留在區間內，該頁的 LPS 條目則描述強勢訊號後的回落低點。請先寫價格、邊界及時點，再寫採用哪份教材的術語。',
  ],
}, {
  question: '事前範圍 100–110。共同五點後，丙依序出現 109、104、112。哪一條紀錄保留了當時可見的證據？',
  choices: ['第七點先記回落到 104，等 112 後再記局部低點和越過上緣', '第七點已確定 104 為當日最低與已確認的累積', '第八點上破，因此回填第七點為跌破後收回的彈簧'],
  answerIndex: 0,
  explanation: '到 104 時只知道回落點高於 103。隨後 112 高於 110，才可更新這組離散點的局部低點與越界紀錄。所給價位沒跌破 100，且題目缺少完整 K 棒與成交量。',
}, [reviewSource(fraser)], {
  id: 'wyckoff-higher-low-without-spring', title: '區間內回落後再向上越界',
  src: 'images/study/wyckoff-higher-low-without-spring.svg', width: 360, height: 317,
  caption: '本站另設路徑丙。前綴最後一點是 103。圖已揭露第八點，作答時先遮住右側 112。',
  alt: '上緣 110，下緣 100。第五點 103、第六點 109、第七點 104、第八點 112；第八點才越過上緣。',
});

const same = read('reading/articles/school-same-chart.json');
same.sections[2].paragraphs[0] = same.sections[2].paragraphs[0]
  .replace('候選 spring', '彈簧（Spring）候選');
const sameFigure = saveLesson(same, {
  heading: '進階｜畫面多了「量」，哪一欄有資格填成交量？',
  paragraphs: [
    '沿用 100–106 的事前觀察區與 99 返回 104。另設教學時鐘：08:55 看到第八點 104，同行欄顯示相同長度的兩個觀察窗有 120、180 次價格更新，並未給實際成交量。本例的增幅是 50%，分母是前窗的 120 次，這筆資料可記成更新較頻繁。',
    '再設盤後 14:05 才收到早上窗口的聚合成交量 600 口，以及當日盤後未沖銷部位 5,000 口。600 可補到該窗口的成交量紀錄，必須同列收到時間，不能拿來重做 08:55 的「當時可見」。因為前窗的成交量仍未知，不能由這筆就說成交量增長多少。5,000 是另一統計時點的未平倉數量；本例的兩個時間和數字均為假設。',
    'TradingView 將價格更新次數（tick volume）與資料商送來的實際成交量分開說明。期交所的流動性資訊專區則盤後提供未沖銷部位、近五日平均交易量等欄。就四流派比較而言，既有價格仍可保留；威科夫用得到同口徑成交量時再重評價量，ICT 缺完整高低價時仍不能填 FVG，訂單流也還缺成交方向。總成交量 600 不會產生主動成交量差。',
  ],
}, {
  question: '08:55 看到 104 及價格更新從 120 到 180。當時窗口的 600 口成交量在 14:05 才收到。08:55 的紀錄能寫什麼？',
  choices: ['可寫成交量增加 50%，因為更新數與成交口數可以互換', '可寫價格更新次數增加 50%；成交口數在當時仍未知', '將 14:05 的成交量與未沖銷量回填，就有完整訂單流'],
  answerIndex: 1,
  explanation: '（180 − 120）÷ 120＝50%，項目是價格更新次數。600 口的到達時間是 14:05，應另加一筆後補資料。盤後未沖銷部位另列，兩種口數都沒有逐筆的主動方向資訊。',
}, [reviewSource(tradingView), taifex], {
  id: 'same-chart-volume-available-at', title: '同一段早盤，何時收到哪種資料？',
  src: 'images/study/same-chart-volume-available-at.svg', width: 360, height: 351,
  caption: '本站另設欄位及到達時間。08:55 只有 104 與更新次數，盤後的成交量和未沖銷部位仍分列。',
  alt: '08:55 看到 104，價格更新由 120 次增至 180 次。14:05 追加早上成交量 600 口，以及盤後未沖銷部位 5,000 口。',
});

const figures = read('reading/figures.json');
const additions = [templateFigure, sameFigure];
figures.checked = date;
figures.figures = [...figures.figures.filter(item => !additions.some(next => item.id === next.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
for (const entry of manifest.articles) {
  if (additions.some(figure => figure.article === entry.id)) {
    entry.hasCases = true;
    entry.figureCount = figures.figures.filter(item => item.article === entry.id).length;
  }
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch88-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補威科夫區間內測試、同圖資料欄位與實際到達時間。',
  articles: [], referencedArticles: [template.id, same.id],
  sources: [fraser.url, tradingView.url, taifex.url],
  notes: ['兩幅合成圖與自測。新讀一筆正文、一筆選段及一份繁中期交所資料，詳見 docs/content-batch88.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
