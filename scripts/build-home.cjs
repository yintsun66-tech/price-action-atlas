/* The top of the home page: what the site holds, and the question the first lesson begins with, on real 2330 prices. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {day, span, n, t, box, css, frame, panel, shownSource, source} = require('./tsmc-chart-kit.cjs');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));

// 12/18 went above the earlier high and closed back under it. The bars after it stay hidden, as they were on that day.
const bars = span('12-08', '12-18'), last = bars.at(-1), before = bars.slice(0, -1), top = Math.max(...before.map(bar => bar.h));
assert.deepEqual([top, day('12-10').h, last.h, last.c], [2160, 2160, 2165, 2125]);
const picture = {
  file:'images/home-first-question.svg', width:640, height:430,
  title:'12/18 越過 2,160 之後又收回來',
  alt:'台積電 12/08 到 12/18 的日線。前面的高點是 2,160 元，12/18 最高到 2,165 元，收盤 2,125 元；12/18 之後的走勢還不知道。',
};
const svg = frame(picture.width, picture.height, picture.title, picture.alt + source + '。', [
  panel({y:22, h:350, bars, low:1960, high:2200, right:212, levels:[{p:top, label:'2,160'}], every:2,
    draw:({py, px, x1}) => { const beside = px(bars.length - 1) + 18; return [box(x1 + 108, 44, 90, 282, '#eef3f7'), ['之後', '還不', '知道'].map((word, i) => t(x1 + 153, 168 + i * 30, word, 21, css.muted + ' ' + css.mid)),
      t(beside, py(last.h) - 8, '最高 ' + n(last.h), 20, css.rust + ' ' + css.bold), t(beside, py(last.c) + 7, '收 ' + n(last.c), 20, css.bold)]; }}),
  t(30, 406, shownSource, 17, css.muted),
]);

if (require.main === module) {
  const lessons = read('reading/index.json').articles, first = lessons.find(item => item.id === 'brooks-context-first');
  const figures = read('reading/figures.json').figures.length, claims = require('./claims.json').reduce((sum, group) => sum + group.claims.length, 0);
  fs.writeFileSync(path.join(dist, picture.file), svg);
  const hero = '<!-- HOME_HERO_START --><div class="hero">\n' +
    '  <div class="hero-copy"><span class="pill blue">價格行為中文教材</span><h1>價格行為<br><span>學習地圖</span></h1><p>從背景和 K 棒開始，學會記錄判斷、計算風險，再用資料檢查自己的做法。股價例子用台積電的真實日線；內容整理自 Al Brooks、方方土、Ali Moin-Afshari、Brad Wolff 等作者的公開資料，每篇都附來源。</p><p class="hero-terms">免費閱讀，不用註冊。這裡教怎麼讀圖和檢查想法，不提供買賣建議。</p>' +
    '<div class="hero-actions"><a class="btn primary" href="#learning-map">開始學習 <span aria-hidden="true">→</span></a><a class="btn secondary" href="#claims">查常見說法</a></div>' +
    '<div class="hero-meta"><div><strong>' + lessons.length + '</strong><span>篇教材</span></div><div><strong>' + figures + '</strong><span>張圖解</span></div><div><strong>' + claims + '</strong><span>個說法查證</span></div></div></div>\n' +
    '  <figure class="hero-visual hero-question"><figcaption><strong>12/18 最高到 2,165 元，超過前面的高點 2,160 元。這算突破嗎？</strong></figcaption>' +
    '<img src="' + picture.file + '" width="' + picture.width + '" height="' + picture.height + '" alt="' + picture.alt + '">' +
    '<p>台積電的真實日線。第一篇就從這根 K 棒開始：先寫看到的事，再寫解讀。</p><a href="#read/' + first.id + '">看第一篇怎麼記錄 →</a></figure>\n</div><!-- HOME_HERO_END -->';
  const file = path.join(dist, 'index.html'); let page = fs.readFileSync(file, 'utf8');
  const block = page.includes('<!-- HOME_HERO_START -->') ? /<!-- HOME_HERO_START -->[\s\S]*?<!-- HOME_HERO_END -->/ : /<div class="hero">[\s\S]*?<\/div>\n<\/div>(?=\n<!-- READABILITY_ENTRIES_START -->)/;
  assert.match(page, block); page = page.replace(block, () => hero);
  fs.writeFileSync(file, page);
  console.log('Home: ' + lessons.length + ' lessons, ' + figures + ' figures, ' + claims + ' claims.');
}
module.exports = {picture, svg};
