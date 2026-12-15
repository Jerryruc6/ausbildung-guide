'use client'
import {useState,type ReactNode} from 'react'
import {BookOpen,BriefcaseBusiness,Calendar,Calculator,Check,GraduationCap,House,Landmark,MapPin,Newspaper,RefreshCw,SlidersHorizontal,Wallet,CheckCheck} from 'lucide-react'
import {universities,uniLinks,type Uni} from './unis'
import {dualLinks} from './jobs'
import {CompareBar,CompareButton,TrackButton,keyDates} from './tracker'
import {convert,levels} from './logic'
import {type Context,type Entity,Save,Select,Title,External,Section,Listen,Status,Checklist,matches,Field,Logo,unique,cityName,label,typ} from './ui'
import type {Guide} from './life'
import {type Feed,sourceNames,sources} from './sources'

export function CalculatorForm({ctx,uni}:{ctx:Context,uni?:Uni}){
 const [id,I]=useState(uni?.id||universities[0].id),[max,M]=useState('100'),[min,N]=useState('60'),[score,S]=useState('85')
 const u=universities.find(v=>v.id===id)!,t=u.threshold
 const result=max&&min&&score?convert(+score,+max,+min):null
 const [proof,P]=useState('语言证明待确认'),[prior,R]=useState('前置学历与课程待确认')
 const eligible=universities.filter(x=>x.threshold!==null&&result!==null&&x.threshold>=result-1e-10)
 const good=result!==null&&t&&result<=t+1e-10
 function fmt(n:number){return Number(n.toFixed(3))}
 return <div className="form"><label>目标项目<Select label="选择院校专业" value={u.school+' · '+u.subject+' · '+u.degree} change={s=>{I(universities.find(v=>s===v.school+' · '+v.subject+' · '+v.degree)!.id);P('语言证明待确认');R('前置学历与课程待确认')}} options={universities.map(v=>v.school+' · '+v.subject+' · '+v.degree)}/></label>
 <div className="switch small">{[['百分制','100','60','85'],['4 分制','4','1','3.3'],['5 分制','5','1','4']].map(([key,m,n,s])=><button className={max===m?'chosen':''} key={key} onClick={()=>{M(m);N(n);S(s)}}>{key}</button>)}</div>
 <div className="triple"><label>最高分<input type="number" step="any" value={max} onChange={e=>M(e.target.value)}/></label><label>最低及格分<input type="number" step="any" value={min} onChange={e=>N(e.target.value)}/></label><label>你的均分 / GPA<input type="number" step="any" value={score} onChange={e=>S(e.target.value)}/></label></div>
 <small>请按成绩单的评分制度调整及格分。预设分数仅为演示，适用于分数越高越好的制度。</small>
 {result===null?<p role="alert">请检查分值，最高分须大于及格分，成绩应在两者之间。</p>:<div className="estimate"><small>换算为德制成绩 · 1.0 最优</small><strong>{result.toFixed(2)}</strong><span>{t===null?'未公布可直接比较的硬性分数线':good?'达到 '+t+' 的分数门槛':'尚未达到 '+t+' 的分数门槛，原成绩约需 '+fmt(+max-(t-1)*(+max-+min)/3)+' 分'}</span></div>}
 <strong>录取方式 · {u.selection}</strong><p>{u.requirements}</p><p>{u.level}</p>
 <Select label="语言证明" value={proof} change={P} options={['语言证明待确认','已满足所需语言证明','语言证明尚未满足']}/>
 <Select label="前置条件" value={prior} change={R} options={['前置学历与课程待确认','符合前置学历与课程要求','尚缺前置学历或课程']}/>
 {result!==null&&<div className="note">{(t&&!good)||proof.startsWith('语言证明尚')||prior.startsWith('尚')?'目前有明确条件缺口，先核实替代资格或补充材料。':proof.startsWith('已')&&prior.startsWith('符合')?'自评材料基本就绪，请继续核对选拔方式、申请窗口和 APS 要求。':'先确认语言证书与专业背景，再判断申请准备程度。'}</div>}
 <small>修正巴伐利亚公式为 1 + 3 ×（满分 − 成绩）÷（满分 − 及格分）。按未舍入值比较。换算仅供初筛，实际结果由审核机构决定。</small>
 <TrackButton ctx={ctx} item={u}/>
 {result!==null&&<details><summary>分数达到门槛的项目 · {eligible.length} 个</summary><p>只比较公布了可直接换算分数要求的 {universities.filter(x=>x.threshold).length} 个项目。成绩过线仍需满足专业课程和其他条件。</p>
 {eligible.map(x=><button className="task" key={x.id} onClick={()=>{I(x.id);P('语言证明待确认');R('前置学历与课程待确认');document.querySelector('dialog')?.scrollTo({top:0})}}>{x.school} · {x.subject} <small>≤ {x.threshold}</small></button>)}</details>}
 <External href={u.url}>专业官网</External><External href={uniLinks[3].url}>换算依据</External></div>
}
export function Budget(){
 const cats=['暖租','食品与外食','医保','交通','通信与网络','学期费月均','其他开销']
 const [nums,N]=useState([550,250,150,60,25,55,100].map(String)),[money,M]=useState('1200')
 const [deposit,Deposit]=useState(''),[cost,Cost]=useState(''),[rate,Rate]=useState('')
 const total=nums.reduce((s,v)=>s+Number(v),0),left=Number(money)-total
 const ok=[...nums,money].every(x=>x!==''&&+x>=0&&Number.isFinite(+x))&&[deposit,cost,rate].every(x=>+x>=0&&Number.isFinite(+x))
 return <div className="form"><small>按欧元填写每月预算。初始值是方便试算的例子，请按自己的城市、合同和保险报价修改。</small><div className="pair"><label>每月可用金额<input type="number" value={money} onChange={e=>M(e.target.value)}/></label>
 {cats.map((x,i)=><label key={x}>{x}<input type="number" min={0} value={nums[i]} onChange={e=>N(nums.map((v,j)=>i===j?e.target.value:v))}/></label>)}</div>
 <details><summary>首月安家开销与人民币换算</summary><div className="form"><div className="pair"><label>押金（欧元）<input type="number" min="0" placeholder="选填" value={deposit} onChange={e=>Deposit(e.target.value)}/></label><label>机票、家具等（欧元）<input type="number" min="0" placeholder="选填" value={cost} onChange={e=>Cost(e.target.value)}/></label></div><label>1 欧元折合人民币<input type="number" min="0" step="any" placeholder="按实际兑换汇率填写" value={rate} onChange={e=>Rate(e.target.value)}/></label></div></details>
 {ok?<div className="estimate"><span>月支出 € {total.toFixed(2)}</span><strong>{left<0?'缺口':'结余'} € {Math.abs(left).toFixed(2)}</strong><span>一年生活费约 € {(total*12).toFixed(2)}</span>{(cost||deposit)&&<span>首月含一次性支出 € {(total+Number(cost)+Number(deposit)).toFixed(2)}</span>}{+rate>0&&<span>每月约合 ¥ {(total*Number(rate)).toFixed(2)}</span>}</div>:<p>请输入非负金额。</p>}<small>另留出押金、机票、家具及可能产生的学费。签证资金要求请单独查阅使领馆规定。</small></div>
}
export function Detail({item,ctx}:{item:Entity,ctx:Context}){
 const {open}=ctx
 return <div className="detail"><div className="line"><span className="badge">{typ(item)}</span><Save ctx={ctx} item={item}/></div>
 {'company'in item?<><div className="employer"><Logo job={item}/><h3>{item.company}</h3></div><p>{item.de}</p>
 <dl>{[['工作地点',cityName(item.city)],['开始时间',item.start],...(keyDates[item.id]?[['申请截止',keyDates[item.id]]]:[]),['行业方向',item.sector],['企业德语要求',item.level],['合作学校',item.school]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><p>{item.detail}</p>
 {!ctx.jobs.some(x=>x.id===item.id)&&<p className="note">该岗位已不在当前列表，可能已下架。</p>}
 <TrackButton item={item} ctx={ctx}/><Status job={item} ctx={ctx}/><External href={item.url} cls="primary">招聘原文与申请</External><button className="soft" onClick={()=>open('schools')}>学校与申请路径</button><button className="minor" onClick={()=>ctx.go('visa/'+(item.kind==='双元大学'?'dual':'training'))}>查看对应签证准备</button></>:
 'degree'in item?<><h3>{item.schoolDe}</h3><p>{item.city} · {item.degree} · {item.lang}授课</p><dl><div><dt>语言条件</dt><dd>{item.level}</dd></div><div><dt>选拔方式</dt><dd>{item.selection}</dd></div></dl><p>{item.requirements}</p><button className="primary" onClick={()=>open('calc/'+item.id)}>用我的成绩模拟申请</button><TrackButton item={item} ctx={ctx}/><External href={item.url}>查看学校原文</External><button className="minor" onClick={()=>ctx.go('visa/study')}>留学签证与领区</button></>:
 'word'in item?<><div className="spoken"><strong>{item.zh}</strong><Listen text={item.word} ctx={ctx}/></div><p>{item.level} · {item.topic}</p>{item.example&&<div className="note">{item.example}<Listen ctx={ctx} text={item.example}/><p>{item.translation}</p></div>}<button className="primary" onClick={()=>{if(!ctx.p.saved.includes(item.id))ctx.star(item);ctx.save({topic:'收藏单词',studyLevel:''});ctx.go('learn')}}>用收藏单词复习</button></>:
 <><p>{item.summary}</p><h3>办理与准备清单</h3><Checklist item={item} ctx={ctx}/><div className="note"><b>{item.phrase}</b><Listen ctx={ctx} text={item.phrase}/><p>{item.zh}</p><button className="minor" onClick={()=>{const w=ctx.deck.find(x=>x.word===item.phrase);if(w){if(!ctx.p.saved.includes(w.id))ctx.star(w);ctx.notify('已加入收藏单词')}}}>收藏这句德语</button></div>{['study-visa','training-visa','aps'].includes(item.id)&&<button className="primary" onClick={()=>ctx.go(item.id==='training-visa'?'visa/training':'visa/study')}>签证材料与领区查询</button>}<External href={item.url}>{item.source}</External></>}
 {!item.id.startsWith('mine-')&&<button className="minor" onClick={async()=>{const s=location.origin+location.pathname+'#'+('degree'in item?'study':'company'in item?'jobs':'word'in item?'learn':'life')+'/view/'+encodeURIComponent(item.id);try{await navigator.clipboard.writeText(s);ctx.notify('链接已复制')}catch{window.prompt('复制链接',s)}}}>复制分享链接</button>}
 </div>
}
export function Links({items}:{items:typeof dualLinks}){
 return <div className="links">{items.map(r=><article key={r.title}><External href={r.url}>{r.title}</External><p>{r.text}</p></article>)}</div>
}
export function Stories({feed}:{feed:Feed|undefined}){
 if(!feed)return null
 return <Section title={sourceNames[feed.source]} icon={<Newspaper/>} action={<External href={sources[feed.source]}>原站</External>}>
 <div className="news">{feed.stories.map(x=><a key={x.url} href={x.url} target="_blank" rel="noopener noreferrer"><small>{x.date}</small><span lang="de">{x.title}</span></a>)}</div></Section>
}
export function FeedStatus({feeds,failed,refresh,busy}:{feeds:Feed[],failed:string[],refresh:()=>void,busy:boolean}){
 return <div className="form"><p>下列时间为各列表最后成功读取的时间，按本机时区显示。刷新仅更新招聘列表与资讯，30 分钟内会复用同一来源的数据。精选岗位、院校条件与办事指南按原文整理，申请或办理前请核对官网。</p>
 <div className="stamps">{feeds.map(f=><div key={f.source}><External href={sources[f.source]}>{sourceNames[f.source]}</External><small>{new Date(f.updated).toLocaleString('zh-CN',{hour12:false})} · {f.jobs.length+f.stories.length} 条 {failed.includes(f.source)?' · 保留上次内容':''}</small></div>)}</div>
 <button className="primary" onClick={refresh} disabled={busy}><RefreshCw className={busy?'spin':''} size={18}/>{busy?'正在联系来源':'立即刷新'}</button></div>
}

const sections=[
 ['arrive','行前与办事','行前准备','办事手续','各地登记','中国领事','离德回国'],
 ['house','租房与合同','租房安家','合同维权'],
 ['food','吃喝与购物','日常购物','家居日用','吃喝玩乐'],
 ['travel','交通与驾车','交通出行','出行驾车'],
 ['health','健康与求助','医疗健康','身心健康','权益求助'],
 ['work','校园与职场','校园职场','求职就业','工资税务'],
 ['community','社区与家庭','家庭育儿','社区文化']
]
export function Directory({ctx,kind,feeds,guides,refreshButton}:{ctx:Context,kind:number,feeds:Feed[],guides:Guide[],refreshButton:ReactNode}){
 const {route}=ctx,job=kind===2,uni=kind===3,life=kind===4
 const [q,Q]=useState(''),[f,F]=useState<string[]>(()=>{if(job&&route==='language')return ['','','','已明确等级']
 const preset:Record<string,string>={dual:'双元大学',ausbildung:'职业培训',bachelor:'本科',master:'硕士'}
 return preset[route]?[preset[route]]:[]}),[limit,L]=useState(12),[group,G]=useState(life?sections.find(x=>x[0]===route)?.[0]||'':''),[match,Match]=useState(''),[sort,Sort]=useState('默认排序')
 const tabs=job?[['','查找岗位'],['schools','合作院校'],['routes','路径选择']]:uni?[['','查找专业'],['process','申请流程'],['news','留学资讯']]:[['','生活指南'],['saved','我的清单'],['news','德国新闻']]
 const tab=Math.max(tabs.findIndex(t=>t[0]===route),0)
 const allowed=sections.find(s=>s[0]===group)?.slice(2)
 const filters=job?[['全部类型','职业培训','双元大学'],['全部行业',...unique(ctx.jobs.map(x=>x.sector))],['全部城市',...unique(ctx.jobs.map(x=>cityName(x.city))).sort()],['德语要求','已明确等级',...unique(ctx.jobs.map(x=>x.level)).sort()],['全部来源','精选岗位','动态岗位'],['合作学校',...unique(ctx.jobs.map(x=>x.school)).sort()]]:uni?[['全部学位','本科','硕士'],['授课语言','英语','德语','英德双语'],['全部城市',...unique(universities.map(x=>x.city)).sort((a,b)=>a.localeCompare(b,'zh-CN'))],['成绩要求','有硬性分数线','其他选拔条件']]:[['全部分类',...allowed||unique(guides.map(e=>e.category))],['全部进度','进行中','已完成','未开始']]
 function filter(i:number,k:string){const a=[...f];a[i]=k===filters[i][0]?'':k;F(a);L(12);if(i===3)Match('')}
 function reset(){F([]);Q('');L(12);G('');Match('');Sort('默认排序')}
 const checked=(g:Guide)=>g.steps.filter((_,i)=>ctx.p.checked.includes(g.id+'-'+i)).length
 const check=(values:string[])=>values.every((v,i)=>!f[i]||v===f[i]||(f[i]==='已明确等级'&&i===3&&v!=='未注明'))
 const jobs=ctx.jobs.filter(x=>check([x.kind,x.sector,cityName(x.city),x.level,/^(db-\d|az-)/.test(x.id)?'动态岗位':'精选岗位',x.school])&&(!match||(levels.indexOf(x.level)>0&&levels.indexOf(x.level)<=levels.indexOf(match))))
 if(sort==='最早开始')jobs.sort((a,b)=>a.start.localeCompare(b.start))
 if(sort==='临近截止')jobs.sort((a,b)=>(keyDates[a.id]||'z').localeCompare(keyDates[b.id]||'z'))
 if(sort==='德语要求从低到高')jobs.sort((a,b)=>(a.level==='未注明'?'z':a.level).localeCompare(b.level==='未注明'?'z':b.level))
 const hits:Entity[]=(job?jobs:uni?universities.filter(u=>check([u.degree,u.lang,u.city,u.threshold?'有硬性分数线':'其他选拔条件'])):guides.filter(g=>(!allowed||allowed.includes(g.category))&&check([g.category,!checked(g)?'未开始':checked(g)===g.steps.length?'已完成':'进行中'])&&(!tab||checked(g)>0||ctx.p.saved.includes(g.id)))).filter(x=>matches(x,q))
 const schoolNames=unique(ctx.jobs.filter(j=>j.school!=='未注明').map(j=>j.school))
 const selectTab=(s:string)=>{reset();ctx.go((job?'jobs':uni?'study':'life')+(s?'/'+s:''))}
 return <><Title n={kind}>{job?<button className="primary" onClick={()=>ctx.open('tracker')}>我的申请</button>:uni?<button className="primary" onClick={()=>ctx.open('calc')}><Calculator size={18}/>申请模拟器</button>:<button className="primary" onClick={()=>ctx.open('budget')}><Wallet size={18}/>生活费预算</button>}</Title>
 <div className="line tabline"><div className="switch">{tabs.map(([s,t],i)=><button className={tab===i?'chosen':''} aria-pressed={tab===i} key={t} onClick={()=>selectTab(s)}>{t}</button>)}</div><div className="line">
 <button className="minor" onClick={()=>life?ctx.open('journey'):uni?ctx.open('tracker'):ctx.open('plan')}>{life?'赴德路线清单':uni?'我的申请':'德语进度规划'}</button>{refreshButton}</div></div>
 {tab===0||life&&tab===1?<><section className="filters panel">
 <Field value={q} set={s=>{Q(s);L(12)}} placeholder={job?'搜索岗位、城市、企业或合作学校':uni?'搜索学校、专业或申请条件':'搜索生活问题，如住址登记、退瓶、方便面'}/>
 {life&&!tab&&<div className="categories"><button className={!group?'chosen':''} onClick={()=>{G('');F([]);L(12)}}>全部主题</button>{sections.map(([s,t])=><button key={s} className={group===s?'chosen':''} onClick={()=>{G(group===s?'':s);F([]);L(12)}}>{t}</button>)}</div>}
 <div className="filterrow">{filters.map((options,i)=><Select key={options[0]} value={f[i]||options[0]} label={options[0]} options={options} change={v=>filter(i,v)}/>)}
 {job&&<><Select options={['按我的水平匹配',...levels.slice(1).map(x=>'我已达到 '+x)]} value={match?'我已达到 '+match:'按我的水平匹配'} label="按我的水平匹配" change={x=>{Match(x.startsWith('我已')?x.slice(-2):'');filterLanguage()}}/><Select label="排序" options={['默认排序','最早开始','临近截止','德语要求从低到高']} value={sort} change={s=>{Sort(s);L(12)}}/></>}
 <button className="minor" onClick={reset}>重置筛选</button></div>
 {match&&<small>仅显示企业明确注明德语等级且不高于 {match} 的岗位，学历、证书与签证条件需另行核实。</small>}</section>
 <div className="info"><span><b>{hits.length} {job?'个岗位':uni?'个专业':'篇指南'}</b>　{job?'企业要求与签证条件可能不同，投递前请核对原文。':uni?'请以当季简章中的语言和前置课程要求为准。':tab?'收藏指南或勾选步骤后，可在这里继续。':'可勾选步骤，保存自己的办事进度。'}</span>
 {life?<button className="minor" onClick={()=>ctx.open(guides.find(x=>x.id==='health-help')!)}>紧急求助</button>:<button className="minor" onClick={()=>ctx.go(job?'visa/training':'visa/study')}>准备签证</button>}</div>
 <div className="cards">{hits.slice(0,limit).map(e=><article key={e.id} className="panel listing">
 <div className="line">{'company'in e?<Logo job={e}/>:<span className="badge">{'degree'in e?e.degree:typ(e)}</span>}<Save item={e} ctx={ctx}/></div>
 <button className="cardmain" onClick={()=>ctx.open(e)}>{'company'in e?<><h3>{e.title}</h3><p>{e.company}</p><small lang="de">{e.de}</small><div className="tags"><span>{e.kind}</span><span>{cityName(e.city)}</span><span>德语 {e.level}</span></div><small>开始 · {e.start}</small>{keyDates[e.id]&&<small className="deadline">截止 · {keyDates[e.id]}</small>}</>:'degree'in e?<><h3>{e.school}</h3><p>{e.subject}</p><small>{e.level}</small><div className="tags"><span>{e.city}</span><span>{e.lang}</span>{e.threshold&&<span>德制 ≤ {e.threshold.toFixed(1)}</span>}</div><small>{e.selection}</small></>:'steps'in e?<><h3>{e.title}</h3><p>{e.summary}</p><small>清单 {checked(e)} / {e.steps.length} · {e.source}</small></>:null}</button>
 {('company'in e||'degree'in e)&&<div className="line cardfoot"><CompareButton ctx={ctx} item={e}/><button className="minor" onClick={()=>ctx.open(e)}>查看详情</button></div>}
 </article>)}</div>
 {hits.length>limit&&<button className="more soft" onClick={()=>L(limit+12)}>显示更多 · 还有 {hits.length-limit} 条</button>}
 {!hits.length&&<div className="empty"><p>{life&&tab?'暂无符合条件的清单，先到生活指南中勾选或收藏。':'没有符合条件的内容，请减少筛选条件或更换关键词。'}</p><button className="soft" onClick={()=>selectTab('')}>{life&&tab?'浏览生活指南':'查看全部'}</button></div>}
 {!life&&<CompareBar ctx={ctx}/>}</>:
 tab===1?<div className="split"><Section title={job?'与招聘对应的学校':'申请路线'}>{job?<><p>从已明确合作学校的岗位出发。培训学校与学位授予院校的入学要求不同。</p>{schoolNames.map(s=><details key={s}><summary>{s}</summary>{ctx.jobs.filter(j=>j.school===s).map(j=><button className="task" key={j.id} onClick={()=>ctx.open(j)}>{j.title} · {j.company}<small>德语 {j.level}</small></button>)}</details>)}</>:<><p>先确认学历与课程，再查 APS 审核、申请渠道和各校截止日。</p><Links items={uniLinks}/></>}</Section>
 <Section title={job?'合作院校与申请入口':'申请实用工具'}>{job?<Links items={dualLinks}/>:<div className="form"><button className="primary" onClick={()=>ctx.open('calc')}>换算我的成绩</button><button className="soft" onClick={()=>ctx.open('letter/uni')}>向学校咨询</button><button className="soft" onClick={()=>ctx.open('tracker')}>跟进申请与截止日</button><button className="minor" onClick={()=>ctx.go('visa/study')}>准备签证</button></div>}</Section></div>:
 job?<div className="dashboard"><Section icon={<BriefcaseBusiness/>} title="双元职业培训"><p>Ausbildung 通常在企业实训并在职业学校上课，目标是取得职业资格。先按职业方向找企业，准备德文简历、求职信、毕业证明与语言材料。</p><button className="primary gapbutton" onClick={()=>ctx.go('jobs/ausbildung')}>查找职业培训岗位</button><Links items={dualLinks.slice(-2)}/></Section><Section icon={<GraduationCap/>} title="双元大学"><p>Duales Studium 把高校学位课程与企业实践结合。一般要同时满足高校入学资格和企业招聘条件，部分项目还可同时取得职业资格。</p><button className="primary gapbutton" onClick={()=>ctx.go('jobs/dual')}>查找双元大学岗位</button><Links items={dualLinks.slice(0,2)}/></Section></div>:<Stories feed={feeds.find(x=>x.source===(uni?'daad':'news'))}/>}</>
 function filterLanguage(){const a=[...f];a[3]='';F(a);L(12)}
}
