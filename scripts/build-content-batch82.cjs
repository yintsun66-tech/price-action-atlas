require('./build-content-batch81.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [relativeVolume, marketAnalysis, testLesson] = require('./zh-core-source-reviews-55.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function addPractice(article, section, quiz, reviews) {
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== quiz.question), quiz];
  for (const review of reviews) {
    if (!article.sources.some(item => item.url === review.url)) {
      article.sources.push({
        title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
        url: review.url, language: review === testLesson ? '簡體中文／英文' : '英文',
        published: review.published, checked: review.checked,
        access: review.evidence.accessMethod, scope: review.readScope,
        license: '繁中摘要，附原文連結。',
      });
    }
  }
  article.revision = date;
  write('reading/articles/' + article.id + '.json', article);
}

const effort = read('reading/articles/wyckoff-effort.json');
addPractice(effort, {
  heading: '進階｜兩段都是 6,000，哪一段相對活躍？',
  paragraphs: [
    '沿用原圖的甲 100→106、乙 100→101，以及兩段各六根十分鐘棒、成交量同為 6,000。假設同一商品的甲段是開盤後前一小時，乙段是開盤後第三小時。各取先前五個完整交易日的同時段，給定甲段平均量 8,000、乙段平均量 4,000。這些參考量都是本站自編。',
    '用成交量除以該時段的歷史平均量。甲是 6,000 ÷ 8,000＝0.75 倍，乙是 6,000 ÷ 4,000＝1.50 倍。甲段的收盤淨進展較大，乙段的活動相對它平常的時段較高，兩個欄位可以同時成立。',
    '反例｜甲、乙若都用 8,000 當基準，就會得到相同的 0.75，失去原本要比較的時段差異。如果乙段最後一根尚未收線，當下量就不是六根完整棒的量，先記為未完成。TradingView 的指標說明提供按期初偏移比量的思路；本站本題只用完整的指定窗口，缺棒另記。',
  ],
}, {
  question: '兩段都成交 6,000，甲、乙各自的同時段歷史平均量為 8,000 與 4,000。應怎麼寫？',
  choices: ['甲 0.75 倍、乙 1.50 倍，仍可另外記甲、乙的價格位移', '兩段的同時段相對量都是 1 倍', '乙成交 6,000，因此主動買比主動賣多 1.5 倍'],
  answerIndex: 0,
  explanation: '同時段相對量分別為 6,000 ÷ 8,000 與 6,000 ÷ 4,000。這是量和自己歷史時段的比較。首末收盤差仍是甲 ＋6、乙 ＋1，方向分類另需資料。',
}, [relativeVolume]);

const spring = read('reading/articles/wyckoff-spring.json');
spring.sections[0] = {
  heading: '一、威科夫教學定義：事件要有既定邊界',
  paragraphs: [
    '現代威科夫公開教材將彈簧（Spring）描述為跌破區間下緣後返回，派發後的上衝回落（Upthrust After Distribution，UTAD）則發生在派發末段，價格突破上緣後返回。兩者都可以缺席。強勢訊號（Sign of Strength，SOS）是向上推進的線索；最後支撐點（Last Point of Support，LPS）是後來的回落位置，可能出現多次。',
    '先指出當時可知的區間邊界，再記錄返回或延續。單根影線可以提供價格線索，交易者的意圖仍無法從圖形得知。',
  ],
};
addPractice(spring, {
  heading: '進階｜同樣是縮量回測，有沒有守住區間？',
  paragraphs: [
    '保留原圖區間 100–110，以及彈簧事件棒最低 98、收盤 102。另假設事件棒成交量為 1,200，從 102 反彈後才觀察回測。下列是互斥的自編分支，接在原圖的返回時點之後。',
    '回測甲最低 99.5、收 102.5，量 600。它的低點高於事件低點 98，收盤也在 100 上方。先記成保留的候選，等待離開與跟進。回測乙同樣量 600，卻最低 97.5、收 99。本站這題事前規定：第一根回測收在 100 下方就取消。量減為一半，也仍須取消乙。',
    '補看另一個分母：若回測甲所在時段平常每根棒平均只有 400，它是事件棒量的 0.5 倍，卻是平常時段的 1.5 倍。寫清楚與哪一段比較。StockCharts 的歷史放量案例描述的是較早的下破後收回，Yekoi 的回測說明則看返回關鍵區的行為與之後是否離開。兩者的觀察時點不同。',
  ],
}, {
  question: 'Spring 最低 98、收 102、量 1,200。第一次回測量 600，但低至 97.5、收在 99。事前規定回測收在 100 以下就取消，怎麼記？',
  choices: ['該回測量縮，原候選已確認', '確實比事件棒縮量，且依規則取消候選', '把區間下緣改為 97.5，保留候選'],
  answerIndex: 1,
  explanation: '600 是 1,200 的一半，所以記為比事件棒縮量。收 99 低於事前下緣 100，已達取消條件。兩筆觀察都保留，後續漲跌仍另記。',
}, [marketAnalysis, testLesson]);

const figures = read('reading/figures.json');
const closeRangeFigure = figures.figures.find(figure => figure.id === 'wyckoff-close-vs-range');
closeRangeFigure.afterSection = effort.sections.findIndex(section => section.heading === '進階｜同樣收在 101，高低幅度能差多少？');
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch82-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '威科夫兩篇補同時段相對量與縮量回測反例，釐清現代教材出處。',
  articles: [], referencedArticles: ['wyckoff-effort', 'wyckoff-spring'],
  sources: [relativeVolume, marketAnalysis, testLesson].map(review => review.url),
  notes: ['兩篇延用原圖。新增一筆正文摘要、兩筆選段摘要，實讀與略過見 docs/content-batch82.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
