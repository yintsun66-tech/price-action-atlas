/* Two published tests of a trailing stop, side by side. Numbers are the authors' own; nothing here is a 2330 price. */
const {t, line, box, css, frame, size} = require('./tsmc-chart-kit.cjs');
const {bold, muted, blue, rust} = css;
const title = '兩個追蹤停損測試，問的不是同一題';
const card = (x, name, lines) => [box(x, 100, 290, 330), t(x + 18, 136, name, 20, bold), line(x + 18, 152, x + 272, 152, '#c3d0da', 'stroke-width="2"'),
  lines.map(([label, value, style = ''], i) => [t(x + 18, 184 + i * 60, label, 17, muted), t(x + 18, 209 + i * 60, value, 19.5, style)])];
const svg = frame(640, 590, title, '左邊是外匯與指數的四小時圖，2,181 筆，原本就有停損；固定 2R 出場合計約 ＋88R，改用追蹤停損約 ＋387R。右邊是台股每月選股，原本不設停損，年化 8.0%；加上追蹤停損變成 −3.6%。', [
  t(30, 48, title, 25, bold), t(30, 80, '左：CheckInTrader　右：FinLab', 18, muted),
  card(22, '外匯與指數，四小時圖', [['原本的做法', '有停損，賺 2R 出場', bold], ['改成', '有停損，漲 1R 後追蹤', bold], ['合計', '＋88R → ＋387R', bold + ' ' + blue], ['最大回落', '50R → 37R']]),
  card(328, '台股，每月選股', [['原本的做法', '不設停損', bold], ['改成', '加上追蹤停損', bold], ['年化報酬', '8.0% → −3.6%', bold + ' ' + rust], ['最大回落', '49.2% → 57.4%']]),
  t(30, 468, '左邊換的是出場目標，右邊是多加一條停損。', 20, bold), t(30, 500, '所以結果相反，不代表有一個算錯。', 20), t(30, 546, '數字是兩位作者自述的回測，本站沒有重做。', 17.5, muted),
].flat(5));
exports.figures = {'two-trailing-stop-tests':{svg, ...size(svg), article:'pp2-target-trailing', title, basis:'notes',
  alt:'左：外匯與指數四小時圖，原本就有停損，固定 2R 合計 ＋88R，改用追蹤停損 ＋387R。右：台股每月選股，原本不設停損，年化 8.0%，加上追蹤停損變成 −3.6%。',
  caption:'本站整理兩位作者自述的結果；本站沒有重做測試，也不是台積電的績效。', afterSection:7}};
