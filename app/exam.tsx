'use client'
import {useEffect,useState} from 'react'
import {BookOpen,Check,Clock3,Headphones,Mic,PenLine} from 'lucide-react'
import {exams} from './exams'
import {type Context,External,Section,Listen,unique} from './ui'
import {stopVoice} from './audio'
import {Recorder} from './studio'
import {stamp} from './logic'
import {download} from './tracker'

const skill=['阅读','听力','写作','口语']
const introductions=['阅读原文并完成两道选择题。','先听完整段落，再选择答案。','根据提示写下德语短文。','围绕题目表达，分段录音自查。']
type Paper=typeof exams[number]
export function Exam({ctx}:{ctx:Context}){
 const [i,I]=useState(Math.max(0,exams.findIndex(x=>x.level===ctx.route))),[started,S]=useState(ctx.route==='read'?0:-1),[timed,T]=useState(true)
 const e=exams[i]
 const score=(k:string)=>ctx.p.practice['exam-'+k]
 return <><div className="heading"><div><h1>歌德备考</h1><p>Goethe-Zertifikat · A1 – C2</p></div><External cls="primary" href="https://www.goethe.de/ins/cn/zh/spr/prf.html">官方考试与报名</External></div>
 {started<0?<><div className="line tabline"><div className="switch">{exams.map((x,j)=><button key={x.level} aria-pressed={i===j} className={i===j?'chosen':''} onClick={()=>I(j)}>{x.level}</button>)}</div><button className="minor" onClick={()=>ctx.open('test')}>选择练习起点</button></div>
 <div className="split"><Section title={e.level+' · '+e.title}><div className="form">
 <p>用一套原创短测练习听、读、写、说。可以计时完成整套，也可以只选一项。</p>
 <div className="examSkills">{[BookOpen,Headphones,PenLine,Mic].map((Icon,k)=><button key={k} onClick={()=>S(k)}><Icon/><b>{skill[k]}</b><small>{introductions[k]}</small></button>)}</div>
 <div className="line"><button className="toggler" role="switch" aria-checked={timed} onClick={()=>T(!timed)}><i/>计时模式</button><small>{e.mins} 分钟 · 站内练习时长</small></div>
 <button className="primary" onClick={()=>S(4)}>开始 {e.level} 综合短测</button>
 <small>单项练习不限时。题量、时长和评分仅适用于本站练习。正式考试结构、样题和报名信息请查看歌德学院。</small>
 </div></Section>
 <aside><Section title="官方练习材料"><div className="form"><External href={e.url}>{e.level} 官方样卷与音频</External><External href="https://www.goethe.de/ins/de/zh/prf/exc.html">A1 至 C2 全部资料</External><External href="https://www.goethe.de/en/spr/prf/ueb/bpf.html">无障碍在线练习</External></div></Section>
 <Section title="综合短测记录">{exams.map((x,n)=><button key={x.level} className="task" onClick={()=>I(n)}><span>{x.level} · {x.title}</span><small>{score(x.level)===undefined?'未练习':'听读 '+score(x.level)+' / 4'}</small></button>)}</Section></aside></div></>:<Test key={i+'-'+started} ctx={ctx} paper={e} part={started} close={()=>S(-1)} timed={started===4&&timed}/>}</>
}
function Test({ctx,paper:e,part,timed,close}:{ctx:Context,paper:Paper,part:number,timed:boolean,close:()=>void}){
 const full=part===4
 const [page,P]=useState(full?0:part),[answers,A]=useState<string[]>([]),[written,W]=useState(''),[notes,N]=useState(''),[review,R]=useState(false),[confirm,C]=useState(''),[checks,K]=useState<string[]>([])
 const [choices]=useState(()=>e.questions.map(q=>{const a=q.slice(1,4),n=Math.floor(Math.random()*3);return a.slice(n).concat(a.slice(0,n))}))
 const [end]=useState(()=>Date.now()+e.mins*60000),[left,L]=useState(e.mins*60)
 const index=full?[0,1,2,3]:part===0?[0,1]:part===1?[2,3]:[]
 const score=index.filter(k=>e.questions[k][1]===answers[k]).length
 const words=written.trim()?written.trim().split(/\s+/).length:0
 useEffect(()=>{if(!timed||review)return;const t=setInterval(()=>L(Math.max(0,Math.ceil((end-Date.now())/1000))),500);return()=>clearInterval(t)},[timed,end,review])
 useEffect(()=>{if(left===0&&!review)submit()},[left])
 useEffect(()=>()=>{stopVoice()},[])
 function submit(){
 if(review)return
 C('');R(true);stopVoice()
 const today=stamp()+'-备考'
 ctx.save({practice:{...ctx.p.practice,[today]:(ctx.p.practice[today]||0)+1,...(full?{['exam-'+e.level]:score}:{})},lessons:unique([...ctx.p.lessons,'exam-'+e.level+'-'+part])})
 window.scrollTo(0,0)
 }
 function switchTo(j:number){stopVoice();P(j);C('');window.scrollTo(0,0)}
 const question=(k:number)=>{const q=e.questions[k]
 return <div className="exam-question" key={k}><b lang="de">{q[0]}</b><div className="choices" lang="de">{choices[k].map(s=><button aria-pressed={answers[k]===s} key={s} disabled={review} className={review?s===q[1]?'correct':answers[k]===s?'wrong':'':answers[k]===s?'chosen':''} onClick={()=>{const b=[...answers];b[k]=s;A(b)}}>{s}</button>)}</div>{review&&<div className="note"><strong>{!answers[k]?'未作答':answers[k]===q[1]?'回答正确':'需要复习'}</strong><p>{q[4]}</p></div>}</div>}
 const self=(k:number)=><div className="form" key={k}><h3>{skill[k+2]}自评</h3><p>{e.tasks[k][0]}</p><div className="note"><strong>{k?'我的提纲':'我的草稿'}</strong><p style={{whiteSpace:'pre-wrap'}}>{(k?notes:written)||'未填写'}</p></div>
 <div><b>参考表达 {k===1&&<Listen ctx={ctx} text={e.tasks[k][1]}/>}</b><p lang="de">{e.tasks[k][1]}</p></div>
 <div className="steps">{e.tasks[k].slice(2).map(t=><button role="checkbox" key={t} aria-checked={checks.includes(t)} onClick={()=>K(checks.includes(t)?checks.filter(x=>x!==t):[...checks,t])}><span className={checks.includes(t)?'done':''}>{checks.includes(t)&&<Check size={15}/>}</span>{t}</button>)}</div></div>
 return <div className="test-wrap"><Section title={e.level+' · '+(review?'练习复盘':e.title)} action={timed&&!review?<span className="clock"><Clock3 size={16}/>{Math.floor(left/60)}:{String(left%60).padStart(2,'0')}</span>:<button className="minor" onClick={()=>review?close():C('exit')}>返回备考</button>}>
 {review?<div className="form">{left===0&&<p>练习时间已到，已按当前答案交卷。</p>}
 {index.length>0&&<div className="estimate"><small>客观题答对</small><strong>{score} / {index.length}</strong><small>只针对本组原创练习，写作和口语可自行复盘。</small></div>}
 {(full||part===0)&&<details open><summary>阅读原文</summary><p lang="de">{e.read}<Listen text={e.read} ctx={ctx}/></p>{[0,1].map(question)}</details>}
 {(full||part===1)&&<details open><summary>听力文本</summary><p lang="de">{e.audio}<Listen text={e.audio} ctx={ctx}/><Listen text={e.audio} slow ctx={ctx}/></p>{[2,3].map(question)}</details>}
 {(full||part===2)&&self(0)}{(full||part===3)&&self(1)}
 {(written||notes)&&<button className="soft" onClick={()=>download(e.level+'练习.txt',[e.title,e.tasks[0][0],written,e.tasks[1][0],notes].join('\r\n\r\n'),'text/plain')}>下载我的草稿</button>}
 <External href={e.url}>继续练习官方样卷</External><button className="primary" onClick={close}>完成复盘</button></div>:<div className="form">
 {full&&<div className="switch">{skill.map((s,j)=><button className={page===j?'chosen':''} key={s} onClick={()=>switchTo(j)}>{s}</button>)}</div>}
 {page===0?<><p className="passage" lang="de">{e.read}</p>{[0,1].map(question)}</>:page===1?<><div className="note"><b>播放听力，可以重复收听</b><Listen ctx={ctx} text={e.audio}/></div>{[2,3].map(question)}</>:page===2?<><h3>{e.tasks[0][0]}</h3><textarea aria-label="我的德语作文" lang="de" value={written} onChange={x=>W(x.target.value)} rows={10} maxLength={6000} spellCheck={false}/><small>约 {words} 词 · 草稿仅保留到本次练习结束</small></>:<><h3 lang="de">{e.tasks[1][0]}</h3><textarea lang="de" aria-label="口语提纲" value={notes} rows={3} placeholder="记下关键词，尝试口头作答" onChange={x=>N(x.target.value)}/><Recorder/><small>请在离开此题前回听。每次可录一小段，切换题目或提交会清除录音。</small></>}
 {confirm?<div className="note"><p>{confirm==='exit'?'退出会清空本次答题和草稿。':'确认提交本次练习？未完成的题目会保留为空。'}</p><div className="line"><button className="minor" onClick={()=>C('')}>继续作答</button><button className="primary" onClick={confirm==='exit'?close:submit}>{confirm==='exit'?'退出练习':'确认交卷'}</button></div></div>:<div className="line"><button className="minor" onClick={()=>C('exit')}>退出练习</button><button className="primary" onClick={()=>full&&page<3?switchTo(page+1):C('submit')}>{full&&page<3?'继续'+skill[page+1]:'提交练习'}</button></div>}</div>}</Section></div>
}
