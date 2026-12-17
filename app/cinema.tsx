'use client'
import {useEffect,useRef,useState,type CSSProperties,type PointerEvent} from 'react'
import {Square,ArrowLeft,ArrowRight,ArrowUpRight,Pause,Play} from 'lucide-react'
import {type Context,Section,Save} from './ui'
import {lessons} from './dialogues'
import {stopVoice,playGerman,waveData} from './audio'


const scenes=[
 {key:'castle',place:'Bayern',label:'巴伐利亚',alt:'群山和湖泊之间的巴伐利亚城堡',one:'从德语，',two:'到德国。',sub:'从第一个单词，到在德国生活的每一天。',action:'开始学德语',go:'learn',secondary:'规划赴德路线',more:'@journey'},
 {key:'bahn',place:'Berlin',label:'柏林',alt:'夜幕中的柏林，黄色列车穿过施普雷河',one:'听懂',two:'下一站。',sub:'从一段车站广播开始，听一句，跟一句。',action:'听车站广播',go:'listen/platform',secondary:'探索德国生活',more:'life'},
 {key:'campus',place:'Heidelberg',label:'海德堡',alt:'秋日的大学校园和骑车上课的学生',one:'走进',two:'德国大学。',sub:'筛选专业，换算成绩，准备你的第一份申请。',action:'探索大学专业',go:'study',secondary:'试算我的成绩',more:'@calc'}
]
const cycle=(i:number,n:number)=>(i+n)%n
function useSlide(onStep:(n:number)=>void){
 const point=useRef<{x:number,y:number,id:number}|null>(null)
 return {
 onPointerDown(e:PointerEvent<HTMLElement>){
 if((e.target as HTMLElement).closest('button,a,input,select')||e.button!==0)return
 point.current={x:e.clientX,y:e.clientY,id:e.pointerId}
 },
 onPointerMove(e:PointerEvent<HTMLElement>){
 const p=point.current;if(!p||e.pointerId!==p.id)return
 const dx=e.clientX-p.x,dy=e.clientY-p.y
 if(Math.abs(dy)>20&&Math.abs(dy)>Math.abs(dx)){point.current=null;delete e.currentTarget.dataset.swipe;e.currentTarget.style.removeProperty('--drag');return}
 if(Math.abs(dx)>12){e.currentTarget.dataset.swipe="";if(!e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.style.setProperty('--drag',Math.min(e.currentTarget.clientWidth*.035,Math.max(-e.currentTarget.clientWidth*.035,dx*.28))+'px')}
 },
 onPointerUp(e:PointerEvent<HTMLElement>){
 const p=point.current;point.current=null;delete e.currentTarget.dataset.swipe;e.currentTarget.style.removeProperty('--drag')
 if(!p||p.id!==e.pointerId)return
 const dx=e.clientX-p.x,dy=e.clientY-p.y
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2)onStep(dx>0?-1:1)
 },
 onPointerCancel(e:PointerEvent<HTMLElement>){point.current=null;delete e.currentTarget.dataset.swipe;e.currentTarget.style.removeProperty('--drag')}
 }
}
const goto=(ctx:Context,target:string)=>target.startsWith('@')?ctx.open(target.slice(1)):ctx.go(target)
function SceneSpeech({ctx,lessonId}:{ctx:Context,lessonId:string}){
 const lesson=lessons.find(v=>v.id===lessonId)!
 const [open,toggle]=useState(false),[speaking,speak]=useState(false),[slow,slower]=useState(false)
 const [pos,select]=useState(0),[reveal,show]=useState(false)
 const root=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null)
 const marker=ctx.deck.find(x=>x.id==='audio-'+lesson.id+'-'+pos)
 const [de,cn]=lesson.lines[pos]
 const stop=()=>{stopVoice();speak(false)}
 function close(){toggle(false);stop()}
 function play(n:number,rate=slow){
  select(n);speak(true)
  playGerman(lesson.lines[n][0],rate ? .75 : 1,()=>speak(false),msg=>{speak(false);ctx.notify(msg)})
 }
 useEffect(()=>{
  if(!open)return
  const dismiss=(e:Event)=>{if(!root.current?.contains(e.target as Node))close()}
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){close();trigger.current?.focus({preventScroll:true})}}
  const hide=()=>{if(document.hidden)close()}
  const observer='IntersectionObserver'in window?new IntersectionObserver(([a])=>{if(!a.isIntersecting)close()}):null
  if(root.current)observer?.observe(root.current)
  document.addEventListener('pointerdown',dismiss)
  document.addEventListener('focusin',dismiss)
  document.addEventListener('keydown',escape)
  document.addEventListener('visibilitychange',hide)
  return()=>{observer?.disconnect();document.removeEventListener('pointerdown',dismiss);document.removeEventListener('focusin',dismiss);document.removeEventListener('keydown',escape);document.removeEventListener('visibilitychange',hide)}
 },[open])
 useEffect(()=>()=>stopVoice(),[])
 return <div className="sceneSound" ref={root} onKeyDown={e=>{if(e.key.startsWith('Arrow'))e.stopPropagation()}} onPointerDown={e=>e.stopPropagation()}>
 <button ref={trigger} className={'soundTrigger'+(speaking?' speaking':'')} aria-expanded={open} aria-label={open?'收起场景试听':'听一句德语'} aria-controls={open?'scene-phrase':undefined} onClick={()=>{if(open)return close();toggle(true);play(pos)}}>
 <span aria-hidden="true">{[9,16,23,14,19,10].map((h,k)=><i style={{height:h,animationDelay:-k*.16+'s'}} key={k}/>)}</span>{open?'收起':'听一句'}{!open&&<em>德语</em>}</button>
 {open&&<div id="scene-phrase" role="region" aria-label="场景试听" className="phrasePop">
 <div className="line"><span>{lesson.level} · {lesson.title}</span><span>{pos+1} / {lesson.lines.length}</span></div>
 <div key={pos} className="spokenPhrase" aria-live="polite"><strong lang="de">{de}</strong>
 <button onClick={()=>show(!reveal)} aria-expanded={reveal}>{reveal?cn:'显示中文'}</button></div>
 <div className="phraseTools"><button className="roundPlay" aria-label={speaking?'停止试听':'重播这句'} onClick={()=>speaking?stop():play(pos)}>{speaking?<Square size={15} fill="currentColor"/>:<Play size={18} fill="currentColor"/>}</button>
 <button className="phraseSpeed" aria-pressed={slow} aria-label={slow?'恢复常速':'慢速播放'} onClick={()=>{slower(!slow);play(pos,!slow)}}>{slow?'0.75×':'1×'}</button>
 {marker&&<Save ctx={ctx} item={marker}/>}
 <button onClick={()=>play(cycle(pos+1,lesson.lines.length))}>下一句</button>
 <button onClick={()=>{stop();ctx.go('listen/'+lesson.id)}}>练整段</button></div>
 </div>}</div>
}
export function Landing({ctx}:{ctx:Context}){
 const [i,I]=useState(0),[dir,D]=useState(1)
 const panel=useRef<HTMLElement>(null),scene=scenes[i]
 const next=(n:number)=>{if(n!==i){D(n<i?-1:1);I(n)}}
 const step=(n:number)=>{D(n);I(t=>cycle(t+n,scenes.length))}
 const drag=useSlide(step)
 useEffect(()=>{
 const el=panel.current!,m=matchMedia('(prefers-reduced-motion: reduce)')
 let raf=0
 function draw(){
 raf=0
 const r=el.getBoundingClientRect()
 if(m.matches||r.bottom<0)return
 const p=Math.min(1,Math.max(0,-r.top/r.height))
 el.style.setProperty('--pan',p.toFixed(4))
 }
 const update=()=>{if(!raf)raf=requestAnimationFrame(draw)}
 const mouse=(e:globalThis.PointerEvent)=>{
 if(m.matches||e.pointerType!=='mouse')return
 const x=e.clientX/innerWidth-.5;el.style.setProperty('--mx',String(x))
 }
 const reset=()=>el.style.setProperty('--mx','0')
 update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);el.addEventListener('pointermove',mouse);el.addEventListener('pointerleave',reset)
 return()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);el.removeEventListener('pointermove',mouse);el.removeEventListener('pointerleave',reset)}
 },[])
 return <section ref={panel} className={'panorama '+scene.key} aria-label="德国风景与学习入口" aria-roledescription="轮播" tabIndex={0} {...drag} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}>
 <div className="panFrame" aria-hidden="true">{scenes.map((s,n)=><div key={s.key} className={'panLayer '+s.key+(i===n?' activeScene':'')}><picture><source media="(max-width:600px)" srcSet={'/'+s.key+'-small.webp'}/><img src={'/'+s.key+'.webp'} alt={s.alt} fetchPriority={n===0?'high':'low'} loading={n===0?'eager':'lazy'} draggable={false}/></picture></div>)}</div>
 <div className="panCopy" key={i} aria-live="polite" aria-atomic="true" style={{'--dir':dir} as CSSProperties}>
 <h1><span>{scene.one}</span><span>{scene.two}</span></h1>
 <p>{scene.sub}</p><div className="panCtas"><button className="panPrimary" onClick={()=>goto(ctx,scene.go)}>{!i&&Object.keys(ctx.p.history).length?'继续学习':scene.action}</button>
 <button className="panSecondary" onClick={()=>goto(ctx,scene.more)}>{scene.secondary}</button></div>
 </div>
 <div className="panBottom">
 <div className="panIndex"><div>{scenes.map((s,n)=><button key={s.key} aria-label={'切换到'+s.label} aria-pressed={n===i} onClick={()=>next(n)}/>)}</div><span key={i} lang="de">{scene.place}</span></div>
 <SceneSpeech key={scene.key} ctx={ctx} lessonId={['cafe','platform','campus'][i]}/>
 <div className="panArrows"><button onClick={()=>step(-1)} aria-label="上一幅德国风景"><ArrowLeft/></button><button onClick={()=>step(1)} aria-label="下一幅德国风景"><ArrowRight/></button></div>
 </div></section>
}
const journeys=[
 ['德语学习','Deutsch','language','单词、听写和语法','learn',[['复习词卡','learn'],['浏览词库','learn/library'],['语法训练','learn/grammar']]],
 ['听力跟读','Hören','bahn','把生活对话听清楚','listen',[['影子跟读','listen'],['听力测验','listen/quiz'],['情景对话','listen/dialogue']]],
 ['德国生活','Alltag','living','住房、交通与医疗','life',[['落地办事','life/arrive'],['租房搬家','life/house'],['超市购物','life/food']]],
 ['大学留学','Studium','campus','查专业，评估条件','study',[['选择专业','study'],['成绩换算','@calc'],['申请清单','@journey']]],
 ['签证入境','Einreise','castle','按目的和领区准备','visa',[['确定签证','visa'],['材料清单','@check'],['停留试算','@stay']]],
 ['歌德备考','Prüfung','university','听说读写分项训练','exam',[['分级练习','exam'],['阅读训练','exam/read'],['德语小测','@test']]],
 ['双元制','Ausbildung','training','读双元大学或职业培训','jobs',[['职业培训','jobs/ausbildung'],['双元大学','jobs/dual'],['合作院校','jobs/schools']]]
] as const
export function Chapters({ctx}:{ctx:Context}){
 const [i,I]=useState(0),[dir,D]=useState(1)
 const el=useRef<HTMLElement>(null),buttons=useRef<(HTMLButtonElement|null)[]>([])
 const x=journeys[i]
 function select(n:number,sign=n>i?1:-1){
 if(n===i)return
 I(n);D(sign)
 const b=buttons.current[n]
 if(b&&innerWidth<=840){const list=b.parentElement!;list.scrollTo({left:b.offsetLeft-(list.clientWidth-b.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 }
 const move=(n:number)=>select(cycle(i+n,journeys.length),n)
 const swipe=useSlide(move)
 useEffect(()=>{
 const node=el.current!,media=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0
 function paint(){
 frame=0
 const r=node.getBoundingClientRect()
 if(r.top>innerHeight*1.1||r.bottom<0||media.matches)return
 const pos=Math.max(-1,Math.min(1,(r.top+r.height*.5-innerHeight*.5)/innerHeight))
 node.style.setProperty('--scroll',String(pos))
 }
 const watch=()=>{if(!frame)frame=requestAnimationFrame(paint)}
 window.addEventListener('scroll',watch,{passive:true});watch()
 return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',watch)}
 },[])
 return <section className="chapters" id="discover" ref={el} aria-label="探索德途">
 <div className="wrap"><div className="chapTitle"><h2>今天想做什么？</h2><div><button aria-label="上一项" onClick={()=>move(-1)}><ArrowLeft/></button><button aria-label="下一项" onClick={()=>move(1)}><ArrowRight/></button></div></div>
 <div className="chapLayout">
 <div className="chapIndex" aria-label="选择板块">{journeys.map(([t,de],n)=><button key={t} ref={b=>{buttons.current[n]=b}} onClick={()=>select(n)} onKeyDown={e=>{if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const k=cycle(n+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1),journeys.length);select(k);buttons.current[k]?.focus({preventScroll:true})}}} aria-pressed={i===n}><span>0{n+1}</span><strong>{t}</strong><i lang="de">{de}</i><ArrowUpRight/></button>)}</div>
 <div className="chapWindow" {...swipe} onPointerMove={e=>{swipe.onPointerMove(e);if(e.pointerType==='mouse'){const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--cx',String((e.clientX-b.x)/b.width-.5));e.currentTarget.style.setProperty('--cy',String((e.clientY-b.y)/b.height-.5))}}} onPointerLeave={e=>{e.currentTarget.style.setProperty('--cx','0');e.currentTarget.style.setProperty('--cy','0')}}>
 <div className="chapSlide" data-art={x[2]} key={x[2]} style={{'--dir':dir} as CSSProperties}>
 <img src={'/'+x[2]+'.webp'} loading="lazy" draggable={false} alt=""/>
 <button className="chapGo" aria-label={'进入'+x[0]} onClick={()=>ctx.go(x[4])}><ArrowUpRight/></button>
 <div className="chapSub"><div className="chapInfo"><span lang="de">{x[1]}</span><h3>{x[3]}</h3></div>
 <div className="chapLinks">{x[5].map(([title,to])=><button key={to} className="chapLink" onClick={()=>goto(ctx,to)}>{title}</button>)}</div></div></div>
 </div></div></div></section>
}
export function QuickListen({ctx}:{ctx:Context}){
 const [sel,S]=useState(0),[show,V]=useState(false),[playing,P]=useState(false)
 const l=lessons[sel],line=l.lines[0]
 const stop=()=>{stopVoice();P(false)}
 useEffect(()=>()=>stopVoice(),[])
 return <Section cls="quickListen" title="每日听力" action={<button className="minor" onClick={()=>{stop();ctx.go('listen/'+l.id)}}>练习整段 <ArrowUpRight size={15}/></button>}>
 <div className="miniAudio"><span>{l.level} · {l.title}</span><div className={playing?'sampleBars playing':'sampleBars'} aria-hidden="true">{waveData(line[0]).points.filter((_,n)=>n%2===0).map((height,n)=><i key={n} style={{height:5+.43*height+'px',animationDelay:(n%9)*-.09+'s'}}/>)}</div><button className="miniPlay" aria-label={playing?'停止示范':'播放示范'} onClick={()=>{if(playing)return stop();P(true);playGerman(line[0],1,()=>P(false),s=>{P(false);ctx.notify(s)})}}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button>
 {show?<div className="miniText"><b lang="de">{line[0]}</b><p>{line[1]}</p></div>:<p>先听一句，猜猜对方说了什么。</p>}</div>
 <div className="line"><button className="minor" onClick={()=>V(!show)}>{show?'隐藏原文':'显示双语原文'}</button><button className="minor" onClick={()=>{stop();V(false);S((sel+1)%lessons.length)}}>换个场景 <ArrowRight size={16}/></button></div></Section>
}
