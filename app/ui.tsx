'use client'
import {useEffect,useRef,useState,type ReactNode} from 'react'
import {Bookmark,X,Volume2,Search,ChevronDown,ExternalLink,Star,Check,BookOpen,UserRound,Undo2} from 'lucide-react'
import {lessons} from './dialogues'
import {recorded,SourceLine} from './voice-credits'
import {playGerman} from './audio'
import {type Job} from './jobs'
import {type Uni} from './unis'
import {type Guide} from './life'
import {type Word} from './words'
import {type Review,schedule,stamp,levels} from './logic'

export const direct=()=>typeof document!=='undefined'&&!!document.querySelector('meta[name="deutschweg-direct"]')
export function setDialog(dialog:HTMLDialogElement,on:boolean){
 if(on){
  if(dialog.open)return
  if(typeof dialog.showModal==='function')dialog.showModal()
  else dialog.setAttribute('open','')
 }else if(dialog.open||dialog.hasAttribute('open')){
  if(typeof dialog.close==='function')dialog.close()
  else dialog.removeAttribute('open')
 }
}
export type Opportunity=Job|Uni
export type Application={item:Opportunity,stage:string,date:string,next:string,notes:string,done:number[]}
export type Profile={
 recent?:string[],notes?:Record<string,string>,lastLesson?:string,lastLine?:number,
 applications:Application[],lessons:string[],studyLevel:string,
 track:string,errors:string[],practice:Record<string,number>,updated:number,saved:string[],checked:string[],custom:Word[],history:Record<string,Review>,pinned:Job[],topic:string,limit:number,level:number,target:number,hours:number,log:Record<string,number>,name:string
}
export const initial:Profile={applications:[],lessons:[],studyLevel:"",track:'大学留学',errors:[],practice:{},updated:0,saved:[],checked:[],custom:[],history:{},pinned:[],topic:'全部主题',limit:10,level:0,target:3,hours:8,log:{},name:''}
export type Entity=Job|Uni|Guide|Word
export type Action=(x:Entity|string|null)=>void
export type Context={p:Profile,save:(v:Partial<Profile>)=>void,open:Action,go:(v:string)=>void,star:(v:Entity)=>void,notify:(s:string)=>void,deck:Word[],jobs:Job[],now:number,route:string,compare:Opportunity[],setCompare:(items:Opportunity[])=>void}
export const names=['德途首页','单词复习','双元制','大学留学','德国生活','实用工具','签证申请','听力与跟读','歌德备考','生词本','德汉词典','双语精读']
export const paths=['home','learn','jobs','study','life','tools','visa','listen','exam','notebook','dictionary','reader']
export const headings=['','Deutsch lernen','Ausbildung & Duales Studium','Studium','Leben in Deutschland','Werkzeuge']
export const unique=(a:string[])=>Array.from(new Set(a))
export function Mark(){return <svg width="29" height="29" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M3 4.3c3.4-.4 7.7 1.1 10.9 3.6v20.2A19.4 19.4 0 0 0 3 24.4zM17 8C20 5.7 25.2 3.9 29.2 4.2V13l-12.2 6zM17 22.4l12.2-6v8A23 23 0 0 0 17 28.1z"/></svg>}
export function Avatar(){return <span className="avatar"><UserRound size={27}/></span>}
export function Modal({close,children,title,back,wide=false}:{close:()=>void,children:ReactNode,title:string,back?:()=>void,wide?:boolean}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const node=ref.current!;setDialog(node,true);document.body.style.overflow='hidden'
 const search=node.querySelector<HTMLInputElement>('input[autofocus],.search input[type=search]')
 if(title==='全站搜索')search?.focus()
 return()=>{setDialog(node,false);document.body.style.overflow=''}},[title])
 return <dialog ref={ref} className={wide?'wide':''} aria-label={title} onCancel={e=>{e.preventDefault();if(!ref.current?.querySelector('[data-rescue]'))close()}} onClick={e=>{if(e.target===e.currentTarget&&!ref.current?.querySelector('[data-rescue]'))close()}}><div className="modalbody"><div className="modaltop">{back&&<button className="minor return" onClick={back}>返回</button>}<h2>{title}</h2><button className="square close" onClick={close} aria-label="关闭"><X size={19}/></button></div>{children}</div></dialog>
}
export function Listen({text,ctx,slow=false}:{text:string,ctx:Context,slow?:boolean}){
 return <button className="sound square" aria-label={slow?"慢速播放":"播放德语发音"} title={slow?"慢速播放":"播放德语发音"} onClick={e=>{
 e.stopPropagation()
 playGerman(text,slow?.7:1,undefined,ctx.notify)
 }}>{slow?<span className="slow">0.7×</span>:<Volume2 size={20}/>}</button>
}
export function Save({item,ctx,word=false}:{item:Entity,ctx:Context,word?:boolean}){
 const yes=ctx.p.saved.includes(item.id),Icon=word?Star:Bookmark
 return <button className={'square save '+(yes?'saved':'')} onClick={()=>ctx.star(item)} aria-label={(yes?'取消收藏':'收藏')+label(item)} aria-pressed={yes}><Icon size={20} fill={yes?'currentColor':'none'}/></button>
}
export function Select({value,label,change,options}:{value:string,label:string,change:(s:string)=>void,options:string[]}){
 return <div className="select"><select value={value} aria-label={label} onChange={e=>change(e.target.value)}>{options.map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={16}/></div>
}
export function External({href,children,cls=''}:{href:string,children:ReactNode,cls?:string}){
 return <a className={'external '+cls} target="_blank" rel="noopener noreferrer" href={/^https?:\/\//i.test(href)?href:undefined}>{children}</a>
}
export function Field({value,set,placeholder,focus=false}:{value:string,set:(v:string)=>void,placeholder:string,focus?:boolean}){
 return <label className="search"><Search size={20}/><input autoFocus={focus} aria-label={placeholder} type="search" placeholder={placeholder} value={value} onChange={e=>set(e.target.value)}/></label>
}
export function Logo({job}:{job:Job}){
 const c=job.company
 if(c.startsWith('DB '))return <span className="brand db"><b>DB</b></span>
 if(c.startsWith('BMW'))return <span className="brand"><svg viewBox="0 0 50 50" width="46"><circle cx="25" cy="25" r="23.5" fill="#161d23"/><circle cx="25" cy="25" r="15.5" fill="white"/><path d="M25 10A15 15 0 0 0 10 25H25V40A15 15 0 0 0 40 25H25Z" fill="#338bce"/><g fill="white" fontWeight="700" fontSize="7" textAnchor="middle"><text x="25" y="8.5">M</text><text x="25" y="8.5" transform="rotate(-34 25 25)">B</text><text x="25" y="8.5" transform="rotate(34 25 25)">W</text></g></svg></span>
 if(c.startsWith('Volkswagen'))return <span className="brand"><svg viewBox="0 0 50 50" width="46"><g stroke="#122e56" strokeWidth="3.4" fill="none" strokeLinejoin="round"><circle cx="25" cy="25" r="22"/><path d="m5 16 12 29 8-18 8 18 12-29M16 5l9 18 9-18"/></g></svg></span>
 return <span className="brand initials">{c.slice(0,2)}</span>
}
export function JobLine({item,ctx}:{item:Job,ctx:Context}){return <div className="jobline"><button className="rowbutton" onClick={()=>ctx.open(item)}><Logo job={item}/><span className="details"><b>{item.title}</b><small>{item.company} · {item.city}</small></span></button>{item.level!=='未注明'&&<span className="badge">{item.level}</span>}<Save item={item} ctx={ctx}/></div>}
export function label(e:Entity){return 'word' in e?e.word:'degree' in e?e.school+' · '+e.subject:e.title}
export function typ(e:Entity){return 'word'in e?'德语单词':'degree'in e?'大学留学':'company'in e?e.kind:e.category}
export function desc(e:Entity){return 'word' in e?e.zh+' · '+e.topic:'degree' in e?e.degree+' · '+e.lang+' · '+e.selection:'company'in e?e.company+' · '+e.city+' · '+e.start:e.summary}
const chinesecities:Record<string,string>={Dortmund:'多特蒙德',Koblenz:'科布伦茨',Lübeck:'吕贝克','Frankfurt am Main':'法兰克福',Berlin:'柏林',Hamburg:'汉堡',München:'慕尼黑',Frankfurt:'法兰克福',Ulm:'乌尔姆',Nürnberg:'纽伦堡',Braunschweig:'布伦瑞克',Hannover:'汉诺威',Köln:'科隆',Stuttgart:'斯图加特',Dresden:'德累斯顿',Düsseldorf:'杜塞尔多夫',Leipzig:'莱比锡'}
export function cityName(s:string){return chinesecities[s]?chinesecities[s]+' '+s:s}
export function matches(e:Entity,q:string){
 const norm=(s:string)=>s.toLowerCase().replaceAll('ue','ü').replaceAll('oe','ö').replaceAll('ae','ä').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss')
 const body=norm([label(e),typ(e),desc(e),...Object.values(e),'city'in e?cityName(e.city):'','company'in e?(e.kind==='职业培训'?'Ausbildung':'Duales Studium'):''].join(' '))
 return norm(q.trim()).split(/\s+/).every(w=>body.includes(w))
}
export function Results({items,ctx}:{items:Entity[],ctx:Context}){const [limit,L]=useState(24);return <div className="results">{items.slice(0,limit).map(e=><div key={e.id} className="result"><button onClick={()=>ctx.open(e)}><span className="kicker">{typ(e)}</span><strong>{label(e)}</strong><small>{desc(e)}</small></button><Save ctx={ctx} item={e}/></div>)}{items.length>limit&&<button className="more soft" onClick={()=>L(limit+24)}>再看 {Math.min(24,items.length-limit)} 条</button>}{!items.length&&<p className="empty">没有匹配的内容，试试其他关键词。</p>}</div>}
export function Title({n,children}:{n:number,children?:ReactNode}){return <div className="heading"><div><h1>{names[n]}</h1><p lang="de">{headings[n]}</p></div>{children}</div>}
export function Section({icon,title,action,children,cls=''}:{icon?:ReactNode,title:string,action?:ReactNode,children:ReactNode,cls?:string}){
 return <section className={'panel '+cls}><div className="sectionhead"><h2>{icon}{title}</h2>{action}</div>{children}</section>
}
export function queue(ctx:Context){
 const {p,deck,now}=ctx,today=stamp(new Date(now))
 const filtered=deck.filter(w=>(!p.studyLevel||w.level===p.studyLevel)&&((p.topic==='全部主题'&&!/^(phrase-|audio-)/.test(w.id))||p.topic==='生词本复习'||w.topic===p.topic||p.topic==='收藏单词'&&p.saved.includes(w.id)||w.level===p.topic))
 const due=filtered.filter(w=>p.history[w.id]?.due<=now).sort((a,b)=>p.history[a.id].due-p.history[b.id].due)
 const learned=filtered.filter(w=>p.history[w.id]?.first===today).length
 const done=filtered.filter(w=>p.history[w.id]?.seen===today&&p.history[w.id].done).length
 const waiting=filtered.filter(w=>p.history[w.id]?.seen===today&&!p.history[w.id].done&&p.history[w.id].due>now)
 const fresh=filtered.filter(w=>!p.history[w.id]).slice(0,Math.max(0,p.limit-learned))
 return {items:[...due,...fresh],done,waiting,filtered,due:due.length,fresh:fresh.length}
}
function useRatingGesture(enabled:boolean,submit:(rating:number)=>void){
 const start=useRef<{x:number,y:number,t:number,id:number,width:number}|null>(null)
 const block=useRef(false)
 const reset=(el:HTMLElement)=>{
  start.current=null
  el.style.removeProperty('--slide-card')
  el.style.removeProperty('--turn-card')
  el.style.removeProperty('--swipe-power')
  delete el.dataset.dragging
 }
 return {
  onPointerDown(e:React.PointerEvent<HTMLDivElement>){
   block.current=false
   if(!enabled||e.button!==0||!e.isPrimary||(e.target as HTMLElement).closest('button,a,input'))return
   start.current={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId,width:e.currentTarget.clientWidth}
  },
  onPointerMove(e:React.PointerEvent<HTMLDivElement>){
   const p=start.current,el=e.currentTarget
   if(!p||p.id!==e.pointerId)return
   const x=e.clientX-p.x,y=e.clientY-p.y
   if(Math.abs(y)>10&&Math.abs(y)>Math.abs(x)){block.current=true;reset(el);return}
   if(Math.abs(x)<7&&!block.current)return
   block.current=true
   if(!el.hasPointerCapture(e.pointerId))el.setPointerCapture(e.pointerId)
   const amount=Math.min(Math.abs(x)/Math.min(p.width*.22,105),1)
   el.dataset.dragging=x>0?'right':'left'
   el.style.setProperty('--slide-card',Math.sign(x)*Math.min(Math.abs(x)*.72,p.width*.6)+'px')
   el.style.setProperty('--turn-card',Math.sign(x)*amount*4.5+'deg')
   el.style.setProperty('--swipe-power',String(amount))
  },
  onPointerUp(e:React.PointerEvent<HTMLDivElement>){
   const p=start.current,el=e.currentTarget
   if(!p||p.id!==e.pointerId)return
   const dx=e.clientX-p.x,dy=e.clientY-p.y
   const distance=Math.abs(dx)
   const fast=distance>42&&distance/Math.max(1,e.timeStamp-p.t)>.6
   const accepted=distance>Math.min(p.width*.22,105)||fast
   reset(el)
   if(enabled&&accepted&&distance>Math.abs(dy)*1.35){
    block.current=true
    submit(dx>0?2:0)
   }
  },
  onPointerLeave(e:React.PointerEvent<HTMLDivElement>){if(start.current&&!e.currentTarget.hasPointerCapture(e.pointerId))reset(e.currentTarget)},
  onPointerCancel(e:React.PointerEvent<HTMLDivElement>){reset(e.currentTarget)},
  onLostPointerCapture(e:React.PointerEvent<HTMLDivElement>){if(start.current)reset(e.currentTarget)},
  onClickCapture(e:React.MouseEvent<HTMLDivElement>){
   if(block.current&&e.detail!==0){e.preventDefault();e.stopPropagation();block.current=false}
  }
 }
}
const audioLines=lessons.filter(l=>l.kind==='真人原声').flatMap(l=>l.lines.map(([de,zh],i)=>({de,zh,path:'listen/'+l.id+'/'+i,tokens:de.toLowerCase().split(/[^a-zäöüß-]+/)})))
export function Flash({ctx,home=false}:{ctx:Context,home?:boolean}){
 const {p,save}=ctx,{items,done,waiting,filtered}=queue(ctx)
 const w=items[0],total=items.length+done+waiting.length
 const actual=w&&!recorded(w.word)&&audioLines.find(v=>v.tokens.includes(w.word.replace(/^(der|das|die|sich) /,'').toLowerCase()))
 const [flipped,setFlipped]=useState('')
 const [prev,U]=useState<{id:string,h?:Review,current:Review,t:string,rating:number}|null>(null)
 const back=!!w&&flipped===w.id
 const zone=useRef<HTMLDivElement>(null)
 const available=prev&&prev.current===p.history[prev.id]
 const rated=useRef('')
 function undo(){
  if(!prev||!available)return
  const history={...p.history}
  if(prev.h)history[prev.id]=prev.h;else delete history[prev.id]
  save({history,log:{...p.log,[prev.t]:Math.max(0,(p.log[prev.t]||0)-1)}})
  rated.current='';U(null);setFlipped(prev.id)
 }
 function rate(i:number){
  if(!w||!back||rated.current===w.id)return
  rated.current=w.id
  const t=stamp(),history={...p.history,[w.id]:schedule(p.history[w.id],i)}
  U({id:w.id,h:p.history[w.id],current:history[w.id],t,rating:i})
  save({history,log:{...p.log,[t]:(p.log[t]||0)+1}})
  setFlipped('')
 }
 const gesture=useRatingGesture(back,rate)
 useEffect(()=>{rated.current=''},[w?.id,back])
 useEffect(()=>{
  function keys(e:KeyboardEvent){
   const target=e.target as HTMLElement
   if(e.defaultPrevented||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||document.querySelector('dialog[open],.mobilemenu,.mega')||target.isContentEditable||/INPUT|SELECT|TEXTAREA|BUTTON|A|AUDIO|SUMMARY/.test(target.tagName))return
   const rect=zone.current?.getBoundingClientRect()
   if(!rect||rect.bottom<80||rect.top>innerHeight-60||home&&(rect.top>innerHeight*.72||rect.bottom<innerHeight*.3))return
   if(e.key.toLowerCase()==='z'&&available){e.preventDefault();undo();return}
   if(!w)return
   if(e.code==='Space'){e.preventDefault();setFlipped(back?'':w.id)}
   if(back&&['1','2','3','4','ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    rate(e.key==='ArrowLeft'?0:e.key==='ArrowRight'?2:+e.key-1)
   }
  }
  window.addEventListener('keydown',keys);return()=>window.removeEventListener('keydown',keys)
 })
 return <div className={'flashwrap '+(home?'compact':'')} ref={zone}>
 {w?<div className="reviewDesk" key={w.id}>
 <div className={'flash tactileCard'+(back?' exposed':'')} {...gesture} data-enter={prev?prev.rating:''}>
 <div className="flashtop"><span className="level">{w.level}</span><span>{w.topic}</span><Save item={w} ctx={ctx} word/></div>
 <div className={'face '+(back?'turned':'')} onClick={e=>{if(!(e.target as HTMLElement).closest('button,a,details'))setFlipped(back?'':w.id)}}>
 <div className="spoken"><strong lang="de">{w.word}</strong><Listen text={w.word} ctx={ctx}/></div>
 {back&&<b className="answer">{w.zh}</b>}
 {actual?<div className="example" lang="de">{actual.de}<Listen text={actual.de} ctx={ctx}/></div>:w.example&&<div className="example" lang="de">{w.example}{back&&<Listen text={w.example} ctx={ctx}/>}</div>}
 {back&&actual?<div className="translation">{actual.zh} <button className="originalTag" onClick={()=>ctx.go(actual.path)}>原声跟读</button></div>:back&&w.translation&&<div className="translation">{w.translation}</div>}
 {back&&(actual||recorded(w.word))&&<details className="flashSource"><summary>真人录音来源</summary><SourceLine text={actual?actual.de:w.word}/></details>}</div>
 {!back?<button className="primary reveal" onClick={e=>{e.currentTarget.blur();setFlipped(w.id)}}>显示答案 <kbd>空格</kbd></button>:<div className="ratingPad"><div className="ratings">{['重来','困难','良好','简单'].map((x,i)=><button key={x} aria-keyshortcuts={String(i+1)} onClick={()=>rate(i)}>{x}<small>{i?schedule(p.history[w.id],i).days+' 天':'1 分钟'}</small></button>)}</div>
 <div className="swipeHelp"><span>左滑重来</span><span className="keysHelp">按 1 至 4 评分</span><span>右滑良好</span></div></div>}
 <div className="throwLabel" aria-hidden="true"><span>重来</span><span>良好</span></div>
 </div></div>:<div className="flash finish"><BookOpen size={38}/><b>{waiting.length?'稍后再巩固一下':!filtered.length?'这个词组里还没有卡片':'今天的卡片已完成'}</b><span>{waiting.length?'有 '+waiting.length+' 张卡片将在 1 分钟内重新出现。':'可以切换词组，或加入自己的单词。'}</span><button className="primary" onClick={()=>ctx.open('settings')}>选择词组</button></div>}
 <div className="progress"><span>今日进度</span><div role="progressbar" aria-label="今日词卡" aria-valuenow={done} aria-valuemin={0} aria-valuemax={Math.max(total,1)}><i style={{width:(total?100*done/total:0)+'%'}}/></div><b>{done} / {total}</b></div>
 {prev&&available&&<div className="ratingReceipt"><span role="status">{['重来','困难','良好','简单'][prev.rating]} · {prev.current.days?prev.current.days+' 天后':'1 分钟后'}复习</span><button className="minor" onClick={undo} aria-keyshortcuts="z"><Undo2 size={16}/>撤销上次评分</button></div>}</div>
}
export function Status({job,ctx}:{job:Job,ctx:Context}){
 const i=levels.indexOf(job.level)
 return <div className="note"><strong>当前德语 · {levels[ctx.p.level]}</strong><p>{i<0?'该列表没有明确的 CEFR 等级。请核对原文中的 Deutschkenntnisse 和学校要求。':i<=ctx.p.level?'你的自评等级已达到列出的语言要求。请核对认可证书、学历及其他条件。':'目标等级为 '+job.level+'。可以按每周学习时长估算准备时间。'}</p><button className="soft" onClick={()=>{ctx.open(i>ctx.p.level?'plan/'+i:'plan')}}>德语进度规划</button></div>
}
export function Checklist({item,ctx}:{item:Guide,ctx:Context}){
 return <div className="steps">{item.steps.map((s,i)=>{
 const key=item.id+'-'+i,checked=ctx.p.checked.includes(key)
 return <button key={s} role="checkbox" aria-checked={checked} onClick={()=>ctx.save({checked:checked?ctx.p.checked.filter(x=>x!==key):[...ctx.p.checked,key]})}><span className={checked?'done':''}>{checked&&<Check size={16}/>}</span>{s}</button>
 })}</div>
}
