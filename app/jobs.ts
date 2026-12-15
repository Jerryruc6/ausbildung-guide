export type Job = {
  id: string;
  company: string;
  title: string;
  de: string;
  city: string;
  start: string;
  kind: '职业培训' | '双元大学';
  sector: string;
  level: string;
  school: string;
  detail: string;
  url: string;
};

// Employer or Bundesagentur detail pages. The level field refers to the
// employer's stated German requirement, separate from school or visa rules.
const ba = (ref: string) => 'https://www.arbeitsagentur.de/jobsuche/jobdetail/' + ref;

export const jobs: Job[] = [
  {
    id: 'db-ulm', company: 'DB InfraGO AG', title: '列车调度员', de: 'Zugverkehrssteuerer',
    city: 'Ulm', start: '2027-09-01', kind: '职业培训', sector: '物流交通',
    level: 'B2', school: 'Friedrich-Ebert-Schule Esslingen',
    detail: '乌尔姆及周边多地轮岗，学制三年。需德国认可的毕业证并接受轮班。当前只有 B1 也可咨询，企业提供 2027 年 1 至 7 月的免费线上德语课，目标为 B2。',
    url: ba('12456-1580900-1-S'),
  },
  {
    id: 'bmw-muc', company: 'BMW Group', title: '乘用车机电技师', de: 'Kfz-Mechatroniker für Personenkraftwagentechnik',
    city: 'München', start: '2027-09-01', kind: '职业培训', sector: '工业技术',
    level: '未注明', school: '未注明',
    detail: '在慕尼黑分公司学习车辆检测与维修，学制三年半。要求取得合格的 Mittelschule 毕业资格或 Mittlere Reife。企业要求德语良好，未列出证书等级。',
    url: 'https://jobs.bmwgroup.com/job/Azubi-zum-Kfz-Mechatroniker-f%C3%BCr-Personenkraftwagentechnik-%28wmx%29-in-der-Niederlassung-%2815-Pl%C3%A4tze%29/192295-de_DE/',
  },
  {
    id: 'vw-digital', company: 'Volkswagen Financial Services AG', title: '数字商业管理学士', de: 'BWL – Digital Business Management (B.A.)',
    city: 'Braunschweig', start: '2027-08-01', kind: '双元大学', sector: '商业管理',
    level: 'C1', school: 'WelfenAkademie Braunschweig',
    detail: '学习用数据支持商业决策、设计数字流程和协调项目。入学资格至少为 Fachhochschulreife，德语口语和书面表达都要达到 C1。',
    url: ba('10001-1003853572-S'),
  },
  {
    id: 'charite-pflege', company: 'Charité · Deutsches Herzzentrum', title: '护理专业人员', de: 'Pflegefachfrau / Pflegefachmann',
    city: 'Berlin', start: '2027-04-01', kind: '职业培训', sector: '医疗护理',
    level: 'B2', school: 'Pflegeschule der DHZC Akademie',
    detail: '德国心脏中心与护理学校联合培养三年。可提交德国认可的中等学校毕业证等资格，非德语母语者须附 B2 证明。公告截止日为 2027 年 1 月 5 日。',
    url: 'https://karriere.charite.de/stellenangebote/detail/8530',
  },
  {
    id: 'ba-dev', company: 'Bundesagentur für Arbeit · IT-Systemhaus', title: '应用软件开发专员', de: 'Fachinformatiker für Anwendungsentwicklung',
    city: 'Nürnberg', start: '2027-09-01', kind: '职业培训', sector: '信息技术',
    level: 'B2', school: '未注明',
    detail: '学习软件开发、敏捷协作和项目管理。要求良好的中等学校毕业成绩或更高学历。准备动机信、简历、成绩单、B2 和境外学历认可证明。录用后还有资格审查。',
    url: ba('10001-1003785843-S'),
  },
  {
    id: 'edeka-berlin', company: 'EDEKA Görse', title: '超市零售与销售', de: 'Verkäufer / Kaufmann im Einzelhandel',
    city: 'Berlin', start: '2027-09-01', kind: '职业培训', sector: '商业管理',
    level: 'B1', school: '未注明',
    detail: '门店接待顾客、学习商品管理。要求 Hauptschulabschluss 和 B1 证明。公告还要求有效的德国工作许可，境外申请人宜提前向门店确认办理时间。',
    url: ba('17897-981436560-S'),
  },
  {
    id: 'porsche-mb', company: 'Porsche Werkzeugbau GmbH', title: '机械工程学士', de: 'Maschinenbau (B.Eng.)',
    city: 'Schwarzenberg/Erzgebirge', start: '2027-10', kind: '双元大学', sector: '工业技术',
    level: '未注明', school: 'Duale Hochschule Sachsen · Riesa',
    detail: '三年制，在企业多部门实践。需要普通或相关专业的高校入学资格、良好至优秀的成绩、较好的英语及办公软件技能。德语证明另向校方核实。',
    url: 'https://jobs.porsche.com/index.php?ac=jobad&id=845',
  },
  {
    id: 'landhotel', company: 'Landhotel Jagdschlösschen GmbH', title: '酒店运营与接待', de: 'Hotelfachmann / Hotelfachfrau',
    city: 'Ascheberg', start: '2027-08-01', kind: '职业培训', sector: '餐饮服务',
    level: 'B1', school: 'Adolph-Kolping-Berufskolleg Münster',
    detail: '三年内轮转酒店各部门，学习安排日常运营、接待和服务住客。需 Hauptschulabschluss 及德语 B1。岗位也提供实习机会，留意去明斯特上课的通勤时间。',
    url: ba('10000-1207534947-S'),
  },
  {
    id: 'db-wi', company: 'DB Systel GmbH', title: '经济信息学学士', de: 'Wirtschaftsinformatik (B.Sc.)',
    city: 'Berlin', start: '2027-09-15', kind: '双元大学', sector: '信息技术',
    level: '未注明', school: 'HWR Berlin',
    detail: '三年制，每三个月在企业与学校间轮换。企业要求良好的德语与英语，申请者还需符合 HWR 的入学条件。境外学历须经 uni-assist 预审，校方接受 DSH-2、telc Deutsch C1 Hochschule 等。',
    url: 'https://db.jobs/de-de/Suche/--14031848?jobId=626044',
  },
  {
    id: 'beiersdorf', company: 'Beiersdorf AG', title: '工业电气技术员', de: 'Elektroniker für Betriebstechnik',
    city: 'Berlin', start: '2027-09-01', kind: '职业培训', sector: '工业技术',
    level: 'B2', school: 'Berufsschule von Siemens',
    detail: '在西门子职业学校集中上课。要求 Abitur、Fachabitur 或 Fachhochschulreife，入职时达到 B2。需对数理和动手操作有兴趣，注意公告中的辨色能力要求。',
    url: ba('14682-362982_22034-1-S'),
  },
  {
    id: 'commerzbank', company: 'Commerzbank AG', title: '银行客户服务专员', de: 'Bankkaufmann im Privat- und Unternehmerkundengeschäft',
    city: 'Siegburg', start: '2027-08-01', kind: '职业培训', sector: '商业管理',
    level: 'B2', school: '未注明',
    detail: '面向个人与企业客户，学习柜面业务和数字服务。要求 Mittlere Reife 或更高毕业资格。非德语母语者需要至少 B2 的语言证书。',
    url: ba('12846-1636827-1-S'),
  },
  {
    id: 'edeka-logistik', company: 'EDEKA Minden-Hannover', title: '工商管理与物流学士', de: 'BWL / Logistik (B.A.)',
    city: 'Wiefelstede', start: '2027-08-01', kind: '双元大学', sector: '物流交通',
    level: 'B2', school: 'Leibniz Fachhochschule Hannover',
    detail: '学习从收货到门店配送的物流规划。要求 Abitur 或 Fachabitur，以及至少 B2 的德语证明。可同时争取 IHK 货运和物流服务职业资格。',
    url: ba('10000-1208364825-S'),
  },
  {
    id: 'bauerfeind', company: 'Bauerfeind AG', title: '仓储物流专员', de: 'Fachkraft für Lagerlogistik',
    city: 'Zeulenroda-Triebes', start: '2027-08-23', kind: '职业培训', sector: '物流交通',
    level: 'B1', school: '未注明',
    detail: '要求 Realschulabschluss、良好的数学基础和至少 B1 的德语读写口语能力。英语是加分项。职业学校在 Altenburg，采用集中授课。',
    url: ba('10001-1003681032-S'),
  },
  {
    id: 'bam-data', company: 'BAM', title: '数据与流程分析专员', de: 'Fachinformatiker für Daten- und Prozessanalyse',
    city: 'Berlin', start: '2027-09-01', kind: '职业培训', sector: '信息技术',
    level: 'B2', school: '未注明',
    detail: '德国联邦材料研究与测试院招聘，提供全日制和非全日制选项。需中等学校毕业资格或 Abitur，数学、英语成绩至少为 befriedigend。公告截止日为 2026 年 12 月 31 日。',
    url: ba('20354-1620730-1-S'),
  },
  {
    id: 'deloitte-bank', company: 'Deloitte GmbH', title: '工商管理与银行学士', de: 'BWL / Bank (B.A.)',
    city: 'Frankfurt am Main', start: '2027-10-01', kind: '双元大学', sector: '商业管理',
    level: 'C1', school: 'DHBW Stuttgart / Villingen-Schwenningen',
    detail: '三年制，在金融服务审计团队实践。要求高校入学资格和优秀的主科成绩，公告列出的流利德语水平为 C1 至 C2。录取前请确认具体授课校区。',
    url: ba('15794-471345_50235-1-S'),
  },
  {
    id: 'vb-apolda', company: 'VB Elektrotechnik Apolda GmbH', title: '能源与楼宇电气技术员', de: 'Elektroniker für Energie- und Gebäudetechnik',
    city: 'Apolda', start: '2027-08-01', kind: '职业培训', sector: '工业技术',
    level: 'B1', school: '未注明',
    detail: '要求 Realschulabschluss，数学与物理成绩良好，德语至少 B1。可按公告用电子邮件提交申请，或先电话询问岗位情况。',
    url: ba('10000-1208722052-S'),
  },
  {
    id: 'mfa-heidenheim', company: 'Kliniken Landkreis Heidenheim', title: '医疗事务助理', de: 'Medizinische Fachangestellte',
    city: 'Heidenheim an der Brenz', start: '2027-09-01', kind: '职业培训', sector: '医疗护理',
    level: 'B2', school: '未注明',
    detail: '全日制三年，职业学校位于 Ulm。至少具备 Hauptschulabschluss。境外申请者需另交德国主管部门的学历认可证明和成绩至少为 gut 的 B2 证明。',
    url: ba('16477-0066662423-S'),
  },
  {
    id: 'db-gastro', company: 'DB Fernverkehr AG', title: '连锁餐饮服务专员', de: 'Fachkraft für Gastronomie',
    city: 'Berlin', start: '2027-09-01', kind: '职业培训', sector: '餐饮服务',
    level: 'B2', school: 'Brillat-Savarin-Schule Berlin',
    detail: '两年制连锁餐饮服务培训，职业学校在柏林 Weißensee。要求德国认可的学校毕业资格，德语至少 B2。有餐饮行业经验更佳。',
    url: 'https://db.jobs/de-de/Suche/Ausbildung-Fachkraft-fuer-Gastronomie-2027-w-m-d--13978460?jobId=631315',
  },
  {
    id: 'porsche-et', company: 'Porsche Werkzeugbau GmbH', title: '电气工程与自动化学士', de: 'Elektrotechnik / Automatisierungstechnik (B.Eng.)',
    city: 'Schwarzenberg/Erzgebirge', start: '2027-10', kind: '双元大学', sector: '工业技术',
    level: '未注明', school: 'Duale Hochschule Sachsen · Bautzen',
    detail: '三年制，进入不同部门学习解决生产流程中的技术问题。需普通或相关专业高校入学资格，良好至优秀的成绩、较好的英语和逻辑分析能力。',
    url: 'https://jobs.porsche.com/index.php?ac=jobad&curPage=1&id=13775&language=2',
  },
  {
    id: 'bmw-dingolfing', company: 'BMW Group', title: '工厂机电一体化技师', de: 'Mechatroniker im Werk',
    city: 'Dingolfing', start: '2027-09-01', kind: '职业培训', sector: '工业技术',
    level: '未注明', school: '未注明',
    detail: '三年半学习电子、编程、气动与金属加工。企业接受多类中学毕业资格，要求德语良好，未指定 CEFR 等级。可向招聘方核对国内毕业证对应的资格。',
    url: 'https://jobs.bmwgroup.com/job/Azubi-zum-Mechatroniker-%28wmx%29-im-Werk-15-Pl%C3%A4tze/182053-de_DE/',
  },
  {
    id: 'heidelberg-logistik', company: 'Heidelberger Druckmaschinen AG', title: '货运、运输与物流学士', de: 'BWL – Spedition, Transport und Logistik (B.A.)',
    city: 'Wiesloch', start: '2027-10-01', kind: '双元大学', sector: '物流交通',
    level: 'B2', school: 'DHBW Mannheim',
    detail: '三年学习供应链管理、采购和物流流程。优先考虑具有 Abitur 和良好英语基础的申请者。岗位明确要求有效的德国居留与工作许可，德语至少 B2。',
    url: ba('10000-1208389593-S'),
  },
  {
    id: 'wessner-hotel', company: 'Hotel Weßnerhof', title: '酒店服务与运营', de: 'Hotelfachmann / Hotelfachfrau',
    city: 'Marquartstein', start: '2027-09-01', kind: '职业培训', sector: '餐饮服务',
    level: 'B1', school: '未注明',
    detail: '学习客房、餐厅、活动筹备与行政业务。至少须有合格的 Hauptschulabschluss，德语 B1。可联系酒店咨询实习和住宿安排。',
    url: ba('10000-1208481260-S'),
  },
  {
    "id": "meindentist-zfa",
    "company": "MeinDentist",
    "title": "牙科诊所助理",
    "de": "Zahnmedizinische Fachangestellte (ZFA)",
    "city": "Berlin",
    "start": "2027-02",
    "kind": "职业培训",
    "sector": "医疗护理",
    "level": "B1",
    "school": "OSZ Gesundheit I / Rahel-Hirsch-Schule Berlin",
    "detail": "在柏林 Lichtenberg 的诊所学习协助诊疗、接待患者与安排预约。入职前须取得学校毕业证，德语至少 B1。每周两天上课，学校一般按住址分配。",
    "url": "https://meindentist.jobs.personio.de/job/2894081?language=de"
  },
  {
    "id": "ilc-software",
    "company": "ILC",
    "title": "软件工程学士",
    "de": "Software Engineering (B.Eng.)",
    "city": "Koblenz",
    "start": "2027-08-01",
    "kind": "双元大学",
    "sector": "信息技术",
    "level": "C1",
    "school": "Hochschule Koblenz · RheinAhrCampus Remagen",
    "detail": "企业在科布伦茨，课程在雷马根，共八学期。要求良好的高校入学资格和数学成绩、编程基础、德语 C1 与英语 B2。企业承担学费。",
    "url": "https://ilc-gmbh.jobs.personio.de/job/1587357"
  },
  {
    "id": "niederegger-sales",
    "company": "Niederegger",
    "title": "甜点与巧克力销售",
    "de": "Fachverkäufer im Lebensmittelhandwerk – Konditorei",
    "city": "Lübeck",
    "start": "2027-09-01",
    "kind": "职业培训",
    "sector": "餐饮服务",
    "level": "B2",
    "school": "Gewerbeschule für Nahrung und Genuss Lübeck",
    "detail": "在吕贝克总店学习向顾客介绍甜点原料、口味与储藏方式，并负责陈列和保质期检查。学制三年，集中上课。要求至少取得 Erster Schulabschluss，德语 B2 起。",
    "url": "https://niederegger.jobs.personio.de/job/2720973?language=de"
  },
  {
    "id": "schaeffler-data",
    "company": "Schaeffler",
    "title": "数据科学与人工智能学士",
    "de": "Data Science und künstliche Intelligenz (B.Sc.)",
    "city": "Herzogenaurach",
    "start": "2027-09-01",
    "kind": "双元大学",
    "sector": "信息技术",
    "level": "未注明",
    "school": "DHBW Mannheim",
    "detail": "9 月开始预实习，10 月正式开学，学制三年。实践地点包括黑措根奥拉赫和纽伦堡。需普通高校入学资格或通过 DHBW 入学考试，重视数学和英语能力。",
    "url": "https://jobs.schaeffler.com/job/Herzogenaurach-Duales-Studium-%28DHBW%29-Data-Science-und-k%C3%BCnstliche-Intelligenz-%28dmw%29-2027-91074/1410465733/"
  },
  {
    "id": "anhalt-logistik",
    "company": "Anhalt Logistics GmbH & Co. KG",
    "title": "货运与物流服务专员",
    "de": "Kaufmann für Spedition und Logistikdienstleistung",
    "city": "Rehm-Flehde-Bargen",
    "start": "2027-08-01",
    "kind": "职业培训",
    "sector": "物流交通",
    "level": "B2",
    "school": "HLA Flensburg",
    "detail": "三年制，每周一天去弗伦斯堡上课。学习安排国内外货运、报价和处理单据。要求良好的中等学校毕业成绩、德语至少 B2，能用英语沟通。",
    "url": "https://anhalt.jobs.personio.de/job/763671"
  },
  {
    "id": "munich-law",
    "company": "Landeshauptstadt München",
    "title": "公法学士",
    "de": "Öffentliches Recht (LL.B.)",
    "city": "München",
    "start": "2027-09-01",
    "kind": "双元大学",
    "sector": "公共服务",
    "level": "C1",
    "school": "FOM Hochschule München",
    "detail": "三年制，授课期间每周两天上课、三天在市政府实践。境外学历申请人要取得 FOM 的入学资格确认，非德语学历须附 C1 证明。公告截止日为 2027 年 1 月 15 日。",
    "url": "https://karriere-muenchen.jobs.hr.cloud.sap/job/Duales-Studium-%C3%96ffentliches-Recht-%28LL_B_%29-2027-%28wmd%29/25438-de_DE"
  },
  {
    "id": "jvm-marketing",
    "company": "Jung von Matt",
    "title": "市场传播与客户服务",
    "de": "Kaufleute für Marketingkommunikation / Client Services",
    "city": "Hamburg",
    "start": "2027-02",
    "kind": "职业培训",
    "sector": "文化创意",
    "level": "C1",
    "school": "未注明",
    "detail": "在汉堡广告团队学习从理解客户需求到跟进创意执行和核算项目预算，学制两年半。要求德语 C1、英语 B2，有相关实习经验更佳。",
    "url": "https://jungvonmatt.jobs.personio.de/job/2919489?language=de"
  },
  {
    "id": "schwarz-nutrition",
    "company": "Schwarz Restaurantbetriebe",
    "title": "个性化营养学学士",
    "de": "Personalisierte Ernährung (B.Sc.)",
    "city": "Neckarsulm",
    "start": "2027-09-01",
    "kind": "双元大学",
    "sector": "餐饮服务",
    "level": "未注明",
    "school": "DHBW Heilbronn",
    "detail": "9 月参加入职活动，10 月开学，学制三年。在海尔布隆与内卡苏尔姆一带参与餐饮和数字化营养项目。要求普通高校入学资格或同等学历，重视生物、化学与数学。",
    "url": "https://jobs.schwarz/jobsearch/hr/duales-studium-personalisierte-ernaehrung-2027-m-w-d-GT5118"
  },
  {
    "id": "munich-florist",
    "company": "Landeshauptstadt München",
    "title": "花艺师",
    "de": "Florist / Floristin",
    "city": "München",
    "start": "2027-09-01",
    "kind": "职业培训",
    "sector": "文化创意",
    "level": "B2",
    "school": "Städtische Berufsschule für Gartenbau, Floristik und Vermessungstechnik München",
    "detail": "通常三年。需中等学校毕业或同等以上学历，德语和数学成绩均应在德制 4 分或更好。境外学历须认可，非德语学历须附 B2 证明。公告截止日为 2027 年 1 月 31 日。",
    "url": "https://karriere-muenchen.jobs.hr.cloud.sap/job/Ausbildung-Floristin-2027-%28wmd%29/41287-de_DE"
  },
  {
    "id": "haufe-event",
    "company": "Haufe Group",
    "title": "会展与活动管理",
    "de": "BWL – Messe-, Kongress- und Eventmanagement",
    "city": "Freiburg im Breisgau",
    "start": "2027-10",
    "kind": "双元大学",
    "sector": "商业管理",
    "level": "C1",
    "school": "未注明",
    "detail": "在展会、员工活动和客户会议中学习策划、现场执行与客户沟通。三年制，每三个月轮换一次。需 Abitur 或同等资格，德语口语和书面表达达到 C1，有活动实习经验更佳。",
    "url": "https://jobs.smartrecruiters.com/HaufeGroup/744000166420001"
  },
  {
    "id": "dreso-assistenz",
    "company": "Drees & Sommer SE",
    "title": "办公室管理与行政助理",
    "de": "Kaufmann für Büromanagement – Assistenz und Sekretariat",
    "city": "Stuttgart",
    "start": "2027-09-01",
    "kind": "职业培训",
    "sector": "商业管理",
    "level": "B2",
    "school": "未注明",
    "detail": "安排会议、商务出行和活动，核对票据并整理会议纪要。需 Mittlere Reife 或普通、专业限定的高校入学资格，能使用办公软件，德语至少 B2。",
    "url": "https://jobs.smartrecruiters.com/DreesSommerSE/744000161220769"
  },
  {
    "id": "munich-tiefbau",
    "company": "Landeshauptstadt München",
    "title": "土木工程学士",
    "de": "Bauingenieurwesen – Tiefbau (B.Eng.)",
    "city": "München",
    "start": "2027-09-01",
    "kind": "双元大学",
    "sector": "工业技术",
    "level": "C1",
    "school": "Hochschule München · FK02",
    "detail": "七学期，参与道路、桥梁等市政工程项目。核对高校入学资格和入学前六周建筑企业实习要求。境外成绩单须德译并获认可，非德语学历须附 C1 证明。公告截止日为 2027 年 1 月 17 日。",
    "url": "https://karriere-muenchen.jobs.hr.cloud.sap/job/Duales-Studium-Bauingenieurwesen-%28B_Eng_%29-2027-Tiefbau-%28wmd%29/41142-de_DE/"
  },
  {
    "id": "awo-redwitz",
    "company": "AWO Sozialzentrum Redwitz",
    "title": "综合护理专员",
    "de": "Pflegefachfrau / Pflegefachmann",
    "city": "Redwitz an der Rodach",
    "start": "2027-09-01",
    "kind": "职业培训",
    "sector": "医疗护理",
    "level": "B2",
    "school": "未注明",
    "detail": "学习护理计划和日常照护。要求德语至少 B2，可持中等学校毕业证。持 Hauptschulabschluss 者需另具一年护理助理培训或至少两年其他职业培训经历。",
    "url": "https://www.awo-jobs.de/stellenangebote/stellenangebot/190347-auszubildende-r-zur-m-pflegefachfrau-mann-awo-sozialzentrum-redwitz"
  },
  {
    "id": "munich-stage",
    "company": "Münchner Kammerspiele",
    "title": "舞台与演出技术专员",
    "de": "Fachkraft für Veranstaltungstechnik",
    "city": "München",
    "start": "2027-09",
    "kind": "职业培训",
    "sector": "文化创意",
    "level": "B2",
    "school": "Städtische Berufsschule für Medienberufe München",
    "detail": "9 月初入职时须成年。三年制，须适应周末与夜间排班。需 Mittelschulabschluss 或更高学历、良好英语，按要求附德语 B2 证明。境外成绩单须德译并获认可。公告截止日为 2027 年 1 月 17 日。",
    "url": "https://karriere-muenchen.jobs.hr.cloud.sap/job/Ausbildung-zur-Fachkraft-f%C3%BCr-Veranstaltungstechnik-%28wmd%29/41382-de_DE"
  }
];

export const dualLinks: { title: string; url: string; text: string }[] = [
  {
    title: 'HWR Berlin · 经济信息学',
    url: 'https://www.hwr-berlin.de/studium/studiengaenge/bewerbungsdetail/detail/17-wirtschaftsinformatik',
    text: '直接投递合作企业。境外学历可在投递前或同时交 uni-assist 预审。学校列出的德语证明包括 DSH-2、TestDaF TDN 4 和 telc Deutsch C1 Hochschule。',
  },
  {
    title: 'DHBW Stuttgart · 银行方向',
    url: 'https://www.dhbw-stuttgart.de/studium/bachelor-studienangebot/wirtschaft/bwl-bank/liste-dualer-partner/',
    text: '在合作方名单中按入学年份查看名额，向企业提交申请。签署学习合同后再办理注册，各企业截止时间不同。',
  },
  {
    title: 'Duale Hochschule Sachsen · 机械工程',
    url: 'https://www.dhsn.de/studienangebot/praxispartner/partner-maschinenbau',
    text: '选择入学年份，点击 Unternehmen mit freien Studienplätzen anzeigen，只看还有名额的企业。名单含联系人、工作地点和企业官网。',
  },
  {
    title: 'Leibniz FH Hannover · 商科与物流',
    url: 'https://leibniz-fh.de/die-partner/',
    text: '按专业 Studiengang 或行业 Branche 查询双元名额，注意企业实践地点可能与授课城市不同，投递前先核对两地安排。',
  },
  {
    title: 'WelfenAkademie · 数字商业管理',
    url: 'https://welfenakademie.de/studienplaetze/',
    text: '先查合作企业的空缺，再按要求向企业和学院分别申请。学院要求高校入学资格，企业可能另设语言或成绩门槛。',
  },
  {
    title: '职业培训 · 学历与语言条件',
    url: 'https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements',
    text: '企业双元职业培训由雇主设定具体学历要求。若指定毕业资格，可能需要学历认可。学校主导的职业培训另有规定，先核对职业类别和学校要求。',
  },
  {
    title: '职业培训签证 · 德国联邦政府指南',
    url: 'https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training',
    text: '已获得培训位置时，核对合同、生活费与语言证明。专业职业培训通常要求 B1，机构语言评估和预备课程可能影响证明方式。雇主与学校可有更高要求。寻找培训岗位另有签证条件。',
  },
];
