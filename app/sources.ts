import type { Job } from "./jobs"
export const sources:Record<string,string>={
 'rostock':'https://www.ausbildung.de/staedte/rostock/',
 'bremen':'https://www.ausbildung.de/staedte/bremen/',
 'saarbruecken':'https://www.ausbildung.de/staedte/saarbruecken/',
 'kiel':'https://www.ausbildung.de/staedte/kiel/',
 'erfurt':'https://www.ausbildung.de/staedte/erfurt/',
 'potsdam':'https://www.ausbildung.de/staedte/potsdam/',
 'magdeburg':'https://www.ausbildung.de/staedte/magdeburg/',
 'mainz':'https://www.ausbildung.de/staedte/mainz/',
 'heidelberg':'https://www.ausbildung.de/staedte/heidelberg/',
 'bonn':'https://www.ausbildung.de/staedte/bonn/',
 'freiburg-im-breisgau':'https://www.ausbildung.de/staedte/freiburg/',
 'nuernberg':'https://www.ausbildung.de/staedte/nuernberg/',
 'koeln':'https://www.ausbildung.de/staedte/koeln/',
 'duesseldorf':'https://www.ausbildung.de/staedte/duesseldorf/',
 'stuttgart':'https://www.ausbildung.de/staedte/stuttgart/',
 'frankfurt-am-main':'https://www.ausbildung.de/staedte/frankfurt-am-main/',
 'hannover':'https://www.ausbildung.de/staedte/hannover/',
 'dresden':'https://www.ausbildung.de/staedte/dresden/',
 'leipzig':'https://www.ausbildung.de/staedte/leipzig/',
 'dortmund':'https://www.ausbildung.de/staedte/dortmund/',
 dbazubi:"https://db.jobs/service/search/de-de/5441588?keywords=Azubi&qli=true&rootNavigationId=2652598",
 dbdual:"https://db.jobs/service/search/de-de/5441588?keywords=Duales+Studium&qli=true&rootNavigationId=2652598",
 berlin:"https://www.ausbildung.de/staedte/berlin/",
 hamburg:"https://www.ausbildung.de/staedte/hamburg/",
 muenchen:"https://www.ausbildung.de/staedte/muenchen/",
 bvg:"https://www.ausbildung.de/unternehmen/bvg/stellen/",
 daad:"https://www.daad.de/de/der-daad/kommunikation-publikationen/presse/pressemitteilungen/",
 news:"https://www.tagesschau.de/inland/index~rss2.xml"
}
export const sourceNames:Record<string,string>={
 'rostock':'Ausbildung.de · 罗斯托克',
 'bremen':'Ausbildung.de · 不来梅',
 'saarbruecken':'Ausbildung.de · 萨尔布吕肯',
 'kiel':'Ausbildung.de · 基尔',
 'erfurt':'Ausbildung.de · 埃尔福特',
 'potsdam':'Ausbildung.de · 波茨坦',
 'magdeburg':'Ausbildung.de · 马格德堡',
 'mainz':'Ausbildung.de · 美因茨',
 'heidelberg':'Ausbildung.de · 海德堡',
 'bonn':'Ausbildung.de · 波恩',
 'freiburg-im-breisgau':'Ausbildung.de · 弗赖堡',
 'nuernberg':'Ausbildung.de · 纽伦堡',
 'koeln':'Ausbildung.de · 科隆',
 'duesseldorf':'Ausbildung.de · 杜塞尔多夫',
 'stuttgart':'Ausbildung.de · 斯图加特',
 'frankfurt-am-main':'Ausbildung.de · 法兰克福',
 'hannover':'Ausbildung.de · 汉诺威',
 'dresden':'Ausbildung.de · 德累斯顿',
 'leipzig':'Ausbildung.de · 莱比锡',
 'dortmund':'Ausbildung.de · 多特蒙德',
 dbazubi:'德国铁路 · 职业培训',dbdual:'德国铁路 · 双元大学',berlin:'Ausbildung.de · 柏林',hamburg:'Ausbildung.de · 汉堡',muenchen:'Ausbildung.de · 慕尼黑',bvg:'柏林公交 BVG',daad:'DAAD 留学资讯',news:'Tagesschau 德国新闻'}
export type Story={title:string,url:string,date:string}
export type Feed={source:string,updated:number,jobs:Job[],stories:Story[]}
const clean=(x:string)=>x.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim()
function date(s:string){
 const m=s.match(/(\d{1,2})\.\s*(\d{1,2}|[a-zä]+)\.?\s*(20\d\d)/i)
 if(!m)return /nach Absprache/i.test(s)?'协商确定':/ab sofort/i.test(s)?'尽快到岗':''
 const mo=Number(m[2])||"Januar Februar März April Mai Juni Juli August September Oktober November Dezember".split(' ').indexOf(m[2])+1
 return mo?m[3]+'-'+String(mo).padStart(2,'0')+'-'+m[1].padStart(2,'0'):''
}
const mapping:[RegExp,string,string][]=[
 [/Erzieher|Sozialpädag|Soziale Arbeit/i,"公共服务","社会工作与教育"],[/Steuerfach|Buchhalt|Wirtschaftsprüf/i,"商业管理","财税与会计"],[/Mediengestalt|Mediendesign|Grafikdesign/i,"文化创意","数字媒体与设计"],[/Public Administration|Verwaltungsfach|Verwaltung/i,"公共服务","行政管理"],[/Hochbau|Tiefbau/i,"工业技术","建筑与土木工程"],[/Elektroni|Elektrike/i,"工业技术","电气与电子技术"],[/Friseur/i,"其他","美发造型"],[/Maler und Lackierer/i,"工业技术","油漆与涂装"],[/Rechtsanwalts/i,"其他","法律事务助理"],[/Patentanwalts/i,"其他","专利律师助理"],[/Auswärtigen Dienst/i,"其他","外交事务"],[/Hörakustik/i,"医疗护理","助听器验配"],[/Ernährung/i,"医疗护理","营养咨询"],[/Fitness|Sportökonomie/i,"商业管理","运动与健身管理"],[/Wirtschaftspsychologie/i,"商业管理","商业心理学"],[/Betriebswirtschaft|Business Administration/i,"商业管理","工商管理"],[/Informatics/i,"信息技术","商业信息学"],[/Kurier|Postdienst/i,"物流交通","快递与邮政"],[/Informationsdienste/i,"其他","图书与信息服务"],[/Offiziersassistent/i,"物流交通","海事技术助理"],
 [/informatik|IT-System|Software/i,"信息技术","计算机与信息技术"],[/Elektro/i,"工业技术","电子技术"],[/Mechatronik/i,"工业技术","机电技术"],[/Mechanik/i,"工业技术","机械技术"],[/Bauingenieur|Infrastrukturmanagement/i,"工业技术","基建与工程"],[/Gleisbau/i,"工业技术","轨道建设"],[/Zugverkehr/i,"物流交通","列车调度"],[/Lokführer|Triebfahrzeug/i,"物流交通","列车驾驶"],[/Fahrbetrieb|Verkehr|Logistik|Lager/i,"物流交通","交通与物流"],[/Koch|Köchin/i,"餐饮服务","厨师"],[/Gastronomie|Hotel|Bäck|Restaurant/i,"餐饮服务","酒店与餐饮"],[/Augenoptik/i,"医疗护理","眼镜验配"],[/Pflege|Medizin|Gesundheit|Zahn/i,"医疗护理","医疗与护理"],[/Bank|Finanz|Versicherung/i,"商业管理","金融与保险"],[/Verkäuf|Einzelhandel|Handelsfach/i,"商业管理","销售与零售"],[/BWL|Kauf|Büro|Management/i,"商业管理","商业与管理"],[/Technik|Bau|Handwerk|Anlage/i,"工业技术","工程技术"]
]
export function parseSource(source:string,html:string,now=Date.now()):Feed{
 const jobs:Job[]=[],stories:Story[]=[]
 const add=(de:string,city:string,company:string,start:string,url:string,id:string)=>{
 if(!de||!city||!company||!start||start<new Date(now).toISOString().slice(0,10)||/Praktikum|Schulische Ausbildung|Schnuppertag|Umschulung/i.test(de))return
 const kind=/Dual.*Stud|Studium/i.test(de)?'双元大学':'职业培训'
 const [,sector,title]=mapping.find(([r])=>r.test(de))||[null,'其他',de]
 if(jobs.some(x=>x.id===id))return
 jobs.push({id,title,de,kind,city,company,sector,start,level:'未注明',school:'未注明',detail:'来自 '+sourceNames[source]+' 的招聘列表。请在原文中确认语言证明、合作学校、学历认可与申请期限。',url})
 }
 if(source==='news'){
 for(const b of html.split('<item>').slice(1,10)){
 const tag=(s:string)=>clean(b.split('<'+s+'>')[1]?.split('</'+s+'>')[0]||'')
 const title=tag('title'),url=tag('link'),pub=Date.parse(tag('pubDate'))
 if(title&&url.startsWith('https://www.tagesschau.de/')&&pub)stories.push({title,url,date:new Date(pub).toISOString().slice(0,10)})
 }
 }else if(source==='daad'){
 const contents=html.match(/<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1]
 if(contents){const a=JSON.parse(contents)
 for(const t of a){
 if(!t?.headline||!t?.links||!t?.date||!Array.isArray(a[t.links]))continue
 const link=a[a[t.links][0]],path=a[link?.url]
 if(typeof path!=='string'||!path.startsWith('/de/der-daad/kommunikation-publikationen/presse/pressemitteilungen/')||typeof a[t.headline]!=='string')continue
 stories.push({title:clean(a[t.headline]),url:'https://www.daad.de'+path,date:date(a[t.date])})
 if(stories.length===9)break
 }}
 }else if(source.startsWith('db')){
 for(const b of html.split('<a href="/de-de/Suche/').slice(1)){
 const s=b.split('</a>')[0],id=s.match(/data-job-id="(\d+)"/)?.[1]
 if(!id)continue
 const de=clean(s.match(/m-search-hit__title-text"[^>]*>([^<]*)/)?.[1]||'')
 if(!/Ausbildung|Duales Studium/i.test(de))continue
 const fields=[...s.matchAll(/<li class="m-search-hit__item">([\s\S]*?)<\/li>/g)].map(m=>clean(m[1]))
 add(de,(fields[0]||'').replace(/, Deutschland$/,''),fields[1],date(fields[2]||''),'https://db.jobs/de-de/Suche/'+clean(b.split('"')[0]),'db-'+id)
 }
 }else{
 for(const b of html.split('<article').slice(1)){
 const s=b.split('</article>')[0]
 const path=s.match(/href="(\/stellen\/[^"]+)"/)?.[1]
 if(!path)continue
 const read=(name:string)=>clean(s.split('data-testid="'+name+'"')[1]?.split('</')[0].replace(/^[^>]*>/,'')||'')
 const de=read('jp-title')||read('ijp-title')
 if(!/Ausbildung|Dual|Azubi|Auszubildende/i.test(de))continue
 add(de,read('jp-branches').replace(/^\d{5}\s*/,'').split('+')[0].trim(),read('jp-customer').replace(/^bei /,'')||read('jp-corporation-name'),date(read('jp-starting-at')),'https://www.ausbildung.de'+path,'az-'+path.slice(-37,-1))
 }
 }
 return {source,jobs,stories,updated:now}
}
