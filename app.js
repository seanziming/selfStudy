'use strict';

const main = document.querySelector('main');
const nav = document.querySelector('nav');
const notice = document.querySelector('#notice');
const pages = { home: '首页', a1: 'A1 路线', learn: '课程', classroom: '课内资料', grammar: '语法', vocabulary: 'A1 单词', practice: '专项练习', mock: '模拟考', resources: '资源' };
const skillKeys = Object.keys(skills);
const skillMethods = {
  listening: ['先看题目在问时间、地点、价格还是人物。', '第一遍正常播放，先抓关键词；第二遍核对细节。跟不上时可用慢速。', '检查后对照原文，找出刚才漏听的词，再用正常速度听一遍。'],
  reading: ['先读题目，圈出它要问的关键信息。', '在短文里找对应的人名、时间或地点。遇到生词可以先跳过。', '选完回到原句确认，再看中文解析。'],
  writing: ['先把题目要求列成几条，例如时间、地点和原因。', '每条写一个短句。写完检查是否漏了任务要求，再检查变音符号。', '展开参考答案和自评清单，挑一句改成自己的表达。'],
  speaking: ['先想好一句开场和两条要说的信息。', '说完再听回放，检查关键的名字、时间或请求能否听清。', '听一次参考表达，换回自己的信息再说一遍。'],
};
const paths = {
  listening: '<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm18 0h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-5Z"/>',
  reading: '<path d="M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/>',
  writing: '<path d="m13 5 6 6M4 20l5-1 12-12a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15l-1 5Z"/>',
  speaking: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  play: '<path d="M8 5v14l12-7Z"/>',
};
const cardWords = lessons.flatMap((lesson, number) => lesson.words.map(([lv, zh], index) => ({ id: number * 100 + index, lv, zh, number })));
const localKey = 'riga-a1-study-v1';
const defaults = { lessons: [], cards: {}, wrong: {}, attempts: [], drafts: {}, lesson11: {}, a1Vocabulary: {}, a1VocabularyRuns: [], grammarWork: {} };
let saved;
try { saved = { ...defaults, ...JSON.parse(localStorage.getItem(localKey) || '{}') }; }
catch { saved = { ...defaults }; }
let wordIndex = 0;
let wordMode = 'all';
let wordFlipped = false;
let mock = null;
let playing = null;
let recording = null;
let noticeTimer;
let activeRoute = '';

function h(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function svg(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

function link(text, href, type = 'secondary', icon = '') {
  return `<a class="action ${type}" href="${h(href)}">${h(text)}${icon ? svg(icon) : ''}</a>`;
}

function button(text, action, type = 'secondary', attributes = '') {
  return `<button type="button" class="action ${type}" data-action="${action}" ${attributes}>${text}</button>`;
}

function external(text, href) {
  return `<a class="text-link" href="${h(href)}" target="_blank" rel="noopener noreferrer">${h(text)} ↗</a>`;
}

function head(title, description = '', eyebrow = '') {
  return `<div class="page-head"><div>${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}<h1>${title}</h1>${description ? `<p>${description}</p>` : ''}</div></div>`;
}

function flash(message) {
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 4200);
}

function persist() {
  try { localStorage.setItem(localKey, JSON.stringify(saved)); }
  catch { flash('浏览器禁用了本地存储，本次进度仅保留在当前页面。'); }
}

function skillCards(chapter = '') {
  return skillKeys.map(key => {
    const [zh, lv, description] = skills[key];
    return `<a class="card card-link" href="#practice/${key}${chapter}"><span class="arr">${svg('arrow')}</span><span class="icon ${key}">${svg(key)}</span><h3 class="skill-title">${zh}<span lang="lv">${lv}</span></h3><p>${description}</p></a>`;
  }).join('');
}

function home() {
  const completed = saved.lessons.length;
  const due = dueWords().length;
  return `
    <section class="hero"><img class="hero-photo" src="riga.webp" alt="" fetchpriority="high"><div class="hero-copy">
      <span class="hero-kicker">拉脱维亚语 A1 学习与备考</span>
      <h1 class="latin" lang="lv">Sveiki!</h1>
      <h2>从第一句到 A1 考场</h2>
      <p>沿《Laipa A1》12 章学习，练词汇、语法和听说读写，再用模拟考检查短板。</p>
      <div class="buttons">${link('零基础从这里开始', '#a1/start', 'primary', 'arrow')}${link('进入 12 章 A1 路线', '#a1')}</div>
    </div><span class="photo-label" lang="lv">Vecrīga · Latvija</span></section>
    <section class="section"><div class="section-heading"><div><h2>四项专项练习</h2><p>从日常场景练起，找出需要加强的单项。</p></div><a class="text-link" href="#mock">进入模拟考 →</a></div>
      <div class="grid four">${skillCards()}</div></section>
    <section class="section grid home-bottom">
      <div class="card"><h3>我的学习进度</h3><div class="stats"><div class="stat"><b>${completed}/${lessons.length}</b><span>完成课程</span></div><div class="stat"><b>${due}</b><span>到期词卡</span></div><div class="stat"><b>${saved.attempts.length}</b><span>已交模拟考</span></div></div>
        <progress value="${completed}" max="${lessons.length}" aria-label="课程完成进度"></progress><p><a class="text-link" href="#words/due">复习到期词卡</a> <span class="sep">/</span> <a class="text-link" href="#practice/wrong">打开错题本</a> <span class="sep">/</span> <a class="text-link" href="#classroom">复习课件</a></p></div>
      <div class="card exam-strip"><span class="eyebrow">VVPP · A1</span><h3>听、读、写、说各须达到 9 / 15</h3><p>正式 A1 每项满分 15 分。用 2026 年官方样题体验完整题量和评分标准。</p><a class="text-link" href="#resources">查看官方考试资料 →</a></div>
    </section>
    <section class="section"><div class="section-heading"><h2>四周复习路线</h2></div><div class="grid four">
      <article class="card"><small>第 1 周</small><h3>自我介绍与住处</h3><p>学 Laipa 第 1–4 章，识读表格，能介绍自己和家人。</p><p><a class="text-link" href="#a1/1">开始第一章 →</a></p></article>
      <article class="card"><small>第 2 周</small><h3>在城市里办事</h3><p>学第 5–8 章，练时间、交通、买东西和点餐。</p><p><a class="text-link" href="#a1/5">从交通开始 →</a></p></article>
      <article class="card"><small>第 3 周</small><h3>表达安排与需求</h3><p>学第 9–12 章，练预约、旅行、学习和工作。做一次词义或拼写自测。</p><p><a class="text-link" href="#vocabulary">检验词汇量 →</a></p></article>
      <article class="card"><small>第 4 周</small><h3>限时训练与正式样题</h3><p>分项检查薄弱点，再按 VIAA 样题的题量和时长练一套。</p><p><a class="text-link" href="#mock">查看模拟考场 →</a></p></article>
    </div></section>`;
}

function materialLabel(id) {
  return classroomTopics[Number(id) - 1][0];
}

function options([question, choices], name, numbering = '') {
  return `<fieldset><legend>${numbering ? `<span class="pill">${numbering}</span> ` : ''}${h(question)}</legend>${choices.map((choice, index) => `<label class="choice"><input type="radio" name="${name}" value="${index}"><span>${h(choice)}</span></label>`).join('')}</fieldset>`;
}

function learn(param) {
  const number = Number(param) - 1;
  const lesson = lessons[number];
  if (!lesson) {
    return head('从零开始', '八个主题课，包含中文语法提示、双语示例和随堂自测。', '课程') + `<div class="grid two">${lessons.map((item, index) => `<a class="card card-link" href="#learn/${index + 1}"><div class="lesson-meta"><span class="pill">第 ${index + 1} 课</span>${saved.lessons.includes(index) ? '<small class="good">已完成 ✓</small>' : ''}</div><h3>${item.title}</h3><p lang="lv" class="latin">${item.lv}</p><p>${item.goal}</p></a>`).join('')}</div>`;
  }
  return head(lesson.title, lesson.goal, `第 ${number + 1} 课 · ${lesson.lv}`) + `
    <div class="grid two">
      <section class="card"><h2>句型与语法</h2><p>${lesson.note}</p><div class="example" lang="lv">${h(lesson.example)}</div><p>${lesson.translation}</p>
        <div class="buttons lesson-nav">${audioButton('听例句', lesson.example, `lesson-${number}`)}</div></section>
      <section class="card"><h2>本课词汇</h2><table class="res-table"><thead><tr><th>拉脱维亚语</th><th>中文</th></tr></thead><tbody>${lesson.words.map(([word, zh]) => `<tr><td lang="lv">${h(word)}</td><td>${h(zh)}</td></tr>`).join('')}</tbody></table>
        <div class="buttons lesson-nav">${link('练本课词卡', '#words/' + (number + 1))}</div></section>
    </div>
    <form class="card section exercise" data-form="lesson" data-index="${number}">
      <h3>随堂自测</h3>${options(lesson.question, 'choice')}
      <div class="buttons"><button class="action primary">检查答案</button><span class="muted" data-lesson-status>${saved.lessons.includes(number) ? '本课已完成 ✓' : '答对后记为完成'}</span></div><div class="feedback" aria-live="polite" hidden></div></form>
    <section class="card section"><h3>对应课件</h3><div class="buttons lesson-nav">${lesson.materials.map(id => link(materialLabel(id), '#classroom/' + id)).join('')}</div></section>
    <div class="buttons lesson-nav">${link('返回课程', '#learn')}${number < lessons.length - 1 ? link('下一课', '#learn/' + (number + 2), 'primary', 'arrow') : link('开始专项练习', '#practice', 'primary', 'arrow')}</div>`;
}

function fold(value) {
  return String(value).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

function classroomPage(id, task) {
  const entry = classroom.find(item => item.id === id);
  if (!entry) {
    return head('课内资料', '13 份课件、作业和课程表。按标题、文件名或正文搜索。', '我的课堂') +
      `<div class="fields"><label>搜索课内资料<input id="material-search" type="search" placeholder="天气、gribu、动词…" autocomplete="off"></label></div>
      <p class="muted" id="material-count" aria-live="polite">${classroom.length} 份资料</p>
      <div class="grid three lesson-nav" id="material-list">${classroom.map((item, index) => `<a class="card card-link res-card" data-document="${item.id}" href="#classroom/${item.id}"><span class="pill">${item.kind}</span><h3>${classroomTopics[index][0]}</h3><p>${classroomTopics[index][1]}</p><small>${h(item.name)}</small></a>`).join('')}</div>`;
  }
  const interactive = id === '01';
  const drill = interactive ? null : classDrills.find(item => item[0] === id);
  const drillForm = drill ? `<form class="card exercise" data-form="material" data-index="${id}"><h3>课内自测</h3><label for="material-answer">${h(drill[1])}</label><div class="fields"><input id="material-answer" data-latvian autocomplete="off" spellcheck="false" required></div>${letters('material-answer')}<button class="action primary">检查答案</button><div class="feedback" aria-live="polite" hidden></div></form>` : '';
  const view = entry.blocks.map(([kind, value]) => {
    if (kind === 'image') return `<a class="material-image" href="${h(value)}" target="_blank" rel="noopener"><img src="${h(value)}" alt="课件插图，点击放大" loading="lazy"></a>`;
    if (kind === 'heading') return `<h3>${h(value)}</h3>`;
    if (kind === 'table') return `<div class="table-wrap"><table class="res-table"><tbody>${value.map((row, i) => `<tr>${row.map(cell => i === 0 ? `<th scope="col">${h(cell)}</th>` : `<td>${h(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return `<p lang="lv">${h(value)}</p>`;
  }).join('');
  return head(materialLabel(id), classroomTopics[Number(id) - 1][1], '课内资料') +
    `<div class="buttons material-actions">${link('返回资料列表', '#classroom')}<a class="action primary" href="${entry.url}" target="_blank" rel="noopener" download="${h(entry.name)}">打开或下载原件 · ${entry.kind}</a></div>${drillForm}
    ${entry.kind === 'PDF' ? `<details class="card exercise"><summary>预览原始字母表 PDF</summary><iframe class="pdf-frame" title="拉脱维亚语字母表" src="${entry.url}"></iframe></details>` : ''}
    ${interactive
      ? `${lesson11Page(task)}<details class="card document section"><summary>查看原文与插图</summary><small>${h(entry.name)}</small>${view}</details>`
      : `<section class="card document"><div class="row-title"><h2>原文与插图</h2><small>${h(entry.name)}</small></div>${view || '<p>请下载原件查看完整内容。</p>'}</section>`}`;
}

function dueWords() {
  return cardWords.filter(item => saved.cards[item.id] && saved.cards[item.id].due <= Date.now());
}

function words(param) {
  const mode = param === 'due' || lessons[Number(param) - 1] ? param : 'all';
  if (mode !== wordMode) {
    wordMode = mode;
    wordIndex = 0;
    wordFlipped = false;
  }
  const pool = mode === 'due' ? dueWords() : mode === 'all' ? cardWords : cardWords.filter(item => item.number === Number(mode) - 1);
  const tabs = `<div class="subnav"><a href="#words" ${mode === 'all' ? 'aria-current="page"' : ''}>所有词卡</a><a href="#words/due" ${mode === 'due' ? 'aria-current="page"' : ''}>到期复习（${dueWords().length}）</a></div>
    <div class="fields"><label>按主题筛选<select id="word-filter"><option value="all">所有主题</option>${lessons.map((lesson, index) => `<option value="${index + 1}" ${String(index + 1) === mode ? 'selected' : ''}>${lesson.title}</option>`).join('')}</select></label></div>`;
  const title = head('A1 词卡', '先试着回想中文，再翻卡。记得越牢，复习间隔越长。', '词汇');
  if (!pool.length) return title + tabs + `<div class="card"><h3>现在没有到期词卡</h3><p>从所有词卡开始。标记“记住了”或“再复习”后，这里会按到期时间显示。</p></div>`;
  wordIndex = (wordIndex + pool.length) % pool.length;
  const item = pool[wordIndex];
  return title + tabs + `
    <section class="card focus-card vocab"><div class="lesson-meta"><span class="pill">${lessons[item.number].title}</span><small>${wordIndex + 1} / ${pool.length}</small></div>
      <h2 class="latin" lang="lv">${h(item.lv)}</h2>
      <p aria-live="polite">${wordFlipped ? h(item.zh) : '回想中文意思'}</p>
      <div class="buttons">${audioButton('听发音', item.lv, `word-${item.id}`)}${button(wordFlipped ? '隐藏释义' : '翻开词卡', 'flip', 'primary')}</div>
      <div class="buttons lesson-nav">${button('上一张', 'word-prev')}${button('下一张', 'word-next')}${wordFlipped ? button('再复习', 'word-rate', 'secondary', `data-id="${item.id}" data-grade="again"`) + button('记住了', 'word-rate', 'primary', `data-id="${item.id}" data-grade="good"`) : ''}</div>
    </section>`;
}

function audioButton(label, text, key) {
  const attributes = `data-text="${h(text)}" data-audio="${h(key)}"`;
  return button(svg('play') + label, 'audio', 'secondary', attributes) +
    button('慢速', 'audio', 'secondary', `${attributes} data-rate="0.8" aria-label="慢速${h(label)}"`);
}

function choicesForm(key, index, mode) {
  const [text, question, choices] = objective[key][index];
  const stimulus = key === 'listening'
    ? `<div class="buttons">${audioButton('播放音频', text, `listening-${index}`)}${mode === 'practice' ? external('VIAA 真人原声', resources[1][3]) : ''}</div><p class="audio-status" aria-live="polite"></p>`
    : `<p class="example" lang="lv">${h(text)}</p>`;
  const items = `${stimulus}${options([question, choices], 'q-' + key + '-' + index, mode === 'mock' ? '' : index + 1)}`;
  return mode === 'mock'
    ? `<div class="card exercise" data-item="${key}-${index}">${items}</div>`
    : `<form class="card exercise" data-form="objective" data-skill="${key}" data-index="${index}">${items}<div class="buttons"><button class="action primary">检查答案</button></div><div class="feedback" aria-live="polite" hidden></div></form>`;
}

function letters(id) {
  return `<div class="letters" aria-label="拉脱维亚语特殊字符">${[...'āčēģīķļņšūž'].map(char => `<button type="button" data-action="letter" data-id="${id}" data-letter="${char}" aria-label="插入 ${char}">${char}</button>`).join('')}</div>`;
}

function openTask(key, index, mode) {
  const [prompt, instruction, example, checklist] = expressive[key][index];
  const id = `${mode}-${key}-${index}`;
  return `<section class="card exercise" data-open="${key}-${index}"><h3 lang="lv">${h(prompt)}</h3><p>${h(instruction)}</p>
    ${key === 'writing'
      ? `<label for="${id}" class="muted">作答区</label><textarea id="${id}" data-draft="${mode === 'practice' ? key + '-' + index : ''}" spellcheck="false" lang="lv">${mode === 'practice' ? h(saved.drafts[key + '-' + index] || '') : ''}</textarea>${letters(id)}`
      : `<div class="buttons">${button('开始录音', 'record', 'secondary')} ${mode === 'practice' ? audioButton('听题目', prompt, `prompt-${index}`) : ''}</div><p class="record-status muted" aria-live="polite">也可以直接大声作答。录音仅在当前页面临时回放。</p><audio controls hidden></audio>`}
    ${mode === 'practice' ? `<details class="lesson-block"><summary>参考答案与自评</summary><p class="example" lang="lv">${h(example)}</p><div class="buttons">${audioButton('听参考答案', example, `${key}-example-${index}`)}</div>
      <div class="checklist">${checklist.map(point => `<label><input type="checkbox" data-practice-check> ${h(point)}</label>`).join('')}</div><small data-practice-total aria-live="polite">自评 0 / 5</small></details>` : ''}
    </section>`;
}

function practice(param, number) {
  const chapter = laipaBook[Number(number) - 1];
  const suffix = chapter ? '/' + number : '';
  const sub = `<div class="subnav">${skillKeys.map(key => `<a href="#practice/${key}${suffix}" ${key === param ? 'aria-current="page"' : ''}>${skills[key][0]}</a>`).join('')}<a href="#practice/wrong" ${param === 'wrong' ? 'aria-current="page"' : ''}>错题本（${Object.keys(saved.wrong).length}）</a></div>`;
  if (param === 'wrong') {
    return head('错题本', '听力和阅读答错后会自动收录，重做答对即可移出。', '专项练习') + sub +
      (Object.keys(saved.wrong).length ? Object.keys(saved.wrong).map(id => {
        const [key, index] = id.split('-');
        return choicesForm(key, Number(index), 'practice');
      }).join('') : '<div class="card"><h3>暂时没有错题</h3><p>完成一次听力或阅读练习后再来复习。</p></div>');
  }
  if (!skills[param]) return head('专项练习', '四项都练，及时回看解释和参考表达。', '练习') + sub + `<div class="grid four">${skillCards()}</div>`;
  const [zh, lv, description] = skills[param];
  const entries = objective[param] || expressive[param];
  const section = `<section class="card material-actions"><h3>零基础怎么练${zh}</h3><ol class="grammar-rules">${skillMethods[param].map(step => `<li>${h(step)}</li>`).join('')}</ol></section>
    <div class="fields"><label>按 Laipa 主题练习<select id="a1-practice-chapter" data-skill="${param}"><option value="">全部练习</option>${laipaBook.map((unit, index) => `<option value="${index+1}" ${Number(number) === index+1 ? 'selected' : ''}>${index+1}. ${h(unit[1])}</option>`).join('')}</select></label></div>${chapter ? `<p class="material-actions"><a class="text-link" href="#a1/${number}">返回本章路线与 e-Laipa 原练习 →</a></p>` : ''}`;
  return head(zh + '训练', description + '。' + (param === 'listening' ? ' 内置练习使用合成音，可配合官方真人录音。' : ''), lv) + sub +
    section + entries.map((_, index) => {
      if (chapter && index !== a1PracticeStart[param] + Number(number) - 1) return '';
      const newIndex = index - a1PracticeStart[param];
      const title = newIndex >= 0 ? `<div class="study-task-label">Laipa 第 ${newIndex+1} 章 · ${h(laipaBook[newIndex][1])}</div>` : '';
      return title + (objective[param] ? choicesForm(param, index, 'practice') : openTask(param, index, 'practice'));
    }).join('');
}

function formatClock(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function mockPage() {
  if (mock?.phase === 'taking') {
    const test = mock.set;
    return head('A1 限时模拟', `第 ${test + 1} 套 · 时限 20 分钟。答完再提交，可回看答案并给写作和口语自评。`, '原创缩短练习') +
      `<div class="card row-title"><span>剩余 <strong class="countdown" id="clock">${formatClock(remaining())}</strong></span><a class="text-link" href="#resources">考试资料</a></div>
      <form data-form="mock">${skillKeys.map(key => {
        const heading = `<div class="section-heading section"><h2>${skills[key][0]}</h2><small lang="lv">${skills[key][1]}</small></div>`;
        const start = test * (objective[key] ? 5 : 2);
        const end = start + (objective[key] ? 5 : 2);
        const items = Array.from({ length: end - start }, (_, i) => objective[key]
          ? choicesForm(key, start + i, 'mock')
          : openTask(key, start + i, 'mock'));
        return heading + items.join('');
      }).join('')}<div class="card buttons"><button class="action primary">交卷并查看解析</button><span class="muted">空白的客观题计 0 分。</span></div></form>`;
  }
  if (mock?.phase === 'review') return results();
  return head('A1 模拟考场', '原创缩短练习用来诊断四项短板。需要完整题量时，可直接做 VIAA 官方样题。', 'VVPP 备考') +
    `<div class="grid two">${['日常信息与见面', '出行、安排与邀请', '报名、住处与交通', '作息、购物与旅行'].map((topic, index) => `<section class="card"><span class="pill">20 分钟 · 四项</span><h2 class="lesson-block">第 ${index + 1} 套 · ${topic}</h2><p>听力和阅读各 5 题，写作和口语各 2 个任务。</p><div class="buttons lesson-nav">${button('开始计时', 'start-mock', 'primary', `data-set="${index}"`)}</div></section>`).join('')}</div>
    <section class="card section"><h3>正式 A1 考试</h3><p>听力、阅读、写作各 20 分钟，口语约 10 分钟。每项满分 15 分，均须达到 9 分。</p><p>${external('VIAA 2026 年 A1 样题与评分标准', resources[0][3])}</p></section>
    ${saved.attempts.length ? `<section class="card attempts"><h3>最近模拟记录</h3><ul>${saved.attempts.slice(-8).reverse().map(attempt => `<li>${h(new Date(attempt.date).toLocaleString('zh-CN'))} · 第 ${attempt.set + 1} 套 · ${skillKeys.map(key => `${skills[key][0]} ${attempt.scores[key] ?? '待自评'}/${objective[key] ? 5 : 10}`).join(' · ')}</li>`).join('')}</ul></section>` : ''}`;
}

function remaining() {
  return Math.max(0, Math.ceil((mock.deadline - Date.now()) / 1000));
}

function captureMock(form) {
  if (!form) return;
  form.querySelectorAll('input[type="radio"]:checked').forEach(input => { mock.answers[input.name] = Number(input.value); });
  form.querySelectorAll('textarea').forEach(area => { mock.written[area.id] = area.value; });
}

function closeMock(expired = false) {
  if (mock?.phase !== 'taking') return;
  captureMock(main.querySelector('[data-form="mock"]'));
  const scores = { writing: null, speaking: null };
  for (const key of ['listening', 'reading']) {
    scores[key] = 0;
    for (let index = mock.set * 5; index < mock.set * 5 + 5; index += 1) {
      if (mock.answers[`q-${key}-${index}`] === objective[key][index][3]) scores[key] += 1;
      else saved.wrong[`${key}-${index}`] = true;
    }
  }
  mock.attempt = { date: Date.now(), set: mock.set, scores };
  mock.expired = expired;
  mock.phase = 'review';
  saved.attempts.push(mock.attempt);
  persist();
  if (activeRoute === 'mock') render(true);
  else flash('模拟考时间已到，已自动交卷。');
}

function results() {
  const result = mock.attempt.scores;
  return head('模拟结果', `第 ${mock.set + 1} 套${mock.expired ? ' · 到时自动交卷' : ''}。60% 供练习对照，写作和口语使用自评，正式成绩由考官评定。`, '原创缩短练习') +
    `<div class="grid four result-grid">${skillKeys.map(key => `<div class="card"><h3>${skills[key][0]}</h3><strong id="score-${key}">${scoreLabel(key, result[key])}</strong><small>练习参考线 ${objective[key] ? '3 / 5' : '6 / 10'}</small></div>`).join('')}</div>
    <div class="buttons lesson-nav">${button('返回模拟考场', 'end-review', 'primary')}${link('复习错题', '#practice/wrong')}</div>
    <section class="card lesson-nav" id="mock-review-next">${mockNextPractice(result)}</section>
    ${skillKeys.map(key => {
      const start = mock.set * (objective[key] ? 5 : 2);
      const count = objective[key] ? 5 : 2;
      return `<section class="section"><div class="section-heading"><h2>${skills[key][0]}解析</h2></div>${Array.from({ length: count }, (_, i) => {
        const index = start + i;
        if (objective[key]) {
          const [text, question, choices, correct, reason] = objective[key][index];
          const chosen = mock.answers[`q-${key}-${index}`];
          return `<article class="card exercise"><h3 lang="lv">${h(question)}</h3><p lang="lv" class="example">${h(text)}</p><p class="${chosen === correct ? 'good' : 'bad'}">你的答案：${h(choices[chosen] ?? '未作答')} · 正确答案：${h(choices[correct])}</p><p>${h(reason)}</p></article>`;
        }
        const [prompt, instruction, example, checklist] = expressive[key][index];
        return `<article class="card exercise"><h3 lang="lv">${h(prompt)}</h3><p>${h(instruction)}</p>${key === 'writing' ? `<p class="example" lang="lv">${h(mock.written['mock-writing-' + index] || '未作答')}</p>` : ''}
          <p>参考表达</p><p class="example" lang="lv">${h(example)}</p><div class="buttons">${audioButton('听参考答案', example, `${key}-example-${index}`)}</div>
          <div class="checklist">${checklist.map((point, num) => `<label><input type="checkbox" value="${key}-${index}-${num}" data-self="${key}" ${mock.checked.has(`${key}-${index}-${num}`) ? 'checked' : ''}> ${h(point)}</label>`).join('')}</div>${button('保存本项自评', 'self-score', 'secondary', `data-skill="${key}"`)}</article>`;
      }).join('')}</section>`;
    }).join('')}`;
}

function mockNextPractice(scores) {
  const needsWork = skillKeys.filter(key => scores[key] !== null && scores[key] < (objective[key] ? 3 : 6));
  const waiting = skillKeys.filter(key => scores[key] === null);
  return `<h3>这次交卷后先练什么</h3>${needsWork.length ? `<p>本套练习中，先补 ${needsWork.map(key => skills[key][0]).join('、')}，做完再看错题。</p>
    <div class="buttons lesson-nav">${needsWork.map(key => link('重练' + skills[key][0], '#practice/' + key)).join('')}</div>` : ''}
    ${waiting.length ? `<p>向下查看${waiting.map(key => skills[key][0]).join('和')}的参考表达，完成自评后再比较四项表现。</p>` : ''}
    ${!needsWork.length && !waiting.length ? `<p>本次四项均达到小测参考线。接下来用正式题量和时长练一套。</p><p>${external('VIAA A1 官方样题', resources[0][3])}</p>` : ''}`;
}

function scoreLabel(key, score) {
  return score === null ? '待自评' : `${score} / ${objective[key] ? 5 : 10}`;
}

function resourcesPage() {
  return head('官方考试与自学资源', '考试资料核对于 2026 年 12 月 12 日。', '资源') + `
    <section class="card"><h2>A1 考试速查</h2><div class="table-wrap"><table class="res-table"><thead><tr><th>项目</th><th>时长</th><th>形式</th><th>通过分数</th></tr></thead><tbody>${skillKeys.map((key, index) => `<tr><td>${skills[key][0]}</td><td>${index === 3 ? '约 ' : ''}${skills[key][3]} 分钟</td><td>${['电脑', '电脑', '纸笔', '视频或现场口试'][index]}</td><td>9 / 15</td></tr>`).join('')}</tbody></table></div><p>${external('VIAA 2026 年 A1 样题，第 3–5 页', resources[0][3])}</p></section>
    <section class="section"><div class="section-heading"><h2>样题、报名与课程</h2></div><div class="grid three">${resources.map(([type, title, description, href]) => `<article class="card res-card"><span class="pill">${type}</span><h3>${title}</h3><p>${description}</p>${external('打开资源', href)}</article>`).join('')}</div></section>
    <section class="section" id="laipa"><div class="section-heading"><h2>《Laipa A1》课本与 PDF</h2></div>
      <div class="grid three">
        <article class="card res-card"><span class="pill">学生课本</span><h3>2024 年修订版</h3><p>184 页，ISBN 978-9934-617-51-5。可在语言署页面核对版本。</p>
        ${external('出版社书目', 'https://valoda.lv/latviesu-valodas-macibu-gramata-pieaugusajiem-laipa-a1/')}</article>
        <article class="card res-card"><span class="pill">第三方页面</span><h3>学生课本 PDF 页面</h3><p>Scribd 上的用户上传版本。按平台提示阅读或下载。</p>
        ${external('打开 Scribd', 'https://www.scribd.com/document/665573592/a1-laipa-macibu-gramata-1')}</article>
        <article class="card res-card"><span class="pill">网页版</span><h3>2014 年学生课本</h3><p>可在第三方页面按页浏览旧版学生课本。</p>
        ${external('在线阅读 2014 年版', 'https://ru.djvu.online/file/67AhHlezNG4pC')}</article>
        <article class="card res-card"><span class="pill">官方 PDF</span><h3>《Laipa》教师用书</h3><p>包含 12 个 A1 章节的教学说明，也可作为自学时的章节索引。</p>
        ${external('打开教师用书 PDF', 'https://maciunmacies.valoda.lv/wp-content/uploads/2022/12/Laipa-A1_skolot%C4%81ja-gr%C4%81mata.pdf')}</article>
        <article class="card res-card"><span class="pill">官方配套</span><h3>听力与自测</h3><p>按学生课本章节查找听力、听力文本、发音和自测练习。</p>
        ${external('打开 Laipa A1 配套练习', 'https://maciunmacies.valoda.lv/speles/Laipa/a1.html')}</article>
        <article class="card res-card"><span class="pill">官方自学</span><h3>e-Laipa A1 学习材料</h3><p>直接进入你分享的 e-Laipa 学习页面。</p>
        ${external('打开 e-Laipa A1 学习材料', 'https://elaipa.lv/materials/A1/2CA71105-5AE9-9703-A14E-E6996964768C')}</article>
      </div>
    </section>
    <p class="audio-status lesson-nav">内置语音使用 ${external('Piper 的拉脱维亚语 Aivars 音色', 'https://huggingface.co/RaivisDejus/Piper-lv_LV-Aivars-medium')}。VIAA 原声及 Laipa 发音模块提供真人示范。</p>`;
}

function stopAudio() {
  if (playing) playing.dispatchEvent(new Event('study-stop'));
  playing?.pause();
  playing = null;
  window.speechSynthesis?.cancel();
}

function stopRecording() {
  if (recording?.recorder.state === 'recording') recording.recorder.stop();
  recording = null;
}

function focusAction(action) {
  main.querySelector(`[data-action="${action}"]`)?.focus();
}

function render(focus = false) {
  const [raw, param, subpage] = location.hash.slice(1).split('/');
  const page = Object.hasOwn(pages, raw) ? raw : 'home';
  const leavingMock = activeRoute === 'mock' && page !== 'mock' && mock?.phase === 'taking';
  if (leavingMock) captureMock(main.querySelector('[data-form="mock"]'));
  stopAudio();
  stopRecording();
  activeRoute = page;
  nav.innerHTML = Object.entries(pages).map(([key, label]) => `<a href="#${key}" ${key === (page === 'words' ? 'vocabulary' : page) ? 'aria-current="page"' : ''}>${label}</a>`).join('');
  main.innerHTML = ({ home, a1: laipaPage, learn, classroom: classroomPage, grammar: grammarPage, words, vocabulary: vocabularyPage, practice, mock: mockPage, resources: resourcesPage })[page](param, subpage);
  const resume = main.querySelector('[data-form="mock"]');
  if (resume) {
    for (const input of resume.querySelectorAll('input[type="radio"]')) input.checked = mock.answers[input.name] === Number(input.value);
    for (const area of resume.querySelectorAll('textarea')) area.value = mock.written[area.id] || '';
  }
  if (focus) {
    main.focus({ preventScroll: true });
    if (page !== 'resources' || param !== 'laipa') window.scrollTo(0, 0);
  }
  if (page === 'resources' && param === 'laipa') requestAnimationFrame(() => document.getElementById('laipa')?.scrollIntoView());
}

function answer(form, success, message) {
  const target = form.querySelector('.feedback');
  target.hidden = false;
  target.textContent = `${success ? '正确 ✓' : '再试试'} · ${message}`;
}

main.addEventListener('submit', event => {
  const form = event.target;
  if (!form.dataset.form) return;
  event.preventDefault();
  const index = Number(form.dataset.index);
  if (form.dataset.form === 'lesson') {
    const value = new FormData(form).get('choice');
    if (value === null) return flash('请先选择一个答案。');
    const [, choices, correct, reason] = lessons[index].question;
    const success = Number(value) === correct;
    answer(form, success, `答案：${choices[correct]}。${reason}`);
    if (success && !saved.lessons.includes(index)) {
      saved.lessons.push(index);
      persist();
      form.querySelector('[data-lesson-status]').textContent = '本课已完成 ✓';
    }
  }
  if (form.dataset.form === 'material') {
    const [, , correct, reason] = classDrills.find(item => item[0] === form.dataset.index);
    const value = form.querySelector('input').value.trim().normalize('NFC').toLowerCase();
    answer(form, value === correct, `答案：${correct}。${reason}`);
  }
  if (form.dataset.form === 'lesson11') {
    const unit = form.dataset.unit;
    const state = lesson11State(unit);
    state.checked = true;
    saved.lesson11[unit] = state;
    persist();
    render();
    const results = document.getElementById('lesson11-result');
    results.focus();
  }
  if (form.dataset.form === 'grammar') submitGrammarPractice(form);
  if (form.dataset.form === 'a1-vocabulary') submitVocabularyTest(form);
  if (form.dataset.form === 'objective') {
    const key = form.dataset.skill;
    const value = new FormData(form).get(`q-${key}-${index}`);
    if (value === null) return flash('请先选择一个答案。');
    const [text, , choices, correct, reason] = objective[key][index];
    const success = Number(value) === correct;
    const id = `${key}-${index}`;
    if (success) delete saved.wrong[id];
    else saved.wrong[id] = true;
    persist();
    answer(form, success, `答案：${choices[correct]}。${reason}${key === 'listening' ? ' 原文：' + text : ''}`);
    const wrongLink = main.querySelector('a[href="#practice/wrong"]');
    if (wrongLink) wrongLink.textContent = `错题本（${Object.keys(saved.wrong).length}）`;
  }
  if (form.dataset.form === 'mock') closeMock();
});

async function play(trigger) {
  stopAudio();
  const status = trigger.closest('.exercise')?.querySelector('.audio-status');
  const announce = message => {
    if (status) status.textContent = message;
    else if (message) flash(message);
  };
  if (await playLocal(trigger, announce)) return;
  if (!trigger.isConnected) return;
  const speech = window.speechSynthesis;
  const voice = speech?.getVoices().find(item => /^lv(?:[-_]|$)/i.test(item.lang));
  if (voice) {
    const utterance = new SpeechSynthesisUtterance(trigger.dataset.text);
    utterance.voice = voice;
    utterance.lang = 'lv-LV';
    utterance.rate = Number(trigger.dataset.rate) || 1;
    utterance.onerror = error => {
      if (error.error !== 'interrupted' && error.error !== 'canceled') audioUnavailable(announce);
    };
    utterance.onend = () => { if (status) status.textContent = ''; };
    if (status) status.textContent = '正在播放拉脱维亚语语音…';
    speech.speak(utterance);
  } else audioUnavailable(announce);
}

async function playLocal(trigger, announce) {
  const key = trigger.dataset.audio;
  if (typeof audioClips !== 'undefined' && audioClips.has(key)) {
    const clip = new Audio(`audio/${key}.wav?v=2`);
    clip.playbackRate = Number(trigger.dataset.rate) || 1;
    const status = trigger.closest('.exercise')?.querySelector('.audio-status');
    const clear = () => { if (status) status.textContent = ''; };
    clip.addEventListener('ended', clear, { once: true });
    clip.addEventListener('study-stop', clear, { once: true });
    playing = clip;
    try {
      await clip.play();
      if (playing === clip && status) announce(clip.playbackRate < 1 ? '正在慢速播放…' : '正在播放…');
      return true;
    }
    catch {
      if (playing !== clip) return true;
      playing = null;
    }
  }
  return false;
}

function audioUnavailable(announce) {
  announce('当前设备无法播放此语音。可打开“资源”中的官方 A1 录音或 Laipa 发音模块。');
}

async function record(trigger) {
  const task = trigger.closest('[data-open]');
  const status = task.querySelector('.record-status');
  if (recording?.task === task) {
    stopRecording();
    return;
  }
  stopRecording();
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    status.textContent = '此浏览器未开放录音。请直接朗读，再根据清单自评。';
    return;
  }
  trigger.disabled = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!task.isConnected || recording) {
      stream.getTracks().forEach(track => track.stop());
      return;
    }
    let recorder;
    try { recorder = new MediaRecorder(stream); }
    catch (error) {
      stream.getTracks().forEach(track => track.stop());
      throw error;
    }
    const chunks = [];
    recorder.ondataavailable = event => chunks.push(event.data);
    recorder.onstop = () => {
      stream.getTracks().forEach(track => track.stop());
      const audio = task.querySelector('audio');
      if (audio.src) URL.revokeObjectURL(audio.src);
      if (!task.isConnected) return;
      audio.src = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
      audio.hidden = false;
      trigger.textContent = '重新录音';
      status.textContent = '已录制，可回放核对自己的回答。';
    };
    recorder.start();
    recording = { recorder, task };
    trigger.textContent = '停止录音';
    status.textContent = '录音中…';
  } catch {
    status.textContent = '无法使用麦克风。请直接朗读，再根据清单自评。';
  } finally { trigger.disabled = false; }
}

main.addEventListener('click', event => {
  const trigger = event.target.closest('[data-action]');
  if (!trigger) return;
  const { action, id, letter, grade, skill, set } = trigger.dataset;
  if (action === 'audio') play(trigger);
  if (action === 'record') record(trigger);
  if (action === 'letter') {
    const form = trigger.closest('form');
    const target = id === 'lesson11-active' || id === 'grammar-active'
      ? document.getElementById(form.dataset.editing) || form.querySelector('input[type="text"], textarea')
      : document.getElementById(id);
    const upper = event.shiftKey;
    target.setRangeText(upper ? letter.toUpperCase() : letter, target.selectionStart, target.selectionEnd, 'end');
    target.focus();
    target.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (action === 'flip') {
    wordFlipped = !wordFlipped;
    render();
    focusAction(action);
  }
  if (action === 'word-prev' || action === 'word-next') {
    wordIndex += action === 'word-prev' ? -1 : 1;
    wordFlipped = false;
    render();
    focusAction(action);
  }
  if (action === 'word-rate') {
    const streak = grade === 'good' ? (saved.cards[id]?.streak || 0) + 1 : 0;
    const minutes = streak ? [1440, 4320, 10080, 20160, 43200][Math.min(streak, 5) - 1] : 10;
    saved.cards[id] = { streak, due: Date.now() + minutes * 60000 };
    persist();
    if (wordMode !== 'due') wordIndex += 1;
    wordFlipped = false;
    render();
    focusAction('flip');
    flash(streak ? `已记住，${minutes / 1440} 天后复习。` : '已加入复习，10 分钟后到期。');
  }
  if (action === 'start-mock') {
    mock = { set: Number(set), phase: 'taking', deadline: Date.now() + 1200000, answers: {}, written: {}, checked: new Set() };
    render(true);
  }
  if (action === 'end-review') {
    mock = null;
    render(true);
  }
  if (action === 'self-score') {
    mock.attempt.scores[skill] = [...mock.checked].filter(value => value.startsWith(skill + '-')).length;
    document.getElementById('score-' + skill).textContent = scoreLabel(skill, mock.attempt.scores[skill]);
    document.getElementById('mock-review-next').innerHTML = mockNextPractice(mock.attempt.scores);
    persist();
    flash(skills[skill][0] + '自评已保存。');
  }
});

const materialSearchText = Object.fromEntries(classroom.map((item, index) => [item.id, fold(
  [item.name, ...classroomTopics[index], ...item.blocks.filter(([kind]) => kind !== 'image').map(([, value]) => value)].join(' ')
)]));

main.addEventListener('input', event => {
  const target = event.target;
  if (target.id === 'material-search') {
    const tokens = fold(target.value).trim().split(/\s+/).filter(Boolean);
    const docs = main.querySelectorAll('[data-document]');
    let count = 0;
    for (const doc of docs) {
      doc.hidden = !tokens.every(token => materialSearchText[doc.dataset.document].includes(token));
      if (!doc.hidden) count += 1;
    }
    document.querySelector('#material-count').textContent = count ? `${count} 份匹配资料` : '没有找到匹配资料，试试其他词。';
  }
  if (target.dataset.draft) {
    saved.drafts[target.dataset.draft] = target.value;
    persist();
  }
});

main.addEventListener('change', event => {
  const input = event.target;
  if (input.id === 'word-filter') location.hash = input.value === 'all' ? 'words' : 'words/' + input.value;
  if (input.hasAttribute('data-practice-check')) {
    const task = input.closest('[data-open]');
    task.querySelector('[data-practice-total]').textContent = `自评 ${task.querySelectorAll('input:checked').length} / 5`;
  }
  if (input.dataset.self) {
    if (input.checked) mock.checked.add(input.value);
    else mock.checked.delete(input.value);
  }
});

window.addEventListener('hashchange', () => render(true));
window.addEventListener('pagehide', () => { stopAudio(); stopRecording(); });
window.speechSynthesis?.getVoices();
installStudyPages();
installA1Pages();
setInterval(() => {
  if (mock?.phase !== 'taking') return;
  const seconds = remaining();
  const clock = document.querySelector('#clock');
  if (clock) clock.textContent = formatClock(seconds);
  if (!seconds) closeMock(true);
}, 250);
render();
