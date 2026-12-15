'use client'
import {useState} from 'react'
import {Check,Download,MapPin,Plus,CalendarDays} from 'lucide-react'
import {type Context,External,Section,Select} from './ui'
import {visas,national,schengen,shortFAQ,faq,embassy,checklist,groups,provinces,district,countStay} from './visas'
import {download} from './tracker'
import {allGuides} from './all'

export function Stay(){
 const [dates,D]=useState([['','']]),[inDay,I]=useState(''),[out,O]=useState('')
 const result=countStay(dates,inDay,out)
 function field(label:string,v:string,set:(s:string)=>void){return <label>{label}<input type="date" value={v} onChange={e=>set(e.currentTarget.value)}/></label>}
 return <div className="form"><p>按任意连续 180 天最多短停 90 天试算，入境日和出境日都计入。仅用于普通申根短期访问。</p>
 <strong>此前在申根区的短停记录</strong><small>填写本次计划入境前 179 天内涉及的所有申根短停，未去过可留空。重叠日期只算一次。</small>
 {dates.map(([a,b],i)=><div key={i}><div className="pair">{field('入境日',a,v=>D(dates.map((d,j)=>j===i?[v,b]:d)))}{field('离境日',b,v=>D(dates.map((d,j)=>j===i?[a,v]:d)))}</div>
 {dates.length>1&&<button className="minor" onClick={()=>D(dates.filter((_,j)=>j!==i))}>移除该段</button>}</div>)}
 <button className="soft" onClick={()=>D([...dates,['','']])}><Plus size={16}/>添加一段行程</button>
 <strong>接下来计划出行</strong><div className="pair">{field('计划入境',inDay,I)}{field('计划离境',out,O)}</div>
 {result?<div className="estimate" aria-live="polite"><small>本次 {result.length} 天 · 行程中连续 180 天内最多短停</small><strong>{result.peak} 天</strong><span>{result.over?'从 '+result.over+' 起出现超过 90 天的情况，请调整行程。':'在所填日期内未超过 90 天。'}</span></div>:inDay&&out?<small role="alert">请检查日期是否完整、顺序正确，过去的行程应在本次之前结束。计划行程最多计算 366 天。</small>:null}
 <small>还需核对签证贴纸上的可停留天数、入境次数和有效期。持长期签证或居留许可等特殊情况请向主管机关确认。日期仅在此页计算。</small>
 <External href="https://home-affairs.ec.europa.eu/policies/schengen/schengen-visas/short-stay-calculator_en">欧盟委员会官方计算器</External><External href={shortFAQ}>德国驻华使领馆 · 短停算法</External></div>
}
function Funds({id}:{id:string}){
 const [amount,A]=useState(''),[months,M]=useState(id==='study'?'12':'1')
 const norm:Record<string,[number,string]>={study:[992,'已获录取的留学生，限制提款账户首年参考额为 11,904 欧元。奖学金和符合要求的担保等另行核实。'],applicant:[1091,'留学申请人请按实际居留阶段和主管机关要求确认资金证明期限。'],training:[822,'以下按企业培训净额估算。每月毛额 1,048 欧元或净额 822 欧元是企业培训的参考标准。学校制培训请另查每月净额 959 欧元对应的要求。'],seek:[1091,'寻找培训岗位期间按月估算，正式培训阶段另计。'],chance:[1091,'以找工作期间的生活保障为例，请核实自己的证明期限。']}
 if(id==='blue')return <p>2026 年常规税前年薪门槛为 50,700 欧元。符合条件的紧缺职业或近三年获得相应学历的新入行者等，可能适用 45,934.20 欧元的较低标准，并涉及就业局批准。请确认申请当年的规定。</p>
 if(!norm[id])return null
 const [min,caption]=norm[id],ok=amount!==''&&+amount>=0&&Number.isInteger(+months)&&+months>=1&&+months<=12
 return <div className="form"><p>{caption}</p><strong>2026 年参考 · € {min} / 月</strong>
 <label>{id==='training'?'每月培训净收入（欧元）':'每月已有的可证明资金（欧元）'}<input type="number" min="0" value={amount} placeholder="例如 500" onChange={e=>A(e.target.value)}/></label>
 <label>试算月数<input type="number" min="1" max="12" value={months} onChange={e=>M(e.target.value)}/></label>
 {ok?<div className="note">按所填数据，{months} 个月参考差额为 € {(Math.max(0,min-Number(amount))*Number(months)).toFixed(2)}</div>:amount&&<small>请填写非负金额和 1 到 12 之间的整数月份。</small>}
 <small>只作预算参考，所填金额不会保存。证明方式、可抵扣项目与覆盖期以主管机关确认的要求为准。跨年申请请查当年标准。</small>
 </div>
}
export function VisaCenter({ctx}:{ctx:Context}){
 const start=visas.find(v=>v.id===ctx.route)||visas[0]
 const [id,I]=useState(start.id),[province,P]=useState('选择常住地')
 const v=visas.find(x=>x.id===id)!,short=v.group===4
 function select(id:string){I(id);history.replaceState(null,'','#visa/'+id)}
 const list=checklist(v),office=district(province),source=short?schengen:national
 const key=(i:number)=>'visa-'+id+'-'+i
 const checked=(i:number)=>ctx.p.checked.includes(key(i))
 const done=list.filter((_,i)=>checked(i)).length
 function exportList(){
 download('德途-'+v.name+'.txt',[v.name,v.description,...list.map((s,i)=>(checked(i)?'[✓] ':'[ ] ')+s),v.url,source,short?shortFAQ:faq,'内容整理于 2026 年 12 月，请以官方当期须知为准。'].join('\r\n\r\n'),'text/plain')
 }
 return <><div className="heading"><div><h1>签证与入境</h1><p>Visum & Einreise</p></div><button className="primary" onClick={()=>ctx.open('stay')}><CalendarDays size={18}/>申根停留试算</button></div>
 <div className="visaintro"><p>按赴德目的查看准备清单。适用于在中国大陆常住的中国护照持有人，其他情况请查 <External href="https://visa.diplo.de/">官方签证导航</External>。</p></div>
 <div className="switch visa-switch">{groups.map((g,i)=><button key={g} className={v.group===i?'chosen':''} aria-pressed={i===v.group} onClick={()=>select(visas.find(x=>x.group===i)!.id)}>{g}</button>)}</div>
 <div className="split visa"><div>
 <Section title="你准备去德国做什么？">
 <div className="form"><Select value={v.name} label="赴德目的" options={visas.filter(x=>x.group===v.group).map(x=>x.name)} change={s=>select(visas.find(x=>x.name===s)!.id)}/>
 <p>{v.description}</p><div className="line"><h3>我的准备清单</h3><span className="badge">{done} / {list.length}</span></div>
 <div className="steps">{list.map((step,i)=><button role="checkbox" key={key(i)} aria-checked={checked(i)} onClick={()=>ctx.save({checked:checked(i)?ctx.p.checked.filter(s=>s!==key(i)):[...ctx.p.checked,key(i)]})}><span className={checked(i)?'done':''}>{checked(i)&&<Check size={16}/>}</span>{step}</button>)}</div>
 <button className="soft" onClick={exportList}><Download size={17}/>下载这份清单</button>
 <small>站内只保存勾选进度，无需上传护照、银行证明或其他文件。清单用于准备，具体材料和签发决定以使领馆为准。</small>
 </div></Section>
 <Section title="申请与原文"><div className="form"><External href={v.url} cls="primary">查看本类别官方说明</External>
 {source!==v.url&&<External href={source}>{short?'短期逗留与 VFS 预约说明':'长期居留与分类材料下载'}</External>}
 {!short&&<External href="https://digital.diplo.de/">德国外交部在线申请通道</External>}
 <External href={short?'https://videx.diplo.de/':'https://videx-national.diplo.de/'}>VIDEX · {short?'短期':'长期'}申请表</External>
 {['study','applicant','dual','phd'].includes(id)&&<External href="https://www.aps.org.cn/">APS 留德人员审核部</External>}
 <small>在线填表、递交和预约是不同环节。请通过官方说明确认你的类别可用的通道，避免重复递交。</small></div>
 </Section></div>
 <aside><Section title="确认领区" icon={<MapPin/>}><div className="form">
 <Select value={province} label="中国大陆常住地" change={P} options={['选择常住地',...Object.values(provinces).flat().sort((a,b)=>a.localeCompare(b,'zh-CN'))]}/>
 {office?<div className="note"><b>{office==='北京'?'德国驻华大使馆 · 北京':'德国驻'+office+'总领事馆'}</b><p>{short?'德国为主要目的地时，按当前常住地查看服务商的签证中心和预约方式。':office==='上海'&&['study','applicant'].includes(id)?'留学、留学预备和大学交流项目原则上经 APS 递交。艺术音乐、部分奖学金及其他例外详见领馆说明。':office==='北京'&&['study','applicant','phd'].includes(id)?'请查看北京签证处当前的等候名单与线上申请安排。':'请按主管领馆当前说明确认递交地点和预约方式。'}</p></div>:<p>请按主要居住、学习或工作的地点选择。户籍地可能与主管领区不同。</p>}
 <External href={faq}>领区划分及例外情况</External></div></Section>
 <Section title="费用与资金"><div className="form"><p>{short?'申根签证通常为成人 90 欧元，签证中心服务费另计。':'长期签证通常为成人 75 欧元，未满 18 岁 37.50 欧元。'} 减免、汇率与支付方式请看当期须知。</p><External href={short?shortFAQ:faq}>官方费用说明</External>
 <Funds id={id} key={id}/></div></Section>
 <Section title={short?'出发前':'入境后'}><div className="links">
 {short?<button className="task" onClick={()=>ctx.open('stay')}>试算申根区短期停留</button>:['anmeldung','insurance',...(['study','applicant'].includes(id)?['enrollment','residence']:['bank','tax-id'])].map(id=>{const g=allGuides.find(x=>x.id===id)!;return <button className="task" key={id} onClick={()=>ctx.open(g)}>{g.title}</button>})}
 <External href={embassy}>签证与入境总目录</External><small>内容整理于 2026 年 12 月。办理前请核对官方最新规定。</small></div></Section>
 </aside></div></>
}
