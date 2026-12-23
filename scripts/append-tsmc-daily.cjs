/* Append the latest 2330 daily bar to dist/reading/tsmc-2330-daily.json.
   Reads only the exchange's OpenAPI (government open data, latest trading day). It does not touch the exchange's
   history pages, whose terms forbid scripted downloads. The file is usually refreshed around 05:20 Taipei the next
   morning; the afternoon copy can still miss part of the day's volume, so run this the morning after.
   Usage: node scripts/append-tsmc-daily.cjs [--dry-run] */
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/tsmc-2330-daily.json');

(async () => {
  const text = fs.readFileSync(file, 'utf8'), data = JSON.parse(text), last = data.bars.at(-1);
  const response = await fetch(data.source.endpoints.daily);
  if (!response.ok) throw new Error('OpenAPI HTTP ' + response.status);
  const row = (await response.json()).find(item => item.Code === data.code);
  if (!row) throw new Error('OpenAPI has no row for ' + data.code);
  const date = (Number(row.Date.slice(0, 3)) + 1911) + '-' + row.Date.slice(3, 5) + '-' + row.Date.slice(5);
  const bar = {date, o:+row.OpeningPrice, h:+row.HighestPrice, l:+row.LowestPrice, c:+row.ClosingPrice, change:+row.Change, shares:+row.TradeVolume, value:+row.TradeValue, trades:+row.Transaction};
  if (date === last.date) {
    console.log(JSON.stringify(bar) === JSON.stringify(last) ? 'Up to date: ' + date : 'Same day, different values. Check before changing:\n file ' + JSON.stringify(last) + '\n api  ' + JSON.stringify(bar));
    return;
  }
  if (date < last.date) throw new Error('OpenAPI is older than the file: ' + date);
  if (!(bar.l <= Math.min(bar.o, bar.c) && bar.h >= Math.max(bar.o, bar.c)) || ['o', 'h', 'l', 'c'].some(key => !(bar[key] > 0))) throw new Error('Bad bar ' + JSON.stringify(bar));
  // A different change means a day is missing or the stock went ex-dividend; both need a person to look.
  if (bar.c - last.c !== bar.change) throw new Error('Change does not follow ' + last.date + ': add the missing day or the ex-dividend event first. ' + JSON.stringify(bar));
  const line = JSON.stringify(bar).replace(/,"/g, ', "').replace(/":/g, '": ');
  const next = text.replace(/(\n    \{"date": "[^\n]*\})(\r?\n  \],\r?\n  "months")/, (_, tail, close) => tail + ',\n    ' + line + close);
  if (JSON.parse(next).bars.length !== data.bars.length + 1) throw new Error('Could not place the new bar');
  if (!process.argv.includes('--dry-run')) fs.writeFileSync(file, next);
  console.log((process.argv.includes('--dry-run') ? 'Would add ' : 'Added ') + line);
})().catch(error => { console.error(error.message); process.exitCode = 1; });
