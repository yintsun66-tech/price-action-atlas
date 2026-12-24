/* Collects the review questions of each stage from the lessons themselves, so a reworded or corrected question changes here too.
   scripts/stage-review.json lists, per lesson, the questions that make sense without the lesson open. */
const fs = require('node:fs');
const path = require('node:path');
const dist = path.join(__dirname, '../dist');
const chosen = require('./stage-review.json'), {stages} = require('./site-maps.json');
const lesson = id => JSON.parse(fs.readFileSync(path.join(dist, 'reading/articles/' + id + '.json'), 'utf8'));

const review = stages.map(stage => ({
  id:stage.id, title:stage.title,
  questions:stage.ids.flatMap(id => {
    const article = lesson(id);
    return chosen[id].map(text => {
      const found = article.caseQuiz.find(item => item.question === text);
      if (!found) throw new Error('Review question not found in ' + id + ': ' + text.slice(0, 40));
      return {article:id, title:article.title, question:found.question, choices:found.choices, answerIndex:found.answerIndex, explanation:found.explanation};
    });
  }),
}));
for (const stage of review) for (const id of new Set(stage.questions.map(item => item.article))) {
  if (stage.questions.filter(item => item.article === id).length < 2) throw new Error('At least two review questions are needed: ' + id);
}
fs.writeFileSync(path.join(dist, 'reading/stage-review.json'), JSON.stringify({stages:review}, null, 1) + '\n');
console.log('Stage review: ' + review.map(stage => stage.questions.length).join(' + ') + ' questions.');
