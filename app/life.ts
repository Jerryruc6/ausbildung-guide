export type Guide = {
  id: string
  category: string
  title: string
  summary: string
  steps: string[]
  phrase: string
  zh: string
  source: string
  url: string
}

export const guides: Guide[] = [
  {
    id: 'aps', category: '行前准备', title: '留学申请先选对 APS 审核程序',
    summary: '高考生、大学在读生和交换生要准备的材料不同。先按教育经历找对应入口。',
    steps: [
      '列出取得学历的地区、就读高校、已完成的学期，以及准备申请的学位。',
      '用高考成绩申请预科或本科，先查“高考程序”。已有中国高校学习经历，先查“一般国内申请人程序”。',
      '参加校际项目时，问中方学校属于合作项目还是短期交换。情况重叠时，先向审核部确认再注册。',
      '下载对应程序的最新须知，分别记下材料、翻译要求和办理步骤。另查目标院校的专业要求与申请截止日。'
    ],
    phrase: 'Welches APS-Verfahren kommt für mich infrage?', zh: '我适用哪一种 APS 审核程序？',
    source: '留德人员审核部 APS', url: 'https://www.aps.org.cn/zh/verfahren-und-services-deutschland'
  },
  {
    id: 'study-visa', category: '行前准备', title: '在中国递交德国留学签证',
    summary: '确定负责你常住地的使领馆，再按留学类别和当前递交渠道准备。',
    steps: [
      '按当前主要居住地查询领区，核对该领区的在线申请、预约或 APS 递交说明。',
      '在使领馆下载区打开“留学签证须知”。单独读语言班或读博时，先确认适用的签证类别。',
      '逐项核对护照、录取或预备学习证明、适用的 APS 文件、语言及资金证明。资金标准按递签时的官方清单核算。',
      '确认保险自入境日起覆盖。按须知备好译文、原件和副本，把面谈确认邮件存到手机。'
    ],
    phrase: 'Welche Nachweise brauche ich für mein Visum zum Studium?', zh: '申请留学签证需要哪些证明？',
    source: '德国驻华使领馆', url: 'https://china.diplo.de/cn-zh/service/visa-einreise/nationales-visum-1345434'
  },
  {
    id: 'training-visa', category: '行前准备', title: '拿到职业培训合同后怎么准备签证',
    summary: '企业双元制职业培训（Ausbildung）要核实合同、德语和生活费证明。',
    steps: [
      '核对培训合同里的岗位、起止日期、每年报酬和签名。带大学学位的 Duales Studium 需另向院校和使领馆确认签证类别。',
      '专业职业培训签证通常要求德语 B1。若培训方已考核语言或安排预备语言课，向使领馆确认可接受的证明。企业和学校还可另设语言要求。',
      '对照当年的生活费标准，分清合同中的税前（brutto）和税后（netto）金额。若有差额，核实能否用冻结账户或经济担保补足。',
      '从德国驻华使领馆核对职业培训签证清单及递交方式，护理方向另查护理人员签证须知。'
    ],
    phrase: 'Könnten Sie mir den unterschriebenen Ausbildungsvertrag zusenden?', zh: '可以把签好的培训合同发给我吗？',
    source: '德国联邦政府 Make it in Germany', url: 'https://www.make-it-in-germany.com/de/visum-anerkennung/visaarten/berufsausbildung'
  },
  {
    id: 'food-customs', category: '行前准备', title: '从中国带零食，哪些要先拿出来？',
    summary: '整理行李时先看配料。真空包装的肉干也属于肉制品。',
    steps: [
      '从中国进入欧盟，普通旅客行李中原则上不能携带肉类、肉制品和乳制品。把肉干、香肠等先拿出来。',
      '复合食品要逐项核对配料和适用规则。方便面若有单独的肉包，拿不准时选在德国购买。',
      '婴儿食品、医疗用途食品等有专门条件和数量限制。出发前核对欧盟最新清单，有疑问就向入境地海关申报并咨询。'
    ],
    phrase: 'Darf ich diese Lebensmittel in die EU mitbringen?', zh: '这些食品可以带入欧盟吗？',
    source: '欧盟 Your Europe', url: 'https://europa.eu/youreurope/citizens/travel/carry/meat-dairy-animal/index_en.htm'
  },
  {
    id: 'dorm', category: '租房安家', title: '学生宿舍和合租房怎么找',
    summary: '宿舍叫 Wohnheim，合租叫 WG。两条路一起找，避免开学时还没有落脚点。',
    steps: [
      '搜索学校所在城市加 Studierendenwerk 或 Studentenwerk，查宿舍申请时间、资格和候补确认方式。',
      '同时准备一段合租自我介绍，写明专业、入住日期、预计租期和作息，约房东或室友看房。',
      '把月租、通勤时间、家具、押金和最早入住日放在一起比较。问清入住时能否拿到住房提供者证明。',
      '到达日早于交房日时，先安排可取消的短住，提前问好晚到如何领钥匙。'
    ],
    phrase: 'Ist das WG-Zimmer ab Oktober noch frei?', zh: '这个合租房间从十月起还空着吗？',
    source: '德国学生服务协会 DSW', url: 'https://www.studierendenwerke.de/themen/wohnen/tipps-zur-wohnungssuche'
  },
  {
    id: 'flat-check', category: '租房安家', title: '看房前就催转账，怎么办？',
    summary: '警惕低价房源、付费看房和“人在国外，先交钱再寄钥匙”的说法。',
    steps: [
      '拿同街区、面积相近的房子比价，核对图片、地址和房源描述是否一致。',
      '对方催你预付看房费、寄钥匙费或订金时，暂停付款。不要向陌生联系人发送完整证件扫描件。',
      '私人租房先实地看房，核实签约人有权出租，确认书面租约和交房安排后再按约付款。',
      '遇到可疑房源，保留广告和聊天记录并向平台举报。若已付款，尽快联系银行和警方。'
    ],
    phrase: 'Wann kann ich die Wohnung persönlich besichtigen?', zh: '我什么时候可以亲自去看房？',
    source: '德国消费者咨询中心', url: 'https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/abzocke/fakewohnungen-im-internet-so-erkennen-sie-falsche-immobilienanzeigen-27576'
  },
  {
    id: 'handover', category: '租房安家', title: '从冷租、暖租到交房验收',
    summary: '暖租里可能还缺电费和网费。拿钥匙当天就把房屋状况记录好。',
    steps: [
      '在合同里圈出基础租金 Kaltmiete、附加费 Nebenkosten 和押金 Kaution。核对 Warmmiete 里是否含供暖、热水、电和网络。',
      '把未含的费用加进月预算，向房东确认哪些供应合同需要自己办理。',
      '交房时一起试门窗、水龙头和电器。拍下已有损坏、水电气表读数，清点每种钥匙的数量。',
      '把读数、瑕疵和钥匙数量写进 Übergabeprotokoll，双方签字各留一份。确认门铃和信箱能显示你的姓氏。'
    ],
    phrase: 'Welche Nebenkosten sind in der Warmmiete enthalten?', zh: '暖租里包括哪些附加费用？',
    source: '德国联邦政府 Make it in Germany', url: 'https://www.make-it-in-germany.com/de/ankommen-bleiben/erste-schritte/wohnung-finden-anmelden'
  },
  {
    id: 'anmeldung', category: '办事手续', title: '入住后办理住址登记 Anmeldung',
    summary: '以柏林长期入住为例，从实际搬入日起算，通常要在 14 天内登记。',
    steps: [
      '搜索城市名加 Wohnsitz anmelden，查本地登记处、适用期限和预约方式。短期停留有例外，按当地规定核对。',
      '向住房提供者索取 Wohnungsgeberbestätigung，核对入住日期、地址、姓名和签名。租赁合同不能替代这份证明。',
      '首次从中国搬到柏林，可预约 Bürgeramt 现场办理，按清单携带护照、登记表、入住证明和适用的其他原件。',
      '当场核对登记确认单 Meldebestätigung 的姓名、日期和地址，扫描备份。'
    ],
    phrase: 'Könnten Sie mir bitte die Wohnungsgeberbestätigung ausstellen?', zh: '能帮我开一份入住证明吗？',
    source: '柏林市政服务门户', url: 'https://service.berlin.de/dienstleistung/120686/'
  },
  {
    id: 'bank', category: '办事手续', title: '开一个收工资、交房租的银行账户',
    summary: '日常收付款用 Girokonto。先比较费用，再核对银行接受的身份证明。',
    steps: [
      '比较账户管理费、银行卡费用、附近取现网点和跨境汇款费。学生或学徒优惠要问清截止条件。',
      '向银行确认能否用中国护照办理、需要哪种居留文件和住址登记证明，是否另需在读或收入证明。',
      '预约网点或按银行指引完成身份核验。确认账户持有人姓名、收信地址以及银行卡领取方式。',
      '开通后找到 IBAN，核对房租转账附言 Verwendungszweck，并向培训单位提供收款账户信息。'
    ],
    phrase: 'Welche Gebühren fallen für dieses Girokonto an?', zh: '这个日常账户有哪些费用？',
    source: '德国联邦政府 Make it in Germany', url: 'https://www.make-it-in-germany.com/de/ankommen-bleiben/erste-schritte/bankkonto'
  },
  {
    id: 'residence', category: '办事手续', title: '留学签证到期前申请居留许可',
    summary: '以柏林全日制留学生为例，住址登记和申请居留许可是两项不同手续。',
    steps: [
      '查看护照上 D 类签证或现有居留证的有效期，提前查主居住地外管局的申请窗口和提交渠道。',
      '按学习目的准备护照、现有签证或居留证、大学证明、保险、资金和居住材料。职业培训应查相应的培训居留项目。',
      '柏林全日制学习居留通过官方页面在线申请。在允许的受理期内、当前证件到期前完成提交，保存确认 PDF。',
      '检查邮箱及垃圾邮件，按要求补件或赴约。等待期间如需出境，先向外管局确认再入境所需文件。'
    ],
    phrase: 'Welche Unterlagen fehlen noch für meinen Antrag auf eine Aufenthaltserlaubnis?', zh: '我的居留许可申请还缺哪些材料？',
    source: '柏林州移民局', url: 'https://service.berlin.de/dienstleistung/305244/'
  },
  {
    id: 'tax-id', category: '办事手续', title: '入职要填的 Steuer-ID 在哪找',
    summary: '德国首次住址登记后通常会自动分配个人税务识别号，搬家后沿用。',
    steps: [
      '登记后确认信箱有你的姓氏，留意联邦中央税务局（BZSt）的来信。',
      '在信件中找到 Identifikationsnummer，保存原信。人事表上写 Steuer-ID 时，别误填 Steuernummer。',
      '遗失或首次登记满三个月仍未收到时，用 BZSt 官方页面申请重新告知。报到在即就先告知人事进度。'
    ],
    phrase: 'Kann ich meine Steuer-ID nachreichen?', zh: '我可以稍后补交税务识别号吗？',
    source: '德国联邦中央税务局 BZSt', url: 'https://online.portal.bzst.de/SharedDocs/Leistungsbeschreibung/DE/erneute_mitteilung_der_ID-Nr.html'
  },
  {
    id: 'rundfunk', category: '办事手续', title: '收到广播电视费来信，合租怎么回',
    summary: '普通合租公寓通常一套住房缴一份 Rundfunkbeitrag。学生宿舍要看房间格局。',
    steps: [
      '先问室友同一套 Wohnung 是否已有缴费人。如有，向他索取该住房的 Beitragsnummer。',
      '收到问询信时，按信上的 Aktenzeichen 回复，并填入已有缴费人的 Beitragsnummer。保留提交回执。',
      '宿舍房间直接通向公共走廊时，通常按独立住房处理。若多间房共用一道套房入户门，再按合租规则核对。',
      '若尚未登记，和室友确定由谁办理。学生身份本身不自动免缴，符合减免条件需另行申请。'
    ],
    phrase: 'Wer zahlt bei uns in der WG den Rundfunkbeitrag?', zh: '我们合租房里是谁在交广播电视费？',
    source: '德国广播电视缴费服务中心', url: 'https://www.rundfunkbeitrag.de/welcome/english/students-and-apprentices'
  },
  {
    id: 'letters', category: '办事手续', title: '看懂德文账单、催款信和法院来信',
    summary: '先辨认发件人、案号和期限。收到法院寄来的支付令要及时处理。',
    steps: [
      '保留信封并记录送达日。圈出 Absender（发件人）、Aktenzeichen（案号）、Betrag（金额）和 Frist（期限）。',
      '分辨 Rechnung（账单）、Mahnung（催款提醒）及法院的 Mahnbescheid（支付令）。对照合同、订单和付款记录核查。',
      '对来信有疑问，用机构官网公布的联系方式独立核实。联系时提供案号，询问明细并保存书面回复。',
      '遇到法院支付令或执行令，立即按文书规定核对期限和救济方式，有争议尽快请消费者咨询中心或律师协助。'
    ],
    phrase: 'Auf welchen Vertrag bezieht sich diese Forderung?', zh: '这笔款项是依据哪份合同提出的？',
    source: '德国消费者咨询中心', url: 'https://www.verbraucherzentrale.de/wissen/geld-versicherungen/kredit-schulden-insolvenz/gerichtliches-mahnverfahren-was-tun-bei-einem-mahnbescheid-10851'
  },
  {
    id: 'supermarket', category: '日常购物', title: '超市价签怎么读才省钱',
    summary: '用每公斤或每升的 Grundpreis 比价，大小包装也能放在一起算。',
    steps: [
      '先看整包售价，再找小字 €/kg 或 €/l。德语小数点常写成逗号，1,99 € 是 1 欧元 99 分。',
      '例如 500 克意面卖 1.20 欧元，折合每公斤 2.40 欧元。1 公斤装卖 2.60 欧元时，小包单价更低。',
      '看 Angebot（特价）生效日、是否限会员或需一次买多件。饮料另看是否有 zzgl. Pfand（另加押金）。',
      '拿好 Kassenbon（购物小票），离开前核对折扣和重复扫描的商品。'
    ],
    phrase: 'Gilt dieses Angebot auch ohne Kundenkarte?', zh: '没有会员卡也能享受这个折扣吗？',
    source: '德国消费者咨询中心', url: 'https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/pflicht-zur-angabe-des-grundpreises-ermoeglicht-direkten-preisvergleich-10621'
  },
  {
    id: 'noodles', category: '日常购物', title: '想吃方便面，去哪里找、怎么看包装',
    summary: '想买泡面就找 Instantnudeln。看懂几句德语，就知道加多少水、要不要沥干。',
    steps: [
      '在超市的亚洲食品区或速食区找 Instantnudeln、Nudelsuppe（汤面）和 Noodle Cup（杯面）。也可在地图搜 Asia-Markt。',
      '想吃辣找 scharf，鸡肉风味是 Hühnergeschmack。对食材有要求时，仔细看 Zutaten（配料）和过敏原标示。',
      '找到 Zubereitung（做法）。Bis zur Fülllinie aufgießen 是“加水至刻度线”，ziehen lassen 是“静置浸泡”，umrühren 是“搅拌”。',
      '以包装标注的水温和分钟数为准。若写有 Wasser abgießen，就按说明沥水，再加入指定酱包。'
    ],
    phrase: 'Entschuldigung, wo finde ich die Instantnudeln?', zh: '打扰一下，请问方便面在哪儿？',
    source: 'MAGGI 德国杯面包装说明示例', url: 'https://www.maggi.de/produkte/maggi-magic-asia-noodle-cup-chicken-taste'
  },
  {
    id: 'pfand', category: '日常购物', title: '饮料瓶退押金，拿到小票后怎么办',
    summary: '保留瓶身条码和押金标识。退瓶机打印的 Pfandbon 要在对应门店兑现。',
    steps: [
      '购买时看价签上的 Pfand。喝完后把有押金的瓶罐单放，保持瓶身和条码完整，方便机器识别。',
      '找 Leergutautomat（退瓶机），逐个放进空瓶。遇到机器退回，先看是否是该店接收的瓶型，再请店员检查。',
      '全部投完后按 Bon 或 Auszahlung 打印小票，去这家门店的收银台抵扣或兑回押金。'
    ],
    phrase: 'Kann ich diesen Pfandbon hier einlösen?', zh: '我能在这里兑现这张退瓶小票吗？',
    source: '德国消费者咨询中心', url: 'https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/abfall/fragen-und-antworten-alles-zum-einwegpfand-und-dosenpfand-11505'
  },
  {
    id: 'recycling', category: '日常购物', title: '外卖盒和玻璃瓶该扔哪个桶',
    summary: '先读桶上的字，再看颜色。以柏林的分类为例，其他城市可搜当地的 Abfall-ABC。',
    steps: [
      '清空外卖盒，分开餐厨残渣和包装。柏林的塑料、金属和复合材料包装一般进 Wertstofftonne。',
      '干净的纸袋和纸箱压平后放入 Altpapier。食物残渣按当地 Bioabfall 或 Restmüll 指示投放。',
      '无押金的玻璃包装按回收点标示分色投放。镜子、饮水杯和灯泡不能直接放进包装玻璃回收箱。',
      '旧电池和小电器单独送指定回收点。拿不准时，搜索所在城市加 Abfall-ABC 和物品名。'
    ],
    phrase: 'In welche Tonne gehört diese Verpackung?', zh: '这个包装该扔进哪个垃圾桶？',
    source: '柏林市环境管理部门', url: 'https://www.berlin.de/sen/uvk/umwelt/kreislaufwirtschaft/service/privathaushalte/wertstoffsammlung/'
  },
  {
    id: 'sim', category: '日常购物', title: '选德国手机卡，先算全年总价',
    summary: '预付费、合约和四周套餐的计费方式不同，按同样的使用时间比较。',
    steps: [
      '按宿舍和学校的无线网络情况估算流量，再查住处和通勤路线的信号覆盖。',
      '比较 Prepaid（预付费）和 Laufzeitvertrag（有固定期限的合约）。每四周扣一次的套餐，52 周要付 13 次。',
      '问清开卡费、优惠结束后的价格、最短合约期、解约期限和超量处理方式。给中国打电话的资费单独查。',
      '付款前确认门店或线上身份核验接受哪些证件。保存套餐摘要、客服联系方式和下一次扣费日期。'
    ],
    phrase: 'Wie lange ist die Mindestvertragslaufzeit?', zh: '这份合约最短要签多久？',
    source: '德国消费者咨询中心', url: 'https://www.verbraucherzentrale.de/wissen/digitale-welt/mobilfunk-und-festnetz/handytarife-prepaid-oder-laufzeitvertrag-59732'
  },
  {
    id: 'de-ticket', category: '交通出行', title: '德国通票能坐 ICE 吗？',
    summary: 'Deutschland-Ticket 主要用于市内和区域公共交通，长途列车通常需要另买票。',
    steps: [
      '购买前先查学校或单位是否已提供覆盖通勤路段的车票，再看订阅起始日、自动续费和取消期限。',
      '在 DB Navigator 查路线时选 Nur Nahverkehr（仅近程交通），逐段核对车次。通常可搭乘参与运营的公交、地铁、电车、S-Bahn 及区域列车二等座。',
      'ICE、IC、EC 通常不能用德国通票。少数例外路段要查具体班次的票务说明，确认后再上车。',
      '带好本人有效车票及姓名一致的带照片官方身份证件。同行者、自行车和宠物另查当地规则。'
    ],
    phrase: 'Gilt das Deutschland-Ticket in diesem Zug?', zh: '这班车可以使用德国通票吗？',
    source: '德国铁路 DB', url: 'https://www.bahn.de/faq/pk/angebot/regionale-angebote/deutschland-ticket/nutzung/gueltigkeit'
  },
  {
    id: 'ber', category: '交通出行', title: '从柏林机场到市区怎么买票',
    summary: 'BER 机场属于 C 区。从机场坐当地公共交通到柏林市中心，要覆盖 ABC 三区。',
    steps: [
      '在 BVG 或 DB 的路线查询中填机场站和目的地，核对末班车、换乘站及行李所需的换乘时间。',
      '已有有效德国通票时先查所选车次是否适用。另买当地单程票到市中心时选 Berlin ABC。',
      '检查票是否已生效。需打票的纸票在乘车前按指示盖戳，电子票要提前在应用里激活并确认已生效。',
      '留好票直到行程结束，换乘时再看一次线路终点和站台标识。'
    ],
    phrase: 'Wo kann ich meinen Fahrschein entwerten?', zh: '我在哪里可以给车票打票？',
    source: '柏林公共交通公司 BVG', url: 'https://www.bvg.de/de/touristen/faq-touristen'
  },
  {
    id: 'train', category: '交通出行', title: '火车晚点、临时换站台怎么看',
    summary: '用 DB Navigator 保存行程，跟踪 Verspätung（晚点）和 Gleiswechsel（换站台）。',
    steps: [
      '按出发地、终点和日期查车，核对车站全名。Hbf 是中央火车站，Gleis 后面的数字是股道号。',
      '打开具体行程，选择 Reise merken 并开启通知。保存行程后仍须确认自己持有有效车票。',
      '进站后按车次和目的地核对电子屏。看到 fällt aus 表示取消，Gleisänderung 表示上车位置有变化。',
      '若可能赶不上下一班，先查询替代路线，向铁路工作人员确认原票能否使用，保留车票和实际到达记录。'
    ],
    phrase: 'Von welchem Gleis fährt der Zug jetzt ab?', zh: '这班火车现在从几号站台出发？',
    source: '德国铁路 DB', url: 'https://www.bahn.de/service/fahrplaene/digitale-reisebegleitung'
  },
  {
    id: 'insurance', category: '医疗健康', title: '从入境到开学，医保别留空档',
    summary: '列出入境、注册或入职、长期医保生效三个日期，逐段核实保障。',
    steps: [
      '向学校或培训单位说明年龄、身份和开始日期，向保险机构确认适用的参保方式及实际生效日。',
      '若入境早于正式参保，向使领馆确认过渡保险的保障范围和证明要求，确保从入境日起连续覆盖。',
      '学生按学校指引办理保险状态通知，学徒向人事确认需提交的参保证明。保存保险机构名称、会员号和联系电话。',
      '提供能收到信件的地址。医保卡尚未收到时，询问保险机构能否出具临时参保证明。'
    ],
    phrase: 'Ab welchem Datum bin ich krankenversichert?', zh: '我的医疗保险从哪一天起生效？',
    source: '德国联邦政府 Make it in Germany', url: 'https://www.make-it-in-germany.com/en/arriving-living/getting-started/health-insurance'
  },
  {
    id: 'health-help', category: '医疗健康', title: '生病了，打 112 还是 116117？',
    summary: '有生命危险或可能造成永久损伤时，立即拨打德国急救电话 112。',
    steps: [
      '如有生命危险或可能造成永久损伤，立即拨 112。说清所在城市、街道、门牌和发生的事，按接线员指引行动。',
      '诊所下班后遇到需要尽快处理、又没有生命危险的情况，可拨 116117 咨询值班医疗服务。电话服务使用德语。',
      '能等到正常开诊的普通就医需求，可联系家庭医生诊所 Hausarztpraxis。提前记下住址、邮编和附近诊所电话。'
    ],
    phrase: 'Ich brauche einen Rettungswagen. Meine Adresse ist …', zh: '我需要救护车。我的地址是……',
    source: '德国医疗值班服务 116117', url: 'https://www.116117.de/de/englisch.php'
  },
  {
    id: 'doctor', category: '医疗健康', title: '第一次预约家庭医生',
    summary: '非紧急就诊先问诊所是否接收新患者，再确认时间、语言和保险。',
    steps: [
      '用邮编搜索 Hausarztpraxis，查看接诊时间 Sprechzeiten、可用语言和预约方式。',
      '致电说明是初诊，询问是否接收你的保险。简述主要不适和持续时间，记下就诊时间与地址。',
      '准备电子医保卡或其他有效保险凭证、既往检查结果和用药清单。把最想问的问题写成简短德语。',
      '离开前确认后续安排、如何查询检查结果以及是否需要复诊。'
    ],
    phrase: 'Nehmen Sie noch neue Patientinnen und Patienten auf?', zh: '请问你们还接收新患者吗？',
    source: '德国联邦健康门户', url: 'https://gesund.bund.de/arztwahl-und-terminsuche'
  },
  {
    id: 'enrollment', category: '校园职场', title: '收到录取后，完成大学注册',
    summary: '从 Zulassung（录取）到 Immatrikulation（注册）还有几步。以汉堡大学为例。',
    steps: [
      '从录取信里找接受录取和注册的期限，按院校要求提交注册申请和附件，保存提交记录。',
      '按学校要求确认医保状态通知已送达。检查申请邮箱和垃圾邮件，用新学号或账户信息激活校园系统。',
      '在学校官方系统查找 Semesterbeitrag 缴费信息，核对收款方、金额和转账附言。学期杂费与可能另收的学费分开核对。',
      '确认注册完成后下载在读证明，查看学生证、学期交通票和新生周安排。'
    ],
    phrase: 'Ist meine Immatrikulation schon abgeschlossen?', zh: '我的入学注册已经办好了吗？',
    source: '汉堡大学校园服务中心', url: 'https://www.uni-hamburg.de/campuscenter/bewerbung/bachelor-staatsexamen/zulassung-einschreibung/ablauf-nach-imma.html'
  },
  {
    id: 'first-day', category: '校园职场', title: '双元制学徒第一天带什么',
    summary: '报到前对齐企业、职业学校和人事部门的要求，尤其是两地的时间表。',
    steps: [
      '给培训负责人发邮件，确认报到时间、具体入口、联系人和着装要求，提前试一次通勤路线。',
      '按人事清单准备 Steuer-ID、医保信息、银行账户资料和要求的证件。还在等材料时先约定补交方式。',
      '问清 Berufsschule 由谁登记，学校地址、报到日和课程安排是每周上课还是集中授课。',
      '记下请假时需要通知的企业和学校联系人，确认培训记录 Berichtsheft 的填写方式及提交时间。'
    ],
    phrase: 'Wo und bei wem soll ich mich am ersten Ausbildungstag melden?', zh: '培训第一天我要去哪里、向谁报到？',
    source: '德国联邦劳动局', url: 'https://www.arbeitsagentur.de/bildung/ausbildung/wissenswertes-zum-ausbildungsstart'
  },
  {
    id: 'campus-support', category: '校园职场', title: '在德国读书，遇到困难找谁',
    summary: '选课、兼职、经济压力和适应问题各有咨询窗口，提前把要问的事写下来。',
    steps: [
      '选课和考试规则先问专业的 Studienbüro 或 Prüfungsamt。涉及国际学生手续，联系 International Office。',
      '租金、经济压力或兼职问题可预约当地 Studierendenwerk 的 Sozialberatung。涉及工作许可时带上居留证及附页，必要时向外管局确认。',
      '适应困难或压力影响学习时，查学校或学生服务机构的心理咨询 Psychologische Beratung，预约时询问可用语言。',
      '写邮件时说明自己的课程、遇到的问题和最近的截止日期，问清预约需带的文件。'
    ],
    phrase: 'Könnte ich einen Beratungstermin auf Englisch bekommen?', zh: '我可以预约一次英语咨询吗？',
    source: '德国学生服务协会 DSW', url: 'https://www.studierendenwerke.de/themen/internationale-studierende/service-fuer-internationale-studierende/rat-und-hilfe'
  }
]
