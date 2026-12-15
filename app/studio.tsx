'use client'
import {useEffect,useRef,useState} from 'react'
import {Mic,Square,Play,Pause,SkipBack,SkipForward,Repeat,Repeat1,Check,Headphones,Volume2,RotateCcw,BookOpen,AudioLines} from 'lucide-react'
import {lessons} from './dialogues'
import {playGerman,stopVoice} from './audio'
import {type Context,Select,Section,Listen,Save,unique} from './ui'
import {stamp} from './logic'

type Lesson=typeof lessons[number]
function mix<T>(a:T[]){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
export function Recorder({before}:{before?:()=>void}){
 const ref=useRef<MediaRecorder|null>(null),alive=useRef(true),saved=useRef(''),counter=useRef<number>(0),audio=useRef<HTMLAudioElement>(null)
 const [url,U]=useState(''),[active,A]=useState(false),[error,E]=useState(''),[asking,Q]=useState(false),[seconds,T]=useState(0)
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;window.clearInterval(counter.current);if(ref.current?.state==='recording')ref.current.stop();ref.current?.stream.getTracks().forEach(t=>t.stop());if(saved.current)URL.revokeObjectURL(saved.current)}},[])
 async function record(){
 if(active){if(ref.current?.state==='recording')ref.current.stop();return}
 before?.();stopVoice();audio.current?.pause()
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
 {url&&!active&&<audio ref={audio} aria-label="我的跟读录音" controls src={url} onPlay={()=>{before?.();stopVoice()}}/>}
 <small>{error||'仅在本页回放，最长 30 秒。'}</small></div>
}
const speeds=['0.65×','0.8×','1×','1.15×','1.3×']
const modes=['影子跟读','听力测验','情景对话']
export const spokenWords=lessons.flatMap(l=>l.lines.map(([word,zh],i)=>({id:'audio-'+l.id+'-'+i,topic:'跟读台词',level:l.level,word,zh,example:'',translation:''})))
function Player({ctx,lesson,mode,nextLesson}:{ctx:Context,lesson:Lesson,mode:number,nextLesson:()=>void}){
 const {lines}=lesson
 const [i,I]=useState(0),[speed,S]=useState('1×'),[gap,G]=useState(mode===0?'留白 3 秒':'连续播放'),[loop,B]=useState('顺序播放'),[sub,V]=useState(mode!==0?'隐藏字幕':'双语字幕')
 const [playing,P]=useState(false),[wait,W]=useState(false),[selected,A]=useState(''),[completed,C]=useState(false)
 const timer=useRef<number>(0),running=useRef(false),current=useRef(0),opts=useRef({speed,gap,loop})
 opts.current={speed,gap,loop}
 const w=spokenWords.find(x=>x.id==='audio-'+lesson.id+'-'+i)!
 const [answers]=useState(()=>mix(lesson.options))
 function stop(){running.current=false;clearTimeout(timer.current);stopVoice();P(false);W(false)}
 useEffect(()=>{return()=>{running.current=false;clearTimeout(timer.current);stopVoice()}},[])
 useEffect(()=>{function keyboard(e:KeyboardEvent){
 if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT|BUTTON|A|AUDIO/.test((e.target as HTMLElement).tagName))return
 if(e.code==='Space'){e.preventDefault();if(running.current)stop();else start(current.current)}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(current.current+(e.key==='ArrowRight'?1:-1))}
 }
 window.addEventListener('keydown',keyboard);return()=>window.removeEventListener('keydown',keyboard)})
 function start(n:number,once=false){
 if(n<0||n>=lines.length)return
 clearTimeout(timer.current);P(true);W(false);I(n);current.current=n;running.current=true
 playGerman(lines[n][0],parseFloat(opts.current.speed),()=>{
 if(!running.current)return
 const {gap,loop}=opts.current
 if(once){stop();return}
 const next=loop==='单句循环'?n:n+1<lines.length?n+1:loop==='整篇循环'?0:-1
 if(next<0){stop();return}
 const seconds=Number(gap.match(/\d+/)?.[0]||0)
 if(seconds)W(true)
 timer.current=window.setTimeout(()=>start(next),seconds*1000+(seconds?0:240))
 },msg=>{stop();ctx.notify(msg)})
 }
 function move(index:number){if(index<0||index>=lines.length)return;if(running.current)start(index);else{current.current=index;I(index)}}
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
 <div className="line"><small>{lesson.level} · {lesson.kind} · 第 {i+1} / {lines.length} 句</small><Save item={w} ctx={ctx}/></div>
 <div className="lyric" aria-live="polite"><span>{wait?'现在跟读':playing?'正在播放':sub==='隐藏字幕'?mode===2?'听一句，拼一句':'先听，再答题':'点击播放开始'}</span>
 {sub==='隐藏字幕'?<AudioLines size={62}/>:<><h2 lang="de">{lines[i][0]}</h2>{sub==='双语字幕'&&<p>{lines[i][1]}</p>}</>}</div>
 <div className="audiostrip">{lines.map((l,n)=><button key={n} className={n===i?'on':n<i?'heard':''} aria-label={'播放第 '+(n+1)+' 句'} aria-pressed={i===n} onClick={()=>start(n,true)}/>)}</div>
 <div className="playercontrols"><button aria-label="上一句" onClick={()=>move(i-1)} disabled={i===0}><SkipBack fill="currentColor"/></button>
 <button className="play" aria-label={playing?'暂停':'播放'} onClick={()=>playing?stop():start(i)}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button>
 <button aria-label="下一句" disabled={i===lines.length-1} onClick={()=>move(i+1)}><SkipForward fill="currentColor"/></button></div>
 <div className="playprefs">
 <Select label="播放速度" value={speed} options={speeds} change={x=>{S(x);opts.current.speed=x;if(playing)start(i)}}/>
 <Select label="循环方式" value={loop} options={['顺序播放','单句循环','整篇循环']} change={B}/>
 <Select label="跟读间隔" value={gap} options={['连续播放','留白 2 秒','留白 3 秒','留白 5 秒','留白 8 秒']} change={G}/>
 <Select label="字幕语言" value={sub} options={['双语字幕','德语字幕','隐藏字幕']} change={V}/></div>
 {mode===0&&<Recorder before={stop} key={i}/>}
 {mode===1&&<div className="quiz"><h3>{lesson.quiz}</h3><div className="choices">{answers.map(s=><button key={s} className={selected===s?pass?'correct':'wrong':''} onClick={()=>{A(s);if(s===lesson.options[0]){stop();V('双语字幕')}}}>{s}</button>)}</div><p role="status">{selected?pass?'回答正确。打开逐句文本，对照原句再听一遍。':'再听一遍，留意时间、地点和说话人的选择。':''}</p></div>}
 {mode===2&&!completed&&<Rebuild key={i} de={lines[i][0]} zh={lines[i][1]} ctx={ctx} next={i<lines.length-1?()=>move(i+1):complete} before={stop}/>}
 {(mode!==2||completed)&&<button className="primary finishbtn" disabled={mode===1&&!pass} onClick={complete}>{completed?'下一篇':'完成本课'}</button>}
 <details><summary>逐句文本与播放</summary>{lines.map(([de,zh],n)=><button key={n} className={'sentence '+(n===i?'selected':'')} onClick={()=>start(n,true)}><Volume2 size={18}/><span lang="de">{de}<small lang="zh-CN">{zh}</small></span></button>)}</details>
 </div>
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
 const [id,I]=useState(lessons.find(l=>l.id===ctx.route)?.id||lessons[0].id),[level,L]=useState('所有等级'),[mode,M]=useState(ctx.route==='quiz'?1:ctx.route==='dialogue'?2:0)
 const lesson=lessons.find(l=>l.id===id)!,items=lessons.filter(l=>level==='所有等级'||l.level===level)
 function choose(l:Lesson){I(l.id);window.scrollTo({top:0,behavior:'instant'})}
 return <><div className="heading"><div><h1>听力与跟读</h1><p>Hören & Nachsprechen</p></div><button className="primary" onClick={()=>ctx.go('learn/listen')}>单词听写</button></div>
 <div className="line tabline"><div className="switch">{modes.map((m,i)=><button key={m} className={i===mode?'chosen':''} aria-pressed={i===mode} onClick={()=>M(i)}>{m}</button>)}</div><div className="episodepick"><Select label="选择场景" value={lesson.title} options={items.map(l=>l.title)} change={t=>choose(items.find(l=>l.title===t)!)}/></div></div>
 <div className="split"><Section title={lesson.title} action={ctx.p.lessons.includes('studio-'+mode+'-'+lesson.id)?<small><Check size={16}/> 已完成</small>:null}>
 <Player key={id+mode} ctx={ctx} lesson={lesson} mode={mode} nextLesson={()=>choose(items[(items.indexOf(lesson)+1)%items.length])}/></Section>
 <aside><Section title="场景列表" action={<Select label="听力等级" value={level} change={l=>{L(l);if(l!=='所有等级'&&lesson.level!==l)I(lessons.find(x=>x.level===l)!.id)}} options={['所有等级','A1','A2','B1','B2']}/>}>
 <div className="episodes">{items.map(l=><button className={'task '+(l.id===id?'selected':'')} key={l.id} onClick={()=>choose(l)}><span>{ctx.p.lessons.includes('studio-'+mode+'-'+l.id)?<Check size={17}/>:<Headphones size={17}/>}{l.title}</span><small>{l.level}</small></button>)}</div></Section>
 <Section title="练习方法"><p>{['先听一句，趁留白模仿重音和语调。打开单句循环，再录下自己的声音对照回听。','先隐藏字幕听一遍，再回答下方问题。可切换至慢速，或者点击句子单独重听。','先听德语，再按中文提示拼回句子。点击选好的词块可以撤回。'][mode]}</p><small>音频为原创教学情景的德语合成朗读。空格播放或暂停，方向键切换句子。</small></Section></aside></div></>
}
