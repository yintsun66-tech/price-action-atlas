/* Six review questions for the selected stage, two from each of its lessons, in mixed order.
   Answers stay on this page: nothing is stored and nothing is marked as read. */
(root => {
  'use strict';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  function shuffle(list, random) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }
  /** Two questions from every lesson, avoiding the previous set where the pool allows it. */
  function pick(questions, random = Math.random, previous = []) {
    const lessons = [...new Set(questions.map(item => item.article))], seen = new Set(previous.map(item => item.question));
    const chosen = lessons.flatMap(id => {
      const pool = shuffle(questions.filter(item => item.article === id), random);
      return [...pool.filter(item => !seen.has(item.question)), ...pool.filter(item => seen.has(item.question))].slice(0, 2);
    });
    return shuffle(chosen, random);
  }
  function questionHTML(item, index, answer) {
    const answered = Number.isInteger(answer), right = answer === item.answerIndex;
    return '<fieldset class="pa-question"><legend>' + (index + 1) + '．' + escape(item.question) + '</legend><div class="pa-choices">'
      + item.choices.map((choice, i) => '<button type="button" data-review-question="' + index + '" data-review-choice="' + i + '" aria-pressed="' + (answer === i) + '"><span>' + String.fromCharCode(65 + i) + '</span>' + escape(choice) + '</button>').join('') + '</div>'
      + (answered ? '<div class="pa-answer ' + (right ? 'is-correct' : '') + '" role="status"><strong>' + (right ? '答對了' : '再看一次') + ' · 答案是 ' + String.fromCharCode(65 + item.answerIndex) + '</strong><p>' + escape(item.explanation) + '</p><p><a href="#read/' + escape(item.article) + '">回到〈' + escape(item.title) + '〉→</a></p></div>'
        : '<p class="pa-answer-pending">選一個答案，查看理由。</p>') + '</fieldset>';
  }
  /** What the reader sees after the last answer: the score, and which lessons to read again. */
  function resultHTML(items, answers) {
    if (items.some((_, i) => !Number.isInteger(answers[i]))) return '<p class="stage-review-count" role="status">已作答 ' + items.filter((_, i) => Number.isInteger(answers[i])).length + ' / ' + items.length + ' 題</p>';
    const wrong = items.filter((item, i) => answers[i] !== item.answerIndex), lessons = [...new Map(wrong.map(item => [item.article, item.title]))];
    return '<div class="stage-review-result" role="status"><strong>答對 ' + (items.length - wrong.length) + ' / ' + items.length + ' 題</strong>'
      + (lessons.length ? '<p>可以重讀：' + lessons.map(([id, title]) => '<a href="#read/' + escape(id) + '">' + escape(title) + '</a>').join('、') + '</p>' : '<p>六題都答對。換一組題目，或接著讀下一個階段。</p>')
      + '<p>題目只檢查有沒有讀懂文章，和交易會不會賺錢無關。</p></div>';
  }
  root.AtlasStageReview = Object.freeze({pick, questionHTML, resultHTML});
  if (typeof document === 'undefined') return;
  const box = document.getElementById('atlas-stage-review'), stages = document.getElementById('atlas-learning-stages');
  if (!box || !stages) return;
  let data = null, shown = null, items = [], answers = [];
  const selected = () => stages.querySelector('[aria-pressed="true"]')?.dataset.mapStage || null;
  const number = id => String([...stages.querySelectorAll('[data-map-stage]')].findIndex(button => button.dataset.mapStage === id) + 1);
  function start() {
    box.innerHTML = '<div class="stage-review-start"><div><strong>第 ' + number(selected()) + ' 階段複習題</strong><p>三篇各出兩題，混在一起。讀完再做；答案只留在這一頁。</p></div><button type="button" class="btn secondary" data-review-start>開始作答</button></div>';
  }
  function draw(focus) {
    box.innerHTML = '<section class="pa-quiz stage-review-quiz" aria-label="階段複習題"><div class="stage-review-start"><div><strong tabindex="-1" id="stage-review-title">第 ' + number(shown) + ' 階段複習題</strong><p>選擇後會顯示理由，以及題目來自哪一篇。</p></div><button type="button" class="btn secondary" data-review-start>換一組題目</button></div>'
      + items.map((item, i) => questionHTML(item, i, answers[i])).join('') + resultHTML(items, answers) + '</section>';
    if (focus) box.querySelector(focus)?.focus({preventScroll:true});
  }
  box.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('[data-review-start]')) {
      button.disabled = true;
      try {
        data ??= await fetch('reading/stage-review.json', {cache:'no-cache'}).then(response => { if (!response.ok) throw new Error(response.status); return response.json(); });
        const id = selected(), stage = data.stages.find(item => item.id === id);
        items = pick(stage.questions, Math.random, shown === id ? items : []); answers = []; shown = id;
        draw('#stage-review-title');
      } catch {
        button.disabled = false;
        box.querySelector('p').textContent = '複習題暫時無法載入，請再按一次。';
      }
      return;
    }
    const index = Number(button.dataset.reviewQuestion);
    if (!Number.isInteger(index)) return;
    answers[index] = Number(button.dataset.reviewChoice);
    draw('[data-review-question="' + index + '"][data-review-choice="' + answers[index] + '"]');
  });
  /* Choosing another stage puts the invitation back; reading progress updates redraw the buttons but keep the stage. */
  let last = selected();
  new MutationObserver(() => { const now = selected(); if (now && now !== last) { last = now; shown = null; items = []; answers = []; start(); } }).observe(stages, {childList:true, subtree:true, attributes:true, attributeFilter:['aria-pressed']});
  if (last) start();
})(globalThis);
