/* The table of common claims on the home page. Each row points at the section that checked the claim, and every number
   in a row has to appear in that section, so an edited lesson cannot leave an old figure here. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const dist = path.join(__dirname, '../dist');
const groups = require('./claims.json');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const numbers = text => text.match(/[＋−]?\d[\d,]*(?:\.\d+)?(?:%|R)?/g) || [];

/** Finds the section a row names, and checks the row's numbers against it. */
function locate(row, lesson = id => JSON.parse(fs.readFileSync(path.join(dist, 'reading/articles/' + id + '.json'), 'utf8'))) {
  const article = lesson(row.article), index = article.sections.findIndex(section => section.heading.includes(row.heading));
  assert.ok(index >= 0, 'No such section: ' + row.article + ' / ' + row.heading);
  const section = article.sections[index], text = section.heading + section.paragraphs.join('');
  for (const value of numbers(row.result)) assert.ok(numbers(text).includes(value) || text.includes(value), row.article + ' / ' + row.heading + ' does not give ' + value);
  return {index, title:article.title};
}
/** A sign stays on the same line as its number. */
const signed = html => html.replace(/[＋−]\d[\d,.]*R?/g, '<span class="reader-number">$&</span>');
const count = groups.reduce((sum, group) => sum + group.claims.length, 0);

if (require.main === module) {
  const rows = group => group.claims.map(row => { const {index} = locate(row); return '<li><a href="#read/' + row.article + '/' + index + '"><span class="claim-said">「' + esc(row.claim) + '」</span><span class="claim-verdict">' + esc(row.verdict) + '</span></a><p>' + signed(esc(row.result)) + '</p></li>'; }).join('\n');
  const html = '<!-- CLAIMS_START -->\n<section id="claims" aria-labelledby="claims-title"><div class="section-head"><div><div class="eyebrow">查一個說法</div><h2 id="claims-title">常見說法，查過的結果</h2></div><p>' + count + ' 個常聽到的說法，每個都找了資料，並和平常或隨機的情況比較。點說法，直接看怎麼查的。</p></div>\n' +
    '<p class="claims-note">「差不多」不等於「證明沒有用」。換了市場、年代或定義，結果可能不同；樣本與限制都寫在文章裡。</p>\n' +
    groups.map((group, i) => '<details class="claims-group"' + (i ? '' : ' open') + '><summary>' + esc(group.title) + '<span>' + group.claims.length + ' 個</span></summary><ul>' + rows(group) + '</ul></details>').join('\n') + '\n</section>\n<!-- CLAIMS_END -->';
  const file = path.join(dist, 'index.html'); let page = fs.readFileSync(file, 'utf8');
  if (page.includes('<!-- CLAIMS_START -->')) page = page.replace(/<!-- CLAIMS_START -->[\s\S]*?<!-- CLAIMS_END -->/, () => html);
  else { assert.equal(page.split('<section id="reading"').length, 2); page = page.replace('<section id="reading"', () => html + '\n<section id="reading"'); }
  fs.writeFileSync(file, page);
  console.log('Claims: ' + count + ' in ' + groups.length + ' groups.');
}
module.exports = {groups, locate, count};
