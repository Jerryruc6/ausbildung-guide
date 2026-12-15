export type Uni = {
  id: string
  school: string
  schoolDe: string
  city: string
  subject: string
  degree: '本科' | '硕士'
  lang: '德语' | '英语' | '英德双语'
  level: string
  threshold: number | null
  selection: string
  requirements: string
  url: string
}

// Only unconditional upper limits on the German grade are comparable.
// Alternative cohort rankings, historical NCs and provisional rules stay in text.
export const universities: Uni[] = [
  {
    id: 'tu-dortmund-ds', school: '多特蒙德工业大学', schoolDe: 'TU Dortmund',
    city: '多特蒙德', subject: '数据科学', degree: '硕士', lang: '英语',
    level: '英语 B2，可用全英授课本科证明',
    threshold: 2.7, selection: '成绩与专业能力审核',
    requirements: '本科成绩须为德制 2.7 或更好。逐项核对数学、统计与计算机课程，准备课程自评表、统计报告和基础数学课程大纲。',
    url: 'https://statistik.tu-dortmund.de/en/prospective-students/application-enrollment/master-data-science/'
  },
  {
    id: 'tum-info', school: '慕尼黑工业大学', schoolDe: 'Technische Universität München',
    city: '加兴', subject: '计算机科学', degree: '本科', lang: '德语',
    level: '德语 DSH-2 或 TestDaF 四项均 ≥ 4 等',
    threshold: null, selection: '专业能力评估',
    requirements: '冬季入学，校区在慕尼黑附近的加兴。持中国入学资格一般需通过 uni-assist 申请 VPD，德语证明须在申请截止前提交。另查非欧盟学生学费及减免条件。',
    url: 'https://www.tum.de/en/studies/degree-programs/detail/informatics-bachelor-of-science-bsc'
  },
  {
    id: 'ovgu-mse', school: '马格德堡大学', schoolDe: 'Otto-von-Guericke-Universität Magdeburg',
    city: '马格德堡', subject: '医疗系统工程', degree: '硕士', lang: '英语',
    level: '英语 B2，按学校认可清单提交证明',
    threshold: 2.5, selection: '成绩与课程学分审核',
    requirements: '需相关工科学位，德制 2.5 或更好。数学、电气与信息技术、物理或医学物理、计算机或编程分别至少需 20、20、15、10 ECTS。中国高校本科毕业生经 uni-assist 申请夏季入学。',
    url: 'https://lmt.ovgu.de/lmt/en/Teaching/Study%2BPaths/Medical%2BSystems%2BEngineering/Prospective%2Bstudents.html'
  },
  {
    id: 'stuttgart-mb', school: '斯图加特大学', schoolDe: 'Universität Stuttgart',
    city: '斯图加特', subject: '机械工程', degree: '本科', lang: '德语',
    level: '德语 DSH-2 或 TestDaF 四项均 ≥ 4 等',
    threshold: null, selection: '不限额，须满足入学条件',
    requirements: '先核对高校入学资格和德语证明。通常须在开学前完成至少 6 周的预实习，有特殊困难可向学校申请延期。',
    url: 'https://www.uni-stuttgart.de/studium/bachelor/maschinenbau-b.sc./bewerbung/'
  },
  {
    id: 'bayreuth-pe', school: '拜罗伊特大学', schoolDe: 'Universität Bayreuth',
    city: '拜罗伊特', subject: '哲学与经济学', degree: '硕士', lang: '英语',
    level: '英语 B2，德语 A1 可入学后补交',
    threshold: 2.3, selection: '德制 2.1 至 2.3 须另做能力评估',
    requirements: '需经济学、哲学与经济学等相关本科学位或等同背景。德制 2.0 或更好仍须通过专业匹配审核，2.3 为进入评估的成绩上限。',
    url: 'https://www.uni-bayreuth.de/en/master/philosophy-economics'
  },
  {
    id: 'saarland-cs', school: '萨尔大学', schoolDe: 'Universität des Saarlandes',
    city: '萨尔布吕肯', subject: '计算机科学', degree: '本科', lang: '英语',
    level: '英语 IELTS、TOEFL 等，认可考试见项目 FAQ',
    threshold: null, selection: '限额，竞赛或标准化测试通道',
    requirements: '仅冬季入学，须有德国大学本科直入资格。两条通道均需英语成绩，另提交学校认可的学科奥赛经历或标准化能力测试成绩。',
    url: 'https://www.uni-saarland.de/en/study/programmes/bachelor/computer-science.html'
  },
  {
    id: 'bamberg-ees', school: '班贝格大学', schoolDe: 'Otto-Friedrich-Universität Bamberg',
    city: '班贝格', subject: '欧洲经济研究', degree: '硕士', lang: '英语',
    level: '英语 B2，如 IELTS 6.5 或 TOEFL iBT 80',
    threshold: 2.5, selection: '成绩与方法课学分审核',
    requirements: '要求社会科学、经济学、自然科学或数学等背景，至少 180 ECTS 或同等学位，德制 2.5 或更好。经济学、数学或统计方法合计至少 18 ECTS，不计工商管理课。',
    url: 'https://www.uni-bamberg.de/en/ma-ees/application-and-enrollment/'
  },
  {
    id: 'heidelberg-bio', school: '海德堡大学', schoolDe: 'Universität Heidelberg',
    city: '海德堡', subject: '生物科学（单专业）', degree: '本科', lang: '德语',
    level: '德语 DSH-2 或 TestDaF 四项均 ≥ 4 等',
    threshold: null, selection: '限额，按申请人类别选拔',
    requirements: '冬季入学。持境外高校入学资格的非欧盟及非欧洲经济区申请人，申请时就要提供达标的德语证明。请按自己的国籍和学历选择申请流程。',
    url: 'https://www.uni-heidelberg.de/de/studium/alle-studienfaecher/biowissenschaften/biowissenschaften-bachelor-100'
  },
  {
    id: 'mannheim-mmm', school: '曼海姆大学', schoolDe: 'Universität Mannheim',
    city: '曼海姆', subject: '管理学（双语方向）', degree: '硕士', lang: '英德双语',
    level: '英语 C1，德语 C1',
    threshold: null, selection: '按本科成绩、标化考试与经历等积分排名',
    requirements: '本科至少 180 ECTS 或 3 年，含工商管理至少 36 ECTS。校方将德制 2.5 门槛标为待批准，请核对当期章程。GMAT 或 GRE 可加分。另有纯英语方向，申请时只能二选一。',
    url: 'https://www.bwl.uni-mannheim.de/en/programs/master/mmm/application-information/'
  },
  {
    id: 'hamburg-bwl', school: '汉堡大学', schoolDe: 'Universität Hamburg',
    city: '汉堡', subject: '工商管理', degree: '本科', lang: '德语',
    level: '德语 DSH-2、歌德 C1 或符合单项要求的 TestDaF 等',
    threshold: null, selection: '限额，按当期申请情况选拔',
    requirements: '冬季入学，向汉堡大学申请。需认可的高校入学资格。选择 TestDaF 时总分至少 15，至少三项达到 4，另一项至少 3。请核对语言证书有效期。',
    url: 'https://www.bwl.uni-hamburg.de/en/studium/bachelor-studiengaenge/bachelor-of-science-bwl.html'
  },
  {
    id: 'passau-cs', school: '帕绍大学', schoolDe: 'Universität Passau',
    city: '帕绍', subject: '计算机科学（英语方向）', degree: '硕士', lang: '英语',
    level: '英语 B2，第一学年结束前补足德语 A1',
    threshold: null, selection: '德制 2.7 或更好，或同届排名前 70%',
    requirements: '本科至少 3 年，计算机相关课程至少 110 ECTS。四年制非 ECTS 学位可按相关学分约占三分之二预估。若使用排名，须有学校出具的同届人数及个人名次证明。',
    url: 'https://www.uni-passau.de/en/msc-computer-science/'
  },
  {
    id: 'bamberg-ndl', school: '班贝格大学', schoolDe: 'Otto-Friedrich-Universität Bamberg',
    city: '班贝格', subject: '近现代德语文学', degree: '硕士', lang: '德语',
    level: '歌德 C2、DSH-3 或 TestDaF 四项均为 5',
    threshold: null, selection: '德制 2.5 或更好，或同届排名前 50%',
    requirements: '需日耳曼学或等同学历及至少 5 年学校英语学习经历。德语达到 C1 时可附条件入学，最晚在第二学期末通过规定的 C2 模块。',
    url: 'https://www.uni-bamberg.de/ma-ndl/bewerbung-und-einschreibung/'
  },
  {
    id: 'bonn-econ', school: '波恩大学', schoolDe: 'Universität Bonn',
    city: '波恩', subject: '经济学', degree: '硕士', lang: '英语',
    level: '英语 C1，如 IELTS 7.0，纯英授学位可提供授课证明',
    threshold: null, selection: '定量课程与学术背景审核',
    requirements: '需经济学或相关定量方向本科。按 180 ECTS 学位计算，基础课程约需 66 ECTS，高阶课程约需 24 ECTS。中国内地高校颁发的本科学位还需提交 GRE。',
    url: 'https://www.econ.uni-bonn.de/en/study-programs/study-programs/master/application-admission/application-admission?set_language=en'
  },
  {
    id: 'dresden-mb', school: '德累斯顿工业大学', schoolDe: 'TU Dresden',
    city: '德累斯顿', subject: '机械工程', degree: '本科', lang: '德语',
    level: '直接入学可用德语 DSH-2 或 TestDaF 各项平均 ≥ 4 等',
    threshold: null, selection: '不限额，须满足入学条件',
    requirements: '本科第一学期只在冬季入学，通常修读 6 学期。非欧盟申请人应查看专属截止日期，提前准备入学资格和语言证明。',
    url: 'https://tu-dresden.de/studium/vor-dem-studium/studienangebot/sins/sins_studiengang?autoid=13043'
  },
  {
    id: 'koeln-econ', school: '科隆大学', schoolDe: 'Universität zu Köln',
    city: '科隆', subject: '经济学', degree: '硕士', lang: '英语',
    level: '英语 B2，如 IELTS Academic 5.5',
    threshold: null, selection: '本科成绩与自愿提交的入学测试成绩计分',
    requirements: '需经济学至少 30 ECTS 加数学或统计至少 15 ECTS，或数学至少 40 ECTS。仅教软件操作的课不计为方法课。持非德国本科学位先向 uni-assist 申请 VPD，再到 KLIPS 递交申请。',
    url: 'https://wiso.uni-koeln.de/en/studies/application/master/master-economics'
  },
  {
    "id": "koblenz-wds",
    "school": "科布伦茨大学",
    "schoolDe": "Universität Koblenz",
    "city": "科布伦茨",
    "subject": "万维网与数据科学",
    "degree": "硕士",
    "lang": "英语",
    "level": "雅思 6.5、剑桥英语 B2 或校方认可的托福成绩",
    "threshold": 2.5,
    "selection": "成绩、专业基础与动机信审核",
    "requirements": "计算机、信息系统或课程相当的本科，德制 2.5 或更好。用动机信说明编程、算法与数学基础。工作经验不能代替课程，全英授课证明也不能代替语言考试。",
    "url": "https://www.uni-koblenz.de/en/degree-programs/web-and-data-science-msc"
  },
  {
    "id": "weimar-arch",
    "school": "魏玛包豪斯大学",
    "schoolDe": "Bauhaus-Universität Weimar",
    "city": "魏玛",
    "subject": "建筑学",
    "degree": "本科",
    "lang": "德语",
    "level": "申请时提交德语 DSH-2、TestDaF TDN 4 或 telc C1 Hochschule 等",
    "threshold": null,
    "selection": "两阶段专业能力评估",
    "requirements": "通过校方门户提交高校入学资格、动机信、简历和当年命题作业。综合评估达到 70 分通过，首轮 55 至 69 分者到魏玛参加绘画测试和面谈。相关实习可加分。",
    "url": "https://www.uni-weimar.de/de/studium/studiengaenge/bachelor-architektur-bsc/"
  },
  {
    "id": "siegen-hydro",
    "school": "锡根大学",
    "schoolDe": "Universität Siegen",
    "city": "锡根",
    "subject": "极端水环境事件工程",
    "degree": "硕士",
    "lang": "英语",
    "level": "英语 B2，中国申请人须交雅思或托福，英授证明无效",
    "threshold": 2.7,
    "selection": "成绩与本科专业审核",
    "requirements": "冬季入学。需至少三年的土木、机械、计算机、环境科学、地理或地球科学等相关本科，德制 2.7 或更好。持非欧盟入学资格的申请窗口较早。",
    "url": "https://www.uni-siegen.de/en/study/master/engineering-of-hydro-environmental-extremes"
  },
  {
    "id": "bremen-maesc",
    "school": "不来梅大学",
    "schoolDe": "Universität Bremen",
    "city": "不来梅",
    "subject": "英语文化研究（语言、文本与媒体）",
    "degree": "硕士",
    "lang": "英语",
    "level": "英语 C1，符合条件的全英授学位可凭证明豁免",
    "threshold": 2,
    "selection": "成绩与英语相关学分审核",
    "requirements": "英语、北美研究、英语语言学或相关专业，德制 2.0 或更好。至少 60 学分须来自英语相关领域。本科在读申请时应已完成至少 150 学分，含这 60 学分。",
    "url": "https://blogs.uni-bremen.de/maesc/admission/"
  },
  {
    "id": "leuphana-psy",
    "school": "吕讷堡大学",
    "schoolDe": "Leuphana Universität Lüneburg",
    "city": "吕讷堡",
    "subject": "心理学（英语主修）",
    "degree": "本科",
    "lang": "英语",
    "level": "英语可用雅思学术类 6.5 等，全英组合无需德语证明",
    "threshold": null,
    "selection": "限额，非欧盟申请人单独排序",
    "requirements": "持中国入学资格的中国申请人通常经 uni-assist 申请，可用 TestAS 争取加分。可选英语辅修“心理学与社会”。该课程不衔接德国临床心理学与心理治疗执业培养路径。",
    "url": "https://www.leuphana.de/en/college/bachelor/psychology-major.html"
  },
  {
    "id": "freiburg-psych",
    "school": "弗赖堡大学",
    "schoolDe": "Albert-Ludwigs-Universität Freiburg",
    "city": "弗赖堡",
    "subject": "心理学（双语研究方向）",
    "degree": "硕士",
    "lang": "英德双语",
    "level": "德语与英语分别至少 B2",
    "threshold": 2.5,
    "selection": "成绩与心理学课程学分审核",
    "requirements": "要求心理学本科或至少三年的同等学位，德制 2.5 或更好。心理学课程至少 155 ECTS，其中方法学至少 30 ECTS。该项目侧重研究，无临床方向。",
    "url": "https://uni-freiburg.de/psychologie/studium/vor-dem-studium/interesse-am-zweisprachigen-masterstudium-psychology/voraussetzungen-und-bewerbung-master-of-science-psychology/"
  },
  {
    "id": "kassel-ece",
    "school": "卡塞尔大学",
    "schoolDe": "Universität Kassel",
    "city": "卡塞尔",
    "subject": "电子通信工程",
    "degree": "硕士",
    "lang": "英语",
    "level": "英语 B2，本科全英授课可由原学校出具证明",
    "threshold": 2.5,
    "selection": "成绩与电气工程专业基础审核",
    "requirements": "电气工程、通信或相当专业本科，至少 6 学期、180 ECTS，德制 2.5 或更好。核对数学、理论电工、编程与网络理论基础。持中国本科学位经 uni-assist 申请。",
    "url": "https://www.uni-kassel.de/eecs/ece/faqs.html"
  },
  {
    "id": "fub-puk",
    "school": "柏林自由大学",
    "schoolDe": "Freie Universität Berlin",
    "city": "柏林",
    "subject": "新闻与传播学（组合本科主修）",
    "degree": "本科",
    "lang": "德语",
    "level": "申请时按德语 C1 清单提交，注册可用 DSH-2 或 TestDaF 四项均 ≥ 4 等",
    "threshold": null,
    "selection": "限额，须同时安排辅修组合",
    "requirements": "冬季入学，通常修读 6 学期。主修 90 学分，须另配一个 60 学分模块或两个各 30 学分的模块。逐一核对所选辅修的语言条件与名额。",
    "url": "https://www.polsoz.fu-berlin.de/kommwiss/studieninteressierte/ba_puk/index.html"
  },
  {
    "id": "fulda-scm",
    "school": "富尔达应用科学大学",
    "schoolDe": "Hochschule Fulda",
    "city": "富尔达",
    "subject": "供应链管理",
    "degree": "硕士",
    "lang": "英德双语",
    "level": "境外入学资格需德语 C1（DSH-2 或同等），另需英语 B2 或豁免证明",
    "threshold": null,
    "selection": "不限额，核对专业与双语证明",
    "requirements": "需至少 180 ECTS 的经管类学位，含工业工程和经济信息学等。只有 180 ECTS 时，先确认补修安排，可向院系咨询通过实习学期补足学分的条件。",
    "url": "https://www.hs-fulda.de/en/studyprogramme/supply-chain-management-msc"
  },
  {
    "id": "paderborn-ese",
    "school": "帕德博恩大学",
    "schoolDe": "Universität Paderborn",
    "city": "帕德博恩",
    "subject": "电气系统工程",
    "degree": "硕士",
    "lang": "英语",
    "level": "雅思 6.0 或认可的同等英语证明，无须德语证明",
    "threshold": 2.5,
    "selection": "成绩、核心学分与 GRE 审核",
    "requirements": "本科德制 2.5 或更好。高等数学、信号理论、系统理论、场论分别至少需 24、4、4、5 学分。中国申请人通常还需 GRE，成绩优异者可按校规核实豁免条件。",
    "url": "https://ei.uni-paderborn.de/fileadmin-eim/elektrotechnik/Formalitaeten/Ordnungen/ESE_Ordnungen/25_08_06_Special_Provisions_ESEMA_v3.pdf#page=4"
  },
  {
    "id": "fau-ies",
    "school": "埃尔朗根-纽伦堡大学",
    "schoolDe": "Friedrich-Alexander-Universität Erlangen-Nürnberg",
    "city": "纽伦堡",
    "subject": "国际经济学",
    "degree": "本科",
    "lang": "英语",
    "level": "英语 B2，无须德语 DSH 证明",
    "threshold": null,
    "selection": "限额，按当季申请情况选拔",
    "requirements": "纽伦堡校区，冬季入学，通常修读 6 学期。先核对本科直入资格，再按境外申请人流程办理。非欧盟申请人需单独核对申请费、学费和材料递交方式。",
    "url": "https://www.international-business-economics.wiso.rw.fau.eu/application/"
  },
  {
    "id": "jena-econ",
    "school": "耶拿大学",
    "schoolDe": "Friedrich-Schiller-Universität Jena",
    "city": "耶拿",
    "subject": "经济学",
    "degree": "硕士",
    "lang": "英语",
    "level": "英语 B2，可用雅思学术类 6.0 等，区域动态方向另需德语 DSH-2",
    "threshold": 2.5,
    "selection": "成绩与定量课程审核",
    "requirements": "相关本科至少 3 年、180 ECTS，德制 2.5 或更好。经济学至少 30 ECTS，数学和统计各至少 6 ECTS。建议附上课程大纲，持中国学历另核对高考证明。",
    "url": "https://www.uni-jena.de/en/6635/m-sc-economics"
  },
  {
    "id": "augsburg-mse",
    "school": "奥格斯堡大学",
    "schoolDe": "Universität Augsburg",
    "city": "奥格斯堡",
    "subject": "材料科学与工程",
    "degree": "硕士",
    "lang": "英语",
    "level": "英语 B2，接受学校开具的全英授课证明",
    "threshold": null,
    "selection": "无最低均分，逐项核对本科课程",
    "requirements": "相关本科须包含材料科学、实验物理各至少 12 ECTS，数学、化学或工程类共至少 18 ECTS。硕士课程和工作经历不能补足本科缺失学分。中国申请人需准备 APS 证明。",
    "url": "https://www.uni-augsburg.de/de/fakultaet/mntf/physik/studies/offer/msc-mse/"
  },
  {
    "id": "wuerzburg-mgmt",
    "school": "维尔茨堡大学",
    "schoolDe": "Julius-Maximilians-Universität Würzburg",
    "city": "维尔茨堡",
    "subject": "管理学",
    "degree": "硕士",
    "lang": "英德双语",
    "level": "非德国高校首个学位须交德语 B2 证明，多门课程用英语授课",
    "threshold": 2.5,
    "selection": "成绩、方法课与经管类学分审核",
    "requirements": "德制 2.5 或更好，数学、统计、计量等方法课至少 20 ECTS，经管类课程至少 60 ECTS。尚未毕业可提交至少 150 ECTS 的成绩单。中国本科学历需准备 APS 证明。",
    "url": "https://www.wiwi.uni-wuerzburg.de/studium/master/bewerbung/"
  },
  {
    "id": "ulm-physics",
    "school": "乌尔姆大学",
    "schoolDe": "Universität Ulm",
    "city": "乌尔姆",
    "subject": "物理学",
    "degree": "硕士",
    "lang": "英语",
    "level": "英语 B2，按校方认可清单提交",
    "threshold": null,
    "selection": "多种成绩证明途径，非欧盟本科学位需面试",
    "requirements": "物理或相关本科至少 3 年。毕业均分德制 2.4 或更好、毕业论文 2.0 或更好、同届前 20% 等均可作为成绩依据。在读另有条件。还会审核实验物理、理论物理与数学基础。",
    "url": "https://www.uni-ulm.de/en/study/application-and-enrolment/masters-programmes/master-physics-englisch/"
  }
]

export const uniLinks: { title: string; url: string; text: string }[] = [
  {
    title: 'APS 留德审核部',
    url: 'https://www.aps.org.cn/zh/verfahren-und-services-deutschland',
    text: '有中国高校就读经历先看一般国内申请人程序，高考后申请预科或本科可查高考程序。交换生和合作项目另有流程。'
  },
  {
    title: 'uni-assist 中国材料清单',
    url: 'https://www.uni-assist.de/en/tools/info-country-by-country/details-country/?cHash=ce18796cc4f53e0ac8de99acb5ff4a4e6bb0d9722d9dd7ef6002586e67c748ab&tx_uniassistcountries_countrylisting%5Baction%5D=show&tx_uniassistcountries_countrylisting%5Bcountry%5D=26',
    text: '按教育经历核对学历、成绩、评分制度和 APS 证明。数字签名版 APS 证书请上传原始 PDF。'
  },
  {
    title: 'VPD 学历预审',
    url: 'https://www.uni-assist.de/en/how-to-apply/plan-your-application/vpd/',
    text: '仅在目标校要求时办理。拿到该校的 VPD 后，还需在申请截止前向大学提交 VPD 及完整材料。'
  },
  {
    title: '慕尼黑工业大学成绩换算',
    url: 'https://www.tum.de/en/studies/application/application-info-portal/grade-conversion-formula-for-grades-earned-outside-germany',
    text: '用本校评分制度的满分、最低及格分和总评成绩按修正巴伐利亚公式估算。德制 1.0 最好，4.0 及格，正式换算由审核方决定。'
  },
  {
    title: '全德专业检索',
    url: 'https://www.hochschulkompass.de/en/degree-programmes/study-in-germany-search.html',
    text: '在 Hochschulkompass 按学位、录取方式及学习形式筛选更多专业，也可查找双元学习项目。'
  }
]
