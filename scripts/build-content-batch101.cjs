require('./build-content-batch100.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-74.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-13';

const open = {time:'10:00:00',price:100};
const high = {time:'10:03:00',price:106};
const low = {time:'10:03:00',price:94};
const close = {time:'10:09:59',price:102};
const levels = [{price:104,label:'目標門檻 104'},{price:96,label:'停損門檻 96'}];
const context = '本站合成十分鐘情境。棒開始前已持有多單。觀察是否達到 104 或低於等於 96，這裡只畫給定的市場價位。';

const chapters = [
  {
    id: 'pp2-intrabar-path',
    heading: '進階｜時間戳一樣時，資料還能回答先後嗎？',
    paragraphs: [
      '打開「先做逐步練習」，沿用正文的 100、106、94、102。第 2 與第 3 筆都標為 10:03:00。甲組的同一個合成資料流明確保留列序，先到 106，之後才看到 94。若按給定市場價格找第一筆達到目標或停損條件，甲先越過 104。這一步只回答價格事件。',
      '反例｜若資料匯出後只剩時間戳，兩筆同時間又沒有可追溯的原始順序，就不能依價位大小、檔案新順序或收盤方向決定先後。在配對教材把這兩筆交換，開高低收不變，第一個越線事件卻不同。',
      'Databento 的成交文件把市場事件時間、資料商的接收時間與交易場所訊息序號分列。使用序號前要檢查來源、商品、通道及重置定義。TradingView 的策略文件則說明僅有歷史棒時，模擬器如何假定棒內路徑。排得出的來源順序、事先選的模型假設，請分開記錄。',
    ],
    sources: [reviews[0],reviews[2]],
    chartCase: {
      title: '甲｜核對同一時間的兩筆價格',
      context, startAt:1, yDomain:[92,108], levels,
      events:[open,high,low,close],
      notes:[
        '第 1 筆只有起始價格 100。先寫出兩條門檻，再往下一筆。',
        '第 2 筆到達 106。先記價格與目標線的關係，仍沒有成交回報。',
        '第 3 筆仍標為 10:03:00。本題保留了前兩列的原始順序。',
        '最後一筆收在 102。完整開高低收可確認，仍要保留當時的資料與回報欄。',
      ],
    },
    questions: [
      {
        afterBar:2,
        question:'原始第 2 筆為 106。對棒前已有的多單，現在可以填哪一欄？',
        choices:['已確認停利成交在 104','給定紀錄先越過目標門檻，成交待查','由棒的收盤方向認定先停損'],
        answerIndex:1,
        explanation:'106 已越過 104。市場價格記錄提供了先觸及哪條門檻的證據，自己的成交仍要查回報。',
      },
      {
        afterBar:3,
        question:'10:03:00 有 106 和 94。若匯出時遺失原始列序，只剩相同時間戳，該怎麼填？',
        choices:['時間戳相同，必定同時成交','按收盤方向排序','先後未明，保留缺項'],
        answerIndex:2,
        explanation:'兩筆的時間欄一樣，無法由這個欄位單獨排出價格順序。可以另列事前的模擬假設，但不能把假設記成原始事件。',
      },
    ],
  },
  {
    id: 'practice-replay-evidence',
    heading: '進階｜先越過 96，成交欄還需要什麼？',
    paragraphs: [
      '與「同一根棒碰到停利又碰到停損」共用合成價位。乙組把同為 10:03:00 的兩筆順序換成先 94、後 106。開 100、高 106、低 94、收 102 保持一樣。先跟原列序核對第一個價格門檻。等第四步才提供另一則模擬回報，時間標為 10:03:01，說明一口於 94.5 退出。這筆回報刻意晚於價格資料提供給練習者。',
      '反例｜從 94 直接把停損欄填成「96 成交」，或從 106 把它改為先停利，都把不同證據混到一起。順序欄先記價格低於 96，成交欄依後來取得的回報記 94.5。回報時間與拿到回報的觀察時點分開。',
      'Sierra Chart 文件提醒，底層非逐筆儲存時，逐筆視窗在回放可依彙總記錄重建數筆顯示值。即使顯示多筆也要核對實際資料型態。Databento 的時間說明也指出來源時鐘的取時點及同步方式可能不同。本站例題是單一合成序列，沒有跨來源重建。',
    ],
    sources: [reviews[0],reviews[1]],
    chartCase: {
      title: '乙｜先辨認價格事件，再核對回報',
      context, startAt:1, yDomain:[92,108], levels,
      events:[open,low,high,close],
      notes:[
        '此刻只知道第一筆價格 100，尚未取得退出回報。',
        '第 2 筆到達 94。先核對停損門檻，成交欄仍等待資料。',
        '下一筆 106 有相同時間戳，但來源保存為第 3 筆。此時仍未取得退出回報。',
        '現在另給模擬回報：10:03:01 一口以 94.5 退出。這一筆回報沒有拿來畫市場折線。',
      ],
    },
    questions: [
      {
        afterBar:2,
        question:'第 2 筆為 94，低於停損門檻 96。此刻自家成交欄怎麼填？',
        choices:['成交價尚待查，已觀察到價格越過停損門檻','停損價格 96 就是成交價','用市場事件 94 直接填帳戶成交'],
        answerIndex:0,
        explanation:'94 告訴我們市場觀察值已越過 96。這時沒有個別委託的成交紀錄，成交價仍待查。',
      },
      {
        afterBar:4,
        question:'題目另給 10:03:01 的模擬退出回報，成交價 94.5。原始的 96 應放在哪裡？',
        choices:['改寫成 94.5，原計畫也視為設在 94.5','保護價保留 96，模擬成交記 94.5','刪掉模擬回報，只留下圖上的 94'],
        answerIndex:1,
        explanation:'96 是事前保護門檻，94.5 是這筆獨立的模擬成交回報。記錄回報時間及取得回報的時點，可與價格事件分開對帳。',
      },
    ],
  },
];

for (const chapter of chapters) {
  const file = 'reading/articles/' + chapter.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section=>section.heading!==chapter.heading), {heading:chapter.heading, paragraphs:chapter.paragraphs}];
  article.chartCase = chapter.chartCase;
  const existing = (article.caseQuiz || []).filter(question=>!chapter.questions.some(item=>item.question===question.question));
  const retained = existing.map((question,i)=>chapter.id==='pp2-intrabar-path' && i<2 ? {...question,afterBar:4} : question);
  article.caseQuiz = [...chapter.questions, ...retained];
  for (const review of chapter.sources) {
    if (article.sources.some(source=>source.url===review.url)) continue;
    article.sources.push({
      title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
      language:'英文', checked:review.checked, access:review.evidence.accessMethod,
      scope:review.readScope + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
    });
  }
  article.revision = date;
  write(file,article);
}

const ids = chapters.map(chapter=>chapter.id);
const manifest = read('reading/index.json');
for (const article of manifest.articles.filter(item=>ids.includes(item.id))) {
  article.hasChart = true;
  article.hasCases = true;
}
write('reading/index.json',manifest);

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch101-20261213', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'同一組開高低收展示兩種同時間戳列序，再另查成交回報。',
  articles:[], referencedArticles:ids, sources:reviews.map(review=>review.url),
  notes:['增補三筆英文原始文件選段摘要，重讀 Sierra Chart 的兩份既有文件。查核與略過見 docs/content-batch101.md。'],
};
log.batches = [entry,...log.batches.filter(item=>item.id!==entry.id)];
write('reading/content-updates.json',log);
