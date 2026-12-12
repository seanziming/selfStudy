// Chapter links and counts were checked in e-Laipa's four public A1 tabs.
const laipaSections = ['词汇与短语', '语法', '阅读', '听力'];
const laipaRoot = 'https://elaipa.lv/materials/A1/';
const laipaBook = [
  ['Prieks iepazīties!', '初次见面', '7–18', '字母、问候、身份、电话号码和地址', '用 būt 的现在时介绍自己，练习人称代词和 Mani sauc。', ['be','negation','questions'],
    '2CA71105-5AE9-9703-A14E-E6996964768C', '8BBFD1AF-1C35-4057-2152-F8CF0D269C69 A3BFEEA7-6469-550E-8CAB-7C352BA83C38 BBAB7A1A-162B-1629-5883-CD04EF2344A9 8A8FDE8D-78D5-35F3-255D-2D6E59E13FD5', [11,7,7,8]],
  ['No visas pasaules', '来自世界各地', '19–30', '国家、国籍、语言和个人资料', '区分 no + 属格和居住地点的位置格，练 būt 的过去与将来。', ['origin','locative','tenses'],
    'E1355068-7406-167D-8475-23968B983273', '048E1319-2A0F-49E2-72E6-E86D8B12090A E595731D-9491-7D32-67B3-F5B9FB314BE1 4A5D7711-8181-A678-7FCC-115EA62B3C40 4A3ACBF8-62CE-53E7-74A7-FA61191787FD', [11,12,8,4]],
  ['Pilsētā un laukos', '城市与乡村', '31–40', '城市设施、乡村地貌、颜色和地点', '结合看见什么、去哪里、在哪里，练宾格、位置格和形容词配合。', ['locative','accusative','movement','adjectives'],
    '2393733A-7C39-7F6A-9E5A-973C9CB8167F', 'BCF783F0-6EDF-760F-102C-87B4B8476F9A 2A96EBF2-0739-A131-2189-919E47109097 9A129E47-A6C5-2240-A0B1-E60A322531F1 0AA38804-9F93-5F43-82C5-5B29A0E30412', [8,9,5,6]],
  ['Mana māja un ģimene', '我的家与家人', '41–52', '家庭成员、年龄、住房、房间和家具', '练属格和与格，使用 mans / mana 以及 Man ir… 介绍家庭。', ['pronouns','dative','genitive','numbers'],
    '43BEC562-59EA-8082-5833-165E2BCA3297', '5FE3D291-0233-4B0F-904F-197089E16F9B AF5E00D9-4DD6-925A-7C12-047910D103BE AA3B6FEE-1C96-49C5-5B1C-9728CB0B6511 91ADD7FA-67AA-5D30-6FC8-B6C16AD55277', [7,10,8,7]],
  ['Kājām, ar trolejbusu, ar lidmašīnu', '交通与问路', '53–64', '交通工具、路线、方向、楼层和门牌', '用 ar、uz、pa、gar 表达交通和方向，练序数词、kurš / kura。', ['movement','prepositions','ordinal','adverbs'],
    'B6ED342A-8402-8731-585B-3AAF33E941A9', '7EF438E8-50A9-1DC7-0776-4C876BDC8BBF 3B3AB8D7-3088-7ABA-9B5E-2AF39E1D8E92 7E06E142-9096-1069-4249-B8DF164D3E67 B36E4908-5F18-0041-000D-CB50B9395A07', [12,13,10,6]],
  ['Ikdienas darbi', '日常生活', '65–78', '作息、钟点、频率、星期与日常安排', '练 darīt、dzert、ēst 的常见时态，以及钟点和频率表达。', ['present','tenses','time','adverbs'],
    'D5242234-2981-A620-0978-77146CE44196', '1751DFAB-4318-6EF9-5424-2DD358724FB7 2F7A2D56-90C0-003E-845A-2E1AE4895CFB A51860E4-5718-A353-5A2F-3C0D16138593 FBAE4C26-8F9F-6B90-6FD5-9488580A2D65', [10,9,6,9]],
  ['Iepirkšanās', '购物', '79–90', '价格、重量、数量、服装、尺码和付款', '练 pērku + 宾格、maksāt par、形容词宾格和数量后的属格。', ['accusative','adjectives','quantity','prepositions'],
    '5968926B-1C46-4899-1429-0CC54F941858', 'D936D568-8CFE-778A-6CF2-3AF0F8C42087 999EE4E1-899C-70F6-1BBE-14792CBA115D ECCFE787-1A5B-8BEF-505A-786D1E383135 B6C3D883-15C6-1118-0201-23A08E7A0A9B', [13,12,11,8]],
  ['Labu apetīti!', '饮食与点餐', '91–106', '厨房、餐具、食材、菜单、烹饪和点餐', '比较 garšot / patikt，练食物属格搭配、ar + 宾格和礼貌点餐。', ['experience','genitive','modals','noun-forms'],
    'E7E7DBAF-818B-5888-2F89-5AC2F5A7679E', 'C19A1B09-454D-547A-447E-47BE305B0112 A4727C18-30E7-2EA1-0694-3CD1CEDE4565 8B6E1587-2A09-9BA5-52E4-BCCCABD44E01 C280FEB5-0D06-6323-4DC1-E35EF76D9492', [12,7,7,6]],
  ['Brīvais laiks', '休闲与兴趣', '107–118', '运动、文娱活动、季节和约见朋友', '练 spēlēt / lasīt + 宾格、patīk 和 pirms / pēc 的时间结构。', ['experience','relative-time','reflexive','derivation'],
    '11435D25-5652-1B14-7406-7FF1E4121602', '0C9AF2B1-870E-2D4B-75FB-C6FFF7B675AC 7C295BD3-118C-4E8C-8375-E492C15A5C64 F69108BB-039A-0BB5-3930-2706D7E0A786 67410466-3167-686A-9A65-3E9A223F0B68', [8,11,8,10]],
  ['Es ceļoju…', '旅行与天气', '119–130', '酒店预订、旅行时间、天气、景点和车票', '练 vajag、gribēt / varēt、旅行目的地和描述时长的问法。', ['modals','quantity','comparison','movement'],
    '18C4F32F-060D-3933-53F2-3ACEEDABA29F', 'A199BB75-A081-126B-4DFC-8143488E3EE2 3169D860-702B-740F-0332-C8B8448786F2 CC68A099-72CF-42E8-35C2-C805699A9A1F D58E41B8-8718-5BBB-8EB5-FC189B558305', [12,8,11,13]],
  ['Esi vesels!', '健康与就医', '131–144', '身体、外貌、运动、预约和诊所', '练 Man sāp…、pierakstīties pie…，复习复数词尾以及 -šana 动作名词。', ['experience','noun-forms','derivation','reflexive'],
    '11EEE930-9A1E-0B83-11B8-66F43A0B0576', 'F076B200-92D5-8962-4F63-C2206F804265 9260B51D-85D8-A16C-A660-947F0E8C8E34 DC23187E-51B5-7D9F-A44B-98E60CDD5F3E 9EE67D32-7F4E-4D51-1F1D-BCC6554974D7', [10,8,8,6]],
  ['Mācības un darbs', '学习与工作', '145–156', '学校、课程、职业、工作广告和申请信息', '区别 strādāt par… 和 strādāt + 位置格，练职业词尾和教室编号。', ['derivation','ordinal','present','imperative'],
    'C9027EFD-7D5C-A414-3C41-CF07ADE12571', 'F018FE70-8773-59FA-55B2-F4E970858823 A77782C2-8FDF-05BB-7C8A-48B7436B1A0A FBAFC998-98B7-7392-6A5D-CDA9CD8E1C02 60D9F986-81C4-6C40-0D62-BE49BA587ACD', [8,9,7,6]],
];

const a1Practice = [
  [
    ['Labdien! Mani sauc Elīna Kalēja. Mans tālruņa numurs ir divi, nulle, deviņi, pieci, trīs, septiņi, viens, astoņi.', 'Kāds ir Elīnas tālruņa numurs?', ['29053718','20953718','20957318'], 1, '逐个记下八个数字。nulle 是 0，deviņi 是 9。'],
    ['Vārds: Ieva\nUzvārds: Bērziņa\nNodarbošanās: ārste\nAdrese: Saules iela 8, Cēsis', 'Kāda ir Ievas profesija?', ['Ārste.', 'Skolotāja.', 'Pārdevēja.'], 0, 'Nodarbošanās 表示职业。ārste 是女医生。'],
    ['Aizpildiet dalībnieka kartīti!', '为课程报名卡填入虚构的名字、姓、地址、电话和职业。','Vārds: Elīna\nUzvārds: Kalēja\nAdrese: Ozolu iela 6, Rīga\nTālrunis: 20953718\nNodarbošanās: skolotāja',['名和姓分别填写','写了街道与门牌','写了城市','填写了电话','正确填写了职业']],
    ['Iepazīstieties ar grupasbiedru!', '和同学打招呼，说名字和职业，再问对方怎么称呼。','Labdien! Mani sauc Liene. Es esmu pavāre. Kā jūs sauc? Prieks iepazīties!',['打招呼','说了自己的名字','说了职业','问了对方的名字','句子可理解']],
  ],
  [
    ['Sveiki! Es esmu no Igaunijas, bet tagad dzīvoju Valmierā. Darbā es runāju angliski un mācos latviski.', 'Kur cilvēks dzīvo tagad?', ['Valmierā.', 'Tallinā.', 'Rīgā.'], 0, 'no Igaunijas 是来源，tagad dzīvoju Valmierā 是现住地。'],
    ['Oskars dzīvo Daugavpilī un studē Rīgā. Viņš runā latviski un lietuviski. Viņa draudzene Marina runā angliski.', 'Kādā valodā runā Marina?', ['Latviski.', 'Lietuviski.', 'Angliski.'], 2, '文中 Oskars 会拉脱维亚语和立陶宛语，英语是 Marina 使用的语言。'],
    ['Uzrakstiet īsu iepazīšanās ziņu!', '给新同学写短信息，说明你来自哪里、现在住哪儿和会说的语言。','Sveiki! Es esmu no Ķīnas. Tagad dzīvoju Rīgā. Es runāju ķīniski un angliski. Es mācos latviešu valodu.',['有问候','写明来源','写明所在地','列出会说的语言','使用可理解的短句']],
    ['No kurienes jūs esat?', '回答来自哪个国家、现住哪个城市、会哪两种语言，再问对方现住哪里。','Es esmu no Ķīnas. Tagad es dzīvoju Jelgavā. Es runāju ķīniski un angliski. Kur jūs dzīvojat?',['说明国家','说明城市','说出第一种语言','说出第二种语言','提出居住地问题']],
  ],
  [
    ['Pa labi ir bibliotēka, bet muzejs atrodas aiz parka. Šodien muzejs ir atvērts līdz pieciem.', 'Kur atrodas muzejs?', ['Pie bibliotēkas.', 'Parka priekšā.', 'Aiz parka.'], 2, 'aiz parka 是在公园后面。'],
    ['Sestdien mēs brauksim uz laukiem. Pie mājas ir upe un neliels mežs. Svētdien mēs atgriezīsimies pilsētā.', 'Kas ir pie mājas?', ['Upe un mežs.', 'Skola un veikals.', 'Parks un muzejs.'], 0, 'pie mājas 后给出了河与小树林。'],
    ['Aprakstiet savu apkārtni!', '给朋友写三句，介绍你住的地方，并说明附近有哪两个地标。','Es dzīvoju pilsētā. Pie manas mājas ir parks. Aiz parka ir bibliotēka.',['说明住处','描述第一处地标','描述第二处地标','使用一个方位表达','内容容易理解']],
    ['Pastāstiet par pilsētu vai laukiem!', '描述你的居住环境，并说你周末想去的一个地方。','Es dzīvoju laukos. Tur ir liels mežs un maza upe. Sestdien es gribu braukt uz pilsētu.',['说明住在城里或乡下','说出两个环境特征','提到周末','用了目的地表达','说出完整短句']],
  ],
  [
    ['Mūsu ģimene dzīvo otrajā stāvā. Manam brālim ir maza istaba, bet manai māsai ir liela istaba.', 'Kam ir lielā istaba?', ['Brālim.', 'Māsai.', 'Tēvam.'], 1, 'manai māsai ir liela istaba，姐妹住大房间。'],
    ['Izīrē dzīvokli Jelgavā. Ir divas istabas, virtuve un balkons. Īres maksa ir 390 eiro mēnesī.', 'Cik istabu ir dzīvoklī?', ['Viena.', 'Trīs.', 'Divas.'], 2, 'divas istabas 指两间房。'],
    ['Aprakstiet savu mājokli!', '写一小段，介绍你住在公寓还是房子、有哪些房间或家具。','Es dzīvoju dzīvoklī. Dzīvoklī ir divas istabas un virtuve. Manā istabā ir galds un krēsls.',['写明住房类型','写出房间信息','列出家具或用品','至少用一次位置格','表达清楚']],
    ['Pastāstiet par savu ģimeni!', '介绍两位家人，说他们是谁、住在哪儿，并说明一位家人的职业。','Man ir brālis un māsa. Brālis dzīvo Cēsīs. Māsa dzīvo Rīgā. Viņa ir skolotāja.',['提及两位家人','说出第一位所在城市','说出第二位所在城市','提到一个职业','句子容易听懂']],
  ],
  [
    ['Uz centru brauciet ar ceturto tramvaju. Izkāpiet pie tirgus. Bibliotēka ir pa kreisi.', 'Ar ko jābrauc uz centru?', ['Ar ceturto tramvaju.', 'Ar ceturto autobusu.', 'Ar piekto tramvaju.'], 0, 'ar ceturto tramvaju 表示乘四路有轨电车。'],
    ['Pietura: Centrāltirgus\n8. autobuss uz staciju: 9.10, 9.25, 9.40.\nSvētdien pirmais autobuss atiet 10.00.', 'Cikos svētdien atiet pirmais autobuss?', ['9.10.', '9.40.', '10.00.'], 2, '题目问星期天的首班车，信息在最后一行。'],
    ['Uzrakstiet, kā nokļūt līdz stacijai!', '写一张简短便条，告诉朋友坐什么车、在哪里下车、往哪个方向走。','Brauc ar autobusu līdz tirgum. Izkāp pie tirgus. Ej taisni! Stacija ir pa labi.',['写了交通工具','写了下车地点','给出行走方向','提到目的地','表达可理解']],
    ['Pajautājiet ceļu!', '礼貌问车站在哪、是否可以步行、步行要多久，然后道谢。','Labdien! Kur ir autoosta? Vai es varu iet kājām? Cik ilgi jāiet? Paldies!',['礼貌开头','问了目的地','问可否步行','问了时长','道谢']],
  ],
  [
    ['Darbā es sāku strādāt deviņos. Pusdienas ēdu divpadsmitos, bet mājās braucu pēc pieciem.', 'Cikos cilvēks ēd pusdienas?', ['Deviņos.', 'Divpadsmitos.', 'Piecos.'], 1, 'pusdienas ēdu divpadsmitos 是十二点吃午饭。'],
    ['Pirmdien Anna ceļas 7.00. Viņa brokasto 7.30. Pēc darba Anna iepērkas un vakarā lasa grāmatu.', 'Ko Anna dara vakarā?', ['Iepērkas.', 'Brokasto.', 'Lasa grāmatu.'], 2, 'vakarā 指晚上。lasa grāmatu 指读书。'],
    ['Uzrakstiet par savu dienu!', '用短句写起床时间、午间活动和晚间活动，并至少使用一个频率词。','Darba dienās es ceļos septiņos. Pusdienlaikā es ēdu kafejnīcā. Vakarā es bieži lasu grāmatu.',['写了起床时间','写了午间活动','写了晚间活动','用了频率词','用了清楚的短句']],
    ['Ko jūs parasti darāt pēc darba?', '说两个下班或放学后的活动，并说其中一项大约几点做。','Pēc darba es eju uz veikalu. Pulksten septiņos es gatavoju vakariņas. Vēlāk es lasu grāmatu.',['提及下班或放学后','说出第一项活动','说出第二项活动','说明具体时间','短句清楚']],
  ],
  [
    ['Jaka maksā divdesmit piecus eiro, bet šalle maksā astoņus eiro. Par abām precēm var maksāt ar karti.', 'Cik maksā šalle?', ['25 eiro.', '33 eiro.', '8 eiro.'], 2, 'jaka 是夹克，šalle 是围巾。题目问围巾。'],
    ['Tirgus\nĀboli: 2 € par kilogramu\nBurkāni: 1 € par kilogramu\nTikai sestdien: tomāti 3 € par kilogramu', 'Ko var nopirkt par vienu eiro kilogramā?', ['Ābolus.', 'Burkānus.', 'Tomātus.'], 1, '胡萝卜每公斤一欧元。'],
    ['Uzrakstiet iepirkumu sarakstu!', '用完整句子写你想买的三种商品，写出至少一种的数量。','Es gribu nopirkt kilogramu ābolu, divas pudeles ūdens un vienu maizi.',['写了第一种商品','写了第二种商品','写了第三种商品','写了数量或单位','正确使用了买什么的结构']],
    ['Saruna veikalā', '问店员有没有合适尺码的冬衣，问价格，再问能不能刷卡。','Labdien! Vai jums ir ziemas jaka M izmērā? Cik tā maksā? Vai var maksāt ar karti?',['礼貌开场','说明要找的商品','问了尺码','问了价格','问了刷卡']],
  ],
  [
    ['Šodien pusdienu piedāvājumā ir dārzeņu zupa un vistas gaļa ar rīsiem. Dzērienā var izvēlēties tēju vai sulu.', 'Ko var izvēlēties dzert?', ['Kafiju vai pienu.', 'Tēju vai sulu.', 'Ūdeni vai kafiju.'], 1, 'tēju vai sulu 表示茶或果汁。'],
    ['Kafejnīca Liepa\nZupa — 3,50 €\nSviestmaize ar sieru — 2,80 €\nTēja ar citronu — 1,70 €', 'Kas ir sviestmaizē?', ['Gaļa.', 'Citrons.', 'Siers.'], 2, 'ar sieru 表示加奶酪。'],
    ['Uzrakstiet, ko pasūtāt!', '写下给店员的点单，包含食物、饮品和一项偏好。','Labdien! Es gribētu dārzeņu zupu un tēju bez cukura, lūdzu. Paldies!',['有礼貌用语','点了食物','点了饮品','说明偏好','宾格形式合理']],
    ['Pasūtiet kafejnīcā!', '点一道菜和一杯饮品，说明哪样不要，并请拿账单。','Labdien! Lūdzu, vienu zupu un vienu kafiju bez piena. Vai es varu saņemt rēķinu?',['问候','点菜','点饮品','说明不加什么','要账单']],
  ],
  [
    ['Pēc darba es parasti spēlēju ģitāru. Piektdien es iešu uz koncertu kopā ar draudzeni.', 'Ko cilvēks darīs piektdien?', ['Ies uz koncertu.', 'Spēlēs basketbolu.', 'Strādās mājās.'], 0, 'piektdien es iešu uz koncertu 表示星期五去听音乐会。'],
    ['Sestdien 15.00 parkā būs bezmaksas koncerts. Ja līs lietus, pasākums notiks kultūras namā.', 'Kur notiks pasākums, ja līs lietus?', ['Parkā.', 'Kultūras namā.', 'Stacijā.'], 1, '下雨时活动改到文化馆。'],
    ['Uzaiciniet draugu brīvajā laikā!', '给朋友写邀请，写清活动、地点、时间，并问能否参加。','Sveika, Līga! Vai tu gribi sestdien pulksten trijos iet uz koncertu parkā? Uzraksti, vai vari atnākt!',['有称呼','给出活动','给出时间','给出地点','请对方回复']],
    ['Pastāstiet par savu brīvo laiku!', '说出两项爱好，并解释你喜欢其中一项的理由。','Man patīk zīmēt un klausīties mūziku. Es bieži zīmēju parkā, jo tur ir klusi.',['说出第一项爱好','说出第二项爱好','使用 patīk','用 jo 解释理由','说得清楚']],
  ],
  [
    ['Labdien! Divvietīga istaba ir pieejama no piektdienas līdz svētdienai. Viena nakts maksā piecdesmit eiro.', 'Cik maksā viena nakts?', ['15 eiro.', '55 eiro.', '50 eiro.'], 2, 'piecdesmit 是五十。'],
    ['Ceļojums uz Siguldu\nIzbraukšana: 8.15 no autoostas.\nEkskursija sākas 10.00 pie pils. Atgriešanās Rīgā: 17.30.', 'Kur sākas ekskursija?', ['Pie pils.', 'Autoostā.', 'Pie viesnīcas.'], 0, '题目问游览开始地点，答案是城堡旁。'],
    ['Rezervējiet istabu!', '给酒店写短讯，说明入住和退房时间、人数，并询问每晚价格。','Labdien! Mēs esam divi cilvēki. Vai ir brīva istaba no piektdienas līdz svētdienai? Cik maksā viena nakts?',['有称呼','说明人数','说明入住日期','说明退房日期','询问价格']],
    ['Pastāstiet par ceļojuma plānu!', '说要去哪儿、坐什么交通工具、停留多久，再描述那里的预期天气。','Es braukšu uz Liepāju ar vilcienu. Tur būšu divas dienas. Rīt Liepājā būs silts un saulains laiks.',['说目的地','给出交通方式','给出停留时长','描述天气','句子容易听懂']],
  ],
  [
    ['Jūsu pieraksts pie ģimenes ārsta ir trešdien pulksten vienpadsmitos. Lūdzu, ierodieties desmit minūtes agrāk.', 'Cikos ir pieraksts pie ārsta?', ['10.00.', '10.50.', '11.00.'], 2, '预约时间是十一点。提前十分钟到是另一个信息。'],
    ['Poliklīnika\nReģistratūra: 1. stāvs.\nĢimenes ārsts: 12. kabinets, 2. stāvs.\nAptieka: blakus ieejai.', 'Kur ir ģimenes ārsta kabinets?', ['Pirmajā stāvā.', 'Otrajā stāvā.', 'Blakus ieejai.'], 1, '家庭医生诊室在二楼，入口旁是药房。'],
    ['Uzrakstiet ziņu reģistratūrai!', '用虚构信息写一条预约信息，写明想约哪个医生、合适的日期和联系方法。','Labdien! Es gribu pierakstīties pie ģimenes ārsta. Man der trešdiena. Mans tālrunis ir 20953718.',['开头礼貌','说清预约意图','写明医生类型','写明方便时间','写了虚构联系方式']],
    ['Saruna pie ārsta', '做预约问答。说哪里不舒服、从什么时候开始，并问能预约哪一天。','Labdien! Man sāp kakls. Kakls sāp kopš vakardienas. Vai es varu pierakstīties pie ārsta piektdien?',['礼貌开头','说明症状','说明开始时间','提出预约','时间表达听得懂']],
  ],
  [
    ['Piektdien latviešu valodas stunda būs nevis pirmajā, bet trešajā kabinetā. Stunda sāksies pulksten sešos.', 'Kurā kabinetā būs stunda?', ['Pirmajā.', 'Otrajā.', 'Trešajā.'], 2, 'nevis… bet… 用来纠正信息。上课地点是第三教室。'],
    ['Meklējam pārdevēju darbam grāmatnīcā. Darba laiks: no pirmdienas līdz piektdienai, 9.00–17.00. Sūtiet īsu pieteikumu uz e-pastu.', 'Kur piedāvā darbu?', ['Skolā.', 'Grāmatnīcā.', 'Bibliotēkā.'], 1, 'grāmatnīcā 是在书店。'],
    ['Atbildiet uz darba sludinājumu!', '写一条简短回复，说明想申请什么工作、懂哪些语言、何时方便联系。','Labdien! Es gribētu strādāt par pārdevēju. Es runāju ķīniski un angliski. Jūs varat man zvanīt pēc pulksten pieciem.',['有正式问候','说明申请岗位','写明会说的语言','说明可联系时间','句子和标点清楚']],
    ['Pastāstiet par mācībām vai darbu!', '说你在哪里学习或工作、通常做什么，并说明想进一步学习什么。','Es strādāju birojā. Darbā es rakstu e-pastus un runāju ar klientiem. Es gribu labāk runāt latviski.',['说明工作或学习地点','说出一项日常活动','说出第二项活动','表达想学什么','使用简短清楚的句子']],
  ],
];

const a1PracticeStart = { listening: objective.listening.length, reading: objective.reading.length, writing: expressive.writing.length, speaking: expressive.speaking.length };
a1Practice.forEach(([listening, reading, writing, speaking]) => {
  objective.listening.push(listening);
  objective.reading.push(reading);
  expressive.writing.push(writing);
  expressive.speaking.push(speaking);
});
