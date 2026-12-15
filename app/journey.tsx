'use client'
import {Check,MapPinned} from 'lucide-react'
import type {Context} from './ui'
import {allGuides as guides} from './all'
const routes=['大学留学','职业培训','双元大学','日常生活']
export function Journey({ctx}:{ctx:Context}){
 const {p,save,open}=ctx
 const track=routes.indexOf(p.track)
 const stages=[
 {name:'行前与申请',ids:[['aps','study-visa','dorm'],['soc-cv','soc-cover','soc-interview','training-visa'],['aps','soc-cv','soc-interview','dorm'],[]][track]},
 {name:'出发之前',ids:['insurance','flat-check','food-customs','train']},
 {name:'落地与安家',ids:['handover','anmeldung','sim','bank','tax-id','rundfunk']},
 {name:'校园与职场',ids:[['enrollment','residence','dw-mensa','dw-re-enroll','campus-support'],['first-day','soc-pay','soc-shift','letters'],['enrollment','first-day','dw-re-enroll','campus-support'],['letters','soc-pay']][track]},
 {name:'熟悉日常生活',ids:['supermarket','de-ticket','pfand','doctor','recycling','soc-asia','dw-tandem','soc-friends']}
 ]
 return <div className="form"><div className="categories">{routes.map(t=><button className={p.track===t?'chosen':''} key={t} onClick={()=>save({track:t})}>{t}</button>)}</div>
 <div className="note">{[
 '先查目标专业，再确认高校入学资格、APS 路径与材料期限。各校申请窗口不同。',
 '从企业培训岗位出发，核对工作地点、职业学校和合同安排。投递前确认接受境外申请。',
 '同时核对高校入学资格与企业合同。请向使领馆说明课程的实际结构，按个案确认签证类别。',
 '先从住处、合同和医疗保障开始。签证与居留条件请按实际身份向主管机关核实。'
 ][track]} {track!==3&&<button className="minor" onClick={()=>ctx.go(track?'jobs':'study')}>{track?'查找岗位与院校':'查找大学专业'}</button>}</div>
 <button className="soft" onClick={()=>ctx.go(['visa/study','visa/training','visa/dual','visa'][track])}>查看签证与领区清单</button>
 <small>按需要选用以下清单。勾选过的步骤会同步到“我的清单”，地方示例请核对所在城市的要求。</small>
 {stages.filter(s=>s.ids.length).map(stage=><div key={stage.name}><h3>{stage.name}</h3>{stage.ids.map(id=>{const g=guides.find(x=>x.id===id)!
 const n=g.steps.filter((_,i)=>p.checked.includes(id+'-'+i)).length
 return <button key={id} className="task journey" onClick={()=>open(g)}><span>{n===g.steps.length?<Check size={18}/>:<MapPinned size={18}/>}{g.title}</span><small>{n} / {g.steps.length}</small></button>})}</div>)}</div>
}
