require('./build-content-batch123.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-97.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
// Sources were read and the edits made on 2026-12-21 (Asia/Taipei).
const date = '2026-12-21';
const [finra] = reviews;

const asSource = review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
});

const id = 'pa3-stop-execution';
const article = read('reading/articles/' + id + '.json');
const section = heading => {
  const found = article.sections.find(item => item.heading === heading);
  if (!found) throw new Error('Missing stop-execution section: ' + heading);
  return found;
};
// The replay chart already uses the body's numbers: held long 100, trigger 96, bar 5 opens at 94.
const bars = article.chartCase.bars;
const expected = [[94, 94, 91, 92], [92, 97, 90, 96]];
expected.forEach(([o, h, l, c], i) => {
  const bar = bars[4 + i];
  if (!bar || bar.o !== o || bar.h !== h || bar.l !== l || bar.c !== c) throw new Error('Replay bar ' + (5 + i) + ' changed');
});

const first = section('一、先讀平台實際送出的內容');
const finraParagraph = '美國金融業監管局（FINRA）2025-03-26 的投資人教育文章用股票說明同一件事：停損單在價格到達停損價後變成市價單，行情快速時，成交價可能比停損價差很多；加上限價的停損限價單，只在能取得限價或更好的價格時成交，文章寫明不保證會成交。文章也提醒，短暫的急跌可能觸發停損，之後價格回升，已成交的交易無法撤回。這是美國股票的投資人說明，不是微台或 Binance 的規格；本站只借用它對照第二、三節的兩種風險。';
// A bare 「CME」 is swapped for its Chinese name by the presentation layer, which then repeats the
// paragraph as an English original; 「CME Group」 is kept as a label.
first.paragraphs[0] = first.paragraphs[0].replace('。CME 的教材有自己的', '。CME Group 的教材有自己的');
if (!first.paragraphs[0].includes('CME Group 的教材')) throw new Error('Section one CME wording changed');
first.paragraphs = [...first.paragraphs.filter(text => !text.includes('美國金融業監管局')), finraParagraph];
if (first.paragraphs.length !== 3) throw new Error('Unexpected section one paragraphs: ' + first.paragraphs.length);

const third = section('三、改成限價，不會讓風險消失');
const original = third.paragraphs[0];
if (!original.startsWith('若觸發後只接受至少 95 的賣價')) throw new Error('Section three opening changed');
third.paragraphs = [
  original,
  '用上方逐根圖的同一組數字算給你看。第 5 根開在 94、最高 94、最低 91、收 92：最高價沒有到 95，至少 95 的賣出限價整根都沒有機會成交。部位仍在；以收盤 92 估算，帳面虧損 8 點，是原價格風險的 2R；以這根最低 91 估算是 9 點、2.25R。',
  '第 6 根開在 92、最低 90、最高 97、收 96。最高價越過 95，但只看開高低收，看不出先跌到 90 還是先漲到 97。若先跌到 90，部位最深曾虧 10 點、2.5R。之後碰到 95，限價單也要依數量、排隊與回報才能確認成交；若題目另給在 95 整筆成交，毛虧損是 5 點、1.25R。',
  '和第二節比較：在 94 整筆退出，結果確定是 1.5R；限價至少 95，最好的情況是 1.25R，但確認成交之前，部位曾暴露到 2.5R，而且沒有固定的上限。這就是本篇標題說的取捨：限價保護的是成交價，不是虧損上限。兩種結果都是題目給定條件下的算例，不是成交紀錄，也沒有計入費用。',
];

const newQuizzes = [
  {
    question:'賣出限價至少 95。第 5 根開 94、高 94、低 91、收 92。這根結束時，部位狀態與以收盤估算的帳面虧損是？',
    choices:['仍持有，帳面虧損 8 點、2R', '已在 95 平倉，虧 5 點', '已在 94 平倉，虧 6 點'],
    answerIndex:0,
    explanation:'最高價 94 沒有到 95，限價單沒有機會成交，部位仍在。100 − 92＝8 點，8 ÷ 4＝2R；以最低 91 估算是 9 點、2.25R。',
    afterBar:5,
  },
  {
    question:'第 6 根低 90、高 97、收 96。能不能說限價單已在 95 成交，虧損只有 1.25R？',
    choices:['可以，最高價越過 95 就算成交', '不能直接下結論：開高低收看不出先到 90 還是 97，成交還要看數量、排隊與回報', '不能，因為收盤 96 高於 95，委託會自動取消'],
    answerIndex:1,
    explanation:'就算最後在 95 整筆成交、毛虧 5 點＝1.25R，部位也可能先經歷 90，也就是 10 點、2.5R。碰到價格不等於成交回報。',
    afterBar:6,
  },
];
const newQuestions = newQuizzes.map(quiz => quiz.question);
const kept = (article.caseQuiz || []).filter(quiz => !newQuestions.includes(quiz.question));
if (kept.length !== 4) throw new Error('Expected the four existing stop quizzes, got ' + kept.length);
const markQuiz = kept[kept.length - 1];
if (!markQuiz.question.includes('標記價格')) throw new Error('The mark-price quiz must stay last');
article.caseQuiz = [...kept.slice(0, -1), ...newQuizzes, markQuiz];

const lessonSources = reviews.map(asSource);
article.sources = [...article.sources.filter(item => !lessonSources.some(source => source.url === item.url)), ...lessonSources];
const note = '第一節補上美國金融業監管局對停損單與停損限價單的說明；第三節用逐根圖第 5、6 根算出限價至少 95 時的帳面虧損（2R、最深 2.5R）與成交後的 1.25R，和第二節 94 整筆退出的 1.5R 對照；自測由 4 題增為 6 題（兩題在揭露第 5、6 根後出現）；逐根整理圖的說明改寫為與正文共用數字。';
article.contentRevisions = [...(article.contentRevisions || []).filter(item => item.id !== 'content-batch124'), {id:'content-batch124', date, note}];
article.revision = date;
write('reading/articles/' + id + '.json', article);

const figures = read('reading/figures.json');
figures.checked = date;
const overview = figures.figures.find(item => item.id === 'pa3-stop-execution-replay-overview');
if (!overview) throw new Error('Missing stop replay overview figure');
overview.caption = '本圖與「圖例與測驗」的逐根回放採同一組合成 OHLC，完整揭露後續路徑。持倉 100、觸發 96、第 5 根開在 94 的跳空，與正文第二、三節共用數字；盲測請先切到「圖例與測驗」。';
overview.alt = '本站合成六根棒：持倉 100、觸發 96。第 4 根最低 98 未到觸發；第 5 根開 94、高 94、低 91、收 92，至少 95 的限價沒有機會成交；第 6 根低 90、高 97、收 96，看不出先到哪一端。';
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch124-20261221', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'〈停損觸發之後〉用逐根圖的同一組數字補上限價至少 95 的取捨算例與兩題自測，逐根整理圖說明改為與正文共用數字；新增美國金融業監管局的停損單說明。',
  articles:[], referencedArticles:[id],
  sources:reviews.map(review => review.url),
  notes:[
    '停損觸發之後：逐根整理圖原本寫著「正文另組數字與這份案例分開使用」，實際上圖與正文共用持倉 100、觸發 96、跳空到 94；說明與替代文字改寫成本篇的數字。',
    '停損觸發之後：第三節補上算例。第 5 根最高 94，至少 95 的限價沒有機會成交，收盤 92 時帳面虧損 8 點（2R）；第 6 根先到 90 或 97 看不出來，最深可到 10 點（2.5R），若在 95 整筆成交是 1.25R；和 94 整筆退出的 1.5R 對照。',
    '停損觸發之後：自測由 4 題增為 6 題，兩題新題分別在揭露第 5、6 根後出現；原有標記價格一題仍在最後。',
    '2026-12-21 實讀並新增美國金融業監管局〈Stop Orders: Factors to Consider During Volatile Markets〉（2025-03-26），寫入第一節。略過與取得失敗見 docs/content-batch124.md。',
  ],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);

console.log('Batch124: stop-execution limit trade-off from the replay bars, two staged quizzes, overview caption aligned; FINRA stop-order guide added.');
