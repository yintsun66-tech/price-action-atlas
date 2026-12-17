require('./build-content-batch118.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-92.json');
const renderCommunity = require('./render-community.cjs');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
// Sources were read on 2026-12-16 (Asia/Taipei); the edits and release land on 2026-12-17.
const date = '2026-12-17';
const checked = '2026-12-16';
const [weak, forum] = reviews;

const asSource = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
});
const course08A = {
  version:'Main／Forex 共用基礎', unit:'08A', topic:'K 棒、交易設定與訊號棒',
  url:'https://www.brookstradingcourse.com/price-action-fundamentals/video-08a-candles-setups-signal-bars/',
  relation:'相關主題補讀；公開討論區的會員討論以此單元第 10 張投影片為題。公開頁標題與兩門課會員限定說明已核對，未觀看付費影片或投影片。',
};

const lessons = [
  {
    id:'brooks-context-first',
    // The article now has five basic and two advanced sections, and cites 12A, 18B and 08A.
    provenance:'來源短摘要根據 Al Brooks 官方公開英文文章，以及官方公開討論區的會員貼文；五節基礎正文、兩節進階延伸與全部練習為本專案自編。主課程版 12A、兩門課共用的 18B 與 08A 只核對公開課綱及會員頁標題，未取得或重建付費影片與投影片內容。',
    note:'概念圖改用與例題相同的 110／112／109／111 並移到例題表格旁；新增事後標記訊號棒的進階一節與四題自測；來源說明改為五節基礎正文與兩節進階延伸，並列出 12A、18B、08A。原六節、練習與來源保留。',
    sections:[
      {
        heading:'進階｜事後標出的訊號棒，當時看得出來嗎？',
        paragraphs:[
          'Brooks 官方網站的公開討論區有一則 2025-06-30 的會員發問，題目是 08A 課程第 10 張投影片上的綠色買進訊號棒。發問者認為那根棒是看了後面走勢才標出來的，並問：四根之前那根強陽棒，當時為什麼不算？本站只讀到討論文字，沒有看到附圖與付費投影片，所以不重建那張圖。',
          '回覆者 Hunter 的版上身分是一般會員，不是 Al。他先說每根棒都可能成為訊號棒，依它進場之後才是你的訊號棒；接著比較兩根棒的位置：發問者指的強陽棒在壓力附近，也就是區間頂或多頭通道上緣；投影片標出的那根，是空方突破失敗後、靠近趨勢線支撐的回測進場。他的結論是位置與背景讓後者較好，只看棒形不夠。2026-01-13 另一位會員部分不同意，認為更早那根也能做短線。討論沒有定論。',
          'Al 在 2014-04-14 的公開文章〈弱訊號需要強突破〉從另一面說明同一件事：區間日裡，行情從弱買進訊號開始反轉時，多方若想提高勝算，可以等向上突破夠強，或等第二次進場訊號。他也寫到第 70 根是強訊號棒，卻不足以扭轉前面最後一段強勢下跌。原文是當天 E-mini 圖的逐棒評論，本站只摘要論點。',
          '回到本篇例題：10:10 的棒越過 110 又收回 109，本站的做法是照實寫成事實，再等 10:20 收線。和上面兩則來源相同的地方，是同一根棒的意義要看它出現的位置與之前的走勢；不同的地方是，「10:20 收在 110 之上就改為偏向延續」只是本站練習用的改判條件，不是 Brooks 的進場規則，也沒有勝率。',
          '反例｜回看整天走勢後，挑出最漂亮的那根棒標成訊號，再用它統計「這種訊號多常成功」，等於把後來才知道的走勢放進當時的判斷。要練習辨認訊號棒，先遮住右側，只用收線當下看得到的棒寫理由，再揭露後續。相關補讀：主課程與外匯課程共用的 08A 單元「K 棒、交易設定與訊號棒」。',
        ],
      },
    ],
    leadQuizzes:[
      {
        question:'10:06 時，10:00–10:10 這根棒盤中已到 112，還沒收線。「事實」欄可以寫什麼？',
        choices:['突破成功，收在 110 之上','盤中最高已到 112，超過上緣 110；收盤還不知道','最高 112、收盤 109，越界沒有守住'],
        answerIndex:1,
        explanation:'10:06 只知道盤中已越過 110。收盤 109 要到 10:10 收線才知道，第三個選項用了當時還沒有的資料；第一個選項把盤中越界當成收線結果。',
      },
      {
        question:'哪一個改判條件，隔天能在圖上核對？',
        choices:['感覺多方轉弱就放棄延續的看法','10:20 收線若在 110 之上，改為偏向延續；在 110 以下，維持區間內觀察','這筆如果虧損，就代表看錯了'],
        answerIndex:1,
        explanation:'第二個選項寫明時點、價位與改判方向，任何人都能拿圖重新核對。「感覺」無法核對；用盈虧判斷看法對錯會混進運氣，而且本例只觀察，沒有部位。',
      },
      {
        question:'反例：若 10:20 收在 108，仍在 110 以下，筆記怎麼寫？',
        choices:['把 10:10 的解讀改成「早就知道是假突破」','保留 10:10 原文，追加 10:20：收 108 在 110 以下，依事前條件維持區間內觀察','因為沒有突破，刪掉這筆觀察'],
        answerIndex:1,
        explanation:'10:10 的版本記下當時已知的事實與條件，之後只追加。改寫成「早就知道」會把 10:20 的資料混進 10:10；刪掉沒有發生突破的觀察，日後就無法統計這類越界有多少次沒有守住。',
      },
    ],
    quizzes:[
      {
        question:'討論區裡 Hunter 說，是背景讓那根棒成為較好的進場。本站的來源紀錄應該怎麼標？',
        choices:['Al Brooks 在 08A 課程裡的原話','Brooks 官方網站公開討論區的會員回覆；08A 只列為相關補讀','已驗證的進場規則，可以直接用在微台'],
        answerIndex:1,
        explanation:'Hunter 的版上身分是一般會員，另一位會員也有不同看法。本站沒有看過 08A 的投影片或影片，只能把課程單元列為相關補讀；會員意見也不是經過驗證的規則。',
      },
    ],
    sources:[asSource(weak), asSource(forum)],
    courseRefs:[course08A],
    figure:{
      id:'brooks-context-first-map', width:640, height:900,
      title:'先分三欄，再決定要不要改看法',
      alt:'事前上緣 110。10:10 收線的棒盤中最高 112、收在 109；第 1 版寫事實、解讀、行動與改判條件。10:20 收 111 後，第 2 版依事前條件追加，改為偏向延續，第 1 版不改。',
      caption:'本站合成資料，與開頭的三欄表及「圖例與測驗」共用 110／112／109。右側淺色區的 10:20 收 111 要等收線後才知道。只標最高與收盤，未補造開盤與最低。',
      section:'一、把一句判斷拆成三個欄位',
    },
  },
  {
    id:'practice-journal-before-after',
    note:'概念圖改用與例題相同的識別碼與 100／100.8／99.7，新增三題自測：重新整理不重複計數、未成交不填損益、結果與流程分開評。原六節、表格與來源保留。',
    sections:[],
    quizzes:[],
    leadQuizzes:[
      {
        question:'10:08 重新整理頁面，同一個識別碼 DEMO:X:10:05:LONG:v1 又出現一次。週末統計候選數，這筆算幾個？',
        choices:['2 個，因為看到兩次','1 個，重新整理不是新的機會','0 個，因為沒有成交'],
        answerIndex:1,
        explanation:'識別碼由市場、契約、收線時間、方向與資料版本組成，同一個識別碼只代表一次觀察。看到兩次就記兩筆，會高估候選出現的頻率；沒有成交也仍是一個候選，只是交易欄填不適用。',
      },
      {
        question:'這筆候選只觀察、未送單，10:15 收 99.7 回到 100 以下。盤後的「交易損益」欄怎麼填？',
        choices:['填「避開虧損」，並估算少賠的金額','填「不適用：未成交」；流程欄另記是否按時保存','留空，並刪掉這筆候選'],
        answerIndex:1,
        explanation:'沒有成交就沒有交易損益。把觀望寫成避開虧損，等於拿後來的 99.7 替當時的決定加分；刪掉候選則讓週末無法檢查保存是否及時。',
      },
      {
        question:'兩筆練習紀錄：甲在收線後照計畫進場，停損沒動，扣成本後 −1R；乙追價進場，途中把停損移遠，碰巧 +1R。流程欄怎麼寫？',
        choices:['乙的流程較好，因為結果賺錢','甲照計畫執行；乙有追價與移遠停損兩項流程問題。結果欄照實填 −1R 與 +1R','一賺一賠互相抵消，不必記流程'],
        answerIndex:1,
        explanation:'結果欄記扣成本後的實際損益，流程欄看是否照計畫。甲虧損但流程合規；乙獲利但追價又移遠停損。流程分數只檢查執行，不能證明這套規則有優勢，規則本身仍要另外驗證。',
      },
    ],
    sources:[],
    courseRefs:[],
    figure:{
      id:'practice-journal-before-after-map', width:640, height:860,
      title:'同一個識別碼：一列紀錄，按時點追加',
      alt:'同一個識別碼 DEMO:X:10:05:LONG:v1。A：10:05 收 100.8 高於上緣 100，只觀察。B：10:15 收 99.7 回到 100 以下，追加更新、A 不改。盤後：重新整理看到兩次仍是一個候選，沒有成交，交易損益不適用。週末：只挑一項流程問題。',
      caption:'本站合成資料，與開頭表格及「圖例與測驗」共用同一個識別碼與 100／100.8／99.7。不是 Galen Woods 原文範例或真實帳戶紀錄。',
      section:'原創導讀｜資訊更新不等於刪除舊判斷',
    },
  },
];

for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  const headings = lesson.sections.map(section => section.heading);
  article.sections = [...article.sections.filter(section => !headings.includes(section.heading)), ...lesson.sections];
  // Basic self-checks lead; quizzes tied to the advanced layer follow the existing ones.
  const questions = [...lesson.leadQuizzes, ...lesson.quizzes].map(quiz => quiz.question);
  article.caseQuiz = [...lesson.leadQuizzes, ...(article.caseQuiz || []).filter(item => !questions.includes(item.question)), ...lesson.quizzes];
  article.sources = [...article.sources.filter(item => !lesson.sources.some(source => source.url === item.url)), ...lesson.sources];
  const units = lesson.courseRefs.map(ref => ref.version + ref.unit);
  article.courseRefs = [...(article.courseRefs || []).filter(ref => !units.includes(ref.version + ref.unit)), ...lesson.courseRefs];
  article.contentRevisions = [...(article.contentRevisions || []).filter(item => item.id !== 'content-batch119'), {id:'content-batch119', date, note:lesson.note}];
  if (lesson.provenance) article.provenance = lesson.provenance;
  article.revision = date;
  write(file, article);
}

// Redrawn figures keep their IDs and files; only the metadata follows the new drawing.
const figures = read('reading/figures.json');
figures.checked = date;
for (const lesson of lessons) {
  const sections = read('reading/articles/' + lesson.id + '.json').sections;
  const afterSection = sections.findIndex(section => section.heading === lesson.figure.section);
  if (afterSection < 0) throw new Error('Missing figure section for ' + lesson.id);
  const {section, ...meta} = lesson.figure;
  const current = figures.figures.find(item => item.id === meta.id);
  if (!current) throw new Error('Missing figure ' + meta.id);
  Object.assign(current, meta, {article:lesson.id, afterSection, synthetic:true});
  for (const key of ['mobileSrc', 'mobileWidth', 'mobileHeight']) delete current[key];
}
// Batch 93 places its figure at "the last section" counted at build time. Now that a later
// section follows it, pin that figure to its own heading so rebuilds keep the same position.
{
  const sections = read('reading/articles/brooks-context-first.json').sections;
  const afterSection = sections.findIndex(section => section.heading.startsWith('進階｜十分鐘收在外側'));
  const nested = figures.figures.find(item => item.id === 'context-event-time-nested-range');
  if (afterSection < 0 || !nested) throw new Error('Missing nested-range section or figure');
  nested.afterSection = afterSection;
}
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
const ids = lessons.map(lesson => lesson.id);
for (const article of manifest.articles.filter(item => ids.includes(item.id))) {
  article.hasCases = true;
  article.figureCount = figures.figures.filter(item => item.article === article.id).length;
}
write('reading/index.json', manifest);

// Community library: the public forum thread on a hindsight-marked signal bar.
const community = read('reading/community.json');
const card = {
  id:'brooks-forum-08a-signal-bar-hindsight', platform:'Brooks Trading Course 公開討論區', kind:'community', language:'en',
  author:forum.authorConfirmed,
  title:'投影片上的訊號棒，當時看得出來嗎？',
  originalTitle:forum.sourceTitle, url:forum.url, published:forum.published,
  dateNote:'首帖 2025-06-30（頁面為日／月／年，時區未標）；2025-07-01 有回覆，2026-01-13 另有兩則。未見 Al 或管理員回覆。',
  summary:'會員認為 08A 投影片上的買進訊號棒是事後才標的。另一位會員回覆：每根棒都可能成為訊號棒，差別在位置——發問者指的強陽棒在壓力附近，投影片那根是空方突破失敗後、靠近支撐的回測。之後也有會員部分不同意。',
  quote:{en:forum.shortExcerpt.en, zh:forum.shortExcerpt.zh, context:'Hunter 2025-07-01 的回覆；版上身分為一般會員。'},
  access:'實讀全部 9 則公開貼文；附圖與付費投影片未取得，未讀其他投影片或 08B。',
  translation:'繁中摘要與一則短句對照；不翻譯整串討論。',
  review:{
    basis:'討論串文字與回覆者的版上身分可核對；投影片內容無法核對。',
    learning:'練習時先遮住右側，只用收線當下看得到的棒寫理由；同一根強陽棒在壓力或支撐附近，意義不同。',
    limits:'一般會員的意見，彼此也不一致，不是 Al 或課程團隊的說法；附圖未見，本站不重建該圖，也不判定誰對。',
    engagement:'反應數與檢視數不當作教學評分或獲利證據。',
  },
  figure:{src:'images/study/brooks-context-first-map.svg', alt:'站內合成練習：事前上緣 110，10:10 收線的棒最高 112、收 109；10:20 收 111 後才追加第 2 版。', caption:'數字為站內合成練習，不是投影片或討論串裡的價格。'},
  related:['brooks-context-first','louie-context-pairs'], tags:['訊號棒','事後標記','背景與位置'],
  batch:119, collected:checked, checked, courseRefs:[course08A], status:forum.status,
};
community.items = [card, ...community.items.filter(item => item.id !== card.id)];
community.batches = [{batch:119, title:'第一百一十九批｜2026-12-16 訊號棒與事後標記'}, ...community.batches.filter(batch => batch.batch !== 119)];
community.intro = {
  heading:'投影片上的訊號棒，當時看得出來嗎？',
  text:'2026-12-16 新增 Brooks 公開討論區的會員討論：同一根強陽棒在壓力或支撐附近，意義不同。可搭配主線第一篇，練習只用收線當下看得到的資訊寫理由。',
  links:[{id:'brooks-context-first',label:'練習先分事實、解讀與行動'},{id:'louie-context-pairs',label:'比較同一形態在不同位置'}],
};
community.checked = checked;
write('reading/community.json', community);

const htmlPath = path.join(dist, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, manifest));

// Translation notes: the summary already carries the full date, so the bold lead drops its short "MM.DD" copy;
// the one note shown outside the archive gets its year.
const undateLeads = text => text
  .replace(/(<summary>(\d{4})-(\d{2})-(\d{2})｜[^<]*<\/summary><strong>)(\d{2})\.(\d{2}) /g, (all, head, y, m, d, mm, dd) => {
    if (mm !== m || dd !== d) throw new Error('Archived note date mismatch: ' + all.slice(0, 80));
    return head;
  })
  .replace('<div class="card translation-coverage-note"><strong>11.14 主線例題補齊：', '<div class="card translation-coverage-note"><strong>2026-11-14 主線例題補齊：');
const shortLead = /translation-coverage-note">(?:<summary>[^<]*<\/summary>)?<strong>\d{2}\.\d{2} /;
const templatePath = path.join(__dirname, 'translation-section.html');
const template = undateLeads(fs.readFileSync(templatePath, 'utf8'));
if (shortLead.test(template)) throw new Error('Short undated lead remains in translation template');
fs.writeFileSync(templatePath, template);
html = undateLeads(html);
if (shortLead.test(html)) throw new Error('Short undated lead remains in index.html');
fs.writeFileSync(htmlPath, html);

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch119-20261217', collected:checked, updated:date, timezone:'Asia/Taipei',
  description:'主線第一篇與交易日誌一篇的概念圖改用例題的同一組數字，補上反例與自測；文章內重複出現的同一張圖改為回到上方的連結。',
  articles:[], referencedArticles:ids,
  sources:reviews.map(review => review.url),
  notes:[
    '先讀背景、再讀訊號：概念圖改畫 110／112／109／111 的同一組例題並放到三欄表旁，新增事後標記訊號棒的進階一節與四題自測；來源說明改列五節基礎、兩節進階與 12A、18B、08A 三個單元。',
    '交易日誌：概念圖改畫同一個識別碼與 100／100.8／99.7，新增三題自測（重新整理不重複計數、未成交不填損益、結果與流程分開評）。',
    '2026-12-16 實讀並新增兩筆英文來源：Al Brooks 2014-04-14 公開文章〈弱訊號需要強突破〉，以及 Brooks 公開討論區 08A 訊號棒討論串；社群區新增一張選讀卡。',
    '閱讀器：開頭例題旁已有的整理圖，不再於後面章節重複整張顯示，改為「回到上方看圖」的連結；「整理圖」分頁仍列出全部圖。',
    '首頁「原創向量圖」改稱「原創整理圖」（123 張中有 4 張是 PNG）；「10.28 新增導讀」與英文來源索引封存紀錄的短日期補上年份或刪去重複日期。',
  ],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
