require('./build-content-batch82.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [rangeLow, microChannel, bearChannel] = require('./zh-core-source-reviews-56.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function addPractice(id, section, quiz, reviews) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== quiz.question), quiz];
  const courseRefs = new Map(article.courseRefs.map(ref => [ref.url, ref]));
  for (const review of reviews) {
    if (!article.sources.some(item => item.url === review.url)) {
      article.sources.push({
        title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
        url: review.url, language: '英文', published: review.published, checked: review.checked,
        access: review.evidence.accessMethod, scope: review.readScope, license: '繁中選段摘要，附英文原文連結。',
      });
    }
    for (const ref of review.courseRefs) courseRefs.set(ref.url, ref);
  }
  article.courseRefs = Array.from(courseRefs.values());
  article.revision = date;
  write(file, article);
}

addPractice('bp2-range-location', {
  heading: '進階｜中線之前已知有阻力，空間怎麼算？',
  paragraphs: [
    '沿用原圖的 A：假定成交 25,018，失效價 24,998，價格風險 20 點。區間中線為 25,060，距 A 是 42 點。現在另設一個事前已記錄的區間內反彈高點 25,040；這是 A 進場後上方最近的已知障礙。',
    '先記到 25,040 的空間 22 點，價格距離比是 22 ÷ 20＝1.10；再把到中線的 42 點、2.10 另記。B 的假定成交是 25,063，已高於 25,040；不能沿用 A 的第一個上方障礙。這些距離皆未扣成本。',
    '反例｜如果盤後走到了中線，A 的原先紀錄仍須保留 25,040。下一次評估目標，可以用已經越過第一道障礙的時點重新計算。Brad 的公開回覆也把一根空頭棒的外觀與所在區間位置分開判讀。本題的 25,040 與 1.10 都是自編。',
  ],
}, {
  question: 'A 假定成交 25,018、失效價 24,998。中線 25,060，事前第一道上方障礙是 25,040。先記多少點與價格距離比？',
  choices: ['22 點、1.10；42 點、2.10 另記為到中線', '一律 42 點、2.10，只看中線', '直接以區間上緣計算保證淨收益'],
  answerIndex: 0,
  explanation: '25,040 − 25,018＝22，除以價格風險 20 得到 1.10。中線較遠，另記 42 點。兩者都是教學價格距離，實際到價、成交與成本還要分開。',
}, [rangeLow]);

addPractice('bp2-trend-channel', {
  heading: '進階｜跌破最近低點，哪一層的上行被破壞？',
  paragraphs: [
    '沿用原圖的較緊密路徑。讀到原圖最後一點時，寫下最近兩個波段低點：較早的 24,940、較近的 24,982。路徑從後者推升至 25,040。接著另給一個已觀察到的回落點 24,975，本題沒有給反彈後的新高點。',
    '25,040 到 24,975 回落 65 點，比上一段從 24,982 到 25,040 的 58 點還大。最近低點已跌破 7 點；更早的 24,940 還在下方 35 點。先改寫最近一段的強度紀錄，並保留更早的低點供下一步對照。',
    '反例｜只看到了 24,975，還無法確認形成較低高點，因為題目沒有給後續反彈。Brad 的兩份歷史報告分別示範在較大區間裡看緊密上推，以及跌出通道後繼續比對較早低點。本站的三個檢查價及波段算術是自編。',
  ],
}, {
  question: '較早低點 24,940、較近低點 24,982。從 25,040 回到 24,975，眼前可以確認什麼？',
  choices: ['跌破 24,982，仍高於 24,940；後續反彈高點未知', '兩個低點都已跌破', '已確認下一個反彈形成較低高點'],
  answerIndex: 0,
  explanation: '24,975 比 24,982 低 7 點，但比 24,940 高 35 點。題目未給後續反彈，因而仍不能確認新的高點結構。',
}, [microChannel, bearChannel]);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch83-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補區間內第一道障礙、兩個波段低點與事後重評的自測，續讀三篇 Brad 報告。',
  articles: [], referencedArticles: ['bp2-range-location', 'bp2-trend-channel'],
  sources: [rangeLow.url, microChannel.url, bearChannel.url],
  notes: ['繁中選段摘要使用現有來源 ID。課綱相關補讀與歷史文章分列；詳見 docs/content-batch83.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
