'use client'
import {useEffect,useRef,useState} from 'react'
import {RotateCw} from 'lucide-react'
import {type Context,Listen,Save} from './ui'
import {words} from './words'
import {createDeck} from './deck-3d'

export function DeckStage({ctx}:{ctx:Context}){
 const [idx,I]=useState(1),[flipped,F]=useState(false),[ready,R]=useState(false)
 const word=words[idx],canvas=useRef<HTMLCanvasElement>(null)
 const engine=useRef<ReturnType<typeof createDeck>>(null),drag=useRef<null|number>(null)
 const state=useRef({turn:0,goal:0,x:0,y:0,sx:0,sy:0,draw:()=>{},active:false})
 const ignoreClick=useRef(false)
 useEffect(()=>{
 const el=canvas.current!,s=state.current,reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let frame=0
 function draw(){
 frame=0
 if(!engine.current||!s.active)return
 const ease=reduced.matches?1:.145
 s.turn+=(s.goal-s.turn)*ease;s.sx+=(s.x-s.sx)*ease;s.sy+=(s.y-s.sy)*ease
 engine.current.draw(s.turn,s.sx,s.sy)
 if(Math.abs(s.turn-s.goal)+Math.abs(s.sx-s.x)+Math.abs(s.sy-s.y)>.001)s.draw()
 }
 s.draw=()=>{if(s.active&&!frame)frame=requestAnimationFrame(draw)}
 const setup=()=>{
 try{if(!engine.current)engine.current=createDeck(el,words[Number(el.dataset.index)||0])}catch{}
 if(engine.current){R(true);s.draw()}
 }
 function visible(yes:boolean){s.active=yes;if(yes)setup()}
 const view='IntersectionObserver'in window?new IntersectionObserver(([entry])=>visible(entry.isIntersecting),{rootMargin:'260px 0px'}):null
 if(view)view.observe(el);else visible(true)
 const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(s.draw):null
 resize?.observe(el)
 function lost(e:Event){e.preventDefault();engine.current=null;R(false)}
 el.addEventListener('webglcontextlost',lost);el.addEventListener('webglcontextrestored',setup)
 return()=>{s.active=false;view?.disconnect();resize?.disconnect();cancelAnimationFrame(frame);engine.current?.dispose();engine.current=null;el.removeEventListener('webglcontextlost',lost);el.removeEventListener('webglcontextrestored',setup)}
 },[])
 useEffect(()=>{engine.current?.change(word);const s=state.current;s.goal=0;s.turn=-.18;s.draw()},[word])
 useEffect(()=>{const s=state.current;s.goal=flipped?Math.PI:0;s.draw()},[flipped])
 function finish(clientX:number){
 const s=state.current
 s.x=0;s.y=0
 if(drag.current!==null&&Math.abs(clientX-drag.current)>32){ignoreClick.current=true;F(v=>!v)}
 drag.current=null;s.goal=flipped?Math.PI:0;s.draw()
 }
 const info=flipped?word.zh:word.word
 return <section className="deckStage"><div className="wrap deckGrid"><div className="deckcopy"><span className="topic">{word.topic} · {word.level}</span>
 <h2 className="display">翻一张，学一句。</h2>
 <p>先听德语，再翻面看中文。</p>
 <div className="deckbuttons"><button className="primary" onClick={()=>{F(false);I((idx+1+Math.floor(Math.random()*(words.length-1)))%words.length)}}>换一张</button><button className="minor" onClick={()=>ctx.go('learn')}>开始复习</button></div></div>
 <div className="deckart">
 <button className="canvasbtn" aria-label={info+'，点击翻面'} aria-pressed={flipped} onPointerDown={e=>{drag.current=e.clientX;ignoreClick.current=false;e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerMove={e=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const s=state.current,r=e.currentTarget.getBoundingClientRect()
 s.x=2*(e.clientX-r.left)/r.width-1;s.y=2*(e.clientY-r.top)/r.height-1
 if(drag.current!==null)s.goal=(flipped?Math.PI:0)+Math.min(Math.abs(e.clientX-drag.current)*.012,1.15)*(flipped?-1:1)
 s.draw()
 }} onPointerUp={e=>finish(e.clientX)} onPointerCancel={()=>{drag.current=null;finish(0)}} onPointerLeave={()=>{if(drag.current===null)finish(0)}}
 onClick={e=>{if(ignoreClick.current&&e.detail){ignoreClick.current=false;return}F(v=>!v)}}>
 <canvas aria-hidden="true" ref={canvas} data-index={idx}/>
 {!ready&&<span className={'fallbackCard '+(flipped?'blueface':'')}><strong>{info}</strong><small>{flipped?word.translation:word.example}</small></span>}
 <span className="sr-only" aria-live="polite">{info} · {flipped?word.translation:word.example}</span>
 </button>
 <div className="deckactions"><Listen ctx={ctx} text={word.word}/><button className="square" onClick={()=>F(v=>!v)} aria-label="翻转词卡"><RotateCw size={20}/></button><Save ctx={ctx} item={word} word/></div></div></div></section>
}
