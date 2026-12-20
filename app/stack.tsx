'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ChevronLeft,ChevronRight,Maximize2,RotateCw,Volume2} from 'lucide-react'
import {queue,Save,type Context} from './ui'
import {words} from './words'
import {playGerman} from './audio'
import {createDeck} from './deck-3d'
const motionOK=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches
export function Stack({ctx,large=false}:{ctx:Context,large?:boolean}){
 const [offset,shift]=useState(0),[turned,flip]=useState(false),[ready,readyFlag]=useState(false)
 const {items,done,waiting}=queue(ctx)
 const source=items.length?items:words
 const index=offset%source.length,w=source[index],count=items.length+done+waiting.length
 const board=useRef<HTMLCanvasElement>(null),button=useRef<HTMLButtonElement>(null)
 const engine=useRef<ReturnType<typeof createDeck>>(null),latest=useRef(w),ignored=useRef(false)
 const pt=useRef<{id:number,x:number,y:number,t:number}|null>(null)
 const physics=useRef({x:0,y:0,rx:0,ry:0,turn:0,velocity:0,target:0,active:false,render:()=>{}})
 latest.current=w
 useEffect(()=>{
  const canvas=board.current!,s=physics.current,media=matchMedia('(prefers-reduced-motion:reduce)')
  let frame=0,last=0
  function draw(now:number){
   frame=0
   if(!s.active||!engine.current)return
   const dt=Math.min(1.45,Math.max(.3,(now-last)/16.67));last=now
   if(media.matches){s.turn=s.target;s.velocity=0;s.rx=s.ry=0}
   else{
    s.velocity=(s.velocity+(s.target-s.turn)*.112*dt)*Math.pow(.66,dt)
    s.turn+=s.velocity*dt
    s.rx+=(s.x-s.rx)*Math.min(.145*dt,1);s.ry+=(s.y-s.ry)*Math.min(.145*dt,1)
   }
   engine.current.draw(s.turn,s.rx,s.ry)
   if(!media.matches&&Math.abs(s.turn-s.target)+Math.abs(s.velocity)+Math.abs(s.x-s.rx)+Math.abs(s.y-s.ry)>.001)s.render()
  }
  s.render=()=>{if(s.active&&!frame)frame=requestAnimationFrame(draw)}
  function init(){
   if(!engine.current)try{engine.current=createDeck(canvas,latest.current)}catch{}
   readyFlag(!!engine.current);s.render()
  }
  const seen='IntersectionObserver'in window?new IntersectionObserver(([e])=>{s.active=e.isIntersecting;if(s.active)init()}):null
  if(seen)seen.observe(canvas);else{s.active=true;init()}
  const resize='ResizeObserver'in window?new ResizeObserver(s.render):null
  resize?.observe(canvas)
  const lost=(e:Event)=>{e.preventDefault();engine.current=null;readyFlag(false)}
  canvas.addEventListener('webglcontextlost',lost);canvas.addEventListener('webglcontextrestored',init)
  return()=>{s.active=false;seen?.disconnect();resize?.disconnect();cancelAnimationFrame(frame);engine.current?.dispose();engine.current=null;canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('webglcontextrestored',init)}
 },[])
 useEffect(()=>{const s=physics.current;engine.current?.change(w);s.turn=-.23;s.velocity=.017;s.render()},[w.id])
 useEffect(()=>{const s=physics.current;s.target=turned?Math.PI:0;s.render()},[turned,w.id])
 function step(n:number){
  flip(false);shift((index+n+source.length)%source.length)
  const s=physics.current;s.target=0;s.x=s.y=0;s.render()
  if(motionOK())button.current?.animate([{opacity:.6,transform:'translateX('+n*17+'%) rotate('+n*7+'deg) scale(.87)'},{opacity:1,transform:'translateX(0)'}],{duration:370,easing:'cubic-bezier(.16,.88,.25,1)'})
 }
 function reset(){
  const s=physics.current
  s.x=s.y=0;s.target=turned?Math.PI:0;s.render()
  button.current?.style.removeProperty('--slide')
  button.current?.style.removeProperty('--roll')
  button.current?.removeAttribute('data-held')
 }
 const say=()=>playGerman(w.word,1,()=>{},ctx.notify)
 return <section className={'miniStack'+(large?' stackBig':'')} aria-label="立体词卡">
 {!large&&<div className="miniHead"><h2>今日复习</h2><span>{done} / {count}</span><button className="bareIcon" aria-label="放大词卡" title="放大词卡" onClick={()=>ctx.open('cards')}><Maximize2 size={17}/></button></div>}
 <div className="stackRoom">
 <button className="stackControl" ref={button} aria-label={(turned?w.zh:w.word)+'，点击翻面，左右滑动换卡'} aria-pressed={turned}
 onClick={e=>{if(ignored.current&&e.detail){ignored.current=false;return}flip(!turned)}}
 onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();step(e.key==='ArrowLeft'?-1:1)}}}
 onPointerDown={e=>{if(e.button!==0||!e.isPrimary)return;pt.current={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};ignored.current=false;e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerMove={e=>{
  const s=physics.current,p=pt.current,el=e.currentTarget,b=el.getBoundingClientRect()
  if(e.pointerType==='mouse'){s.x=2*(e.clientX-b.x)/b.width-1;s.y=2*(e.clientY-b.y)/b.height-1}
  if(p&&p.id===e.pointerId){
   const dx=e.clientX-p.x,dy=e.clientY-p.y,turn=Math.max(-1,Math.min(1,dx/b.width))
   if(Math.abs(dx)>7||Math.abs(dy)>10)ignored.current=true
   if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>14){pt.current=null;reset();return}
   el.dataset.held=''
   if(motionOK()){
    el.style.setProperty('--slide',turn*42+'%');el.style.setProperty('--roll',turn*13+'deg')
    s.target=(turned?Math.PI:0)+turn*.81;s.x=turn*1.22;s.y=Math.min(1,dy/95)
   }
  }
  s.render()
 }}
 onPointerUp={e=>{
  const p=pt.current
  pt.current=null
  if(!p||p.id!==e.pointerId)return
  const dx=e.clientX-p.x
  const slides=(Math.abs(dx)>Math.min(100,e.currentTarget.clientWidth*.21)||Math.abs(dx)>35&&Math.abs(dx)/(e.timeStamp-p.t+1)>.65)&&Math.abs(dx)>Math.abs(e.clientY-p.y)*1.25
  reset()
  if(slides){ignored.current=true;step(dx>0?-1:1)}
 }} onPointerLeave={()=>{if(!pt.current)reset()}} onPointerCancel={()=>{pt.current=null;reset()}}>
 <canvas ref={board} className={ready?'loaded':''} aria-hidden="true"/>
 {!ready&&<span className="paperFallback"><span className={'fauxCard'+(turned?' reverse':'')}><b>{turned?w.zh:w.word}</b><small>{turned?w.translation:w.example}</small></span></span>}
 </button>
 </div>
 <div className="stackCommands"><button onClick={()=>step(-1)} aria-label="上一张词卡"><ChevronLeft size={20}/></button><button onClick={say} aria-label="朗读词卡"><Volume2 size={19}/></button>
 <button onClick={()=>flip(!turned)} className="flipButton"><RotateCw size={16}/>{turned?'看德语':'翻面'}</button><button aria-label="下一张词卡" onClick={()=>step(1)}><ChevronRight size={20}/></button></div>
 {large&&<div className="stackMeta"><small>{w.level} · {w.topic} · {index+1} / {source.length}</small><Save ctx={ctx} item={w} word/></div>}
 <button className="beginStudy" onClick={()=>ctx.go('learn')}>{items.length?(done?'继续复习':'开始复习'):'前往复习'}{items.length>0&&<span>{items.length} 张</span>}</button>
 </section>
}
