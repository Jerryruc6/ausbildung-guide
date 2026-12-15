export const embassy='https://china.diplo.de/cn-zh/service/visa-einreise'
export const national=embassy+'/nationales-visum-1345434',schengen=embassy+'/schengenvisum-1343246',faq=embassy+'/faq-national-visa-1434978',shortFAQ=embassy+'/faq-schengenvisa-1434980'
const china=(id:string)=>embassy+'/'+id+'-'+id
const make='https://www.make-it-in-germany.com/en/visa-recognition/'
const type=make+'visa-types/'
export const provinces:Record<string,string[]>={
 北京:['北京','天津','河北','河南','湖北','青海','甘肃','新疆','西藏','内蒙古','宁夏','陕西','山西','湖南','江西','山东'],
 上海:['上海','安徽','江苏','浙江'],
 广州:['福建','广东','海南','广西'],
 成都:['四川','贵州','云南','重庆'],
 沈阳:['辽宁','吉林','黑龙江']
}
export const groups=['上学与语言','职业培训','工作与求职','家庭与其他','短期访问']
export type Visa={id:string,group:number,name:string,description:string,tasks:string[],url:string}
export const visas:Visa[]=[
 {id:'study',group:0,name:'大学留学与预科',description:'已获大学或预科录取。先查 APS 审核路径，再按领区核对签证递交流程。',tasks:['核对录取信、授课语言、开学时间和附加条件。','准备学历与成绩材料、适用的 APS 证明、个人简历与动机说明。','整理语言证明与资金凭证，例如奖学金、限制提款账户或符合要求的经济担保。','核实从入境到正式参保期间的医疗保障，检查是否存在空档。'],url:type+'studying'},
 {id:'applicant',group:0,name:'留学申请人',description:'尚未取得录取，需要赴德参加入学测试或申请学习位置。先确认是否符合留学申请人路径。',tasks:['向大学索取申请确认、考试邀请或其他申请进度证明。','核对入学资格、APS 程序与目标专业的授课语言。','按留学申请人标准查询资金凭证和保险要求，取得录取后尽快向当地主管机关查明后续手续。'],url:type+'studying'},
 {id:'language',group:0,name:'独立德语强化班',description:'以德语学习为独立目的。若语言班是大学预备或职业培训的一部分，先向领馆确认应走的类别。',tasks:['请语言学校出具报名和课表证明，核实强化课程每周至少 18 课时，单纯晚课或周末班不够。','备齐按须知要求的学费凭证、学习动机、学历与既往语言学习证明。','核对整个课程期间的生活保障、住宿安排和医疗保险。'],url:type+'other/language-acquisition'},
 {id:'dual',group:0,name:'双元大学 Duales Studium',description:'同时有高校课程和企业实践，须结合实际合同确认居留目的。仅凭招聘标题无法确定签证类别。',tasks:['向高校索要录取条件、学位类型、课程及实践阶段安排。','请企业写明合同性质、报酬、实习时间和是否包含独立职业资格。','将课程、合同和入学资格信息交给主管使领馆核对，询问 APS、签证类别及各自所需文件。','按确认后的具体清单准备语言、资金及医疗保障材料。'],url:embassy},
 {id:'phd',group:0,name:'读博与科研',description:'博士项目要区分全日制学位学习和依托研究机构工作合同完成的研究。',tasks:['请导师和机构说明培养模式，取得录取、接收协议或研究合同。','核对学历证明、科研计划、资助或工资和保险证明。','打开长期居留的研究人员和读博须知，确认所需签字及适用递交渠道。'],url:type+'research'},
 {id:'school',group:0,name:'中学与未成年人',description:'长期就读中学与短期交换有不同要求。先确认学校和项目是否符合条件。',tasks:['查长期居留下载区中的赴德读高中须知及监护文件。','请学校出具录取、课程安排和费用说明，确认在德住宿与照护。','与监护人核实同意书、出生证明、旅行安排、经费与翻译要求。'],url:national},
 {id:'training',group:1,name:'已有职业培训合同',description:'Ausbildung 分企业培训和学校培训。专业职业培训通常涉及 B1 德语，培训机构的语言评估、预备课程和职业要求也会影响证明方式。',tasks:['准备双方签署的培训合同、培训计划和校方文件，向企业确认是否需要商会登记。','准备学历材料、简历、动机信和德语证明。护理等方向请另查对应须知。','请企业写明每月培训报酬与其他补贴，按培训形式核对生活费差额及保险。','用主管领馆或在线通道列出的要求检查雇主表格、原件和译件。'],url:type+'training'},
 {id:'seek',group:1,name:'赴德寻找培训位置',description:'还未拿到培训合同。此路径针对寻找合格职业培训位置的申请人。',tasks:['核对申请时未满 35 岁、具备 B1 德语等条件。','检查毕业证能否通往高等教育，或是否符合德国海外学校毕业证条件。','准备生活费证明、寻找岗位的计划和医疗保障。取得培训合同后及时咨询后续居留手续。'],url:type+'training'},
 {id:'intern',group:1,name:'与学业相关的实习',description:'先核对实习期限、学籍和工作内容。短期企业培训、实习与正式职业培训须分别确认。',tasks:['取得实习协议，列明工作内容、时间和机构联系人。','准备境外高校在读或毕业时间证明，核实实习与所学专业的关联。','询问接收方责任声明、是否需要进一步批准及生活费安排。'],url:type+'other/internship'},
 {id:'work',group:2,name:'专业人才工作',description:'已经取得具体的合格工作机会，需要核实学历或职业资格、岗位性质及行业准入。',tasks:['整理工作合同和雇主填写的岗位说明材料，核对工时、薪酬与开始时间。','核实外国学历的可比性或职业资格认可。受监管职业还应确认执业许可。','首次赴德就业且超过 45 岁时，请核实当年额外收入或养老保障条件。'],url:type+'qualified-professionals'},
 {id:'blue',group:2,name:'欧盟蓝卡',description:'核对专业资质、合同期限、岗位匹配和税前年薪。门槛会按年份调整。',tasks:['确认资格认可方式、工作与专业的关系和至少六个月的聘用安排。','按当年标准核算固定税前年薪，确认是否适用紧缺职业、新入行者或 IT 例外。','核对劳动部门审批、受监管职业许可和雇主的证明文件。'],url:type+'eu-blue-card'},
 {id:'chance',group:2,name:'机会卡 Chancenkarte',description:'用于在德寻找合格工作。先区分已获德国认可的专业人才路径和积分路径。',tasks:['查验本人的学历或职业资格及认可状态，先判断是否适用免积分的专业人才路径。','走积分路径时，先确认基本学历条件和语言门槛（德语至少 A1 或英语至少 B2），再按官网核算是否达到 6 分。','整理工作经历、语言证书、生活保障和保险等可核实证明。'],url:make+'opportunity-card/job-search'},
 {id:'family',group:3,name:'配偶与家庭团聚',description:'根据在德家属国籍、居留身份和双方关系选择对应清单。父母随迁、未成年子女以及与欧盟公民团聚的要求各有区别。',tasks:['在长期居留下载区选择与亲属身份相符的清单。','准备亲属关系、在德一方身份与住所等证明，按文件签发地核对译文和附加证明书要求。','配偶核实基础德语要求和豁免情形，孩子核实监护权及其他监护人的同意文件。'],url:national},
 {id:'marry',group:3,name:'赴德结婚定居',description:'先与当地婚姻登记处 Standesamt 联系，确认登记及后续居留安排。',tasks:['索取婚姻登记处对登记进度、时间和材料的书面说明。','查阅结婚定居清单与基础德语证明说明，核实豁免条件。','与在德一方核对住址、生活保障、身份材料及翻译要求。'],url:china('2716606')},
 {id:'volunteer',group:3,name:'志愿服务与互惠生',description:'两类项目分开办理。请按真实活动与接收方类型选择对应须知。',tasks:['核对项目年龄、语言和参与资格，确认接收机构或寄宿家庭。','检查服务协议或互惠生合同、起止时间、任务、食宿和补贴。','分清各方承担的保险、交通及生活费用，查验对应申请清单。'],url:national},
 {id:'return',group:3,name:'在中国遗失居留卡或需要再入境',description:'在德国境外遇到居留证遗失、被盗或有效期问题时，先让主管机关判断能否返德。',tasks:['记录证件状态和离境时间，整理旧居留资料，遗失或被盗时保留当地报案凭证。','联系德国主管外国人管理局和驻华使领馆，说明原因并核对再入境须知。','确认可使用的旅行及入境文件后再安排行程。'],url:national},
 {id:'tour',group:4,name:'观光旅游',description:'适用于以德国为主要目的地的观光行程。按实际过夜地点整理多国行程。',tasks:['按天列出出行、住宿和跨境安排，核对姓名与日期。','准备与本人身份相符的在职、在读、资金和回程安排证明。','查看未成年人、自由职业或退休等身份对应的补充要求。'],url:china('2705346')},
 {id:'visit',group:4,name:'探亲访友',description:'短期探访与长期团聚分开办理。探访德籍家属另有专门清单。',tasks:['让邀请人写清双方关系、地址、访问日期、住宿和费用安排。','整理邀请人身份或居留材料、亲属关系或交往证明及个人资金凭证。','核对费用承担方式，必要时确认是否需要正式经济担保。'],url:china('2705348')},
 {id:'business',group:4,name:'商务访问',description:'出差会谈、参展与实际开展安装或服务工作可能有不同手续。',tasks:['请德方说明邀请目的、活动、日期、地点和费用承担。','准备派出方在职、出差及经营主体材料，逐项核对清单。','如涉及实操、安装或培训，事先向主管机关核对工作许可和登记要求。'],url:china('2705342')},
 {id:'short',group:4,name:'短期学习与语言班',description:'检查整个学习与旅行安排能否落在申根短期停留范围内。',tasks:['取得报名、课时、费用和课程起止日期的书面证明。','核对国内学业或工作的衔接、住宿和交通计划。','整理资金与回程证明，未成年人另核对监护材料。'],url:china('2705362')}
]
export const generalLong=['按实际常住地核对主管使领馆、当期递交通道与预约方式。','查本类别的官方清单，整理有效护照、照片、住址证明及适用的申请表和声明。','按清单核实原件、复印件份数、译文、保险与签证费减免。','按通知赴约，留好受理凭证，按要求补件。取回护照后核对姓名、有效期与签注。']
export const generalShort=['核实德国是此次旅行的主要目的地，确认所有申根停留日期与签证可用天数。','按对应类别的清单准备护照、证件照片、申请表及声明，核对签字。','核实旅行医疗保险覆盖整个申根区与全部行程、医疗和送返等项目，保额至少 3 万欧元。','按领馆指引核对签证中心预约、费用、指纹与递交安排。收到护照后检查签证起止日期、次数与停留天数。']
export const checklist=(visa:Visa)=>{const items=visa.group===4?generalShort:generalLong;return [...items.slice(0,2),...visa.tasks,...items.slice(2)]}
export const district=(province:string)=>Object.keys(provinces).find(k=>provinces[k].includes(province))||''
export function countStay(ranges:string[][],start:string,end:string){
 const time=(s:string)=>Date.parse(s)/86400000
 const first=time(start),last=time(end)
 if(!Number.isInteger(first)||!Number.isInteger(last)||last<first||last-first>365)return null
 const days=new Set<number>()
 for(const [a,b] of ranges){
 if(!a&&!b)continue
 if(!Number.isInteger(time(a))||!Number.isInteger(time(b))||time(b)<time(a)||time(b)>=first)return null
 for(let d=Math.max(time(a),first-179);d<=time(b);d++)days.add(d)
 }
 let peak=0,over=''
 for(let d=first;d<=last;d++){
 days.delete(d-180);days.add(d)
 peak=Math.max(peak,days.size)
 if(!over&&days.size>90)over=new Date(d*86400000).toISOString().slice(0,10)
 }
 return {peak,over,length:last-first+1}
}
