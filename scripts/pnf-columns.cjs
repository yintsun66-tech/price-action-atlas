/* Point-and-figure columns from a list of closing prices.
   A box is filled when the close reaches it; a new column needs a move of `reversal` boxes against the last one. */
function pnfColumns(points, box, reversal) {
  const down = price => Math.floor(price / box) * box, up = price => Math.ceil(price / box) * box;
  const columns = [];
  let last = null;
  const first = points[0];
  const start = column => { last = column; columns.push(column); };
  for (const {date, price} of points) {
    if (!last) {
      if (price >= first.price + box) start({type:'X', low:up(first.price), high:down(price), from:first.date, to:date});
      else if (price <= first.price - box) start({type:'O', low:up(price), high:down(first.price), from:first.date, to:date});
    } else if (last.type === 'X') {
      if (down(price) > last.high) { last.high = down(price); last.to = date; }
      else if (last.high - up(price) >= reversal * box) start({type:'O', low:up(price), high:last.high - box, from:date, to:date});
    } else {
      if (up(price) < last.low) { last.low = up(price); last.to = date; }
      else if (down(price) - last.low >= reversal * box) start({type:'X', low:last.low + box, high:down(price), from:date, to:date});
    }
  }
  return columns;
}
module.exports = {pnfColumns};
