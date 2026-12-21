'use client'
import {useEffect,useMemo,useRef,useState} from 'react'
import {ChevronLeft,Play,Pause,SkipForward,SkipBack,Repeat1,Bookmark,RotateCcw,AudioLines,ArrowUpRight,Shuffle,Highlighter,Check,Headphones} from 'lucide-react'
import {type Context,Field,Select,unique} from './ui'
import {SourceLine,sounds,speaker,recorded,hasClip,toggleClip} from './voice-credits'
import {lessons} from './dialogues'
import {ReadLine} from './read-line'
import {playGerman,waveData,type VoiceControls} from './audio'

export const originals=lessons.filter(l=>l.kind==='真人原声').flatMap(l=>l.lines.map(([de,zh],n)=>({
 de,zh,n,topic:l.title,id:'audio-'+l.id+'-'+n,lesson:l.id,level:l.level,voice:speaker(de),wave:waveData(de),route:'listen/'+l.id+'/'+n
}))).filter(x=>recorded(x.de))
type Clip=typeof originals[number]
const levels=['所有等级',...unique(originals.map(x=>x.level)).sort()]
const voices=['所有声音',...unique(originals.map(x=>x.voice))]
const normal=(s:string)=>s.trim().toLocaleLowerCase('de').normalize('NFC').replaceAll('ß','ss')
export const pickClips=(q:string,level:string,voice:string,favs:string[],only:boolean)=>{
 const terms=normal(q).split(/\s+/).filter(Boolean)
 return originals.filter(r=>(level===levels[0]||r.level===level)&&(voice===voices[0]||r.voice===voice)&&(!only||hasClip(favs,r.de,r.id))&&terms.every(t=>normal(r.topic+' '+r.de+' '+r.zh).includes(t)))
}
const clock=(s:number)=>Math.floor(s/60)+':'+(Math.floor(s*10)%600/10).toFixed(1).padStart(4,'0')
const captions=['双语','只看德语','盲听']
export function playlistPath(texts:string[]){
 const ids=unique(texts.filter(recorded).map(s=>String(sounds[s][0])))
 return 'listen/radio/'+ids.join('.')
}
function readSelection(value:string){
 if(!/^\d{1,12}(?:\.\d{1,12}){0,149}$/.test(value))return
 const ids=new Set(value.split('.'))
 return new Set(originals.filter(c=>ids.has(String(sounds[c.de][0]))).map(c=>c.id))
}
export function Radio({ctx}:{ctx:Context}){
 const selection=typeof window==='undefined'?'':location.hash.split('/')[2]||''
 return <Playlist key={selection} selection={selection} ctx={ctx}/>
}
function Playlist({ctx,selection}:{ctx:Context,selection:string}){
 const scope=useMemo(()=>readSelection(selection),[selection])
 const [q,Q]=useState(''),[level,L]=useState(levels[0]),[voice,F]=useState(voices[0]),[only,O]=useState(false)
 const [order,J]=useState<string[]>([]),[speed,S]=useState('1×'),[repeats,R]=useState('每句 1 遍'),[gap,G]=useState('间隔 1 秒'),[sub,U]=useState('双语')
 const [id,I]=useState(''),[show,H]=useState(false),[phase,P]=useState('ready'),[lap,B]=useState(1),[sec,T]=useState(0)
 const [endAt,E]=useState(0),[minutes,M]=useState('不限时')
 const [keep,K]=useState(false)
 const selected=useMemo(()=>{
  const matches=pickClips(q,level,voice,ctx.p.saved,only)
  return scope?matches.filter(c=>scope.has(c.id)):matches
 },[q,level,voice,ctx.p.saved,only,scope])
 const queue=useMemo(()=>{
  if(!order.length)return selected
  const pos=new Map(order.map((v,i)=>[v,i]))
  return selected.slice().sort((a,b)=>(pos.get(a.id)??1e5)-(pos.get(b.id)??1e5))
 },[order,selected])
 const currentId=id||(scope?'first':'audio-'+ctx.p.lastLesson+'-'+ctx.p.lastLine)
 const index=Math.max(0,queue.findIndex(v=>v.id===currentId)),row=queue[index]
 const playing=phase==='audio'||phase==='gap',list=useRef<HTMLDivElement>(null)
 const player=useRef<VoiceControls|null>(null),timer=useRef(0),frame=useRef(0),cursor=useRef(0),started=useRef(0)
 const touch=useRef<[number,number]|null>(null)
 const current=useRef({ctx,queue,speed,repeats,gap,endAt,keep})
 current.current={ctx,queue,speed,repeats,gap,endAt,keep}
 const controls=useRef({toggle:()=>{},move:(dir:number)=>{}})
 function progress(t:number){cursor.current=t;T(t)}
 function cancel(){
  ++started.current
  window.clearTimeout(timer.current);cancelAnimationFrame(frame.current)
  player.current?.stop();player.current=null
 }
 function reset(){cancel();P('ready');progress(0);B(1);H(false)}
 function pause(){
  if(phase==='gap'){reset();return}
  if(phase!=='audio')return
  player.current?.pause();cancelAnimationFrame(frame.current);P('paused')
 }
 function runFrame(){
  cancelAnimationFrame(frame.current)
  const tick=()=>{const t=player.current?.clock();if(t&&Math.abs(t.sec-cursor.current)>=.035)progress(t.sec);frame.current=requestAnimationFrame(tick)}
  frame.current=requestAnimationFrame(tick)
 }
 function start(r:Clip,pass=1,position=0){
  if(!r)return
  cancel()
  const serial=started.current,now=current.current
  I(r.id);B(pass);progress(position);P('audio')
  if(pass===1&&!position)H(false)
  if(now.ctx.p.lastLesson!==r.lesson||now.ctx.p.lastLine!==r.n)now.ctx.save({lastLesson:r.lesson,lastLine:r.n})
  const end=()=>{
   if(serial!==started.current)return
   cancelAnimationFrame(frame.current);progress(r.wave.duration);P('gap')
   const wait=Number(current.current.gap.match(/\d+/)?.[0]||0)*1000
   timer.current=window.setTimeout(()=>{
    if(serial!==started.current)return
    const {queue:items,repeats:count,keep:repeatAll,endAt:until}=current.current
    if(until&&Date.now()>=until){reset();return}
    const i=items.findIndex(c=>c.id===r.id)
    if(i<0){reset();return}
    if(count==='单句循环'||pass<Number(count.match(/\d+/)?.[0]||1)){start(r,pass+1);return}
    const next=items[i+1]||(repeatAll?items[0]:undefined)
    if(next)start(next)
    else{P('done');player.current=null;H(true)}
   },wait||180)
  }
  player.current=playGerman(r.de,parseFloat(now.speed),end,s=>{reset();current.current.ctx.notify(s)},position,reset)
  runFrame()
 }
 function move(dir:number){
  if(!row)return
  const n=queue[(index+dir+queue.length)%queue.length]
  if(playing)start(n)
  else {reset();I(n.id)}
 }
 function toggle(){
  if(!row)return
  if(phase==='audio'){pause();return}
  if(phase==='gap'){reset();return}
  if(phase==='paused'&&player.current){player.current.resume();P('audio');runFrame();return}
  if(phase==='done'){start(queue[0]);return}
  start(row,lap,cursor.current)
 }
 controls.current={toggle,move}
 useEffect(()=>{
  function key(e:KeyboardEvent){
   if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.isComposing||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT|BUTTON|A|SUMMARY/.test((e.target as HTMLElement).tagName))return
   if(e.code==='Space'){e.preventDefault();controls.current.toggle()}
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();controls.current.move(e.key==='ArrowRight'?1:-1)}
  }
  window.addEventListener('keydown',key)
  return()=>{window.removeEventListener('keydown',key);cancel()}
 },[])
 useEffect(()=>{
  if(!endAt)return
  const t=setTimeout(()=>{reset();M('不限时');E(0);current.current.ctx.notify('计时结束，已暂停播放')},Math.max(0,endAt-Date.now()))
  return()=>clearTimeout(t)
 },[endAt])
 useEffect(()=>{
  const el=list.current,item=el?.querySelector<HTMLElement>('[aria-current=true]')
  if(!el||!item)return
  const r=item.getBoundingClientRect(),box=el.getBoundingClientRect()
  if(r.top<box.top||r.bottom>box.bottom)el.scrollTop+=r.top-box.top-el.clientHeight*.28
 },[row?.id,index])
 function filter(work:()=>void){reset();I('first');work()}
 function shuffle(){
  if(!row)return
  if(order.length){J([]);return}
  const rows=originals.filter(x=>x.id!==row.id).map(x=>x.id)
  for(let i=rows.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[rows[i],rows[j]]=[rows[j],rows[i]]}
  I(row.id);J([row.id,...rows])
 }
 useEffect(()=>{
  if(!row||id&&id!=='first'&&id!==row.id&&phase!=='ready')reset()
 },[row?.id])
 const known=row&&hasClip(ctx.p.saved,row.de,row.id)
 function star(){
  if(!row)return
  if(known&&only){reset();I(queue[index+1]?.id||queue[index-1]?.id||'first')}
  ctx.save({saved:toggleClip(ctx.p.saved,row.de,row.id)})
 }
 const blind=sub==='盲听',duration=row?.wave.duration||1
 const queueButtons=useMemo(()=>queue.map((r,j)=><button aria-current={j===index} key={r.id} onClick={()=>start(r)}>
 <span>{index===j&&playing?<AudioLines size={16}/>:String(j+1).padStart(2,'0')}</span>
 <div><b lang={blind?'zh':'de'}>{blind?r.topic:r.de}</b><small>{r.level} · {blind?r.voice:r.topic}</small></div>
 <span>{hasClip(ctx.p.saved,r.de,r.id)?<Bookmark size={14} fill="currentColor"/>:Math.ceil(r.wave.duration)+'s'}</span>
 </button>),[queue,index,playing,blind,ctx.p.saved])
 return <div className="radioRoom">
 <div className="heading"><div><button className="backStudio" onClick={()=>ctx.go('listen')}><ChevronLeft size={15}/>听力与跟读</button><h1>{scope?'词典原声':'原声随身听'}</h1></div>
 <div className="switch">{[scope?'本组原声':'全部原声','我的收藏'].map((s,n)=><button key={s} aria-pressed={only===!!n} className={only===!!n?'chosen':''} onClick={()=>filter(()=>{O(!!n);Q('');L(levels[0]);F(voices[0])})}>{s}</button>)}</div></div>
 <div className="radioColumns">
 <div className="nowBox">
 {row?<><section className="radioStage" aria-label="当前原声">
 <div className="line"><div className="voicePrint"><AudioLines size={20}/>{row.level}　{row.topic}</div><button aria-pressed={known} aria-label={known?'取消收藏本句':'收藏本句'} onClick={star}><Bookmark size={21} fill={known?'currentColor':'none'}/></button></div>
 <div className="radioCaption" onTouchStart={e=>{touch.current=[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{
  const point=touch.current;touch.current=null;if(!point)return
  const dx=e.changedTouches[0].clientX-point[0],dy=e.changedTouches[0].clientY-point[1]
  if(Math.abs(dx)>62&&Math.abs(dx)>Math.abs(dy)*1.45)move(dx>0?-1:1)
 }}>
 <div key={row.id} className="captionText">
 {blind&&!show?<button className="unveil" onClick={()=>H(true)}><Headphones size={36}/><span>揭晓原句</span></button>:<><ReadLine text={row.de} ctx={ctx} before={pause}/>{sub==='双语'||show?<p>{row.zh}</p>:<button className="showSense" onClick={()=>H(true)}>查看中文</button>}</>}
 </div></div>
 <div className="radioTicker"><span>{row.voice}</span><span>{phase==='gap'?'跟读留白':phase==='done'?'本组播完了':phase==='paused'?'已暂停':'第 '+lap+' 遍'} · {index+1} / {queue.length}</span></div>
 <div className="radioWave">
 {row.wave.points.map((v,i)=><i key={i} style={{height:Math.max(7,v)+'%'}} className={i/row.wave.points.length<sec/duration?'played':''}/>)}
 <input type="range" aria-label="原声播放位置" value={Math.min(duration,sec)} min={0} max={duration} step=".01" onChange={e=>{const t=Number(e.target.value);if(phase==='gap'||phase==='done')reset();progress(t);player.current?.seek(t)}}/>
 </div><div className="radioTicker"><span>{clock(sec)}</span><span>{clock(duration)}</span></div>
 <div className="radioKeys">
 <button onClick={shuffle} aria-label="随机顺序" aria-pressed={!!order.length}><Shuffle size={19}/></button>
 <button onClick={()=>move(-1)} aria-label="上一句"><SkipBack size={21} fill="currentColor"/></button>
 <button className="radioPlay" onClick={toggle} aria-label={playing?'暂停连播':phase==='done'?'重新播放':'播放原声'}>{playing?<Pause size={24} fill="currentColor"/>:phase==='done'?<RotateCcw size={24}/>:<Play size={24} fill="currentColor"/>}</button>
 <button onClick={()=>move(1)} aria-label="下一句"><SkipForward size={21} fill="currentColor"/></button>
 <button onClick={()=>K(!keep)} aria-label="列表循环" aria-pressed={keep}><Repeat1 size={20}/></button></div>
 </section>
 <section className="radioOptions">
 <div className="line"><div className="switch">{captions.map(c=><button key={c} aria-pressed={sub===c} className={sub===c?'chosen':''} onClick={()=>{U(c);H(false)}}>{c}</button>)}</div>
 <button className="minor" onClick={()=>ctx.go(row.route)}>跟读录音<ArrowUpRight size={15}/></button></div>
 <div className="listenSetup">
 <Select label="原声倍速" value={speed} options={['0.65×','0.8×','0.9×','1×','1.15×','1.3×']} change={s=>{S(s);player.current?.rate(parseFloat(s))}}/>
 <Select label="每句遍数" value={repeats} options={['每句 1 遍','每句 2 遍','每句 3 遍','单句循环']} change={R}/>
 <Select label="间隔时间" value={gap} options={['无间隔','间隔 1 秒','间隔 3 秒','间隔 5 秒']} change={G}/>
 <Select label="定时停止" value={minutes} options={['不限时','5 分钟','10 分钟','20 分钟','30 分钟']} change={s=>{M(s);E(parseInt(s)?Date.now()+parseInt(s)*60000:0)}}/>
 </div>
 <button className="earJump" onClick={()=>ctx.go('listen/ear/'+row.lesson)}>练这组辨词 <ArrowUpRight size={15}/></button><details key={row.id} className="radioCredit"><summary>本句来源</summary><SourceLine text={row.de}/></details>
 </section></>:<div className="empty"><Headphones/><h3>{only&&!q?'还没有符合条件的收藏':'没有匹配的原声'}</h3><p>试试别的关键词，或回到全部原声，点书签收藏句子。</p><button className="primary" onClick={()=>scope?ctx.go('listen/radio'):filter(()=>{Q('');F(voices[0]);L(levels[0]);O(false)})}>查看全部原声</button></div>}
 </div>
 <section className="listBox"><div className="line"><h2>{scope?'词典例句':'播放列表'}</h2><span>{queue.length} 句</span></div>
 {scope&&<button className="clearSource" onClick={()=>ctx.go('listen/radio')}>取消词典筛选 · 查看全部 {originals.length} 句 <ArrowUpRight size={14}/></button>}
 <Field value={q} set={s=>filter(()=>Q(s))} placeholder="搜场景、德语或中文"/>
 <div className="radioFilters"><Select value={level} label="原声等级" options={levels} change={s=>filter(()=>L(s))}/><Select value={voice} label="朗读者" options={voices} change={s=>filter(()=>F(s))}/></div>
 <div className="radioQueue" ref={list}>
 {queueButtons}</div></section></div></div>
}
