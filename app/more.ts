import type {Guide} from './life'
export const extraGuides:Guide[]=[
  {
    "id": "dw-lost-train",
    "category": "交通出行",
    "title": "背包忘在火车上，去哪里报失？",
    "summary": "先查承运公司。列车上的失物有时会送到终点站，未必留在下车站。",
    "steps": [
      "记下车次、日期、上下车站、车厢号和座位附近的位置。写下背包颜色、品牌和里面容易辨认的物品。",
      "在 DB 的 Fundservice 查看承运公司是否在受理名单内。不在名单上时，联系对应铁路公司。",
      "按物品价值和类别选择线上报失或车站失物处。提交后保留编号，查收认领通知并核实取件方式。"
    ],
    "phrase": "Ich habe meinen Rucksack im Zug liegen lassen.",
    "zh": "我的背包落在火车上了。",
    "source": "德国铁路 DB",
    "url": "https://www.bahn.de/service/ueber-uns/fundService"
  },
  {
    "id": "dw-seat",
    "category": "交通出行",
    "title": "ICE 车票已经买好，想再订座",
    "summary": "在 DB 查找 Sitzplatzreservierung。单独买的订座凭证和乘车票分别保存。",
    "steps": [
      "打开原订单，看是否已有 Wagen（车厢号）和 Platz（座位号），核对有座的具体区间。",
      "在 DB 的 Meine Reisen 里查找加订座位的按钮。也可输入日期和站名，选择 Nur Sitzplatz buchen。",
      "付款前逐段比对车次、方向和车厢等级。单独订座只锁定座位，乘车仍需有效车票。",
      "后续改了车票，单独的订座订单不会随之自动更改，记得重新核对。"
    ],
    "phrase": "Kann ich für diesen Zug noch einen Sitzplatz reservieren?",
    "zh": "这趟车我还能订到座位吗？",
    "source": "德国铁路 DB",
    "url": "https://www.bahn.de/faq/sitzplatzreservierung-fv-ohne-ticket"
  },
  {
    "id": "dw-train-bike",
    "category": "交通出行",
    "title": "搬家想把自行车带上 ICE",
    "summary": "普通整车上长途列车，提前确认自行车票和车位，两项都要核对。",
    "steps": [
      "查车时加上 Fahrrad（自行车），逐段看车次是否允许带车。只有部分 ICE 班次提供自行车位。",
      "在德国境内乘长途列车，提前办好本人的车票、Fahrradkarte 和自行车 Stellplatzreservierung。",
      "记下自行车车厢位置，预留换乘时间。接驳的区域车另查当地票价和限带时段。"
    ],
    "phrase": "Gibt es in diesem Zug noch einen Stellplatz für mein Fahrrad?",
    "zh": "这班车还有自行车位吗？",
    "source": "德国铁路 DB",
    "url": "https://www.bahn.de/angebot/zusatzticket/fahrrad"
  },
  {
    "id": "dw-envelope",
    "category": "家居日用",
    "title": "给学校寄纸质材料，信封怎么写？",
    "summary": "德国境内寄普通信，正面左上写寄件人，右下写收件人，右上留给邮资。",
    "steps": [
      "从学校官网复制 Postanschrift（邮寄地址），核对收件部门。若指定 Postfach（邮政信箱），按原文填写。",
      "在信封正面右下方依次写学校和部门、街名与门牌号、五位邮编和城市。文字左对齐，各行之间不留空行。",
      "左上写自己的姓名和回邮地址，右上贴足邮票。寄出前核对学校认可的寄送方式和收件期限。"
    ],
    "phrase": "Ist der Brief so richtig adressiert?",
    "zh": "这封信的地址这样写对吗？",
    "source": "德国邮政 Deutsche Post",
    "url": "https://www.deutschepost.de/de/b/briefumschlag-richtig-beschriften.html"
  },
  {
    "id": "dw-china-post",
    "category": "家居日用",
    "title": "从德国给中国家人寄包裹",
    "summary": "寄往中国大陆，先看 DHL 中国目的地页，再准备地址和英文物品清单。",
    "steps": [
      "在 DHL 的中国目的地页核对重量、尺寸、禁限寄品与中国入境要求。DHL 此线路不收危险品。",
      "请家人确认姓名、电话、邮编和详细地址。按示例用拉丁字母和阿拉伯数字填写，逐项检查省市、区、楼栋和房号。",
      "在 Online Frankierung 用英语如实逐项填写报关内容，列出物品、数量和价值，按系统要求准备随附文件。",
      "寄出后保存交寄凭证，选择可追踪服务时把 Sendungsnummer 发给收件人。"
    ],
    "phrase": "Welche Zolldokumente brauche ich für ein Paket nach China?",
    "zh": "寄到中国的包裹需要哪些报关文件？",
    "source": "德国邮政 DHL",
    "url": "https://www.dhl.de/de/privatkunden/pakete-versenden/weltweit-versenden/land/china-volksrepublik.html"
  },
  {
    "id": "dw-forwarding",
    "category": "租房安家",
    "title": "搬家后，寄到旧地址的信怎么办",
    "summary": "Nachsendeservice 可临时转寄符合条件的信件。学校、银行和保险公司的地址仍需分别更新。",
    "steps": [
      "搬家前在德国邮政官网查生效时间、服务期限和费用。给处理预留时间，不要等搬走当天再办。",
      "按信件上常用的姓名拼法核对旧址、新址和共同搬家的收件人，新信箱贴好姓氏。",
      "查看不转寄的邮件类型。常规转寄不含 Paket 和 Päckchen，网购地址另行修改，已发货的包裹联系承运方。",
      "保留转寄确认，收到旧址转来的信时，顺手通知发件人更新地址。"
    ],
    "phrase": "Ab wann werden meine Briefe an die neue Adresse weitergeleitet?",
    "zh": "我的信从哪天起会转到新地址？",
    "source": "德国邮政 Deutsche Post",
    "url": "https://www.deutschepost.de/de/hilfe-kundenservice/empfangen/nachsendeservice.html"
  },
  {
    "id": "dw-port-number",
    "category": "合同维权",
    "title": "换手机运营商，怎样保留德国号码",
    "summary": "Rufnummernmitnahme 是携号转网。号码转走的日期和旧合约的结束日期可能不同。",
    "steps": [
      "在旧合同或月账单找 Vertragsende 和 Kündigungsfrist，记下到期日和解约期限。",
      "向新运营商提出携号申请，逐字核对旧合约登记的姓、名、出生日期、地址和号码，尤其注意拼音顺序。",
      "分别确认切换日和旧合同终止日。提前转号不会缩短旧合约，预算中算上可能重叠的月费。"
    ],
    "phrase": "Ich möchte meine bisherige Handynummer mitnehmen.",
    "zh": "我想保留现在的手机号。",
    "source": "德国联邦网络局",
    "url": "https://www.bundesnetzagentur.de/DE/Vportal/TK/InternetTelefon/Wechsel/artikel.html?nn=686258&r=1"
  },
  {
    "id": "dw-broadband",
    "category": "合同维权",
    "title": "合租房网速慢，先查宽带到底有多快",
    "summary": "固定宽带和手机网络分别测速，方便向运营商说明哪条连接出了问题。",
    "steps": [
      "找出合同中的下载、上传速率和套餐名称。合租时先确认合同登记在谁名下。",
      "从联邦网络局进入 Breitbandmessung，用桌面应用按指引测试固定宽带。手机网络另选移动测速工具。",
      "记录测试时间、连接方式和结果。需要正式核查时，按工具要求完成整组测试，再由合同持有人联系运营商。"
    ],
    "phrase": "Unser Internetanschluss ist deutlich langsamer als vereinbart.",
    "zh": "我们家的网络明显比约定的慢。",
    "source": "德国联邦网络局",
    "url": "https://www.bundesnetzagentur.de/DE/Vportal/TK/InternetTelefon/Breitbandmessung/artikel.html"
  },
  {
    "id": "dw-laundry",
    "category": "家居日用",
    "title": "第一次用宿舍洗衣房，面板怎么看",
    "summary": "Buntwäsche 是彩色衣物，Feinwäsche 是精细洗，Wolle 是羊毛程序。先读衣物洗标。",
    "steps": [
      "先分开浅色、深色和需要轻柔洗的衣物，查看衣物允许的最高温度及机洗标志。",
      "根据面板和洗标选程序。普通衣物留出翻动空间，精细衣物和羊毛按对应程序的装载上限减量。",
      "在洗涤剂包装找 Dosierung（用量），按水硬度 Wasserhärte、衣物量和脏污程度量取。核对宿舍洗衣机是否自动加液。"
    ],
    "phrase": "Welches Waschprogramm eignet sich für diesen Pullover?",
    "zh": "这件毛衣适合用哪个洗涤程序？",
    "source": "德国联邦环境局",
    "url": "https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/haushalt-wohnen/waesche-waschen-waschmittel"
  },
  {
    "id": "dw-ventilate",
    "category": "租房安家",
    "title": "冬天开暖气，怎样给合租房通风",
    "summary": "德国室友说的 Stoßlüften 是短时间把窗户充分打开，让湿气排出去。",
    "steps": [
      "起床后和睡前给卧室充分换气。供暖季尽量避免长时间把窗户只开一条缝。",
      "煮火锅或洗澡时关上通往其他房间的门，随后及时向室外排湿。无窗浴室按公寓说明使用排风设备。",
      "留意窗边、外墙角和大件家具背后的凝水或霉斑。反复出现时拍照记下时间，联系物业排查原因。"
    ],
    "phrase": "Können wir nach dem Kochen kurz durchlüften?",
    "zh": "做完饭后我们能开窗通会儿风吗？",
    "source": "德国联邦环境局",
    "url": "https://www.umweltbundesamt.de/themen/gesundheit/umwelteinfluesse-auf-den-menschen/schimmel/wie-luefte-ich-richtig-tipps-tricks-zur"
  },
  {
    "id": "dw-bulky",
    "category": "租房安家",
    "title": "退租时如何处理旧床垫和家具",
    "summary": "大件垃圾叫 Sperrmüll。以柏林为例，可以预约上门清运，或按要求送到回收场。",
    "steps": [
      "列出物品种类、件数和大致尺寸。先查当地清运单位接收范围，电器另核对分类。",
      "在柏林可用 BSR 预约，填地址和数量后比较日期与报价。自己运送则查 Recyclinghof 的开放时间和接收上限。",
      "保存预约确认，按通知准备物品和搬运通道。不要自行把家具堆在路边或楼道里。"
    ],
    "phrase": "Holen Sie auch eine alte Matratze ab?",
    "zh": "你们也上门收旧床垫吗？",
    "source": "柏林城市清洁公司 BSR",
    "url": "https://www.bsr.de/sperrmuell-buchen"
  },
  {
    "id": "dw-dates",
    "category": "日常购物",
    "title": "酸奶和鲜肉上的日期，意思一样吗？",
    "summary": "看日期前的词。mindestens haltbar bis 指最佳品质期限，zu verbrauchen bis 指食用期限。",
    "steps": [
      "先找包装上的储存温度和日期前的完整文字。开封后另看 nach dem Öffnen 的保存要求。",
      "写着 mindestens haltbar bis 时，日期指按要求保存且未开封时的品质保证期。过期后有异常气味、变色或包装鼓胀等情况就丢弃。",
      "写着 zu verbrauchen bis 时，超过标注日期就不要食用。保存条件不明或对安全性有疑问时也不要尝味判断。"
    ],
    "phrase": "Wie lange ist das nach dem Öffnen haltbar?",
    "zh": "开封后能保存多久？",
    "source": "德国联邦营养中心 BZfE",
    "url": "https://www.bzfe.de/einfache-sprache/kochen-und-aufbewahren/mindesthaltbarkeitsdatum"
  },
  {
    "id": "dw-oven",
    "category": "家居日用",
    "title": "看懂冷冻披萨包装上的烤箱说明",
    "summary": "Ober-/Unterhitze 代表上下加热，Umluft 代表风扇循环。不同模式对应的温度可能不同。",
    "steps": [
      "在包装背面找到 Zubereitung，选 Backofen（烤箱）那段，核对是否要求 vorheizen（预热）。",
      "对照烤箱说明书找加热模式，使用包装上同一模式对应的温度和时间，别把两行数字混用。",
      "按 mittlere Schiene（中层）等提示放好烤盘，设置计时器，烘烤中尽量少开门。取出后确认关机。"
    ],
    "phrase": "Welche Einstellung ist hier für Umluft?",
    "zh": "哪个档位是热风循环？",
    "source": "德国消费者咨询中心",
    "url": "https://www.verbraucherzentrale.de/wissen/energie/strom-sparen/backofen-darauf-sollten-sie-bei-kauf-und-nutzung-achten-46197"
  },
  {
    "id": "dw-bakery",
    "category": "日常购物",
    "title": "在面包店挑全麦面包，怎么请店员切片",
    "summary": "Weizen 是小麦，Roggen 是黑麦，Vollkorn 是全谷物。深色外皮和表面撒籽都不足以判断全麦。",
    "steps": [
      "先看价签上的名称。想买全麦，就找 Vollkornbrot 或仔细看配料表里的全谷物成分。",
      "买散装面包时，若有过敏或忌口，先问店员查看 Zutaten（配料）和 Allergeninformationen（过敏原信息）。",
      "说 ein halbes Brot（半条）或 ein ganzes Brot（一整条），再问能否 schneiden（切片）。小面包 Brötchen 通常按个点。"
    ],
    "phrase": "Könnten Sie mir das Brot bitte in Scheiben schneiden?",
    "zh": "能请您帮我把面包切成片吗？",
    "source": "德国联邦营养中心 BZfE",
    "url": "https://www.bzfe.de/kueche-und-alltag/vom-acker-bis-zum-teller/brot/brot-vom-einkauf-in-die-kueche"
  },
  {
    "id": "dw-tap-water",
    "category": "家居日用",
    "title": "早上烧开水，水龙头开了就接吗？",
    "summary": "德国联邦环境局建议，管道里静置超过四小时的水先放掉，再接水做饭或泡茶。",
    "steps": [
      "早起或旅行回来，先开冷水，让静置的水流出，等水温明显变凉再接水。",
      "可以把最先流出的水接来浇花。泡茶或煮饭时，用随后流出的新鲜冷水加热。",
      "留意当地供水部门和楼内通知。若水质异常或不清楚楼内管道情况，先询问物业或供水单位。"
    ],
    "phrase": "Gibt es für unser Haus Hinweise zur Trinkwasserqualität?",
    "zh": "我们这栋楼有关于饮用水水质的通知吗？",
    "source": "德国联邦环境局",
    "url": "https://www.umweltbundesamt.de/themen/wirtschaft-konsum/umweltbewusstleben/trinkwasser"
  },
  {
    "id": "dw-mensa",
    "category": "校园职场",
    "title": "在德国大学食堂吃饭，学生价怎么用",
    "summary": "在柏林学生服务中心的食堂，先确认校园卡能否当 MensaCard，再看自己适用哪一档价格。",
    "steps": [
      "查询当日 Speiseplan（菜单）和营业时间。柏林食堂区分学生、教职工及访客价格，外地学生先问适用哪一档。",
      "带上学生证，询问校园卡能否直接充值。需要另办 MensaCard 时，向食堂收银台确认押金和身份设置。",
      "在充值机上选择 aufladen（充值）并核对 Guthaben（余额）。首次结账时看一眼扣款金额是否对应自己的身份。"
    ],
    "phrase": "Kann ich mit meiner Campuscard hier zum Studierendenpreis essen?",
    "zh": "我能用这张校园卡在这里按学生价吃饭吗？",
    "source": "柏林学生服务中心",
    "url": "https://www.stw.berlin/mensen/mensacard.html"
  },
  {
    "id": "dw-re-enroll",
    "category": "校园职场",
    "title": "读下一学期，别漏掉 Rückmeldung",
    "summary": "在校生也要按学期续注册。以柏林自由大学为例，学校需要收到足额费用及适用材料。",
    "steps": [
      "在学校学生系统查 Rückmeldefrist（续注册期限），核对下一学期的缴费金额、到账要求和待交材料。",
      "按个人页面的 Verwendungszweck 原样填写转账附言，不加昵称。给银行处理预留时间，保存付款凭证。",
      "回到系统确认材料和缴费状态。若显示待审核或缺材料，打开说明逐项处理，成功后下载新学期在读证明。"
    ],
    "phrase": "Fehlt für meine Rückmeldung noch ein Nachweis?",
    "zh": "我办理下学期续注册还缺什么证明吗？",
    "source": "柏林自由大学",
    "url": "https://www.fu-berlin.de/studium/studieren/studienorganisation/rueckmeldung/index.html"
  },
  {
    "id": "dw-tandem",
    "category": "校园职场",
    "title": "用中文换德语，找一位 Tandem 语伴",
    "summary": "可向高校语言中心申请匹配。柏林自由大学建议具备 A2 左右的目标语基础再开始。",
    "steps": [
      "在学校网站搜 Sprachtandem 或 Tandemvermittlung，核对参加资格，填写可教的语言、德语程度、专业和兴趣。",
      "匹配成功后约定时间、地点、每种语言各用多久，以及当场纠错还是结束后一起订正。",
      "第一次选一个真实任务，比如电话约看房。互换角色练两遍，记下三句想在下一次用到的表达。"
    ],
    "phrase": "Wollen wir eine halbe Stunde Deutsch und danach eine halbe Stunde Chinesisch sprechen?",
    "zh": "我们先说半小时德语，再说半小时中文，好吗？",
    "source": "柏林自由大学语言中心",
    "url": "https://www.sprachenzentrum.fu-berlin.de/slz/tandem/FAQ/index.html"
  },
  {
    "id": "dw-sports",
    "category": "校园职场",
    "title": "想上大学的羽毛球或瑜伽课，怎么抢名额",
    "summary": "Hochschulsport 的报名时间和课程表单独发布。以柏林自由大学为例，满员后可查看候补。",
    "steps": [
      "查本校或合作高校的 Hochschulsport，区分学期内与假期课程，记下 Buchungsstart（开放报名时间）。",
      "按 Anfänger（初学者）或 Fortgeschrittene（进阶者）选班，确认资格、地点、费用和自带装备。",
      "报名后保存确认。显示 ausgebucht（满员）时，查看 Warteliste（候补名单）和补位通知，留意回复期限。"
    ],
    "phrase": "Kann ich mich auf die Warteliste setzen lassen?",
    "zh": "我可以登记候补吗？",
    "source": "柏林自由大学体育中心",
    "url": "https://www.hochschulsport.fu-berlin.de/ressourcen/Seiten/Neu-beim-UniSport/Fragen-zur-Anmeldung/index.html"
  },
  {
    "id": "dw-card-loss",
    "category": "校园职场",
    "title": "校园卡丢了，食堂余额还能找回吗？",
    "summary": "以柏林自由大学为例，校园卡和食堂支付功能需要分别挂失，补卡后可申请转移余额。",
    "steps": [
      "在 my.FU 按指引尽快挂失校园卡，下载挂失回执 Quittung。该校已挂失的卡不能重新解锁。",
      "若卡内有余额，尽快到柏林学生服务中心的食堂收银台，单独申请冻结食堂卡功能。",
      "联系学生服务中心核对补卡费用与办理时间。领到新卡后，带新卡和回执申请转移旧卡余额。"
    ],
    "phrase": "Kann ich das Restguthaben auf meine neue Karte übertragen lassen?",
    "zh": "我能把剩余金额转到新卡上吗？",
    "source": "柏林自由大学",
    "url": "https://www.fu-berlin.de/studium/studieren/studienalltag/campuscard/faq-campuscard/verlust_defekt_diebstahl/01.html"
  },
  {
    "id": "dw-e-library",
    "category": "社区文化",
    "title": "用公共图书馆的电子书和有声书练德语",
    "summary": "以柏林 VÖBB 为例，一张有效的借书证就能使用多种数字资源。",
    "steps": [
      "进入当地 Stadtbibliothek 的 Digitale Angebote（数字资源）栏目，查看借书证办理方式、年费和优惠资格。",
      "在柏林可通过 VÖBB 进入 Onleihe 或 OverDrive。搜 Hörbuch（有声书），按语言、题材和是否可借筛选。",
      "挑一本熟悉的故事，记下归还日期。第一遍只听情节，第二遍对照相应文字，挑出三句能在生活里用的表达。"
    ],
    "phrase": "Kann ich mit diesem Ausweis auch Hörbücher ausleihen?",
    "zh": "我能用这张借书证借有声书吗？",
    "source": "柏林公共图书馆联盟 VÖBB",
    "url": "https://www.voebb.de/aDISWeb/app/prod00?sp=SWI01000135"
  },
  {
    "id": "dw-vhs",
    "category": "社区文化",
    "title": "下班后想上德语班或学做菜，去哪里找",
    "summary": "Volkshochschule 常简称 VHS，是本地成人教育机构。可按邮编查语言、运动和兴趣课程。",
    "steps": [
      "打开 VHS 课程搜索，输入邮编和关键词，例如 Deutsch B1、Kochen（烹饪）或 Fotografie（摄影）。",
      "核对上课时间、线下地点或线上方式，选择 nur Kurse mit freien Plätzen 只看有名额的课程。",
      "在承办机构页面确认分级、学费、材料费和取消条件。报名后保存确认邮件，记下首次上课要带的东西。"
    ],
    "phrase": "Sind in dem Abendkurs noch Plätze frei?",
    "zh": "这个晚班还有名额吗？",
    "source": "德国成人教育协会 DVV",
    "url": "https://www.volkshochschule.de/kursfinder"
  },
  {
    "id": "dw-chinese",
    "category": "家庭育儿",
    "title": "在德国上小学，哪里能继续学中文？",
    "summary": "杜塞尔多夫的母语课程 HSU 列有中文。其他城市可搜索 Herkunftssprachlicher Unterricht 和 Chinesisch。",
    "steps": [
      "在市教育部门页面查 HSU。以杜塞尔多夫为例，先核对小学或中学第一阶段的资格、授课语言和本学年报名期限。",
      "打开 Chinesisch 的授课点名单。课程可能在别的学校，提前核对年级、放学后的通勤和接送安排。",
      "联系孩子日常就读学校的 Sekretariat（教务办公室）办理报名，询问出勤要求，等候开课确认。"
    ],
    "phrase": "An welcher Schule findet der Chinesischunterricht statt?",
    "zh": "中文课在哪所学校上？",
    "source": "杜塞尔多夫市政府",
    "url": "https://www.duesseldorf.de/schulen/uebersicht-nach-themen-von-a-z/herkunftssprachlicher-unterricht"
  },
  {
    "id": "dw-ferienpass",
    "category": "家庭育儿",
    "title": "孩子放假怎么安排？试试城市 Ferienpass",
    "summary": "慕尼黑的假期活动证面向 6 至 17 岁儿童和青少年，来当地过假的外地家庭也可以查。",
    "steps": [
      "在慕尼黑市官网打开当季 Ferienpass，按孩子年龄和巴伐利亚州放假日期核对适用期。",
      "列出感兴趣的游泳、动物园或手工活动，逐个看优惠次数、额外费用、陪同要求和可用日期。",
      "按官网指引办理数字活动证。需要单独预约的项目再订时间，出门前备好活动凭证和所需材料。"
    ],
    "phrase": "Müssen wir die Veranstaltung trotz Ferienpass vorher buchen?",
    "zh": "有了假期活动证，还需要提前预约活动吗？",
    "source": "慕尼黑市政府",
    "url": "https://stadt.muenchen.de/service/info/ferienangebote/1071749/"
  },
  {
    "id": "dw-ekiz",
    "category": "家庭育儿",
    "title": "带小朋友在汉堡认识其他家庭",
    "summary": "Eltern-Kind-Zentrum 简称 EKiZ，提供亲子活动和育儿咨询，还在等托位也可以去。",
    "steps": [
      "在汉堡市网站按区和街区查附近的 EKiZ，查看开放时间、适合年龄和当天活动。",
      "汉堡这类中心的开放活动无需预先报名或 Kita-Gutschein（托育券）。初次参加可选家长陪同的游戏时段。",
      "向现场人员咨询亲子课程或育儿支持。想留下吃午餐，先问是否提供和餐费多少。"
    ],
    "phrase": "Wann findet der offene Eltern-Kind-Treff statt?",
    "zh": "开放的亲子聚会什么时候举行？",
    "source": "汉堡市政府",
    "url": "https://www.hamburg.de/politik-und-verwaltung/behoerden/bsfb/familie/kinderbetreuung/eltern-kind-zentren-35700"
  },
  {
    "id": "dw-repair",
    "category": "社区文化",
    "title": "小家电坏了，附近有社区维修活动吗？",
    "summary": "Repair Café 是志愿者和居民一起尝试维修的活动。科隆市立图书馆设有免费场次。",
    "steps": [
      "搜索城市名和 Repair Café，先看活动接收的物品范围。科隆可从市立图书馆活动页选日期。",
      "按活动通知预约，写清电器型号、使用年限和故障现象。若仍在保修期，先向卖家咨询处理方式。",
      "赴约前向主办方确认要带哪些配件，以及是否需要另付零件费。现场请志愿者判断有无维修条件。"
    ],
    "phrase": "Kann ich meinen kaputten Toaster mitbringen?",
    "zh": "我可以把坏掉的烤面包机带来吗？",
    "source": "科隆市立图书馆",
    "url": "https://www.stadt-koeln.de/leben-in-koeln/stadtbibliothek/repair-cafes"
  },
  {
    "id": "dw-swimming",
    "category": "吃喝玩乐",
    "title": "成年人零基础，怎么找到游泳入门班",
    "summary": "慕尼黑市属泳池把成人课、儿童课和水中健身分开。报名先看课程要求的水性。",
    "steps": [
      "进入当地泳池的 Schwimmkurse für Erwachsene，选择成人课程，区分 Anfänger（初级）和 Aufbau（提高）。",
      "细看 Teilnahmevoraussetzungen（参加条件）。例如 Kraul-Anfänger 是自由泳初学者，可能需要已有其他泳姿基础。",
      "向场馆确认教学语言、上课次数、更衣柜使用方式，以及泳池门票是否另付。按报名确认上的泳池地址到场。"
    ],
    "phrase": "Ist dieser Kurs auch für Erwachsene geeignet, die noch nicht schwimmen können?",
    "zh": "这门课适合完全不会游泳的成年人吗？",
    "source": "慕尼黑市政公用事业公司 SWM",
    "url": "https://www.swm.de/baeder/schwimmkurse"
  },
  {
    "id": "dw-career-advice",
    "category": "求职就业",
    "title": "在德国读大学还是做学徒？预约职业咨询",
    "summary": "联邦就业局的 Berufsberatung 可以帮你梳理职业方向、培训岗位和升学选择。",
    "steps": [
      "在德国就读中学可先问校内职业咨询日。其他情况从联邦就业局的 Berufsberatung 入口查询当地预约方式。",
      "整理最近的成绩证明、感兴趣的课程和实习经历。选两个感兴趣的方向，各找一份专业介绍或企业招聘信息。",
      "面谈时比较每天的实际工作、学习方式、德语和学历要求，问清下一步联系的企业、学校或学历认可部门。",
      "把咨询结果整理成下一周的行动清单。涉及中国学历、签证或居留的条件，再向相应主管机构核实。"
    ],
    "phrase": "Ich schwanke zwischen einer Ausbildung und einem Studium.",
    "zh": "我在职业培训和读大学之间犹豫。",
    "source": "德国联邦就业局",
    "url": "https://www.arbeitsagentur.de/bildung/noch-planlos/hilfe-berufswahl"
  }
]
