'use client'
import {useState} from 'react'
import {CalendarDays,Check,Files,Plus,Scale,X} from 'lucide-react'
import {type Application,type Opportunity,type Context,Select,External,label,cityName,typ} from './ui'
import {universities} from './unis'
import {stamp} from './logic'

const stages=['准备材料','已提交','面试或测试','收到录取','已结束']
const lists=[
 ['核对岗位、学校与申请时间','准备德语简历和求职信','整理毕业证明与成绩单','核实语言要求、学历认可和其他证明','提交并保存申请回执','记录面试时间和后续回复'],
 ['核对当季简章和申请渠道','确认入学资格和前置课程','查证适用的 APS 与材料审核流程','准备成绩单、学历和语言证明','按要求提交并保存回执','跟进录取与注册时限']
]
const isUni=(item:Opportunity)=>'degree' in item
export const keyDates:Record<string,string>={'charite-pflege':'2027-01-05','bam-data':'2026-12-31','munich-law':'2027-01-15','munich-florist':'2027-01-31','munich-stage':'2027-01-17','munich-tiefbau':'2027-01-17'}
export const active=(id:string,start:string,day:string)=>(!keyDates[id]||keyDates[id]>=day)&&(!/^20/.test(start)||start>=day.slice(0,start.length))
export function TrackButton({ctx,item}:{ctx:Context,item:Opportunity}){
 const yes=ctx.p.applications.some(a=>a.item.id===item.id)
 return <button className="soft" onClick={()=>ctx.open('apply/'+item.id)}>{yes?<Files size={17}/>:<Plus size={18}/>}{yes?'查看申请进度':'加入申请计划'}</button>
}
export function CompareButton({ctx,item}:{ctx:Context,item:Opportunity}){
 const yes=ctx.compare.some(x=>x.id===item.id)
 return <button className="minor" aria-pressed={yes} onClick={()=>{
 if(yes)return ctx.setCompare(ctx.compare.filter(x=>x.id!==item.id))
 if(ctx.compare.length>=3)return ctx.notify('一次最多比较 3 个，请先移除一项。')
 ctx.setCompare([...ctx.compare,item])
 }}>{yes?<Check size={16}/>:<Scale size={16}/>}{yes?'已选对比':'加入对比'}</button>
}
export function Compare({ctx}:{ctx:Context}){
 const list=ctx.compare,uni=isUni(list[0])
 const rows=uni?['学校','专业','学位','城市','授课语言','语言条件','成绩门槛','选拔方式','申请要求']:['企业','岗位','类型','城市','方向','开始时间','企业德语','合作学校','申请说明']
 const values=list.map(e=>'degree'in e?[e.school,e.subject,e.degree,e.city,e.lang,e.level,e.threshold?'德制不高于 '+e.threshold:'无可直接比较的分数线',e.selection,e.requirements]:[e.company,e.title,e.kind,cityName(e.city),e.sector,e.start,e.level,e.school,e.detail])
 return <div className="form"><small>可左右滑动表格。请在原文中确认当季要求。</small><div className="tablewrap"><table className="compare"><tbody>
 {rows.map((row,i)=><tr key={row}><th scope="row">{row}</th>{values.map((v,k)=><td key={list[k].id}>{v[i]}</td>)}</tr>)}
 <tr><th scope="row">下一步</th>{list.map(x=><td key={x.id}><button className="minor" onClick={()=>ctx.open(x)}>查看详情</button><TrackButton item={x} ctx={ctx}/></td>)}</tr>
 </tbody></table></div></div>
}
export function CompareBar({ctx}:{ctx:Context}){
 const {compare,setCompare,open}=ctx
 if(!compare.length)return null
 return <div className="comparebar"><div>{compare.map(x=><button key={x.id} title={'移除'+label(x)} onClick={()=>setCompare(compare.filter(y=>y.id!==x.id))}><span>{'degree'in x?x.school:x.title}</span><X size={15}/></button>)}</div><button className="primary" disabled={compare.length<2} onClick={()=>open('compare')}>{compare.length<2?'再选一项':'比较 '+compare.length+' 项'}</button><button aria-label="清空对比" className="square" onClick={()=>setCompare([])}><X size={18}/></button></div>
}
const title=(o:Opportunity)=>'degree'in o?o.school+' · '+o.subject:o.company+' · '+o.title
function dateHint(date:string,stage:string,now:number){
 if(stage===stages[4]||!date)return ''
 const diff=Math.round((Date.parse(date)-Date.parse(stamp(new Date(now))))/86400000)
 return diff===0?'今天':diff<0?'已过 '+(-diff)+' 天':'还有 '+diff+' 天'
}
export function download(name:string,content:string,type:string){
 const href=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}))
 const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),10000)
}
function calendar(a:Application){
 const escape=(s:string)=>s.replace(/([\\;,])/g,'\\$1').replace(/[\r\n]+/g,'\\n')
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Deutschweg//Application//CN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+a.item.id+'-'+a.date+'@deutschweg','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z'),'DTSTART;VALUE=DATE:'+a.date.replaceAll('-',''),'SUMMARY:'+escape((a.next||'跟进申请')+' · '+title(a.item)),'URL:'+a.item.url,'END:VEVENT','END:VCALENDAR','']
 const fold=(line:string)=>{let n=0,s='';for(const c of line){const l=new TextEncoder().encode(c).length;if(n+l>74){n=1;s+='\r\n '}n+=l;s+=c}return s}
 download('德途申请-'+a.date+'.ics',lines.map(fold).join('\r\n'),'text/calendar')
}
export function ApplicationForm({ctx,id}:{ctx:Context,id:string}){
 const {p,save,open,notify}=ctx
 const old=p.applications.find(x=>x.item.id===id)
 const item=[...ctx.jobs,...universities,...p.pinned,...ctx.compare].find(x=>x.id===id)||old?.item
 const [stage,S]=useState(old?.stage||stages[0]),[next,N]=useState(old?.next||''),[date,D]=useState(old?.date??keyDates[id]??''),[notes,T]=useState(old?.notes||''),[done,C]=useState<number[]>(old?.done||[]),[removing,R]=useState(false)
 if(!item)return <p>未找到这个申请，请返回列表。</p>
 const tasks=lists[Number(isUni(item))]
 const left=p.applications.filter(a=>a.item.id!==id)
 const a={stage,next,date,notes,done,item}
 function commit(){
 if(left.length>=80)return notify('可同时跟进 80 个申请，请先整理已结束的记录。')
 save({applications:[a,...left]});open('tracker');notify('已保存申请进度')
 }
 return <div className="form"><div><h3>{title(item)}</h3><External href={item.url}>查看原文</External></div>
 <div className="pair"><label>申请阶段<Select label="申请阶段" value={stage} options={stages} change={S}/></label><label>截止日或跟进日<input type="date" value={date} onChange={e=>D(e.target.value)}/></label></div>
 <label>下一步<input placeholder="例如，补交语言证明" value={next} maxLength={80} onChange={e=>N(e.target.value)}/></label>
 <small>日期请按原文核对。加入计划仅作个人记录，不会向企业或学校投递。</small>
 <strong>申请清单 · {done.length} / {tasks.length}</strong>
 <div className="steps">{tasks.map((s,i)=><button key={s} role="checkbox" aria-checked={done.includes(i)} onClick={()=>C(done.includes(i)?done.filter(k=>k!==i):[...done,i])}><span className={done.includes(i)?'done':''}>{done.includes(i)&&<Check size={16}/>}</span>{s}</button>)}</div>
 <label>备注<textarea rows={3} value={notes} maxLength={600} placeholder="不要填写证件、账号或其他敏感信息" onChange={e=>T(e.target.value)}/></label>
 <button className="primary" onClick={commit}>保存申请进度</button>
 {date&&<button className="minor" onClick={()=>calendar(a)}><CalendarDays size={17}/>下载日历事项 (.ics)</button>}
 {old&&(removing?<div className="note"><p>确认移除这条申请？清单和备注也将一并移除。</p><div className="line"><button className="minor" onClick={()=>R(false)}>保留</button><button className="danger" onClick={()=>{save({applications:left});open('tracker');notify('已移除这条申请')}}>确认移除</button></div></div>:<button className="danger" onClick={()=>R(true)}>移除此申请</button>)}
 </div>
}
export function Tracker({ctx}:{ctx:Context}){
 const [stage,S]=useState('全部阶段')
 const items=ctx.p.applications.filter(a=>stage==='全部阶段'||a.stage===stage).sort((a,b)=>Number(a.stage===stages[4])-Number(b.stage===stages[4])||(a.date||'z').localeCompare(b.date||'z'))
 return <div className="form">
 <div className="line"><button className="soft" onClick={()=>ctx.go('jobs')}>查找岗位</button><button className="soft" onClick={()=>ctx.go('study')}>查找大学专业</button></div>
 {ctx.p.applications.length?<><Select options={['全部阶段',...stages]} value={stage} change={S} label="按申请阶段筛选"/>
 {items.map(a=><div key={a.item.id} className="trackrow">
 <button onClick={()=>ctx.open('apply/'+a.item.id)}><small>{a.stage} · {typ(a.item)} · {a.done.length} / 6 项</small><h3>{title(a.item)}</h3>
 {a.next&&<p>{a.next}</p>}{a.date&&<span>{a.date}　{dateHint(a.date,a.stage,ctx.now)}</span>}
 </button><div className="line"><button className="minor" onClick={()=>ctx.open(a.item)}>查看详情</button><button className="minor" onClick={()=>ctx.open('apply/'+a.item.id)}>更新进度</button></div></div>)}
 {!items.length&&<p>这个阶段还没有申请。</p>}</>:<div className="empty"><Files/><h3>从一个感兴趣的项目开始。</h3><p>在岗位或专业详情中选择“加入申请计划”，就可以在这里跟进材料、面试和截止日。</p></div>}
 </div>
}
