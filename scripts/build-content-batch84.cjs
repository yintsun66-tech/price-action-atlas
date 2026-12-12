require('./build-content-batch83.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [agreement, logTimes, tradeLog] = require('./zh-core-source-reviews-57.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function addPractice(id, section, quiz, reviews) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const review of reviews) {
    if (!article.sources.some(item => item.url === review.url)) {
      article.sources.push({
        title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
        url: review.url, language: '英文', published: review.published, checked: review.checked,
        access: review.evidence.accessMethod, scope: review.readScope, license: '繁中選段摘要，附英文原文連結。',
      });
    }
  }
  article.revision = date;
  write(file, article);
}

addPractice('pa3-label-consistency', {
  heading: '進階｜兩組都一致八成，有幾張圖共同標出訊號？',
  paragraphs: [
    '先做完上方的九棒逐根圖，把要比較的欄位固定為「是否出現第二次向上觸發」。現在延伸到原文的二十張圖、十六張一致。每張圖各有兩個標記，兩人都只能依同一份已收線資料作答；看不到指定左側資料的圖要另記缺漏。',
    '第一組二十張：兩人都標有 8 張、都標無 8 張、只有甲標有 2 張、只有乙標有 2 張。第二組二十張：兩人都標有 0 張、都標無 16 張、兩種分歧各 2 張。兩組的整體一致率都為 16 ÷ 20＝80%。可是第一組共同找出 8 張，第二組沒有任何一張共同觸發。',
    '要看正類標記，可借用 Han 等人在附錄 A 的對稱正類一致：共同標有的張數乘 2，再除以兩人的「有」標記總數。第一組為 16 ÷ 20＝80%，第二組則為 0 ÷ 4＝0%。若連一個「有」都沒有，分母是零，該比例記為不適用。這是兩人用同一規則標記的比較。圖形是否有獲利優勢，還需要另一套含成交與成本的檢驗。',
  ],
}, {
  question: '二十張圖中有十六張兩人皆標無，只有甲標有與只有乙標有各兩張。整體一致率及對稱正類一致各是多少？',
  choices: ['整體 80%；正類 0%', '兩者都 80%', '兩者都 0%'],
  answerIndex: 0,
  explanation: '十六張共同標無讓整體一致率達 80%。共同標有是 0，兩人一共給出 4 個有標記，所以對稱正類一致為 0 ÷ 4＝0%。',
}, [agreement]);

addPractice('practice-journal-before-after', {
  heading: '進階｜棒在 10:05 收線，什麼時候才能寫進決策？',
  paragraphs: [
    '沿用同一筆回放候選：上緣 100，10:05 收 100.8，10:15 收 99.7。本題另給本機時序。收 100.8 的棒在 10:06 才取得，10:07 才寫入日誌。用原時區與來源保存三欄：事件時間 10:05、第一次可取得的時間 10:06、寫入時間 10:07。',
    '如果回放要還原 10:05 當時可用的資訊，就先遮住 100.8。到 10:06 才能使用它評讀突破，10:07 是本例中首度能稽核到這則文字的時刻。後來的 99.7 另添一行；若只知道它是 10:15 的棒，實際取得時間留空，不能由棒時點代填。',
    'OpenTelemetry 的日誌資料模型也區分事件時間與收集系統觀測時間。Sierra Chart 的活動日誌另有回放圖表時間與成交伺服器欄位的區別。使用這類平台資料時，要寫下欄位名稱和模式。本題的 10:06、10:07 是合成情境，候選維持只觀察、無成交。',
  ],
}, {
  question: '10:05 的收盤值 100.8 直到 10:06 才取得，10:07 寫下觀察。若在 10:05 重播當時資訊，可先用 100.8 嗎？',
  choices: ['不能；10:06 才可用，日誌寫入時間另記 10:07', '能；K 棒的時間欄是 10:05', '能；將日誌的時間改成 10:05 即可'],
  answerIndex: 0,
  explanation: '保留三欄：10:05 是棒的事件時間、10:06 是實際首次可用時間、10:07 是紀錄寫入時間。回放使用當時可用的資料，不能以事件標籤回填已知。',
}, [logTimes, tradeLog]);

const manifest = read('reading/index.json');
manifest.articles.find(article => article.id === 'practice-journal-before-after').hasCases = true;
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch84-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '更新紀錄改顯示近期教材。補二分類的一致差異與日誌三個時間的自測。',
  articles: [], referencedArticles: ['pa3-label-consistency', 'practice-journal-before-after'],
  sources: [agreement.url, logTimes.url, tradeLog.url],
  notes: ['增加三筆英文選段摘要。保留九棒圖及原來的雙時點日誌圖。實讀與略過見 docs/content-batch84.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
