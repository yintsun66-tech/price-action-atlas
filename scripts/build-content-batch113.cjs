require('./build-content-batch112.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-86.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-15';
const chineseSource = {
  title:'簡文吟、伊慶春｜共識與歧見：夫妻配對研究的重要性',
  url:'https://www.ios.sinica.edu.tw/upload/completetext/20241018072821.pdf#page=14',
  author:'簡文吟、伊慶春', language:'繁體中文', published:'2004-06', checked:date,
  scope:'實讀〈分析方法〉頁 101–102 及註 3 的配對表、觀察值與期望值。', access:'中研院社會所公開期刊 PDF',
  license:'引用方法摘要及原文連結。研究對象為夫妻意見；本站圖例獨立自編。',
};
const lessons = [
  {
    id:'pa3-label-consistency',
    heading:'進階｜同樣 80%，怎麼會算出兩個 κ？',
    paragraphs:[
      '沿用前一節的兩組標記，每組二十張。機會校正的一致性係數（Cohen’s κ）先用兩位標記者各自的「有」與「無」比例，算出假設彼此獨立時的參考一致率。把「兩人都標有」的比例乘積，和「兩人都標無」的比例乘積相加。這是假設下的基準，不需要猜哪些個案是碰巧一致。',
      '第一組甲、乙各標有 10 張、無 10 張，參考一致率是 50% × 50% ＋ 50% × 50%＝50%。共 80% 的實際一致率，扣掉 50% 後，再除以離 100% 還有多少，因此 κ＝（80% − 50%）÷（100% − 50%）＝0.60。第二組甲、乙各標有 2 張、無 18 張，參考一致率是 10% × 10% ＋ 90% × 90%＝82%，所以 κ 約為 −0.11。它表示觀察一致率比這個基準低，不能據此判定誰對。',
      '遇到兩人把 20 張全標無時，觀察一致率與參考一致率都是 100%，κ 的分母為 0。此時回報整體一致 100%、共同標有 0 張、κ 不適用。日後修規則應保留沒達成共識的原始標記，查兩人看的是盤中高點、收盤價，還是不同的 K 棒。缺圖與不確定的項目另記，不能算成無觸發。',
    ],
    quiz:{
      question:'第二組兩人各在 20 張中標有 2 張，觀察一致率 80%。依本題公式，參考一致率與 κ 分別是多少？',
      choices:['參考 80%，κ 為 0','參考 82%，κ 約 −0.11','參考 50%，κ 為 0.60'],
      answerIndex:1, explanation:'兩人各有 10% 標有與 90% 標無，依獨立假設的參考一致率是 10% × 10% ＋ 90% × 90%＝82%，因此 κ 約為 −0.11。第二組仍有 16 張共同標無，沒有共同標有。',
    },
    sources:[chineseSource], sourceReviews:[reviews[0]],
  },
  {
    id:'bp2-second-entry',
    heading:'進階｜等 F 收線後，是看最高價還是收盤價？',
    paragraphs:[
      '沿用 E 的高點 25,024 作門檻，候選只在 F 棒有效。這裡加一個自編條件：仍然用原例 10:00:03 出現的 25,025 作 F 高點，但假設 F 在 10:10 收於 25,023。保留同一條價格資料，比較兩個都等 F 收線才執行的標記規則。',
      '甲在 10:10 問「F 的最高價是否高於 25,024」，所以標有，因為 25,025 大於 25,024。乙同樣在 10:10 評估，但問「F 的收盤價是否高於 25,024」，所以標無，因為 25,023 低於 25,024。兩人同時看同一根棒，分歧來自欄位。若有人用逐筆資料，他可在 10:00:03 首次觀察到越界，仍須與甲在 10:10 才確定的收線標記分開保存。',
      '整理分歧時，記下資料版本、候選參考棒、判斷時刻、價格欄位與比較符號。假如兩個人原本要標的是不同事件，修訂時先統一定義，再用新案例測試。真實成交仍查委託回報。Sierra Chart 文件可核對收線設定與欄位的分別，TradingView 社群指標則示範版本紀錄要留存的理由。',
    ],
    quiz:{
      question:'F 在 10:10 收線。高點 25,025，收盤 25,023。兩套規則都這時判斷，門檻都是嚴格大於 E 的 25,024。結果為何？',
      choices:['兩套都標有，因為盤中有成交在門檻上方','兩套都標無，因為收盤跌回門檻下方','以最高價判斷標有；以收盤價判斷標無'],
      answerIndex:2, explanation:'同樣等 10:10 才判斷，F 高點 25,025 高於 25,024，但 F 收盤 25,023 低於 25,024。兩套用的是不同欄位。歷史收線標記只在 10:10 產出。',
    },
    sources:[{
      title:'Brooks Main／Forex 共用 09A｜回檔與 K 棒計數（相關補讀）',
      url:'https://www.brookstradingcourse.com/price-action-fundamentals/video-09a-pullbacks-bar-counting/',
      author:'Al Brooks', language:'英文', published:'', checked:date,
      scope:'以 Main 公開課綱與共用單元入口核對單元主題。付費影片未閱。本節的收線欄位比較是本站練習。',
      access:'公開課綱、單元標題及會員限制', license:'課程索引連結。',
    }],
    sourceReviews:[reviews[1],reviews[2]],
  },
];
for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== lesson.quiz.question), lesson.quiz];
  const sources = [...lesson.sources, ...lesson.sourceReviews.map(review => ({
    title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
    language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod,
    scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
  }))];
  for (const source of sources) if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  article.revision = date;
  write(file, article);
}

const illustrations = [
  {
    id:'same-agreement-different-margins', article:'pa3-label-consistency', width:640, height:790,
    title:'同樣有 16 張一致，先看各組一致在哪裡',
    alt:'第一組都標有 8、都標無 8、各單方標有 2，參考一致 50%，κ 0.60。第二組都標有 0、都標無 16、各單方標有 2，參考一致 82%，κ 約 −0.11。兩組各二十張，觀察一致率均為 80%。',
    caption:'本站合成標記。四格都是張數。兩個綠色格代表雙方給出相同標記。',
  },
  {
    id:'second-entry-high-or-close', article:'bp2-second-entry', width:640, height:500,
    title:'同一根 F、同樣在 10:10 評估，兩種答案',
    alt:'E 的高點是 25,024。F 在 10:00:03 到 25,025，最終高點為 25,025，10:10 收盤是 25,023。用 F 高點判斷標有，用 F 收盤判斷標無。',
    caption:'本站合成案例。三個標記點分別是高點、參考價、收盤價。完整棒內路徑與自己的委託成交不在圖中。',
  },
];
const figures = read('reading/figures.json');
figures.checked = date;
for (const illustration of illustrations) {
  const src = 'images/study/' + illustration.id + '.svg';
  const afterSection = read('reading/articles/' + illustration.article + '.json').sections.length - 1;
  figures.figures = [...figures.figures.filter(item => item.id !== illustration.id), {
    ...illustration, src, mobileSrc:src, mobileWidth:illustration.width, mobileHeight:illustration.height,
    synthetic:true, afterSection,
  }];
}
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist,'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const ids = lessons.map(lesson => lesson.id);
const manifest = read('reading/index.json');
for (const article of manifest.articles.filter(item => ids.includes(item.id))) {
  article.hasCases = true;
  article.figureCount = figures.figures.filter(item => item.article === article.id).length;
}
write('reading/index.json', manifest);
const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch113-20261215', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'核對二次進場標記的取樣時刻、價格欄位與一致率分母。',
  articles:[], referencedArticles:ids, sources:[chineseSource.url, ...reviews.map(review => review.url)],
  notes:['兩篇原創進階練習、兩張原創圖與三筆英文指定段落摘要。來源範圍見 docs/content-batch113.md。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
