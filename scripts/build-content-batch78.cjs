require('./build-content-batch77.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-51.json');
const date = '2026-12-12';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const [marketContext, replay, forum] = reviews;

function addPractice(id, section, quiz, sources) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const review of sources) {
    const existing = article.sources.find(source => source.url === review.url);
    if (existing) {
      existing.title = review.sourceTitleZh;
      existing.originalTitle = review.sourceTitle;
      existing.author = review.authorConfirmed;
      existing.published = review.published;
      // The original article access and checked date document the earlier identity check.
      const note = '另見來源清單 2026-12-12 的公開逐字稿選讀。';
      if (!existing.scope.includes(note)) existing.scope += note;
    } else {
      article.sources.push({
        title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
        url: review.url, language: '英文', published: review.published, checked: review.checked,
        access: review.evidence.accessMethod, scope: review.readScope, license: '繁中選段摘要與英文原文連結。',
      });
    }
    for (const ref of review.courseRefs) {
      if (!article.courseRefs.some(item => item.url === ref.url)) article.courseRefs.push(ref);
    }
  }
  article.revision = date;
  write(file, article);
  return article.sections.length - 1;
}

addPractice('louie-context-pairs', {
  heading: '進階｜再等兩點，重算上方空間和初始風險',
  paragraphs: [
    '沿用原圖 100–120 區間及最後觀察價 107、115。兩段最後都上推 5 點，到 120 的距離分別是 13 與 5 點。本站另設兩張模擬計畫，左、右保護價各取原圖觀察價 101、109。若能在 107、115 進場，兩邊初始風險都是 6 點。',
    '反例｜若兩邊都再等上漲 2 點，並假設進場各成交在 109、117，保護價保持不變，初始風險會變成 8 點。此時距 120 只剩 11 與 3 點。右圖的距離除以初始風險為 3 ÷ 8＝0.375R，不能沿用等候前的 5 ÷ 6。',
    '方方土的公開逐字稿把開盤走勢放回前段突破或區間判讀。公開論壇也有讀者討論，較早的走勢是否仍定義眼前價位、最近的棒是否提供新跡象。本站的 2 點只用來試算。等待後要重記假設成交、距離和風險，仍須另查成本、觸價先後與實際成交。',
  ],
}, {
  question: '右圖等待後在 117 模擬進場，保護價 109，上緣 120。風險及距上緣各幾點？',
  choices: ['風險 6 點，距上緣 5 點', '風險 8 點，距上緣 3 點', '風險 3 點，距上緣 8 點'],
  answerIndex: 1,
  explanation: '117 − 109＝8 點初始風險，120 − 117＝3 點空間。原先在 115 的計畫要保留，等待後的試算另記。此題只比較價格距離。',
}, [marketContext, forum]);

const replaySection = addPractice('louie-replay-audit', {
  heading: '進階｜同一條路徑，兩個事前固定目標',
  paragraphs: [
    '沿用原圖的 09:11 模擬進場 102、保護停損 97、目標 107 及 09:20 棒高 108、低 96。另立一個事前版本，唯一變更是目標改為 104。兩個版本各用一口作獨立回放，初始風險都為 5 點。',
    '在這個合成分支中另給先後：09:12 首及 104，09:13 首及 97，09:14 首及 107，之後才出現 108、96。若依題設在首次觸價時以指定價格模擬成交、暫不計成本，目標 104 的版本先停利，毛損益 ＋2 點。目標 107 的版本會先在 97 停損，毛損益 −5 點。',
    '反例｜09:14 後看見 107，再把原先 107 的版本記成達標，就跳過了先到 97 的資料。若只取得 09:20 的棒高與棒低，應依原教材將先後記成待查。方方土的交易室回顧可補讀他如何先標開盤附近的參考目標。實際回測仍要依委託規格、可用資料與成本另作判定。',
  ],
}, {
  question: '102 進場後先到 104，再到停損 97，最後才到 107。依本題模擬成交假設，兩個事前目標各有何結果？',
  choices: ['後來到 107，所以兩個都停利', '目標 104 先停利 ＋2；目標 107 先停損 −5', '兩個都用同一個收盤價計算'],
  answerIndex: 1,
  explanation: '固定目標 104 的計畫在 09:12 結束，毛損益＋2 點。固定目標 107 的計畫在 09:13 先遇到保護停損，毛損益 −5 點，09:14 才出現的價格不改寫已結束的紀錄。',
}, [replay]);

const id = 'replay-fixed-target-order';
const src = 'images/study/' + id + '.svg';
const mobileSrc = 'images/study/' + id + '-mobile.svg';
fs.copyFileSync(path.join(__dirname, id + '.svg'), path.join(dist, src));
fs.copyFileSync(path.join(__dirname, id + '-mobile.svg'), path.join(dist, mobileSrc));
const figures = read('reading/figures.json');
figures.figures = [...figures.figures.filter(item => item.id !== id), {
  id, src, mobileSrc, article: 'louie-replay-audit',
  title: '同一段回放，兩個事前目標', width: 760, height: 410, mobileWidth: 320, mobileHeight: 382,
  alt: '102 進場後先到 104，接下來到 97，最後才到 107。兩個事前版本分別先停利 2 點與先停損 5 點。',
  caption: '自編先後次序，原圖只有 108 與 96 的高低價。此圖為揭露答案後的合成分支，並假設觸價以指定價格成交。',
  afterSection: replaySection, synthetic: true,
}];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
for (const item of manifest.articles.filter(article => ['louie-context-pairs', 'louie-replay-audit'].includes(article.id))) {
  item.hasCases = true;
  item.figureCount = figures.figures.filter(figure => figure.article === item.id).length;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch78-20261212', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補等待確認及事前目標的算例，實讀方方土兩篇公開逐字稿與一則論壇答覆。',
  articles: [], referencedArticles: ['louie-context-pairs', 'louie-replay-audit'],
  sources: reviews.map(review => review.url),
  notes: ['採用、略過與取得範圍見 docs/content-batch78.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
