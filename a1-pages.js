function laipaPage(number) {
  if (number === 'start') return beginnerStartPage();
  const index = Number(number) - 1;
  const unit = laipaBook[index];
  if (!unit) {
    return head('从第一句到 A1 考场', '逐章对照 2014 年《Laipa A1》学生课本和 e-Laipa A1。先学本章单词，再做四项训练。', 'A1 学习路线') +
      `<div class="buttons material-actions">${link('进入 A1 单词专区', '#vocabulary', 'primary')}${link('复习 A1 语法', '#grammar')}${link('进入模拟考场', '#mock')}</div>
      <div class="grid three">${laipaBook.map(([lv, title, pages, topics], chapter) => `<a class="card card-link" href="#a1/${chapter + 1}"><span class="arr">${svg('arrow')}</span><span class="pill">第 ${chapter + 1} 章 · ${pages} 页</span><h3 class="lesson-block">${h(title)}</h3><p lang="lv" class="latin">${h(lv)}</p><p>${h(topics)}</p></a>`).join('')}</div>
      <section class="card section"><h2>书末复习</h2><p>课本语法附录从印刷页 157 开始，后面还有词表和自测答案。用下方入口按语法主题复习，或按章节打开 e-Laipa 的练习。</p>
        <div class="buttons lesson-nav">${link('中文语法专区', '#grammar')}${external('e-Laipa A1 官方入口', laipaRoot + laipaBook[0][6])}</div></section>`;
  }
  const [lv, title, pages, topics, tip, grammar, linkId, tabs, counts] = unit;
  return head(h(title), `${h(lv)} · 2014 年版课本印刷页 ${pages}`, `Laipa A1 · 第 ${number} 章`) +
    `<div class="buttons material-actions">${link('返回 12 章路线', '#a1')}${link('复习本章单词', '#vocabulary/' + number, 'primary')}${external('打开 e-Laipa 本章', laipaRoot + linkId)}</div>
    <div class="grid two"><section class="card"><h2>学习要点</h2><p>${h(topics)}</p><p>${h(tip)}</p>
    <div class="buttons lesson-nav">${grammar.map(id => link(grammarTopics.find(item => item[0] === id)[2], '#grammar/' + id)).join('')}</div></section>
    <section class="card"><h2>e-Laipa 配套练习</h2><div class="laipa-links">
      ${tabs.split(' ').map((id, i) => external(laipaSections[i] + ' · ' + counts[i] + ' 个练习', laipaRoot + id)).join('')}
      ${external('官方词表 PDF', `https://elaipa.lv/service/download.php?directory=VarduSaraksts&root=a1uzd&file=${number}_1.pdf`)}
      ${external('官方语法汇总 PDF', `https://elaipa.lv/service/download.php?directory=GramatiskasApkopokums&root=a1uzd&file=${number}_1.pdf`)}
      ${external('官方章末自测', `https://maciunmacies.valoda.lv/speles/Laipa/a1uzd/${number}_1.html`)}
    </div></section></div>
    <section class="section"><div class="section-heading"><div><h2>本章四项训练</h2><p>用新编情景练习，再对照答案和中文解析。</p></div></div>
      <div class="grid four">${skillCards('/' + number)}</div></section>
    <div class="buttons lesson-nav">${index ? link('上一章', '#a1/' + index) : ''}${index < laipaBook.length - 1 ? link('下一章', '#a1/' + (index + 2), 'primary', 'arrow') : link('进入模拟考场', '#mock', 'primary', 'arrow')}</div>`;
}

function beginnerStartPage() {
  return head('零基础的第一天', '用大约 15 分钟练会打招呼、说名字和说自己住在哪里。', '从第一句到 A1 考场') +
    `<div class="grid two">
      <section class="card"><span class="pill">3 分钟 · 听和模仿</span><h2 class="lesson-block">先把第一句说出口</h2>
        <p class="example" lang="lv">Labdien! Mani sauc Anna.</p><p>您好！我叫安娜。</p>
        <p>先听慢速，再听正常速度。跟读两遍，把 Anna 换成自己的名字。</p><div class="buttons lesson-nav">
          ${audioButton('听第一句话', a1Vocabulary[0].lv, 'a1-word-' + a1Vocabulary[0].id)}
          ${audioButton('听完整例句', lessons[0].example, 'lesson-0')}</div></section>
      <section class="card"><span class="pill">5 分钟 · 认词</span><h2 class="lesson-block">只记五个马上能用的词</h2>
        <p class="example" lang="lv">Labdien! · Paldies! · Lūdzu! · vārds · uzvārds</p><p>您好 · 谢谢 · 请 · 名 · 姓</p>
        <p>先遮住中文回想一遍，再浏览第一章词汇。遇到报名表，试着区分 vārds 和 uzvārds。</p><div class="buttons lesson-nav">${link('打开第一章单词', '#vocabulary/1')}</div></section>
      <section class="card"><span class="pill">4 分钟 · 学一个句型</span><h2 class="lesson-block">说出自己住在哪儿</h2>
        <p class="example" lang="lv">Kur tu dzīvo? — Es dzīvoju Rīgā.</p><p>你住在哪里？——我住在里加。</p>
        <p>先记住整句。想了解 Rīga 为什么变成 Rīgā，打开位置格，看一遍拆句，再做前两题。</p><div class="buttons lesson-nav">${link('看位置格的中文拆句', '#grammar/locative')}</div></section>
      <section class="card"><span class="pill">3 分钟 · 说和写</span><h2 class="lesson-block">用自己的信息练一遍</h2>
        <p>不看例句，说出问候、姓名和城市。再写下来，对照参考句检查大小写和长音。姓名可用虚构信息练习。</p>
        <div class="buttons lesson-nav">${link('练初次见面口语', '#practice/speaking/1')}${link('练报名卡写作', '#practice/writing/1')}</div></section>
    </div>
    <section class="card section"><h2>怎么知道自己可以继续了</h2>
      <p>能独立说出问候、姓名、住处，就接着学第一章。下次打开时先尝试再说一次，再做一次词义或拼写自测。</p>
      <div class="buttons lesson-nav">${link('继续 Laipa 第 1 章', '#a1/1', 'primary', 'arrow')}${link('查看全部 12 章', '#a1')}</div></section>`;
}

let a1Quiz = null;
let a1WordLimit = 32;

function vocabularyPage(number) {
  const scope = laipaBook[Number(number) - 1] ? Number(number) - 1 : -1;
  const wordPool = a1Vocabulary.filter(word => scope === -1 || word.chapter === scope);
  const known = wordPool.filter(word => Object.values(saved.a1Vocabulary[word.id] || {}).some(Boolean)).length;
  const retry = wordPool.filter(word => Object.values(saved.a1Vocabulary[word.id] || {}).includes(false)).length;
  const scopeName = scope === -1 ? '全部 12 章' : laipaBook[scope][1];
  if (a1Quiz?.scope === scope) return vocabularyTestPage(scopeName);
  return head('A1 单词专区', '先按主题听音认词，再做词义选择和拼写自测。统计只计本词库中实际答过的词。', 'LAIPA A1') +
    `<div class="grid two vocab-dashboard">
      <section class="card"><h2>词汇自测</h2><p>${h(scopeName)} · ${wordPool.length} 个词和短语</p>
        <div class="fields lesson-nav">
          <label>测试范围<select id="a1-scope"><option value="">全部 12 章</option>${laipaBook.map((unit, i) => `<option value="${i+1}" ${scope === i ? 'selected' : ''}>${i+1}. ${h(unit[1])}</option>`).join('')}</select></label>
          <label>题型<select id="a1-test-kind"><option value="meaning">看拉语选中文</option><option value="spelling">看中文写拉语</option></select></label>
          <label>题量<select id="a1-test-size"><option>20</option><option>10</option><option>40</option></select></label>
        </div><div class="buttons">${button('开始自测','a1-vocab-start','primary',`data-scope="${scope}"`)}
          ${retry ? button('复测错词','a1-vocab-start','secondary',`data-scope="${scope}" data-retry`) : ''}</div>
      </section>
      <section class="card"><h2>我的词汇记录</h2><div class="stats">
        <div class="stat"><b>${wordPool.length}</b><span>本范围词量</span></div>
        <div class="stat"><b>${known}</b><span>已答对的词</span></div>
        <div class="stat"><b>${retry}</b><span>待复测的词</span></div>
      </div><progress value="${known}" max="${wordPool.length}" aria-label="词汇学习进度"></progress>
      ${saved.a1VocabularyRuns.length ? `<p>最近一次自测 · ${saved.a1VocabularyRuns.at(-1).correct} / ${saved.a1VocabularyRuns.at(-1).total}</p>` : '<p>完成一次自测后，在这里查看结果。</p>'}
      <p><a class="text-link" href="#words">复习原有间隔词卡 →</a></p></section>
    </div>
    <section class="section"><div class="section-heading"><div><h2>浏览词汇</h2><p>可搜中文、拉脱维亚语或不带变音符号的拼写。</p></div></div>
      <div class="fields"><label>搜索单词<input type="search" id="a1-word-search" autocomplete="off" placeholder="例如：火车、vilciens"></label></div>
      <div id="a1-word-list" data-scope="${scope}">${vocabularyList(scope, '')}</div></section>`;
}

function vocabularyList(scope, query) {
  const terms = fold(query).trim().split(/\s+/).filter(Boolean);
  const all = a1Vocabulary.filter(word => (scope === -1 || word.chapter === scope) &&
    terms.every(term => fold(word.lv + ' ' + word.zh).includes(term)));
  return `<p class="muted" aria-live="polite">${all.length} 个匹配词汇</p>
    <div class="grid two lesson-nav">${all.slice(0, a1WordLimit).map(word => `<article class="card vocab-entry"><div><h3 lang="lv">${h(word.lv)}</h3><p>${h(word.zh)}</p><small>第 ${word.chapter + 1} 章 · ${h(laipaBook[word.chapter][1])}</small></div>
      <div class="buttons">${audioButton('听发音', word.lv, 'a1-word-' + word.id)}</div></article>`).join('')}</div>
    ${all.length > a1WordLimit ? `<div class="buttons lesson-nav">${button('显示更多单词','a1-vocab-more')}</div>` : ''}`;
}

function shuffled(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startVocabularyTest(scope, kind, size, retry) {
  const pool = a1Vocabulary.filter(word => (scope === -1 || scope === word.chapter) &&
    (!retry || saved.a1Vocabulary[word.id]?.[kind] === false));
  if (!pool.length) return flash('这个题型目前没有需要复测的词。');
  const questions = shuffled(pool).slice(0, size).map(word => {
    const distractors = shuffled(a1Vocabulary.filter(other => other.chapter === word.chapter && other.zh !== word.zh));
    const choices = shuffled([word.zh, ...new Set(distractors.map(other => other.zh).slice(0, 3))]);
    return { word, choices };
  });
  a1Quiz = { scope, kind, questions, answers: [] };
  render(true);
}

function vocabularyTestPage(scopeName) {
  const test = a1Quiz;
  const current = test.answers.length;
  const total = test.questions.length;
  const spelling = test.kind === 'spelling';
  if (current === total) {
    const correct = test.answers.filter(row => row.correct).length;
    return head('词汇自测结果', `${scopeName} · ${spelling ? '拼写' : '词义'} · 答对 ${correct} / ${total}`, 'A1 单词') +
      `<div class="buttons material-actions">${button('返回单词专区','a1-vocab-end','primary')}</div>
      <section class="stack">${test.answers.map(({ word, response, correct: right }) => `<article class="card"><h3 lang="lv">${h(word.lv)}</h3><p>${h(word.zh)}</p>
        <p class="${right ? 'good' : 'bad'}">${right ? '正确 ✓' : `你的答案：${h(response || '未作答')}`}</p>
        <div class="buttons lesson-nav">${audioButton('听发音',word.lv,'a1-word-'+word.id)}</div></article>`).join('')}</section>`;
  }
  const { word, choices } = test.questions[current];
  return head('A1 词汇自测', `${scopeName} · 第 ${current + 1} / ${total} 题`, 'A1 单词') +
    `<form class="card focus-card exercise" data-form="a1-vocabulary">
      <progress value="${current}" max="${total}" aria-label="词汇自测进度"></progress>
      ${spelling ? `<h2 class="lesson-block">${h(word.zh)}</h2><label for="a1-spelling">写出拉脱维亚语</label>
        <div class="fields"><input id="a1-spelling" name="answer" lang="lv" autocomplete="off" spellcheck="false"></div>${letters('a1-spelling')}`
        : `<h2 class="lesson-block latin" lang="lv">${h(word.lv)}</h2>${options(['选择正确的中文意思',choices], 'meaning')}`}
      <div class="buttons"><button class="action primary">${current + 1 === total ? '查看成绩' : '下一题'}</button>
        ${button('跳过','a1-vocab-skip')}${button('退出本次自测','a1-vocab-end')}</div>
    </form>`;
}

function submitVocabularyTest(form, skip = false) {
  const test = a1Quiz;
  const { word, choices } = test.questions[test.answers.length];
  const spelling = test.kind === 'spelling';
  const data = skip ? null : new FormData(form);
  const response = skip ? '' : spelling ? data.get('answer').trim() : choices[Number(data.get('meaning') ?? -1)] || '';
  if (!response && !skip) return flash('请先答题，或点「跳过」。');
  const correct = spelling ? normalizedAnswer(response) === normalizedAnswer(word.lv) : response === word.zh;
  test.answers.push({ word, response, correct });
  const previous = saved.a1Vocabulary[word.id] || {};
  saved.a1Vocabulary[word.id] = { ...previous, [test.kind]: correct };
  if (test.answers.length === test.questions.length) {
    saved.a1VocabularyRuns.push({ correct:test.answers.filter(answer => answer.correct).length,total:test.answers.length });
    saved.a1VocabularyRuns = saved.a1VocabularyRuns.slice(-12);
  }
  persist();
  render(true);
  if (spelling) document.getElementById('a1-spelling')?.focus({ preventScroll:true });
}

function installA1Pages() {
  const updateWords = () => {
    const list = document.getElementById('a1-word-list');
    list.innerHTML = vocabularyList(Number(list.dataset.scope), document.getElementById('a1-word-search').value);
  };
  main.addEventListener('change', ({target}) => {
    if (target.id === 'a1-scope') {
      a1WordLimit = 32;
      location.hash = target.value ? 'vocabulary/' + target.value : 'vocabulary';
    }
    if (target.id === 'a1-practice-chapter') location.hash = 'practice/' + target.dataset.skill + (target.value ? '/' + target.value : '');
  });
  main.addEventListener('input', ({target}) => {
    if (target.id !== 'a1-word-search') return;
    a1WordLimit = 32;
    updateWords();
  });
  main.addEventListener('click', event => {
    const button = event.target.closest('[data-action^="a1-vocab-"]');
    if (!button) return;
    if (button.dataset.action === 'a1-vocab-start') startVocabularyTest(Number(button.dataset.scope),
      document.getElementById('a1-test-kind').value, Number(document.getElementById('a1-test-size').value), button.hasAttribute('data-retry'));
    if (button.dataset.action === 'a1-vocab-skip') submitVocabularyTest(button.closest('form'), true);
    if (button.dataset.action === 'a1-vocab-end') { a1Quiz = null; render(true); }
    if (button.dataset.action === 'a1-vocab-more') { a1WordLimit += 32; updateWords(); }
  });
}
