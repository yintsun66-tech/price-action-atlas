/* Picks the one sentence per post that the forecast log scores. The rule is in docs/forecast-log-protocol.md and was
   committed before any post of the sampled month was read. Input: [{date, daily}], daily = text of the daily-chart part. */
const hope = /\b(hope|hopes|hoping|hopeful|want|wants|wanted)\b/i;
const condition = /\b(if|unless|without)\b/i;
const word = /\b(likely|probably)\b/i;
const sentences = text => text.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter(Boolean);
function select({date, daily}) {
  if (!daily || !daily.trim()) return {date, kind:'none', sentence:''};
  const sentence = sentences(daily).find(item => word.test(item) && !hope.test(item));
  if (!sentence) return {date, kind:'none', sentence:''};
  return {date, kind:condition.test(sentence) ? 'conditional' : 'claim', sentence};
}
module.exports = {select, sentences};
