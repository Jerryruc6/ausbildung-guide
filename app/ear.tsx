'use client'
import {useState,useEffect,useRef} from 'react'
import {ChevronLeft,ArrowRight,Bookmark,Check,X,Play,Volume2,RotateCcw,Headphones} from 'lucide-react'
import {originals} from './radio'
import {ReadLine} from './read-line'
import {SourceLine,hasClip,toggleClip} from './voice-credits'
import {type Context,unique,Select} from './ui'
import {playGerman,type VoiceControls} from './audio'
import {stamp} from './logic'
import data from './ear-data.json'

const bank=data as Record<string,string[][]>
type Clip=typeof originals[number]
type Question={clip:Clip,answer:string,choices:string[]}
const all='全部场景'
function mix<T>(items:T[]){
 const out=items.slice()
 for(let i=out.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[out[i],out[j]]=[out[j],out[i]]
 }
 return out
}
function question(clip:Clip):Question{
 const words=bank[clip.lesson][clip.n]
 return {clip,answer:words[0],choices:mix(words)}
}
export function Ear({ctx}:{ctx:Context}){
 const {p}=ctx
 const [level,L]=useState('全部'),[topic,S]=useState(()=>originals.find(r=>typeof window!=='undefined'&&r.lesson===location.hash.split('/')[2])?.topic||all)
 const [size,N]=useState(5),[round,R]=useState<Question[]>([]),[i,I]=useState(0),[answers,A]=useState<string[]>([])
 const [hint,H]=useState(false),[active,V]=useState(''),[error,E]=useState('')
 const voice=useRef<VoiceControls|null>(null),locked=useRef(false),meter=useRef<HTMLDivElement>(null),frame=useRef(0)
 const key=stamp()+'-原声辨词'
 const subset=originals.filter(c=>level==='全部'||level===c.level)
 const pool=subset.filter(c=>topic===all||topic===c.topic)
 const wrong=originals.filter(c=>p.errors.includes(c.id)),saved=originals.filter(c=>hasClip(p.saved,c.de,c.id))
 const q=round[i],row=q?.clip,pick=answers[i],miss=round.filter((t,j)=>answers[j]&&t.answer!==answers[j])
 const preview=pool[0]
 function stop(){
  cancelAnimationFrame(frame.current);voice.current?.stop();V('');E('')
 }
 function play(c:Clip,rate=1){
  stop()
  const done=()=>{cancelAnimationFrame(frame.current);V('');if(meter.current)meter.current.style.clipPath='inset(0)'}
  V(c.id+'-'+rate)
  voice.current=playGerman(c.de,rate,done,s=>{done();E(s)},0,done)
  const tick=()=>{
   const at=voice.current?.clock()
   if(meter.current)meter.current.style.clipPath='inset(0 '+(at?100-100*at.sec/at.length:100)+'% 0 0)'
   frame.current=requestAnimationFrame(tick)
  }
  frame.current=requestAnimationFrame(tick)
 }
 function reset(){
  stop();R([]);A([]);I(0);H(false);locked.current=false;window.scrollTo({top:0})
 }
 function begin(items:Clip[],limit=size){
  if(!items.length)return
  const next=mix(items).slice(0,limit).map(question)
  reset();R(next);play(next[0].clip)
 }
 function submit(choice:string){
  if(!q||pick||locked.current)return
  locked.current=true
  A([...answers,choice])
  ctx.save({errors:choice===q.answer?p.errors.filter(x=>x!==row.id):unique([...p.errors,row.id]),practice:{...p.practice,[key]:(p.practice[key]||0)+1}})
 }
 function next(){
  if(!pick||!locked.current)return
  locked.current=false;stop();I(i+1);H(false);window.scrollTo({top:0})
  if(round[i+1])play(round[i+1].clip)
 }
 useEffect(()=>()=>{cancelAnimationFrame(frame.current);voice.current?.stop()},[])
 useEffect(()=>{
  if(!q)return
  const press=(e:KeyboardEvent)=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.isComposing||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT|A|SUMMARY/.test((e.target as HTMLElement).tagName))return
   if(/^[123]$/.test(e.key)&&!pick){e.preventDefault();submit(q.choices[+e.key-1])}
   if((e.target as HTMLElement).tagName==='BUTTON')return
   if(e.code==='Space'){e.preventDefault();play(row)}
   if(e.key==='Enter'&&pick){e.preventDefault();next()}
  }
  window.addEventListener('keydown',press)
  return()=>window.removeEventListener('keydown',press)
 })
 function sample(c:Clip){
  const bars=<>{c.wave.points.map((n,j)=><i key={j} style={{height:Math.max(5,n)+'%'}}/>)}</>
  return <div className="earControls">
   <button className="earPlay" onClick={()=>play(c)} aria-label={q?'重听原声':'试听原声'}>{active===c.id+'-1'?<Volume2/>:<Play size={20} fill="currentColor"/>}</button>
   <div className="earMeter" aria-hidden="true"><div>{bars}</div><div ref={meter} key={c.id} className="earFill">{bars}</div></div>
   <button className="earSlow" aria-pressed={active===c.id+'-0.8'} onClick={()=>play(c,.8)}>0.8× 慢听</button>
  </div>
 }
 const savedNow=row&&hasClip(p.saved,row.de,row.id)
 const result=round.length>0&&!q
 return <div className="earRoom">
 <div className="heading"><div><button className="backStudio" onClick={()=>ctx.go('listen')}><ChevronLeft size={15}/>听力与跟读</button><h1>原声辨词</h1></div>
 {round.length?<button className="minor" onClick={reset}>重新选题</button>:<button className="minor" onClick={()=>ctx.go('listen/radio')}><Headphones size={17}/>原声随身听</button>}</div>
 {error&&<p role="alert">{error}</p>}
 {!round.length&&<div className="earCard">
 <div className="earHero"><div className="earLine"><span>{originals.length} 句真人录音</span><span>今日已练 {p.practice[key]||0} 题</span></div>
 <h2>听一句，选出缺少的词。</h2>
 {sample(preview)}
 <div className="earLine"><span>试听 · {preview.topic}</span><span>{preview.voice}</span></div></div>
 <div className="earBody">
 <div className="earSet">{['全部','A1','A2','B1'].map(l=><button key={l} aria-pressed={l===level} onClick={()=>{stop();L(l);S(all)}}>{l}</button>)}</div>
 <div className="earLine"><Select label="辨词场景" options={[all,...unique(subset.map(r=>r.topic))]} change={t=>{stop();S(t)}} value={topic}/><small>共 {pool.length} 题</small></div>
 <div className="earSet">{[5,10,20].map(n=><button key={n} aria-pressed={size===n} onClick={()=>N(n)}>{n} 题</button>)}</div>
 <button className="earNext" onClick={()=>begin(pool)}>开始练习 · {Math.min(size,pool.length)} 题 <ArrowRight size={19}/></button>
 <div className="earShort"><button disabled={!wrong.length} onClick={()=>begin(wrong)}><RotateCcw size={16}/>练错题 {wrong.length}</button><button disabled={!saved.length} onClick={()=>begin(saved)}><Bookmark size={16}/>我的收藏 {saved.length}</button></div>
 </div></div>}
 {q&&<div className="earCard" key={row.id}>
 <div className="earHero">
 <div className="earLine"><span>{row.level} · {row.topic}</span><span>{i+1} / {round.length}</span></div>
 <div className="earTrack">{round.map((t,j)=><i key={t.clip.id} className={answers[j]?answers[j]===t.answer?'hit':'miss':i===j?'here':''}/>)}</div>
 <div className="earSentence" lang="de">{pick?<ReadLine ctx={ctx} text={row.de} mark={q.answer} before={stop}/>:<>{row.de.split(q.answer)[0]}<span aria-label="待填词" className="earBlank"/>{row.de.split(q.answer)[1]}</>}</div>
 <div className="earHint">{pick||hint?row.zh:<button onClick={()=>H(true)}>看中文提示</button>}</div>
 {sample(row)}
 </div>
 <div className="earBody">
 <div className="earLine"><b role="status">{!pick?'你听到了哪个词？':pick===q.answer?'听对了！':'正确答案是 '+q.answer}</b>
 {pick?<button aria-label={savedNow?'取消收藏本句':'收藏本句'} aria-pressed={savedNow} onClick={()=>ctx.save({saved:toggleClip(p.saved,row.de,row.id)})}><Bookmark size={19} fill={savedNow?'currentColor':'none'}/></button>:<small>{row.voice}</small>}</div>
 <div className="earChoices">{q.choices.map((x,j)=><button lang="de" key={x} disabled={!!pick} onClick={()=>submit(x)} className={!pick?'':x===q.answer?'right':x===pick?'wrong':''}><span>{j+1}</span>{x}{pick&&x===q.answer?<Check size={19}/>:x===pick?<X size={19}/>:null}</button>)}</div>
 {pick?<button className="earNext" onClick={next}>{i+1===round.length?'查看成绩':'下一题'} <ArrowRight size={19}/></button>:<small className="earNote">选词后可点原句查词，答错的句子会加入错题本。</small>}
 <details className="radioCredit"><summary>原声与例句来源</summary><SourceLine text={row.de}/></details>
 </div></div>}
 {result&&<div className="earCard">
 <div className="earHero"><span>本轮答对</span><h2>{round.length-miss.length} / {round.length} 题</h2><span>{miss.length?'再听一遍，留意标出的词。':'全部答对了！'}</span></div>
 <div className="earBody">
 {miss.length>0&&<button className="earNext" onClick={()=>begin(miss.map(t=>t.clip),miss.length)}>再练本轮错题 · {miss.length} 题 <RotateCcw size={17}/></button>}
 <button className={miss.length?'minor':'earNext'} onClick={()=>begin(pool)}>换一组 <ArrowRight size={17}/></button>
 {round.map(({clip:c,answer},j)=><div className="earReview" key={c.id}><button aria-label={'重听第 '+(j+1)+' 句'} onClick={()=>play(c)}>{active===c.id+'-1'?<Volume2/>:<Play size={16}/>}</button><div>
 {answers[j]!==answer&&<small>你选了 {answers[j]} · 原词是 {answer}</small>}
 <ReadLine ctx={ctx} mark={answer} text={c.de} before={stop}/><p>{c.zh}</p><details className="radioCredit"><summary>本句来源</summary><SourceLine text={c.de}/></details>
 </div></div>)}
 </div></div>}
 </div>
}
