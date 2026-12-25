// The first whole-book guide: Dow Theory for the 21st Century, chapter by chapter, with its tables worked out again.
require('./build-content-batch164.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyBookGuide} = require('./build-book-guides.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-119.json');
const cards = require('./community-batch165.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-25';

const [card] = cards, exchange = read('reading/articles/pa3-research-register.json').sources.find(source => source.url === 'https://data.gov.tw/dataset/11549');
applyBookGuide('book-dow-theory-21c', {batch:165, date, note:'新增整本導讀：逐章摘要、重算書裡的表，並檢查書出版之後的紀錄。', sources:[
  {title:'新世紀道氏理論：提升投資績效的關鍵技術指標', originalTitle:'Dow Theory for the 21st Century: Technical Indicators for Improving Your Investment Results', url:card.url, author:card.author, language:'繁體中文譯本', published:card.published, checked:date, access:'實讀中譯本，ISBN ' + card.isbn, scope:card.access + ' ' + card.dateNote, license:'受著作權保護；本站只寫摘要，連結為作者網站的書籍頁。'},
  ...reviews.map(review => ({title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'})),
  exchange,
]});

const community = read('reading/community.json');
for (const item of cards) {
  const entry = {...item, batch:165, collected:date, checked:date}, index = community.items.findIndex(existing => existing.id === item.id);
  if (index < 0) community.items.unshift(entry); else community.items[index] = entry;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 165)) community.batches.unshift({batch:165, title:'第一百六十五批｜2026-12-25 整本導讀：道氏理論'});
community.intro = {
  heading:'整本讀完，再重算一次',
  text:'2026-12-25 加入第一篇整本導讀：《新世紀道氏理論》（附 ISBN 與頁碼）。逐章整理規則，重算書裡的表，並用作者公開的紀錄檢查書出版之後的 18 年。',
  links:[{id:'book-dow-theory-21c', label:'怎麼確認趨勢，確認之後還剩多少'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:165, date, stamp:'20261225',
  figures:require('./study-figures-batch165.cjs').figures,
  sources:[...cards.map(item => item.url), ...reviews.map(item => item.url)],
  notes:{'book-dow-theory-21c':'新增整本導讀：逐章摘要、重算書裡的表，並檢查書出版之後的紀錄。'},
  description:'第一篇整本導讀：《新世紀道氏理論》14 章與附錄逐章整理，重算書裡的表，並用作者公開的紀錄檢查書出版之後的 18 年。',
  updateNotes:[
    '採用：《新世紀道氏理論》整本，ISBN 已核對；作者網站的公開紀錄；1998 年論文的摘要。',
    '看過、不採用：《50 種最常見的基本線圖型態》是入門書，沒有次數或測試；《不要相信技術分析》與《期貨超短線交易的六堂課》以個人經驗為主，沒有可以核對的統計。',
    '取得失敗：1998 年論文的全文沒有讀；沒有找到這本書的獨立書評。',
  ],
});
