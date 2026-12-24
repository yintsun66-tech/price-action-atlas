// 27 of the last 30 opening guides reworded, and four PTT threads whose counts can be worked out again.
require('./build-content-batch155.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const cards = require('./community-batch156.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const sourcesFor = {
  'licensed-support-resistance':['ptt-made-up-levels'],
  'pp2-structural-stop':['ptt-fixed-ten-point-stop'],
  'bp2-trend-channel':['ptt-bollinger-95'],
  'pa3-winrate-uncertainty':['ptt-friday-the-thirteenth'],
};
for (const [id, wanted] of Object.entries(sourcesFor)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const key of wanted) {
    const card = cards.find(item => item.id === key);
    const source = {title:card.title, originalTitle:card.originalTitle, url:card.url, author:card.author, language:'繁體中文', published:card.published, checked:date, access:'公開頁面實讀中文原文', scope:card.access + ' ' + card.dateNote, license:'本站摘要及原文連結。'};
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:156, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 156)) community.batches.unshift({batch:156, title:'第一百五十六批｜2026-12-24 PTT 期權板的四篇舊文'});
community.intro = {
  heading:'說很準之前，先和隨便算的比',
  text:'2026-12-24 加入四篇 PTT 期權板的舊文：公布的點位、固定 10 點的停損、布林通道的 95%，以及 13 號星期五。數字都重算過。',
  links:[{id:'licensed-support-resistance', label:'亂算的點位比較接近高低點，代表什麼'}, {id:'pp2-structural-stop', label:'停損固定 10 點，為什麼看對還是被掃出場'}, {id:'bp2-trend-channel', label:'布林通道的兩倍標準差，是不是 95%'}, {id:'pa3-winrate-uncertainty', label:'27 次平均賺 11 點，能不能當成規律'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

const guides = Object.keys(require('./reading-guides-batch156.json'));
applyRealPriceBatch({
  batch:156, date, stamp:'20261224',
  figures:require('./study-figures-batch156.cjs').figures,
  sources:cards.map(card => card.url),
  notes:{
    ...Object.fromEntries(guides.map(id => [id, '開頭導讀改成短句並分段；數字、條件與限制都保留。'])),
    'licensed-support-resistance':'新增一節：公布的點位和隨便算的點位，哪個比較接近當天高低點；用台積電試算。',
    'pp2-structural-stop':'新增一節：停損固定 10 點為什麼常被掃出場；用台積電 27 天計算。開頭導讀也改成短句並分段。',
    'bp2-trend-channel':'新增一節：布林通道的兩倍標準差為什麼不是 95%；用台積電試算兩種算法。開頭導讀也改成短句並分段。',
    'pa3-winrate-uncertainty':'新增一節：27 次平均漲 11 點，還看不出來是不是規律。',
  },
  description:'讀完其餘 30 篇開頭導讀並改寫 27 篇，另從四篇 PTT 期權板的舊文新增四節，數字都重算過。',
  updateNotes:[
    '採用：PTT 期權板四篇（公布的點位、固定停損、布林通道、13 號星期五）。',
    '略過：PTT 期權板一篇 2022 年操作回顧、PTT 股票板一篇程式交易心得。內容主要是自述的獲利，沒有可以核對的數據。',
    '取得失敗：沒有。',
  ],
});
