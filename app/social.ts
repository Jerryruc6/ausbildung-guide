import type {Guide} from './life'
const base='https://www.make-it-in-germany.com/en/arriving-living/'
const work='https://www.make-it-in-germany.com/en/working-in-germany/job-search-application/'
const gov='德国联邦政府 · Make it in Germany'
const consumer='https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/'
const refs:Record<string,[string,string]>={
 childcare:[gov,base+'family-life/child-care'],school:[gov,base+'family-life/school'],
 allowance:['德国家庭事务门户','https://familienportal.de/familienportal/familienleistungen/kindergeld/familiensituation/koennen-auch-auslaendische-eltern-kindergeld-bekommen--124928'],
 leisure:[gov,base+'getting-started/leisure'],daily:[gov,base+'getting-started/everyday-knowledge'],
 migration:['德国联邦移民与难民局','https://bamf-navi.bamf.de/de/FAQs/'],
 course:[gov,base+'learn-german-integration/integration-courses'],
 help:['中国驻德国大使馆','https://de.china-embassy.gov.cn/chn/lsfw/lingshixinxiang/202209/t20220921_10769361.htm'],
 passport:['中国驻德国大使馆','https://de.china-embassy.gov.cn/lsfw/202412/t20241217_11495579.htm'],
 discrimination:['德国联邦反歧视局','https://www.antidiskriminierungsstelle.de/'],
 mobility:[gov,base+'getting-started/driving-licence-mobility'],
 application:[gov,work+'application'],search:['德国联邦就业局','https://www.arbeitsagentur.de/arbeiten-in-deutschland/jobs-finden'],
 interview:['德国联邦就业局','https://www.arbeitsagentur.de/bildung/bewerbung/bewerbungsgespraech'],
 salary:[gov,work+'work-salary-social-security'],contract:[gov,work+'contract'],
 pharmacy:['德国联邦健康门户','https://gesund.bund.de/en/apotheken'],
 dental:['德国联邦健康门户','https://gesund.bund.de/en/zahnmedizinische-leistungen'],
 mental:['德国联邦健康门户','https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/notfaelle/psychische-krisen'],
 returns:['德国消费者咨询中心',consumer+'von-widerruf-bis-umtausch-wenn-sie-mit-der-ware-nicht-zufrieden-sind-5117'],
 leave:['德国联邦政务门户','https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99115005070000'],
 register:['德国联邦政务门户','https://verwaltung.bund.de/leistungsverzeichnis/en/leistung/99115005104000'],
 hh:['汉堡市政府','https://www.hamburg.de/service/suche/wohnsitzanmeldung/'],
 muc:['慕尼黑市政府','https://stadt.muenchen.de/infos/wohn-sitz-anmelden-ls?lang=de']
}
function group(category:string,lines:string):Guide[]{return lines.split('\n').map(line=>{
 const [id,ref,title,summary,phrase,zh,...steps]=line.split('|')
 const [source,url]=refs[ref]
 return {id:'soc-'+id,category,title,summary,steps,phrase,zh,source,url}
})}
export const cities=group('各地登记',`nation|register|搬去其他城市，在哪查住址登记？|用邮编或城市定位办事部门，先看首次从境外迁入的流程。|Ich ziehe aus China hierher. Welche Unterlagen brauche ich?|我从中国搬来，需要哪些材料？|打开联邦政务门户，搜索 Wohnsitz anmelden，定位未来住址。|选择从国外迁入对应的办事情形，查看证件原件和房东证明要求。|核对线下预约入口和办理期限，保存预约号与登记证明。
hh|hh|汉堡如何找住址登记窗口|汉堡服务网按迁入、搬家及不同住所类型列出业务。|Kann ich die Anmeldung beim Hamburg Service erledigen?|我可以在汉堡市民服务中心办登记吗？|在 Hamburg Service 搜 Wohnsitzanmeldung，查看服务描述。|按从国外迁入或德国境内搬家选择项目，核对主住所和第二住所。|根据网页要求准备证件、房东证明和可能需要的家庭文件，按指引预约。
muc|muc|慕尼黑的住址登记简明德语版|用慕尼黑市政府的简明德语页面逐项核对表格和材料。|Ich möchte meinen Wohnsitz in München anmelden.|我想在慕尼黑登记住址。|打开 Wohn-Sitz anmelden，找到 Anmeldung 表格及办事入口。|核对护照拼音、入住日期、门牌与房东证明，检查共同迁入家人的材料。|按页面提示找 Bürgerbüro，保存办理证明，留意是否另需办理居留手续。`)
export const family=[
 ...group('家庭育儿',`kita|childcare|给孩子找 Kita 托育名额|从开始日期和每日托管时长倒推，尽早联系当地机构。|Gibt es ab September einen freien Kita-Platz?|九月起有托育名额吗？|在当地市政网站查 Kita-Portal 或 Jugendamt，按孩子年龄筛选托育类型。|联系几家机构，询问候补、开放时间、餐费、假期与适应期。|按当地流程登记需求，保留确认邮件并定期询问排位。
school|school|带学龄孩子转入德国学校|各州学制不同，先联系所在地 Schulamt，问清入学分配和语言支持。|Gibt es Deutschförderung für neu zugewanderte Kinder?|新来的孩子有德语辅导吗？|整理孩子在中国的学籍、成绩、就读年级与课程证明。|咨询教育局是否需要翻译件、住址和健康相关材料。|预约入学面谈，了解德语支持、午餐与课后托管。
parents|school|第一次参加家长会|用 Elternabend 了解班级安排，个别学习问题另约老师沟通。|Können wir einen Gesprächstermin vereinbaren?|我们可以约个时间面谈吗？|阅读学校邮件，确认是全班家长会还是单独面谈。|准备作业、语言适应和同伴交往方面的具体例子。|询问家校联系途径，记下下一次反馈时间。
kind|allowance|中国籍家长如何核对儿童金资格|能否领取 Kindergeld 与居留、就业和家庭情况有关，先向 Familienkasse 确认。|Welche Nachweise braucht die Familienkasse?|家庭福利金机构需要哪些证明？|在官方页面找到非欧盟父母的说明，按居留证的具体类别核对。|准备子女关系、居住、税号和工作情况资料，询问境外家庭成员是否影响申请。|通过主管机构递交，保存案件编号，家庭情况变化时向机构确认更新要求。`),
 ...group('社区文化',`verein|leisure|加入一家德国体育俱乐部|用 Verein 加城市名找足球、羽毛球或跑步社团。|Kann ich einmal zum Probetraining kommen?|我可以来试训一次吗？|搜索 Sportverein 和项目名称，查看成人新手组时间。|邮件询问是否需要自带装备，以及能否试课。|入会前核对会费、退会期限和假期安排。
friends|leisure|一个人到德国，怎样交朋友|选择能规律见面的活动，第一次只需完成一次自我介绍。|Ich bin neu hier. Darf ich mich dazusetzen?|我刚来，可以一起坐吗？|在当地社区中心、学校或图书馆的活动日历找 Sprachtreff。|准备一句自我介绍和一个兴趣问题，先参加公开活动。|结束时问下次活动时间，尊重别人是否交换联系方式的意愿。
volunteer|leisure|做志愿者参与社区|用 Ehrenamt 找到公园、环保、动物照护等本地活动。|Wie viel Zeit sollte ich pro Woche einplanen?|我每周需要预留多少时间？|搜索本市 Freiwilligenagentur，筛选一次性或长期项目。|询问德语水平、培训、保险和需要提交的材料。|先约一次见面，确认实际职责，再决定是否长期参加。
language|course|找到合适的融入课程|Integrationskurs 包括语言学习和德国社会常识，先确认参与资格。|Kann ich einen Einstufungstest machen?|我可以参加分级测试吗？|按居留与个人条件核对是否有资格或义务参加。|用 BAMF-NAvI 按邮编找开课机构，询问晚班或兼职课程。|参加分级，确认费用、缺勤规则与考试安排。
neighbor|daily|搬家后的邻里沟通|提前说清可能产生噪声的时间，也别忘了查看楼内 Hausordnung。|Entschuldigen Sie bitte den Lärm beim Umzug.|搬家时有些吵，请见谅。|确认公共区域和安静时段的楼规，安排好送货与搬运。|在不影响通行的地方短暂放置纸箱，用后及时清走。|邻居提出意见时先核对具体时段，再与物业确认处理办法。`),
 ...group('中国领事',`pass|passport|在德国办理中国护照换发|先在中国驻德国使领馆官网确认领区和受理要求。|Wie lange ist mein Reisepass noch gültig?|我的护照有效期还剩多久？|对照住所与领区，找到受理机构的最新通知。|按中国领事 APP 的业务类型准备照片和资料，核对姓名拼音。|依通知完成线下步骤，换证后询问德国外管局是否要更新居留卡信息。
lost|help|在德国丢了中国护照|分开处理报失、旅行证件与德国居留文件。|Ich habe meinen chinesischen Reisepass verloren.|我的中国护照丢了。|联系当地警方说明时间地点并索取报失证明。|联系驻德使领馆，说明是否急需回国，按具体情况确认补发护照或旅行证流程。|如一并丢失居留卡，联系当地外管局，出行前确认回德要求。`),
 ...group('权益求助',`racism|discrimination|遭遇歧视后找谁咨询|遇到因出身、宗教或其他因素受到不公平对待的情况，可寻求专业咨询。|Ich möchte mich zu einem Diskriminierungsfall beraten lassen.|我想就遭受歧视的事情咨询。|先确保自身安全，记录时间地点、具体言行和在场人。|保留邮件、书面拒绝和相关记录，整理事件时间线。|尽快联系联邦反歧视局或本地咨询点，询问可用途径与期限。
counsel|migration|德语不够好，哪里能找移民咨询|可以按邮编查找当地移民咨询点，再询问服务语言。|Bieten Sie Beratung auf Chinesisch an?|你们有中文咨询吗？|打开 BAMF-NAvI，选择移民咨询类别并填写邮编。|说明语言与问题，预约符合年龄和需求的机构。|带上所需信件和时间线，提前标出最紧急的截止日期。`)]
export {group}

refs.parcel=['DHL 德国','https://www.dhl.de/de/privatkunden/hilfe-kundenservice/empfangen/filiale-direkt.html']
refs.packstation=['DHL 德国','https://www.dhl.de/de/privatkunden/hilfe-kundenservice/packstation/abholcode.html']
refs.energy=['德国消费者咨询中心','https://www.verbraucherzentrale.de/wissen/energie/preise-tarife-anbieterwechsel/was-passiert-beim-umzug-mit-stromvertrag-oder-gasvertrag-10915']
refs.recognition=['德国职业资格认可门户','https://www.anerkennung-in-deutschland.de/html/en/getting-recognition.php']
export const career=[
...group('求职就业',`job|search|用德语职位名查找第一份工作|双语搜索比只查中文专业名称更容易找到匹配岗位。|Ist die ausgeschriebene Stelle noch frei?|招聘启事中的岗位还空缺吗？|在联邦就业局查本专业对应的 Berufsbezeichnung，记下常见别名。|同时搜索全职 Vollzeit、兼职 Teilzeit 或学生工 Werkstudent，按通勤距离筛选。|保存招聘原文，分别标出必需与加分条件，核实自己的工作许可。
recognition|recognition|中国职业资格在德国如何认可|先判断目标职业是否受监管，再找对应的主管机构。|Ist mein Beruf in Deutschland reglementiert?|我的职业在德国属于受监管职业吗？|在 Recognition Finder 输入职业名和计划工作地。|比对德国对应职业的工作内容和自己已有的课程与实践证明。|按主管部门要求办理材料翻译或认证，先问清费用及补充资格路径。
cv|application|把中文履历改成德文简历|用表格型 Lebenslauf 说明学习、工作和技能。|Im Anhang finden Sie meinen Lebenslauf.|附件中是我的简历。|用与护照一致的姓名、专业邮箱和联系方式开头，时间按月连续。|工作与教育经历从近到远，每段用具体行动与结果说明技能。|注明语言水平与证书，导出 PDF 后检查德语变音字母、附件顺序和文件名。
cover|application|给德国雇主写求职信|Anschreiben 的重点是为什么申请这家公司，以及自己能做什么。|Ihre Ausschreibung hat mein Interesse geweckt.|贵公司的招聘启事引起了我的兴趣。|标题写明岗位与编号，按公告填写联系人和称呼。|选择两条关键要求，各写一个真实学习或项目例子。|说明最早到岗时间，按雇主要求在投递系统上传材料，保存确认邮件。
interview|interview|双元制面试如何准备|用一段简短自我介绍和两个具体故事代替背诵整篇稿子。|Wie läuft die Betreuung während der Ausbildung ab?|培训期间的指导是如何安排的？|准备一分钟德语自我介绍，讲清学习经历与职业动机。|各练习一个团队合作和解决困难的故事，说明自己的行动。|列出职业学校、轮岗、语言支持和反馈时间的问题，线上面试前检查设备。
probe|contract|拿到录用合同先看哪些条款|核对 Arbeitsvertrag 里的职务、工作地点、工时、薪资和试用期。|Wie lange dauert die vereinbarte Probezeit?|约定的试用期有多长？|比对合同中的岗位、用工期限和工作地点与面试承诺。|标出 Probezeit、Kündigungsfrist、Urlaub 和加班约定。|把不确定的条款列成书面问题，获得解释后再决定是否签署。
shift|contract|排班与请假怎么沟通|Dienstplan 是排班表，Urlaubsantrag 是休假申请。|Könnte ich meine Schicht mit jemandem tauschen?|我可以和同事换班吗？|了解排班发布渠道以及谁负责审批。|列出希望休假的日期与可交接事项，提前提交申请。|确认主管批准后再订行程，换班时核对新排班记录。`),
...group('工资税务',`pay|salary|第一张工资单从哪里读起|Brutto 为税费扣除前金额，Netto 是扣除后的金额。|Könnten Sie mir die Abzüge erklären?|能请您解释一下扣款吗？|核对工资月份、合同工资、工时、奖金及额外支付。|查找 Lohnsteuer 与各项社会保险扣款，逐项比较上月金额。|对照 Auszahlungsbetrag 和银行入账，保存电子工资单并向人事核实差异。
pension|salary|看懂养老、失业、护理保险|常见工资单上的 RV、AV、PV 分别对应养老、失业和长期护理保障。|Wo finde ich meine Versicherungsnummer?|我的保险号码在哪里查？|整理社保登记通知并核对姓名、出生日期和保险号码。|查看工资单中的个人缴费项目，区分税号和社会保险号码。|换工作前保存缴费与就业记录，如有空缺向相关保险机构询问。
tax|salary|准备德国报税材料|每年先按自己的收入类型确认是否需要申报及截止时间。|Wo finde ich meine Lohnsteuerbescheinigung?|在哪里找到工资税证明？|向雇主索取年度 Lohnsteuerbescheinigung，并与月度工资单核对。|分类保存通勤、课程与工作相关单据，能否抵扣按个人情况核实。|有中德两地收入或跨境工作的情况，向有资质的税务顾问说明居住时间和收入来源。`),
...group('合同维权',`return|returns|网购退货、店内换货与瑕疵投诉|换货 Umtausch、撤回 Widerruf 和质量投诉 Reklamation 的适用条件不同。|Ich möchte diesen Artikel reklamieren.|我想就这件商品的质量问题提出投诉。|先确认购买渠道、时间和原因，保留订单、发票或付款凭证。|网购查看商家的撤回说明及例外，实体店无质量问题时先确认退换政策。|瑕疵商品拍照留证并联系卖方，书面说明希望如何处理，保留寄回凭据。
energy|energy|搬家要不要重签电力合同|暖租是否含电要查看租约，搬家前就与电力供应商核对。|Wo finde ich die Zählernummer?|在哪里能看到电表编号？|询问房东由谁签约，确认电表编号和新住址用电起始日。|在搬家前联系现有供应商，核实续用或解约方式与时限。|交房时拍表号和读数，双方记录日期，保留末次结算账单。`),
...group('离德回国',`abmelden|leave|长期回国，如何注销德国住址|搬离德国且不再保留德国住所时，请向当地登记机关核实 Abmeldung 流程。|Ich ziehe ins Ausland und möchte mich abmelden.|我要迁往国外，想办理住址注销。|在市政网站搜索 Wohnung abmelden，核对时间窗口、表格与提交方式。|准备身份证明和迁出日期，按当地要求说明同行家庭成员情况。|保存 Abmeldebestätigung，分别联系保险、银行和其他合同方处理后续事项。
close|energy|退租离境前别漏掉最后的账单|按合同逐项核算并给房东和服务商留出可联系的地址。|Bitte schicken Sie die Schlussrechnung an meine neue Adresse.|请把最终账单寄到我的新地址。|列出房租、宽带、电、保险和会员合同，核对各自解约期限。|在书面交接单记录钥匙数、房屋状态和表计读数。|预留接收押金和尾款的有效方式，保留解约回执和清算资料。`)]
export const daily=[
...group('身心健康',`pharmacy|pharmacy|Apotheke 和日化店有什么区别|需要药师指导时找 Apotheke，日化店 Drogerie 主要售卖日用品。|Brauche ich dafür ein Rezept?|这个需要处方吗？|向药师出示处方或药品通用名，不只依赖中文商品名。|说明正在使用的药、过敏情况等，请药师核实是否需要就医或开方。|问清用法与费用，非营业时间可查 Apothekennotdienst 值班药房。
dentist|dental|第一次预约牙医，如何确认自费项目|约 Zahnärztin 或 Zahnarzt 时说明是常规检查还是有具体问题。|Welche Kosten muss ich selbst tragen?|哪些费用要由我自己承担？|告诉诊所你的保险类型、就诊原因和希望的时间。|在额外检查或治疗前请对方逐项说明医保范围与自费金额。|对复杂方案索取书面费用计划，先向保险方确认。
support|mental|压力过大时怎样开口求助|在陌生环境中长期难以入睡、学习或生活时，可以先联系家庭医生或心理咨询机构。|Ich brauche Unterstützung und möchte einen Gesprächstermin.|我需要帮助，想约一次谈话。|写下困扰持续了多久以及对日常生活的影响。|联系家庭医生、学校心理咨询或当地咨询点，询问服务语言。|若存在急性生命危险，立即联系急救服务 112。`),
...group('家居日用',`paket|parcel|DHL 包裹改送网点后怎么取|收到取件通知时先看清网点，附近的分店不一定是收件点。|Ich möchte ein Paket abholen.|我想取一个包裹。|在物流详情确认 Filiale 地址、可取时间和保留期限。|携带通知及符合要求的身份证件，核对收件人拼音。|请他人代领前先问承运方是否允许、是否需要 Vollmacht 授权书。
station|packstation|在自助柜 Packstation 取快递|直接投到柜机和快递员改投到柜机的操作可能不同。|Ich habe keinen Abholcode bekommen.|我没有收到取件码。|确认柜机编号以及取件通知指定的方式。|按通知在 Post & DHL 应用内查看取件码或使用通知卡。|到柜机按提示操作，取出后关好柜门，遇到故障记录柜机号联系 DHL。
sunday|daily|周日和节假日怎么买菜|平日营业时间不能直接套到周日，出发前查具体门店。|Wann schließen Sie am Samstag?|你们周六几点关门？|查居住州 Feiertage 和门店 Öffnungszeiten。|周六备好常用食材和洗护用品，避免临时跑空。|若确有需要，查询车站、机场或附近其他实际营业的门店。`),
...group('出行驾车',`driver|mobility|持中国驾照，开车前先确认什么|短期来访和在德国建立通常居所可能适用不同规则。|Welche Übersetzung wird für meinen Führerschein anerkannt?|我的驾照需要哪种认可的翻译？|联系当地 Führerscheinstelle，说明驾照签发地、准驾车型、入境日期和通常居所。|向主管机关确认允许驾驶的期限、翻译要求和换证考试，不依赖租车平台判断。|在确认资格与保险前不要驾车，尽早向驾校了解换证准备周期。
bike|mobility|通勤想骑车，第一次如何选路线|用 Fahrrad 或 Radweg 查询通勤路线，比只看直线距离更实用。|Gibt es hier einen Fahrradständer?|这里有自行车架吗？|先在白天试走通勤路线，留意自行车道、路口和施工。|检查车辆灯具、铃和刹车，核对本地骑行规则。|如果需要带车上公共交通，查当地 Fahrradmitnahme 时段及票种。
car|mobility|周末租车与共享汽车|租车前把里程、保险和还车点一起算进预算。|Ist die Selbstbeteiligung im Preis enthalten?|价格已经包含保险自付额了吗？|确认运营商接受的证件和驾照年限，并自行核实驾驶资格。|比较里程费、时间费、油电费用、自付额和异地还车费。|用车前后记录已有损伤、里程和油量，确认还车完成并保留回执。`),
...group('吃喝玩乐',`restaurant|daily|餐厅点餐、加小费与分开付款|先看菜单和支付方式，结账时可主动说明一起付或各付各的。|Können wir bitte getrennt bezahlen?|我们能分开付款吗？|入座前询问是否需要预订、能否刷卡。|如有需要，当面核实过敏原、饮食限制与配菜收费。|结账说 zusammen 或 getrennt，自愿给小费时可说明希望支付的总额。
asia|daily|想做中餐，哪里买米面调味料|把中文菜单换成一份德语购物清单，到亚洲超市和普通超市分头找。|Haben Sie helle Sojasoße und Reisessig?|你们有生抽和米醋吗？|地图查 Asia-Markt、Chinaladen 和本地 Wochenmarkt。|记住 Jasminreis 香米、Tofu 豆腐、Sesamöl 芝麻油和 Speisestärke 食用淀粉。|比较包装单位价格，购买前查 Zutaten 和储存说明。
museum|leisure|学生票、博物馆和周末市集|在城市官网搜索 Veranstaltungen，按日期和街区找活动。|Gibt es eine Ermäßigung für Studierende?|学生有优惠吗？|用 Flohmarkt、Museum 或 Stadtfest 组合城市名和周末日期搜索。|确认是否需要预约入场时段，以及优惠票接受的证件。|核对临时闭馆和返程班次，收藏路线与订票确认。
outside|leisure|第一次参加徒步或户外活动|可以从本地 Wandergruppe 的入门活动开始。|Ist die Wanderung für Anfänger geeignet?|这次徒步适合新手吗？|查主办方路线长度、爬升、集合点及对装备的要求。|确认天气和返程交通，提前说明语言与经验情况。|按主办方要求报名并保存组织者联系方式，遵守沿途自然保护提示。`)]
