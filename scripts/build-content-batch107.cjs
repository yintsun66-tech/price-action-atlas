require('./build-content-batch106.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-80.json');
const dist = path.join(__dirname,'../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist,file),'utf8'));
const write = (file,value) => fs.writeFileSync(path.join(dist,file),JSON.stringify(value,null,2) + '\n');
const date = '2026-12-14';
const start = [{time:'10:15:00',price:103},{time:'10:16:00',price:103.5}];
const end = [{time:'10:21:00',price:100.75},{time:'10:29:59',price:102.8}];
const levels = [{price:102.5,label:'近'},{price:101.75,label:'中'},{price:101,label:'遠'}];
const context = '本站合成例。前三根已確認多頭 FVG，近端 102.5、中線 101.75、遠端 101。從第四棒第一筆開始，只用已揭露的逐筆成交。';

const lessons = [
  {
    id:'ict-fvg',
    heading:'進階｜低點過了遠端，區間內一定成交過嗎？',
    paragraphs:[
      '沿用原圖的多頭 FVG，近端 102.5、遠端 101，中線為 101.75。第四棒開 103、高 103.5、低 100.75、收 102.8。先用棒的最低價檢查「曾到遠端或更低」；兩條路徑都符合。再問指定價位或區間內有沒有可確認的市場成交。',
      '甲的合成成交序列是 103、103.5、102.5、101.75、101、100.75、102.8。逐筆可直接核對近端、中線與遠端。反例乙是 103、103.5、100.75、102.8；它兩次跨過整個色帶，但給定的完整逐筆紀錄內，沒有一筆在 101–102.5 成交。兩條路徑的開高低收完全相同。',
      '如果只有第四棒 OHLC，可以確認低點低於遠端 101。區間內的實際成交則未確認。若研究要計算逐筆碰到或區內成交，資料缺漏請留空。即使取得甲的市場成交，本人是否成交仍需個別委託回報。',
    ],
    chartCase:{
      title:'甲｜近端、中線、遠端各有一筆',
      context,startAt:1,yDomain:[100,104],levels,
      events:[...start,{time:'10:18:00',price:102.5},{time:'10:19:00',price:101.75},{time:'10:20:00',price:101},...end],
      notes:[
        '先確認前三棒形成的區間，第四棒目前只取得一筆。',
        '第二筆仍在區間外。此時先記沒有看見區間內的成交。',
        '給定成交價 102.5，可記近端已有一筆。',
        '給定成交價 101.75，可記中線有成交。',
        '給定成交價 101，可記遠端有成交。',
        '後來出現 100.75，低於遠端。區間內的歷史成交紀錄仍保留。',
        '收在 102.8。OHLC 本身不能復原前面各筆成交。',
      ],
    },
    questions:[
      {afterBar:3,question:'第三筆為 102.5。可以確認哪一件事？',choices:['近端有一筆市場成交','中線已成交','個人的限價委託必定成交'],answerIndex:0,explanation:'逐筆成交給了近端 102.5 的證據。中線 101.75 及個人委託結果仍要另查。'},
      {afterBar:7,question:'只給第四棒開 103、高 103.5、低 100.75、收 102.8，可以復原甲路徑嗎？',choices:['可以，低點低於遠端便一定依序成交','不能，只可確認低點低於遠端；區間成交需另查','可以，由同時期收盤即可判定'],answerIndex:1,explanation:'甲有逐筆記錄才知道 102.5、101.75 與 101 曾成交。單靠 OHLC，與跳過整個區間的乙路徑無法區分。'},
    ],
    reviews:[reviews[0],reviews[1],reviews[2]],
  },
  {
    id:'ict-event-rates',
    heading:'進階｜兩條路徑都穿過遠端，分子一定相同嗎？',
    paragraphs:[
      '這是單獨的兩筆合成示例，沒有加入本篇原有十筆。兩個候選的第四棒都開 103、高 103.5、低 100.75、收 102.8。若條件是「棒低點達到遠端 101 或更低」，得到 2／2。若條件改成「給定逐筆中至少一筆成交於 101–102.5」，甲有、乙沒有，為 1／2。',
      '反例｜缺少乙的逐筆資料時，不能把乙直接填成沒有區內成交。此時 2／2 仍是棒低點條件的結果；逐筆口徑只能寫甲已確認有、乙未知。若要對全部兩筆給出界線，分子可以是 1 或 2。',
      '作者和平台對回補的字詞有各自定義。有人以影線觸區，有人用收盤位置或遠端越界，延伸線也可以因日後與價棒相交而停止。刊出統計前，寫下使用的是高低、收盤、逐筆成交或委託回報。兩筆示意只比較事件定義，不估計母體或策略勝率。',
    ],
    chartCase:{
      title:'乙｜看得到越過遠端，沒有區間內成交',
      context,startAt:1,yDomain:[100,104],levels,
      events:[...start,...end],
      notes:[
        '起始成交 103，先核對既有區間。',
        '第二筆為 103.5。接下來依給定列序繼續讀。',
        '下一筆是 100.75。到目前沒有一筆給定成交在區間內。',
        '最後一筆 102.8 仍在區間外。題目現在已給完第四棒的完整合成逐筆。',
      ],
    },
    questions:[
      {afterBar:3,question:'看到 103.5 之後直接成交於 100.75，當時可以先記哪一欄？',choices:['101 到 102.5 的所有價位都成交過','已成交到遠端下方，已給逐筆沒有區間內成交','回到區間的限價單必定成交'],answerIndex:1,explanation:'100.75 小於 101，所以遠端或更低的門檻已成立。兩筆之間的價位沒有逐筆紀錄可證明曾成交。'},
      {afterBar:4,question:'甲與乙皆有完整逐筆。兩筆按「低點到遠端或更低」與「區內有成交」計算，各有幾筆？',choices:['兩種條件都是 2／2','低點門檻 2／2，區內成交 1／2','低點門檻 1／2，區內成交 2／2'],answerIndex:1,explanation:'共兩筆的低點皆為 100.75。區內成交只有甲，乙給定的四筆都在區間外。'},
    ],
    reviews:[reviews[0],reviews[2]],
  },
];
for(const lesson of lessons){
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.chartCase = lesson.chartCase;
  const existing = (article.caseQuiz || []).filter(q => !lesson.questions.some(item => item.question === q.question));
  article.caseQuiz = [...lesson.questions,...existing];
  for(const review of lesson.reviews){
    if(article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
      language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod,
      scope:review.readScope + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
    });
  }
  article.revision = date;
  write(file,article);
}
const ids = new Set(lessons.map(lesson => lesson.id));
const manifest = read('reading/index.json');
for(const article of manifest.articles.filter(item => ids.has(item.id))){
  article.hasChart = true;
  article.hasCases = true;
}
write('reading/index.json',manifest);
const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch107-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用相同 OHLC 的兩條逐筆路徑分開檢查遠端門檻與區內成交。',
  articles:[], referencedArticles:[...ids], sources:reviews.map(review => review.url),
  notes:['新增三筆作者與平台的公開說明選段。社群候選與實讀範圍見 docs/content-batch107.md。'],
};
log.batches = [entry,...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json',log);
