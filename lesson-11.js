// Prompts with teaching notes adapted from the learner's Lesson 11 handout.
const lesson11 = (() => {
  const original = classroom.find(item => item.id === '01').blocks;
  const excerpt = (first, last) => original.slice(first, last + 1).map(([, text]) => text).join('\n\n');
  const fill = (prompt, correct, reason) => ({ type: 'fill', prompt, correct, reason });
  const choice = (prompt, choices, correct, reason) => ({ type: 'choice', prompt, choices, correct, reason });
  const open = (prompt, sample, reason) => ({ type: 'open', prompt, sample, reason });
  const from = (index, correct, reason) => fill(original[index][1].replace(/_{2,}/g, '___'), correct, reason);
  const shops = ['Aptiekā', 'Elektronikas veikalā', 'Teātrī', 'Grāmatnīcā', 'Tirgū', 'Zooveikalā', 'Pārtikas veikalā', 'Apģērbu veikalā'];
  return [
    {
      id: 'fruit', title: '看图认果汁', type: '看图填空',
      instruction: '看图写出对应的拉脱维亚语果汁名称。例：banāni → banānu sula（香蕉汁）。',
      image: original[1][1], alt: '4 行 4 列的水果与果汁图，带英文名称。',
      questions: [
        fill('第 1 行第 1 格 · 苹果汁', 'ābolu sula', 'āboli（苹果，复数）→ ābolu（复数属格）。'),
        fill('第 1 行第 2 格 · 石榴汁', 'granātābolu sula', 'granātāboli → granātābolu。'),
        fill('第 2 行第 3 格 · 樱桃汁', 'ķiršu sula', 'ķirši → ķiršu，注意 ķ 和 š。'),
        fill('第 3 行第 2 格 · 草莓汁', 'zemeņu sula', 'zemenes → zemeņu，注意复数属格里的 ņ。'),
        fill('第 4 行第 2 格 · 梨汁', 'bumbieru sula', 'bumbieri → bumbieru。'),
        fill('第 4 行第 3 格 · 橙汁', 'apelsīnu sula', 'apelsīni → apelsīnu，保留长音 ī。'),
      ],
    },
    {
      id: 'family', title: '理清亲属关系', type: '词汇填空',
      instruction: '按课件里的家庭关系，把合适的称呼填进句子。',
      questions: [
        from(23, 'tēvs', '我母亲的丈夫，在这道题里是我的父亲。'),
        from(24, 'meita', '我的姐妹是我妈妈的女儿。'),
        from(25, 'māte', '我奶奶是我爸爸的母亲。'),
        from(26, 'mazbērni', '我的孩子是我妈妈的孙辈，复数用 mazbērni。'),
        from(27, 'bērni', '题目指的是我女儿的孩子。'),
        from(28, 'brālis', '这里指同辈的兄弟，用 brālis。'),
        from(29, 'vecmāmiņa', '我妈妈的妈妈是我的外祖母。'),
        from(30, 'vecāki', '父母用复数 vecāki。'),
      ],
    },
    {
      id: 'calendar', title: '月份与节日', type: '句型填空',
      instruction: '时间用月份的位置格。ir 后写节日原形，svin（庆祝）后写节日的宾格形式。',
      questions: [
        fill('___ ir Jaunais gads.（一月）', 'janvārī', 'janvāris → janvārī。'),
        fill('Janvārī svin ___.（新年）', 'Jauno gadu', 'svin 后用宾格，Jaunais gads → Jauno gadu。'),
        fill('___ ir Valentīna diena.（二月）', 'februārī', 'februāris → februārī。'),
        fill('___ svin Jāņus.（六月）', 'jūnijā', 'jūnijs → jūnijā，注意词尾 -ā。'),
        fill('Novembrī svin ___.（拉脱维亚的生日）', 'Latvijas dzimšanas dienu', 'Latvijas dzimšanas 保持属格，diena 变为宾格 dienu。'),
        fill('___ ir Ziemassvētki.（十二月）', 'decembrī', 'decembris → decembrī。'),
      ],
    },
    {
      id: 'meals', title: '安娜的一日三餐', type: '阅读理解',
      instruction: '读课文，再找饮品、主食、蔬菜和甜点。',
      passage: excerpt(57, 58),
      questions: [
        choice('Ko Anna dzer no rīta?', ['Tēju bez cukura.', 'Kafiju ar pienu un cukuru.', 'Ābolu sulu.'], 1, '第一句说 Anna 早上喝加奶加糖的咖啡。'),
        choice('Vai Anna parasti ēd brokastis?', ['Jā, vienmēr.', 'Jā, viņa ēd daudz.', 'Nē, parasti neēd.'], 2, 'parasti neēd brokastis 表示通常不吃早餐。'),
        choice('Ko Anna ēd saldajā ēdienā?', ['Saldējumu vai kūku.', 'Zupu ar dārzeņiem.', 'Picu vai burgerus.'], 0, 'saldais ēdiens 是甜点，saldējums 是冰淇淋。'),
        choice('Kas ir minēts Annas vakariņās?', ['Tikai saldējums.', 'Salāti, tomāti, gurķi vai paprika.', 'Tikai rīsi.'], 1, '第二段列出了晚餐的沙拉、番茄、黄瓜或甜椒。'),
        choice('Ko Annas bērni dažreiz grib ēst?', ['Vistas gaļu un rīsus.', 'Dārzeņu zupu.', 'Picu vai burgerus.'], 2, '孩子们有时想吃披萨或汉堡。'),
        open('各写至少一个词：dzērieni（饮品）、gaļa（肉）、dārzeņi（蔬菜）、saldais ēdiens（甜点）、citi ēdieni（其他食物）。',
          'Dzērieni — kafija, vīns\nGaļa — vistas gaļa\nDārzeņi — tomāti, gurķi\nSaldais ēdiens — saldējums, kūka\nCiti ēdieni — rīsi, pica',
          '对照五个类别。也可以补上课文里没有提到的食物。'),
      ],
    },
    {
      id: 'shops', title: '去哪儿买东西', type: '地点配对',
      instruction: '按课件的八个典型场景，把每件商品和一个地点配对。地点用位置格。',
      example: 'Telefonu var nopirkt elektronikas veikalā.',
      questions: [
        ['Jaka（夹克）', 7, 'apģērbu veikals 是服装店。'],
        ['Klepus sīrups（止咳糖浆）', 0, 'aptieka → aptiekā，在药店。'],
        ['Maize（面包）', 6, 'pārtikas veikals 是食品店。'],
        ['Telefons（手机）', 1, 'elektronikas veikals 是电子产品店。'],
        ['Burkāns（胡萝卜）', 4, '本题配市场，tirgus → tirgū。'],
        ['Grāmata（书）', 3, 'grāmatnīca → grāmatnīcā，在书店。'],
        ['Izrādes biļete（演出票）', 2, 'teātris → teātrī，在剧院。'],
        ['Kaķu ēdiens（猫粮）', 5, 'zooveikals → zooveikalā，在宠物用品店。'],
      ].map(([prompt, correct, reason]) => ({ type: 'select', prompt, choices: shops, correct, reason })),
    },
    {
      id: 'cases', title: '把名词变成正确的格', type: '语法填空',
      instruction: '填括号内单词的正确形式。先判断在问哪里（kur）、去哪里（uz kurieni）、谁喜欢（kam），还是买什么（ko）。',
      questions: [
        ['Portugālē', 'dzīvot 表示住在哪儿，地点用位置格。'],
        ['Lietuvu', 'uz 后接单数目的地时，这里用宾格。'],
        ['māsai', '喜欢的主体用与格，māsa → māsai。'],
        ['lapsa', '主语用主格。'],
        ['skolu', 'iet uz skolu 表示去学校，skola 的宾格是 skolu。'],
        ['velosipēdu', 'ar 后这个单数名词用宾格形式。'],
        ['šokolādes', 'šokolādes kūka 是巧克力蛋糕，šokolādes 表示种类。'],
        ['Rīgas', 'Rīgas centrā 是在里加市中心，Rīgas 表示所属，centrā 表示地点。'],
        ['automašīnu', 'ar automašīnu 表示坐汽车。'],
        ['kaķim', '构成 kam garšo / negaršo 结构，kaķis → kaķim。'],
        ['māsai', '买给谁用与格，māsa → māsai。'],
        ['mājā', '住在房子里，用位置格 mājā。'],
        ['kafiju', '买什么，kafija → kafiju。'],
        ['Poliju', 'uz Poliju 表示去波兰。'],
        ['kolēģis', '主语用主格 kolēģis。'],
        ['sporta', 'sporta auto 是跑车，sporta 用属格。'],
        ['mammai', 'nepatīk 的感受者用与格。'],
        ['dzīvokli', 'nopirkt 后面的直接宾语用宾格。'],
        ['televīziju', 'skatos 后面接看的内容，用宾格。'],
        ['siera', 'siera pica 是奶酪披萨，siers → siera。'],
      ].map(([correct, reason], index) => from(index + 83, correct, reason)),
    },
    {
      id: 'context', title: '根据生活场景补词', type: '情境填空',
      instruction: '根据意思完成句子。给了中文线索的题，请把线索词变成需要的形式。',
      questions: [
        from(104, 'vecmāmiņa', '妈妈的妈妈是外祖母。'),
        fill('Cilvēki brokastīs bieži dzer ___ ar pienu.（咖啡）', 'kafiju', 'dzer 后问喝什么，kafija → kafiju。'),
        from(107, 'mazbērni', '女儿的孩子是孙辈，单数是 mazbērns。'),
        fill('No rīta cilvēki ēd brokastis, bet ___ cilvēki parasti guļ.（夜里）', 'naktī', '时间表达 naktī 用位置格。'),
        fill('Darba dienās mēs ejam uz darbu, bet sestdien un ___ mēs atpūšamies.（星期日）', 'svētdien', 'sestdien un svētdien 表示星期六和星期日。'),
        fill('Es parasti braucu uz darbu ar ___.（自行车）', 'velosipēdu', '乘坐方式 ar velosipēdu。'),
        fill('Ja cilvēks grib sūtīt vēstuli, viņš iet uz ___.（邮局）', 'pastu', '去邮局是 iet uz pastu。'),
        from(114, 'garšo', '用 Man garšo… 表达喜欢某种食物。'),
        open('Krokodili parasti dzīvo ___, bet lāči dzīvo ___. Cilvēki dzīvo ___ vai ___.', 'Krokodili parasti dzīvo upēs, bet lāči dzīvo mežos. Cilvēki dzīvo mājās vai dzīvokļos.', '回答“住在哪里”时，用位置格，复数例词有 upēs、mežos、mājās、dzīvokļos。'),
        open('Dzīvnieki, kas dzīvo laukos un dod pienu, ir ___. Mans draugs katru rītu ___ grāmatu un ___ televizoru.', 'Dzīvnieki, kas dzīvo laukos un dod pienu, ir govis. Mans draugs katru rītu lasa grāmatu un skatās televizoru.', 'govis 是奶牛的复数，lasa 和 skatās 是第三人称现在时。'),
      ],
    },
    {
      id: 'map', title: '看地图说想去哪里', type: '看图口语',
      instruction: '先看图说出答案，再把句子写下来。用 Es gribu iet uz… 或 Es negribu iet uz…，再用 jo（因为）说理由。',
      image: original[117][1], alt: '城市地图，标有学校、公园、游泳池、电影院、动物园和医院等地点。',
      questions: [
        open('Kur jūs gribat iet un kāpēc? 选一个你想去的地方。', 'Es gribu iet uz parku, jo man patīk pastaigāties.', '说清目的地，再用 jo 补上原因。'),
        open('Kur jūs negribat iet un kāpēc? 选一个你不想去的地方。', 'Es negribu iet uz peldbaseinu, jo man nepatīk peldēt.', 'negribu 表示不想，nepatīk 表示不喜欢。'),
      ],
    },
    {
      id: 'activities', title: '这些地方可以做什么', type: '词组与表达',
      instruction: '每个地点再写两项活动。可以用两个不定式短语，也可以写完整句子。',
      example: 'Parkā var pastaigāties.',
      questions: [
        open('Bārā var runāt ar cilvēkiem un vēl…', 'Bārā var klausīties mūziku un dzert sulu.', '检查 var 之后是否使用动词不定式。'),
        open('Tirdzniecības centrā var pirkt apģērbu un vēl…', 'Tirdzniecības centrā var ēst pusdienas un pirkt dāvanas.', 'tirdzniecības centrā 表示在购物中心。'),
        open('Sporta zālē var trenēties un vēl…', 'Sporta zālē var skriet un celt svarus.', 'skriet 是跑步，celt svarus 是举重。'),
        open('Parkā var pastaigāties un vēl…', 'Parkā var skriet un braukt ar velosipēdu.', 'braukt ar velosipēdu 是骑自行车。'),
        open('Skolā var runāt ar draugiem un vēl…', 'Skolā var lasīt grāmatas un mācīties latviešu valodu.', 'mācīties 是学习，lasīt 是读。'),
        open('Slimnīcā var iet uz operāciju un vēl…', 'Slimnīcā var runāt ar ārstu un apmeklēt pacientu.', 'runāt ar ārstu 是跟医生交谈。'),
      ],
    },
    {
      id: 'cities', title: '阅读拉脱维亚的城市', type: '阅读与简答',
      instruction: '根据原课件短文回答。题目中的数字以课文为准。',
      passage: excerpt(126, 129),
      questions: [
        choice('Cik pilsētu ir Latvijā?', ['58', '82', '304'], 1, '短文第一句给出 82。cik 后这里用 pilsētu。'),
        choice('Cik cilvēku dzīvo Rīgā?', ['491', '625 000', '304 000'], 1, '根据课文，里加有 625 000 位居民。'),
        choice('Kas Rīgā ir vairāk – zeme vai ūdens?', ['Zeme.', 'Ūdens.', 'Vienādi.'], 0, '课文中陆地为 253 平方公里，水域为 51 平方公里。'),
        choice('Kas ir augstākā ēka Latvijā?', ['Skola.', 'Slimnīca.', 'Televīzijas tornis.'], 2, '课文提到的是电视塔。'),
        choice('Cik cilvēku dzīvo Latvijas mazākajā pilsētā?', ['491', '825', '370'], 0, '短文说 Durbe 有 491 人。'),
        choice('Kas atrodas blakus Durbei?', ['Ezers.', 'Lidosta.', 'Tornis.'], 0, '最后一句 Blakus Durbei ir ezers 表示 Durbe 旁边有湖。'),
        open('Kādas vietas Rīgā tu zini? 写或说出两个地方。', 'Es zinu Vecrīgu un Centrāltirgu.', '可使用 Es zinu…，并补上你知道的两个地点。'),
        open('Cik veca ir tava dzimtā pilsēta? 用一句话介绍你的家乡。', 'Mana dzimtā pilsēta ir aptuveni simt gadus veca.', '按实际情况改数字，aptuveni 表示大约。'),
      ],
    },
  ];
})();
