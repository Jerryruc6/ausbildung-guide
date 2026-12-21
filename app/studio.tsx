'use client'
import {useEffect,useRef,useState,useMemo} from 'react'
import {Mic,Square,Play,Pause,SkipBack,SkipForward,Repeat,Repeat1,Check,Headphones,Volume2,RotateCcw,BookOpen,AudioLines} from 'lucide-react'
import {ReadLine} from './read-line'
import {Ear} from './ear'
import {Radio} from './radio'
import {lessons} from './dialogues'
import {playGerman,stopVoice,waveData,type VoiceControls} from './audio'
import {type Context,Select,Section,Listen,Save,unique} from './ui'
import {Credits,recorded,speaker} from './voice-credits'
import {stamp} from './logic'

type Lesson=typeof lessons[number]
function mix<T>(a:T[]){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
export function Recorder({before,sample}:{before?:()=>void,sample?:string}){
 const ref=useRef<MediaRecorder|null>(null),alive=useRef(true),saved=useRef(''),counter=useRef<number>(0),audio=useRef<HTMLAudioElement>(null)
 const [pair,pairing]=useState(false),reference=useRef<VoiceControls|null>(null)
 function compare(){
  if(!audio.current||!sample)return
  if(pair){reference.current?.stop();audio.current.pause();pairing(false);return}
  before?.();audio.current.pause();audio.current.currentTime=0;pairing(true);E('')
  reference.current=playGerman(sample,1,()=>{
   if(!alive.current||!audio.current)return
   void audio.current.play().catch(()=>{pairing(false);E('请点击录音上的播放键，回听你的声音。')})
  },msg=>{pairing(false);E(msg)},0,()=>pairing(false))
 }
 const [url,U]=useState(''),[active,A]=useState(false),[error,E]=useState(''),[asking,Q]=useState(false),[seconds,T]=useState(0)
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;reference.current?.stop();window.clearInterval(counter.current);if(ref.current?.state==='recording')ref.current.stop();ref.current?.stream.getTracks().forEach(t=>t.stop());if(saved.current)URL.revokeObjectURL(saved.current)}},[])
 async function record(){
 if(active){if(ref.current?.state==='recording')ref.current.stop();return}
 before?.();stopVoice();pairing(false);audio.current?.pause()
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return E('这个浏览器没有提供录音功能，可以直接开口跟读。')
 Q(true)
 let stream:MediaStream|undefined
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!alive.current){stream.getTracks().forEach(t=>t.stop());return}
 const m=new MediaRecorder(stream)
 ref.current=m;const chunks:Blob[]=[]
 m.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 m.onstop=()=>{m.stream.getTracks().forEach(t=>t.stop());window.clearInterval(counter.current);if(!alive.current)return;A(false)
 if(!chunks.length){E('录音时间过短，请再试一次。');return}
 if(saved.current)URL.revokeObjectURL(saved.current)
 saved.current=URL.createObjectURL(new Blob(chunks,{type:m.mimeType||chunks[0].type}));U(saved.current)}
 m.start();A(true);E('');T(0)
 const start=Date.now()
 counter.current=window.setInterval(()=>{const secs=Math.floor((Date.now()-start)/1000);T(secs);if(secs>=30&&m.state==='recording')m.stop()},250)
 }catch{stream?.getTracks().forEach(t=>t.stop());E('未能录音，请检查浏览器的麦克风权限，或直接跟读。')}
 finally{Q(false)}
 }
 return <div className="record"><button className={'soft '+(active?'recording':'')} disabled={asking} onClick={record}>{active?<Square size={15}/>:<Mic size={17}/>}{active?'停止录音 · '+seconds+' 秒':asking?'正在请求麦克风':url?'重新录制':'录下我的跟读'}</button>
 {url&&!active&&sample&&<button className="minor" aria-pressed={pair} onClick={compare}><AudioLines size={17}/>{pair?'停止对照':recorded(sample)?'原声 → 我的跟读':'示范 → 我的跟读'}</button>}
 {url&&!active&&<audio onEnded={()=>pairing(false)} onPause={()=>pairing(false)} ref={audio} aria-label="我的跟读录音" controls src={url} onPlay={()=>{before?.();stopVoice()}}/>}
 <small>{error||'仅在本页回放，最长 30 秒。'}</small></div>
}
const speeds=['0.65×','0.8×','0.9×','1×','1.15×','1.3×']
const modes=['影子跟读','听力测验','听音拼句','逐句听写']
export const spokenWords=lessons.flatMap(l=>l.lines.map(([word,zh],i)=>({id:'audio-'+l.id+'-'+i,topic:'跟读台词',level:l.level,word,zh,example:'',translation:''})))
function Player({ctx,lesson,mode,nextLesson}:{ctx:Context,lesson:Lesson,mode:number,nextLesson:()=>void}){
 const {lines}=lesson
 const [i,I]=useState(()=>mode===0&&typeof window!=='undefined'&&ctx.route===lesson.id&&/^\d+$/.test(window.location.hash.split('/')[2]||'')?Math.min(lines.length-1,Number(location.hash.split('/')[2])):mode===0&&ctx.p.lastLesson===lesson.id?Math.max(0,Math.min(lines.length-1,ctx.p.lastLine||0)):0),[speed,S]=useState('1×'),[gap,G]=useState(mode===0?'留白 3 秒':'连续播放'),[loop,B]=useState('顺序播放'),[sub,V]=useState(mode!==0?'隐藏字幕':'双语字幕')
 const [playing,P]=useState(false),[wait,W]=useState(false),[selected,A]=useState(''),[completed,C]=useState(false)
 const timer=useRef<number>(0),frame=useRef(0),running=useRef(false),current=useRef(i),opts=useRef({speed,gap,loop})
 opts.current={speed,gap,loop}
 useEffect(()=>{
  if((playing||i>0)&&mode===0&&(ctx.p.lastLesson!==lesson.id||ctx.p.lastLine!==i))ctx.save({lastLesson:lesson.id,lastLine:i})
 },[i,playing])
 const w=spokenWords.find(x=>x.id==='audio-'+lesson.id+'-'+i)!
 const [answers]=useState(()=>mix(lesson.options))
 const [elapsed,T]=useState(0),[actual,Duration]=useState(0),[remain,R]=useState(0),[paused,H]=useState(false)
 const [a,PointA]=useState<number|null>(null),[b,PointB]=useState<number|null>(null)
 const marks=useRef<{a:number|null,b:number|null}>({a:null,b:null})
 const transport=useRef<VoiceControls|null>(null),cursor=useRef(0),lastFrame=useRef(0)
 const gapState=useRef<{next:number,until:number,left:number}|null>(null)
 const wave=useMemo(()=>waveData(lines[i][0]),[lines,i])
 const duration=actual||wave.duration||1
 function show(sec:number){cursor.current=sec;T(sec)}
 function tick(time:number){
  if(!running.current)return
  if(time-lastFrame.current>=34){
   lastFrame.current=time
   const g=gapState.current
   if(g){R(Math.ceil(Math.max(0,g.until-performance.now())/1000))}
   else{
    const clock=transport.current?.clock()
    if(clock){
     const span=marks.current
     if(span.b!==null&&span.a!==null&&clock.sec>=span.b){
      transport.current?.seek(span.a);show(span.a)
     }else show(clock.sec)
     Duration(clock.length)
    }
   }
  }
  frame.current=requestAnimationFrame(tick)
 }
 function animate(){cancelAnimationFrame(frame.current);frame.current=requestAnimationFrame(tick)}
 function clearMarks(){marks.current={a:null,b:null};PointA(null);PointB(null)}
 function interrupt(){
  running.current=false;clearTimeout(timer.current);cancelAnimationFrame(frame.current)
  transport.current=null;gapState.current=null;P(false);H(false);W(false);R(0)
 }
 function stop(){transport.current?.stop();interrupt();show(0)}
 useEffect(()=>()=>{running.current=false;clearTimeout(timer.current);cancelAnimationFrame(frame.current);transport.current?.stop()},[])
 function pause(){
  running.current=false;clearTimeout(timer.current);cancelAnimationFrame(frame.current)
  const g=gapState.current
  if(g)g.left=Math.max(0,g.until-performance.now())
  else transport.current?.pause()
  P(false);H(true)
 }
 function resume(){
  running.current=true;P(true);H(false)
  const g=gapState.current
  if(g){
   g.until=performance.now()+g.left
   timer.current=window.setTimeout(()=>start(g.next),g.left)
  }else transport.current?.resume()
  animate()
 }
 function toggle(){
  if(running.current){pause();return}
  if(paused&&(transport.current||gapState.current)){resume();return}
  start(i,false,cursor.current>=duration-.025?(a??0):cursor.current)
 }
 useEffect(()=>{function keyboard(e:KeyboardEvent){
  if(e.defaultPrevented||e.repeat||e.isComposing||document.querySelector('dialog[open],.mobilemenu,.mega')||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT|BUTTON|A|AUDIO|SUMMARY/.test((e.target as HTMLElement).tagName))return
  if(e.code==='Space'){e.preventDefault();toggle()}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(current.current+(e.key==='ArrowRight'?1:-1))}
 }
 window.addEventListener('keydown',keyboard);return()=>window.removeEventListener('keydown',keyboard)})
 function start(n:number,once=false,at=0){
  if(n<0||n>=lines.length)return
  transport.current?.stop()
  clearTimeout(timer.current);gapState.current=null
  if(n!==current.current){clearMarks();Duration(0)}
  P(true);H(false);W(false);I(n);current.current=n;running.current=true
  show(at)
  transport.current=playGerman(lines[n][0],parseFloat(opts.current.speed),()=>{
   if(!running.current)return
   const span=marks.current
   if(span.a!==null&&span.b!==null){start(n,once,span.a);return}
   show(waveData(lines[n][0]).duration)
   const {gap,loop}=opts.current
   if(once||mode===3&&loop!=='单句循环'){interrupt();return}
   const next=loop==='单句循环'?n:n+1<lines.length?n+1:loop==='整篇循环'?0:-1
   if(next<0){interrupt();return}
   const seconds=Number(gap.match(/\d+/)?.[0]||0)
   W(seconds>0);R(seconds)
   const ms=seconds*1000+(seconds?0:240)
   gapState.current={next,until:performance.now()+ms,left:ms}
   timer.current=window.setTimeout(()=>start(next),ms)
  },msg=>{stop();ctx.notify(msg)},at,interrupt)
  animate()
 }
 function move(index:number){
  if(index<0||index>=lines.length)return
  if(running.current)start(index)
  else {stop();clearMarks();Duration(0);current.current=index;I(index)}
 }
 function seek(value:number){
  if(b!==null&&a!==null&&(value<a||value>b))clearMarks()
  if(gapState.current){const busy=running.current;stop();if(busy){start(i,false,value);return}}
  show(value);transport.current?.seek(value)
 }
 function mark(){
  if(b!==null){clearMarks();return}
  if(a===null){
   const n=Math.max(0,Math.min(duration-.25,cursor.current))
   marks.current={a:n,b:null};PointA(n)
   return
  }
  if(cursor.current-a<.2){ctx.notify('把播放位置移到起点之后，再设置 B 点。');return}
  const end=Math.min(cursor.current,duration)
  marks.current={a,b:end};PointB(end)
  if(!playing||gapState.current)start(i,false,a)
  else{transport.current?.seek(a);show(a)}
 }
 const percent=Math.min(1,elapsed/duration)*100
 const clock=(v:number)=>Math.floor(v/60)+':'+(Math.floor(v*10)%600/10).toFixed(1).padStart(4,'0')
 const pass=selected===lesson.options[0]
 function complete(){
 stop()
 if(!completed){
 const k=stamp()+'-'+modes[mode]
 ctx.save({lessons:unique([...ctx.p.lessons,'studio-'+mode+'-'+lesson.id]),practice:{...ctx.p.practice,[k]:(ctx.p.practice[k]||0)+1}})
 C(true);ctx.notify('这节练习已完成')
 }else nextLesson()
 }
 return <div className="studio-player">
 <div className="line"><small>{lesson.level} · {lesson.kind==='真人原声'?<b className="liveBadge">真人原声 · {speaker(w.word)}</b>:'合成示范 · '+lesson.kind} · 第 {i+1} / {lines.length} 句</small><Save item={w} ctx={ctx}/></div>
 <div className="lyric" aria-live="polite"><span>{paused?'已暂停':wait?'现在跟读 · '+remain+' 秒':playing?'正在播放':sub==='隐藏字幕'?mode===2?'听一句，拼一句':mode===3?'听一句，写一句':'先听，再答题':'点击播放开始'}</span>
 {sub==='隐藏字幕'?<AudioLines size={62}/>:<><h2 key={'de-'+i} lang="de"><ReadLine ctx={ctx} text={lines[i][0]} before={()=>{if(running.current)pause()}}/></h2>{sub==='双语字幕'&&<p key={'translation-'+i}>{lines[i][1]}</p>}</>}</div>
 <div className="soundEditor">
 <div className="timeInfo"><span>{clock(elapsed)}</span>
 {wait?<button onClick={()=>{const g=gapState.current;if(g)start(g.next)}}>跳过留白</button>:<>
 <button aria-label={b!==null?'取消选段循环':a!==null?'设置 B 点':'设置 A 点'} aria-pressed={b!==null} onClick={mark}>{b!==null?'取消循环':a!==null?'设置 B 点':'设置 A 点'}</button>
 {a!==null&&<span className="markStatus">A {a.toFixed(1)}s{b!==null?' – B '+b.toFixed(1)+'s':''}</span>}
 {a!==null&&b===null&&<button className="resetA" aria-label="重设 A 点" onClick={clearMarks}><RotateCcw size={15}/></button>}</>}
 <span>{clock(duration)}</span></div>
 <div className="meter">
 {a!==null&&<span className="rangeWash" style={{left:a/duration*100+'%',right:b===null?0:Math.max(0,100-b/duration*100)+'%'}}/>}
 <div className="soundBars" aria-hidden="true">{wave.points.map((height,n)=><i key={n} className={n*100/wave.points.length<percent?'heardBar':''} style={{height:Math.max(8,height)+'%'}}/>)}</div>
 <span className="scrubKnob" style={{left:percent+'%'}}/>
 <input type="range" min="0" max={duration} step=".01" value={Math.min(elapsed,duration)} aria-label="本句播放位置" aria-valuetext={clock(elapsed)+'，共 '+clock(duration)} onChange={e=>seek(Number(e.target.value))}/>
 </div>
 </div>
 <div className="audiostrip">{lines.map((l,n)=><button key={n} className={n===i?'on':n<i?'heard':''} aria-label={'播放第 '+(n+1)+' 句'} aria-pressed={i===n} onClick={()=>start(n,true)}/>)}</div>
 <div className="playercontrols"><button aria-label="上一句" onClick={()=>move(i-1)} disabled={i===0}><SkipBack fill="currentColor"/></button>
 <button className={'play'+(playing?' playingVoice':'')} aria-label={playing?'暂停':paused?'继续播放':'播放'} onClick={toggle}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button>
 <button aria-label="下一句" disabled={i===lines.length-1} onClick={()=>move(i+1)}><SkipForward fill="currentColor"/></button></div>
 <div className="playprefs">
 <Select label="播放速度" value={speed} options={speeds} change={x=>{S(x);opts.current.speed=x;transport.current?.rate(parseFloat(x))}}/>
 <Select label="循环方式" value={loop} options={['顺序播放','单句循环','整篇循环']} change={B}/>
 <Select label="跟读间隔" value={gap} options={['连续播放','留白 2 秒','留白 3 秒','留白 5 秒','留白 8 秒']} change={G}/>
 <Select label="字幕语言" value={sub} options={['双语字幕','德语字幕','隐藏字幕']} change={V}/></div>
 {mode===0&&<Recorder sample={lines[i][0]} before={stop} key={i}/>}
 {mode===1&&<div className="quiz"><h3>{lesson.quiz}</h3><div className="choices">{answers.map(s=><button key={s} className={selected===s?pass?'correct':'wrong':''} onClick={()=>{A(s);if(s===lesson.options[0]){stop();V('双语字幕')}}}>{s}</button>)}</div><p role="status">{selected?pass?'回答正确。打开逐句文本，对照原句再听一遍。':'再听一遍，留意时间、地点和说话人的选择。':''}</p></div>}
 {mode===2&&!completed&&<Rebuild key={i} de={lines[i][0]} zh={lines[i][1]} ctx={ctx} next={i<lines.length-1?()=>move(i+1):complete} before={stop}/>}
 {mode===3&&!completed&&<Transcribe key={i} de={lines[i][0]} zh={lines[i][1]} replay={()=>start(i,true)} next={()=>{stop();if(i<lines.length-1)start(i+1,true);else complete()}}/>}
 {(mode<2||completed)&&<button className="primary finishbtn" disabled={mode===1&&!pass} onClick={complete}>{completed?'下一篇':'完成本课'}</button>}
 <details><summary>逐句文本与播放</summary>{lines.map(([de,zh],n)=><button key={n} className={'sentence '+(n===i?'selected':'')} onClick={()=>start(n,true)}><Volume2 size={18}/><span lang="de">{de}<small lang="zh-CN">{zh}</small></span></button>)}</details>
 {recorded(lines[0][0])&&<Credits lines={lines}/>}
 </div>
}
function Transcribe({de,zh,next,replay}:{de:string,zh:string,next:()=>void,replay:()=>void}){
 const [raw,W]=useState(''),[graded,G]=useState(false),[hint,H]=useState(false),[answer,A]=useState(false)
 const split=(s:string)=>s.normalize('NFC').replace(/[.,!?:;…„“”"«»]/g,'').trim().split(/\s+/).filter(Boolean)
 const expected=split(de),given=split(raw),ok=expected.join(' ')===given.join(' ')
 const parts=expected.map((s,j)=>given[j]===s?2:given[j]?.toLowerCase()===s.toLowerCase()?1:0)
 return <div className="transcribe"><div className="line"><b>逐句听写</b><button className="minor" onClick={replay}><Volume2 size={17}/>再听一遍</button></div>
 <textarea aria-label="听写原句" rows={2} maxLength={700} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={raw} onChange={e=>{W(e.target.value);G(false)}} placeholder="写下听到的德语，注意大小写。"/>
 <div className="charTools">{Array.from('äöüßÄÖÜ').map(c=><button key={c} onClick={()=>{W(raw+c);G(false)}}>{c}</button>)}</div>
 {hint&&<p>{zh}</p>}
 {graded&&<div role="status"><p>{ok?'完全正确！':parts.every(v=>v>0)&&expected.length===given.length?'有几处大小写需要调整。':'对了 '+parts.filter(x=>x===2).length+' / '+expected.length+' 个词。'+(given.length>expected.length?'多写了 '+(given.length-expected.length)+' 个词。':'')}</p>
 <div className="checkWords">{expected.map((s,i)=><span key={i} className={parts[i]===2?'pass':''}>{answer||parts[i]===2?s:s.slice(0,1)+'…'}</span>)}</div></div>}
 <div className="line"><button className="minor" onClick={()=>H(!hint)}>{hint?'隐藏中文':'中文提示'}</button>{!ok&&<button className="minor" onClick={()=>{G(true);A(!answer)}}>{answer?'收起答案':'查看答案'}</button>}
 <button className="primary" disabled={!raw.trim()} onClick={()=>{if(graded&&ok)next();else G(true)}}>{graded&&ok?'继续':'核对'}</button></div></div>
}
function Rebuild({de,zh,next,before}:{de:string,zh:string,next:()=>void,before:()=>void,ctx:Context}){
 const tokens=de.split(' '),[order]=useState(()=>mix(tokens.map((_,i)=>i))),[picked,P]=useState<number[]>([]),[fail,F]=useState(false)
 const good=picked.map(n=>tokens[n]).join(' ')===de
 return <div className="quiz"><h3>{zh}</h3><div className="assembled" lang="de">{picked.map((j,k)=><button key={j} onClick={()=>{F(false);P(picked.filter((_,n)=>n!==k))}}>{tokens[j]}</button>)}{!picked.length&&<small>选择下方词块组成原句</small>}</div>
 <div className="choices" lang="de">{order.map(n=><button key={n} disabled={picked.includes(n)} onClick={()=>{F(false);P([...picked,n])}}>{tokens[n]}</button>)}</div>
 <p role="status">{fail?'和原句顺序有出入，点击上方词块可以撤回。':good?'顺序正确！跟读一遍再继续。':''}</p>
 <div className="line"><button className="minor" onClick={()=>{P([]);F(false)}}>重新排列</button><button className="primary" disabled={picked.length<tokens.length} onClick={()=>{if(good){before();next()}else F(true)}}>{good?'继续':'核对原句'}</button></div></div>
}
export function Studio({ctx}:{ctx:Context}){
 if(ctx.route==='ear')return <Ear ctx={ctx}/>
 if(ctx.route==='radio')return <Radio ctx={ctx}/>
 return <Lessons ctx={ctx}/>
}
function Lessons({ctx}:{ctx:Context}){
 const [kind,K]=useState(ctx.route==='dictation'?1:0),[who,Who]=useState('全部声音')
 const [id,I]=useState(lessons.find(l=>l.id===ctx.route)?.id||lessons.find(l=>!ctx.route&&l.id===ctx.p.lastLesson)?.id||lessons[0].id),[level,L]=useState('所有等级'),[mode,M]=useState(ctx.route==='quiz'?1:ctx.route==='dialogue'?2:ctx.route==='dictation'?3:0)
 const lesson=lessons.find(l=>l.id===id)!
 const collection=(k:number)=>lessons.filter(l=>!k||(k===1)===(l.kind==='真人原声'))
 const bySpeaker=(name:string)=>collection(1).filter(l=>name==='全部声音'||speaker(l.lines[0][0])===name)
 const all=kind===1?bySpeaker(who):collection(kind),items=all.filter(l=>level==='所有等级'||l.level===level)
 function filter(k:number){
  K(k);Who('全部声音')
  const next=collection(k)
  if(next.includes(lesson))return
  const same=next.find(l=>l.level===level)
  if(!same)L('所有等级')
  I((same||next[0]).id)
 }
 function choose(l:Lesson){I(l.id);window.scrollTo({top:0,behavior:'instant'})}
 return <><div className="heading"><div><h1>听力与跟读</h1><p>Hören & Nachsprechen</p></div><div className="earLinks"><button className="radioEntry" onClick={()=>ctx.go('listen/ear')}><AudioLines size={18}/>原声辨词</button><button className="radioEntry" onClick={()=>ctx.go('listen/radio')}><Headphones size={18}/>原声随身听</button></div></div>
 <div className="line tabline listeningTabs"><div className="switch">{modes.map((m,i)=><button key={m} className={i===mode?'chosen':''} aria-pressed={i===mode} onClick={()=>M(i)}>{m}</button>)}</div><div className="episodepick"><Select label="选择场景" value={lesson.title} options={items.map(l=>l.title)} change={t=>choose(items.find(l=>l.title===t)!)}/></div></div>
 <div className="voiceChoices" role="group" aria-label="音频来源">{['全部','真人原声','合成示范'].map((s,k)=><button key={s} aria-pressed={kind===k} onClick={()=>filter(k)}>{s}<small>{collection(k).length}</small></button>)}{kind===1&&<Select label="原声朗读者" value={who} options={['全部声音',...unique(collection(1).map(l=>speaker(l.lines[0][0])))]} change={n=>{Who(n);const subset=bySpeaker(n);if(!subset.includes(lesson)){const match=subset.find(x=>x.level===level);if(!match)L('所有等级');I((match||subset[0]).id)}}}/>}</div>
 <div className="split"><Section title={lesson.title} action={ctx.p.lessons.includes('studio-'+mode+'-'+lesson.id)?<small><Check size={16}/> 已完成</small>:null}>
 <Player key={id+mode} ctx={ctx} lesson={lesson} mode={mode} nextLesson={()=>choose(items[(items.indexOf(lesson)+1)%items.length])}/></Section>
 <aside><Section title="场景列表" action={<Select label="听力等级" value={level} change={l=>{L(l);if(l!=='所有等级'&&lesson.level!==l)I(all.find(x=>x.level===l)!.id)}} options={['所有等级',...unique(all.map(l=>l.level))]}/>}>
 <div className="episodes">{items.map(l=><button className={'task '+(l.id===id?'selected':'')} key={l.id} onClick={()=>choose(l)}><span>{ctx.p.lessons.includes('studio-'+mode+'-'+l.id)?<Check size={17}/>:<Headphones size={17}/>}{l.title}</span><small>{l.kind==='真人原声'?'原声 · ':''}{l.level}</small></button>)}</div></Section>
 <Section title="练习方法"><button className="minor" onClick={()=>ctx.go('learn/listen')}>单词听写</button><p>{['先听一句，趁留白模仿语调。拖动波形，先设置 A 点，再往后选 B 点，循环难听清的片段。录下自己的声音对照回听。','先隐藏字幕听一遍，再回答下方问题。可切换至慢速，或者点击句子单独重听。','先听德语，再按中文提示拼回句子。点击选好的词块可以撤回。','播放一句，听完后逐词输入。忽略常见标点，保留大小写和变音符号。再听一遍可以复播本句。'][mode]}</p><small>{lesson.kind==='真人原声'?'本课由 '+speaker(lesson.lines[0][0])+' 朗读，每句均可单独跟练。':'本课使用合成语音示范。'}空格播放或暂停，方向键切换句子。</small></Section></aside></div></>
}
