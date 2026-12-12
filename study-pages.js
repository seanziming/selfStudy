function lesson11State(id) {
  return saved.lesson11[id] || { answers: [], checked: false };
}

function normalizedAnswer(value = '') {
  return value.trim().normalize('NFC').toLocaleLowerCase('lv').replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
}

function lesson11Result(unit, state) {
  let correct = 0;
  let objectiveCount = 0;
  let missing = 0;
  const marks = unit.questions.map((question, index) => {
    const response = state.answers[index] || '';
    const empty = !response.trim();
    if (empty) missing += 1;
    if (question.type === 'open') return { empty };
    objectiveCount += 1;
    const match = !empty && (question.type === 'fill'
      ? normalizedAnswer(response) === normalizedAnswer(question.correct)
      : Number(response) === question.correct);
    if (match) correct += 1;
    return { empty, match };
  });
  return { correct, objectiveCount, missing, marks, complete: state.checked && !missing && correct === objectiveCount };
}

function lesson11Question(question, index, state, mark) {
  const number = index + 1;
  const id = 'lesson11-answer-' + number;
  const value = state.answers[index] || '';
  let control;
  if (question.type === 'choice') {
    control = `<fieldset><legend><span class="pill">${number}</span> ${h(question.prompt)}</legend>
      ${question.choices.map((choice, option) => `<label class="choice"><input type="radio" name="${id}" value="${option}" data-lesson11-answer="${index}" ${String(option) === value ? 'checked' : ''}><span lang="lv">${h(choice)}</span></label>`).join('')}</fieldset>`;
  } else {
    const label = `<label for="${id}"><span class="pill">${number}</span> <strong>${h(question.prompt)}</strong></label>`;
    if (question.type === 'select') {
      control = `${label}<select id="${id}" data-lesson11-answer="${index}" lang="lv"><option value="">选择一个地点</option>${question.choices.map((choice, option) => `<option value="${option}" ${String(option) === value ? 'selected' : ''}>${h(choice)}</option>`).join('')}</select>`;
    } else if (question.type === 'open') {
      control = `${label}<textarea id="${id}" data-lesson11-answer="${index}" lang="lv" spellcheck="false" placeholder="写下你的回答">${h(value)}</textarea>`;
    } else {
      control = `${label}<input type="text" id="${id}" data-lesson11-answer="${index}" lang="lv" autocomplete="off" spellcheck="false" value="${h(value)}" placeholder="输入拉脱维亚语">`;
    }
  }
  const feedback = question.type === 'open'
    ? `<strong>${mark.empty ? '未作答 · ' : ''}参考表达</strong><p lang="lv">${h(question.sample)}</p><p>${h(question.reason)}</p>`
    : `<strong>${mark.match ? '正确 ✓' : mark.empty ? '未作答' : '再试试'}</strong>
       <p>答案：<span lang="lv">${h(question.choices ? question.choices[question.correct] : question.correct)}</span>。 ${h(question.reason)}</p>`;
  return `<div class="card lesson-question" data-question="${index}">${control}
    ${state.checked ? `<div class="feedback ${mark.match ? 'lesson-feedback-good' : ''}" data-lesson11-feedback>${feedback}</div>` : ''}</div>`;
}

function lesson11Page(task) {
  const unit = lesson11.find(item => item.id === task) || lesson11[0];
  const selected = lesson11.indexOf(unit);
  const state = lesson11State(unit.id);
  const result = lesson11Result(unit, state);
  const completed = lesson11.filter(item => lesson11Result(item, lesson11State(item.id)).complete).length;
  const savedChanges = result.missing < unit.questions.length;
  const hasOpen = unit.questions.some(question => question.type === 'open');
  const summary = state.checked
    ? [result.objectiveCount ? `客观题答对 ${result.correct} / ${result.objectiveCount}` : '', hasOpen ? '开放题请对照参考表达' : '', result.missing ? `${result.missing} 题未作答` : result.complete ? '本组已完成 ✓' : '修改后可再检查'].filter(Boolean).join(' · ')
    : savedChanges ? '已保存作答，检查后查看解析。' : '写完后检查答案。';
  return `
    <section class="study-lead">
      <div><h2>第 11 课互动练习</h2><p>按课件的 10 个任务练习。答案和进度保存在当前浏览器。</p></div>
      <div class="study-progress"><span>${completed} / ${lesson11.length} 组完成</span><progress max="${lesson11.length}" value="${completed}" aria-label="第 11 课完成进度"></progress></div>
    </section>
    <div class="lesson-workspace">
      <nav class="card lesson-menu" aria-label="第 11 课练习目录">
        ${lesson11.map((item, index) => {
          const itemState = lesson11State(item.id);
          const done = lesson11Result(item, itemState).complete;
          return `<a href="#classroom/01/${item.id}" ${item === unit ? 'aria-current="page"' : ''}>
            <span class="lesson-menu-number">${index + 1}</span><span>${item.title}</span><span class="good" aria-label="${done ? '已完成' : ''}">${done ? '✓' : ''}</span></a>`;
        }).join('')}
      </nav>
      <section class="lesson-work${unit.image ? ' lesson-visual-work' : ''}">
        <div class="card lesson-intro">
          <div class="row-title"><h2>${h(unit.title)}</h2><span class="pill">${h(unit.type)}</span></div>
          <p>${h(unit.instruction)}</p>
          ${unit.example ? `<p class="example" lang="lv">${h(unit.example)}</p>` : ''}
          ${unit.image ? `<a class="material-image" href="${h(unit.image)}" target="_blank" rel="noopener"><img src="${h(unit.image)}" alt="${h(unit.alt)}"></a>` : ''}
          ${unit.passage ? `<p class="example reading-passage" lang="lv">${h(unit.passage)}</p>` : ''}
          ${unit.id === 'cases' ? '<a class="text-link" href="#grammar/cases">查名词变格 →</a>' : ''}
        </div>
        <form data-form="lesson11" data-unit="${unit.id}" class="stack">
          ${unit.questions.some(question => ['fill','open'].includes(question.type))
            ? `<div class="lesson-keyboard"><small>特殊字符 · 插入到当前答案</small>${letters('lesson11-active')}</div>` : ''}
          ${unit.questions.map((question, index) => lesson11Question(question, index, state, result.marks[index])).join('')}
          <div class="card lesson-submit">
            <div class="buttons"><button class="action primary">检查本组答案</button>
              ${selected < lesson11.length - 1 ? link('下一组', '#classroom/01/' + lesson11[selected + 1].id, 'secondary', 'arrow') : link('回到第 1 组', '#classroom/01/fruit')}</div>
            <p id="lesson11-result" class="${result.complete ? 'good' : 'muted'}" tabindex="-1" aria-live="polite">${summary}</p>
          </div>
        </form>
      </section>
    </div>`;
}

function grammarPage(id) {
  const topic = grammarTopics.find(item => item[0] === id);
  const references = `<section class="card lesson-nav"><h3>语法参考</h3><div class="buttons lesson-nav">${link('Laipa 12 章课本对照', '#a1')}${link('G1 课程表', '#classroom/08')}${grammarSources.map(([title, url]) => external(title, url)).join('')}</div></section>`;
  if (!topic) {
    return head('A1 语法专区', '30 个主题 · 每个主题 6 题。先看中文拆句，再用选择和填空检查自己会不会用。', '语法') +
      `<div class="fields"><label>搜索语法<input id="grammar-search" type="search" placeholder="位置格、过去时、lokatīvs…" autocomplete="off"></label></div>
      <p class="muted" id="grammar-count" aria-live="polite">${grammarTopics.length} 个主题</p>
      ${grammarGroups.map((group, index) => `<section class="section" data-grammar-group><div class="section-heading"><h2>${group}</h2></div>
        <div class="grid three">${grammarTopics.filter(item => item[1] === index).map(([key, , title, lv, lessonsRef]) => `<a class="card card-link grammar-card" data-grammar-topic="${key}" href="#grammar/${key}"><span class="arr">${svg('arrow')}</span><h3>${h(title)}</h3><p lang="lv" class="latin">${h(lv)}</p><small>${h(lessonsRef)} · 6 题</small></a>`).join('')}</div></section>`).join('')}
      ${references}`;
  }
  const [key, group, title, lv, lessonsRef, rules, examples] = topic;
  const guide = grammarPractice[key];
  const bookChapters = laipaBook.flatMap((unit, index) => unit[5].includes(key) ? [[index + 1, unit[1]]] : []);
  const caseTable = key === 'cases' ? `<section class="card section"><h2>六类名词的单数变格例子</h2><div class="table-wrap">
    <table class="res-table case-table"><thead><tr>${['类别','主格 kas','属格 kā','与格 kam','宾格 ko','位置格 kur'].map(cell => `<th scope="col">${cell}</th>`).join('')}</tr></thead>
    <tbody>${[
      ['galds','galda','galdam','galdu','galdā'],
      ['skapis','skapja','skapim','skapi','skapī'],
      ['tirgus','tirgus','tirgum','tirgu','tirgū'],
      ['māja','mājas','mājai','māju','mājā'],
      ['upe','upes','upei','upi','upē'],
      ['nakts','nakts','naktij','nakti','naktī'],
    ].map((row, index) => `<tr><th scope="row">第 ${index + 1} 类</th>${row.map(cell => `<td lang="lv">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </div></section>` : '';
  return head(h(title), `${h(lv)} · ${h(lessonsRef)}`, grammarGroups[group]) + `
    <div class="buttons material-actions">${button('开始 6 题自测','grammar-jump','primary')}${link('返回语法目录', '#grammar')}${['cases', 'locative', 'accusative', 'dative', 'genitive', 'prepositions'].includes(key) ? link('练第 11 课混合变格', '#classroom/01/cases') : ''}
    ${bookChapters.map(([number, name]) => link('Laipa ' + number + ' · ' + name, '#a1/' + number)).join('')}</div>
    <div class="grid two grammar-detail">
      <section class="card grammar-rule-card"><h2>中文讲解</h2><ol class="grammar-rules">${rules.map(rule => `<li>${h(rule)}</li>`).join('')}</ol></section>
      <section class="card grammar-walkthrough"><h2>分步拆句</h2><dl class="grammar-examples"><div><dt lang="lv">${h(guide.example[0])}</dt><dd>${h(guide.example[1])}</dd></div></dl>
        <ol class="grammar-steps">${guide.steps.map(step => `<li>${h(step)}</li>`).join('')}</ol></section>
    </div>
    <section class="card section grammar-reference"><h2>用法速查</h2><div class="table-wrap">
      <table class="res-table grammar-ref-table"><thead><tr><th scope="col">遇到的情况</th><th scope="col">怎么用</th><th scope="col">例句或词形</th></tr></thead>
      <tbody>${grammarReference[key].map(([when, rule, sample]) => `<tr><th scope="row">${h(when)}</th><td>${h(rule)}</td><td lang="lv">${h(sample)}</td></tr>`).join('')}</tbody></table>
      </div></section>${caseTable}
    <section class="card section"><h2>更多双语例句</h2><dl class="grammar-examples grammar-example-grid">${examples.map(([sentence, translation]) => `<div><dt lang="lv">${h(sentence)}</dt><dd>${h(translation)}</dd></div>`).join('')}</dl></section>
    ${grammarQuiz(topic)}${references}`;
}

function grammarWork(key) {
  return saved.grammarWork[key] || { answers: [], checked: [] };
}

function grammarQuestions(key) {
  return [grammarTopics.find(topic => topic[0] === key)[7], ...grammarPractice[key].questions];
}

function grammarCorrect(question, response) {
  if (!response?.trim()) return false;
  const [, choices, accepted] = question;
  return choices ? Number(response) === accepted : accepted.some(value => normalizedAnswer(response) === normalizedAnswer(value));
}

function grammarFeedback(question, response) {
  const [, choices, accepted, reason] = question;
  const right = grammarCorrect(question, response);
  const solution = choices ? choices[accepted] : accepted.join(' / ');
  return `<strong class="${right ? 'good' : 'bad'}">${right ? '正确 ✓' : '再试试'}</strong>
    <p>答案：<b>${h(solution)}</b></p><p>${h(reason)}</p>`;
}

function grammarQuiz(topic) {
  const key = topic[0];
  const state = grammarWork(key);
  const questions = grammarQuestions(key);
  const items = questions.map((question, index) => {
    const [prompt, choices] = question;
    const id = 'grammar-answer-' + index;
    const value = state.answers[index] || '';
    const checked = Boolean(state.checked[index]);
    const order = choices ? choices.map((_, option) => option) : [];
    if ((grammarTopics.indexOf(topic) + index) % 2) order.reverse();
    const control = choices
      ? `<fieldset><legend>${h(prompt)}</legend>${order.map(option => `<label class="choice"><input type="radio" name="${id}" value="${option}" data-grammar-answer="${index}" ${String(option) === value ? 'checked' : ''}><span>${h(choices[option])}</span></label>`).join('')}</fieldset>`
      : `<label class="grammar-fill-label" for="${id}">${h(prompt)}</label><input id="${id}" type="text" data-grammar-answer="${index}" lang="lv" autocomplete="off" spellcheck="false" placeholder="输入答案" value="${h(value)}">`;
    return `<article class="card grammar-question" data-grammar-question="${index}">
      <div class="grammar-question-label"><span>第 ${index + 1} 题</span><span class="pill">${choices ? '选择' : '填空'}</span></div>
      ${control}<div class="buttons lesson-nav">${button('检查本题','grammar-check','secondary',`data-index="${index}" aria-label="检查第 ${index + 1} 题"`)}</div>
      <div class="feedback" data-grammar-feedback aria-live="polite" ${checked ? '' : 'hidden'}>${checked ? grammarFeedback(question,value) : ''}</div>
    </article>`;
  }).join('');
  return `<form class="section" id="grammar-quiz" data-form="grammar" data-topic="${key}">
    <div class="section-heading"><div><h2>6 道语法测试题</h2><p>可以逐题检查，也可以答完统一批改。拼写题会检查拉脱维亚语变音符号。</p></div></div>
    <div class="lesson-keyboard"><small>特殊字符 · 点击可插入当前填空</small>${letters('grammar-active')}</div>
    <div class="grid two grammar-questions">${items}</div>
    <div class="card grammar-result"><div class="buttons"><button type="submit" class="action primary">批改全部</button>${button('清空并重做','grammar-reset')}</div>
      <p class="muted" data-grammar-summary tabindex="-1" aria-live="polite">${grammarSummary(key)}</p></div>
  </form>`;
}

function grammarSummary(key) {
  const state = grammarWork(key);
  const questions = grammarQuestions(key);
  const answered = questions.filter((_, index) => state.answers[index]?.trim()).length;
  const checked = questions.filter((_, index) => state.checked[index]).length;
  const correct = questions.filter((question, index) => state.checked[index] && grammarCorrect(question, state.answers[index])).length;
  return checked ? `已答 ${answered} / ${questions.length} · 已批改 ${checked} 题 · 答对 ${correct} 题` : `已答 ${answered} / ${questions.length}`;
}

function submitGrammarPractice(form, only) {
  const key = form.dataset.topic;
  const questions = grammarQuestions(key);
  const state = grammarWork(key);
  const indices = only === undefined ? questions.map((_, index) => index) : [only];
  const answered = indices.filter(index => state.answers[index]?.trim());
  if (!answered.length) return flash(only === undefined ? '请先完成至少一题。' : '请先选择或填写答案。');
  for (const index of answered) {
    state.checked[index] = true;
    const feedback = form.querySelector(`[data-grammar-question="${index}"] [data-grammar-feedback]`);
    feedback.innerHTML = grammarFeedback(questions[index], state.answers[index]);
    feedback.hidden = false;
  }
  saved.grammarWork[key] = state;
  persist();
  const summary = form.querySelector('[data-grammar-summary]');
  summary.textContent = grammarSummary(key);
  if (only === undefined) summary.focus();
}

function installStudyPages() {
  const grammarText = Object.fromEntries(grammarTopics.map(item => [item[0], fold(item.slice(2).flat(Infinity).join(' '))]));
  main.addEventListener('input', ({ target }) => {
    if (target.id === 'grammar-search') {
      const tokens = fold(target.value).trim().split(/\s+/).filter(Boolean);
      let total = 0;
      for (const section of main.querySelectorAll('[data-grammar-group]')) {
        let matches = 0;
        for (const card of section.querySelectorAll('[data-grammar-topic]')) {
          card.hidden = !tokens.every(token => grammarText[card.dataset.grammarTopic].includes(token));
          if (!card.hidden) matches += 1;
        }
        section.hidden = !matches;
        total += matches;
      }
      document.getElementById('grammar-count').textContent = total ? `${total} 个匹配主题` : '没有找到匹配的语法主题。';
    }
    if (target.hasAttribute('data-grammar-answer')) {
      const form = target.form;
      const key = form.dataset.topic;
      const state = grammarWork(key);
      const index = Number(target.dataset.grammarAnswer);
      state.answers[index] = target.value;
      state.checked[index] = false;
      saved.grammarWork[key] = state;
      target.closest('[data-grammar-question]').querySelector('[data-grammar-feedback]').hidden = true;
      form.querySelector('[data-grammar-summary]').textContent = grammarSummary(key);
      persist();
    }
    if (!target.hasAttribute('data-lesson11-answer')) return;
    const form = target.closest('form');
    const unit = form.dataset.unit;
    const state = lesson11State(unit);
    state.answers[Number(target.dataset.lesson11Answer)] = target.value;
    if (state.checked) {
      state.checked = false;
      form.querySelectorAll('[data-lesson11-feedback]').forEach(feedback => { feedback.hidden = true; });
      form.querySelector('#lesson11-result').textContent = '已修改答案，请重新检查。';
    }
    saved.lesson11[unit] = state;
    persist();
  });
  main.addEventListener('focusin', ({ target }) => {
    if (target.matches('input[type="text"][data-lesson11-answer], textarea[data-lesson11-answer], input[type="text"][data-grammar-answer]')) {
      target.form.dataset.editing = target.id;
    }
  });
  main.addEventListener('click', event => {
    const action = event.target.closest('[data-action^="grammar-"]');
    if (!action) return;
    const form = action.form;
    if (action.dataset.action === 'grammar-jump') {
      const quiz = document.getElementById('grammar-quiz');
      quiz.scrollIntoView();
      quiz.querySelector('input').focus({ preventScroll: true });
    }
    if (action.dataset.action === 'grammar-check') submitGrammarPractice(form, Number(action.dataset.index));
    if (action.dataset.action === 'grammar-reset') {
      delete saved.grammarWork[form.dataset.topic];
      persist();
      render();
      const quiz = document.getElementById('grammar-quiz');
      quiz.scrollIntoView();
      quiz.querySelector('input').focus({ preventScroll: true });
    }
  });
}
