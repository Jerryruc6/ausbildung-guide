'use client'
import {useEffect,useRef,useState,useMemo} from 'react'
import {Mic,Pause,Play,Volume2,Bookmark,Highlighter,ArrowUpFromLine,Sun,Moon,Check,ChevronRight,ChevronLeft,Square,RotateCcw} from 'lucide-react'
import {ReadLine} from './read-line'
import {type Context,unique,Select,Field} from './ui'
import {lessons} from './dialogues'
import {words} from './words'
import {playGerman,type VoiceControls} from './audio'
import {recorded,speaker,SourceLine,sentenceId,hasClip,toggleClip} from './voice-credits'
import {download} from './tracker'
import {stamp} from './logic'

type Pair={de:string,zh:string,id?:string,line?:number}
const lines:Pair[]=lessons.flatMap(l=>l.lines.map(([de,zh],line)=>({de,zh,line,id:l.id})))
const corpus:Pair[]=[...lines,...words.filter(w=>w.example).map(w=>({de:w.example,zh:w.translation}))]
const paired=new Map(corpus.map(p=>[p.de,p.zh]))
type Dictation={lang:string,onresult:(e:{results:[[{transcript:string}]]})=>void,onerror:()=>void,onend:()=>void,start:()=>void,abort:()=>void}
type Services={SpeechRecognition?:new()=>Dictation,webkitSpeechRecognition?:new()=>Dictation,Translator?:{create:(x:{sourceLanguage:string,targetLanguage:string})=>Promise<{translate:(s:string)=>Promise<string>,destroy:()=>void}>},TextDetector?:new()=>{detect:(im:ImageBitmap)=>Promise<{rawValue:string}[]>}}
const services=()=>window as Window&Services
export function SpeechInput({write,ctx}:{write:(s:string)=>void,ctx:Context}){
 const [on,O]=useState(false),mic=useRef<Dictation|null>(null)
 useEffect(()=>()=>{const v=mic.current;mic.current=null;v?.abort()},[])
 function start(){
  if(on){mic.current?.abort();return}
  const engine=services().SpeechRecognition||services().webkitSpeechRecognition
  if(!engine)return ctx.notify('浏览器没有德语识别功能，可用键盘上的语音输入。')
  if(!confirm('开始德语听写？浏览器可能将你的语音发送给其识别服务。'))return
  try{const m=mic.current=new engine();m.lang='de-DE'
   m.onresult=e=>{if(mic.current===m)write(e.results[0][0].transcript.trim())}
   m.onend=()=>{if(mic.current===m){mic.current=null;O(false)}}
   m.onerror=()=>{if(mic.current===m)ctx.notify('没有识别到语音，请检查麦克风和浏览器权限。')}
   m.start();O(true)
  }catch{ctx.notify('暂时无法启动语音识别。')}
 }
 return <button onClick={start} aria-pressed={on} title="德语语音输入" aria-label={on?'结束语音输入':'德语语音输入'}>{on?<Square size={16}/>:<Mic size={18}/>}</button>
}
export function Reader({ctx}:{ctx:Context}){
 const [mode,M]=useState(0),[q,Q]=useState(''),[voice,F]=useState('真人原声'),[index,I]=useState(0),[play,P]=useState(false),[rate,R]=useState('1×')
 const [draft,D]=useState(''),[local,L]=useState<Pair[]>([]),[marked,H]=useState<number[]>([]),[size,Z]=useState(19),[night,N]=useState(false),[hide,U]=useState(false),[message,E]=useState(''),[busy,B]=useState(false),[loop,T]=useState('顺序播放')
 const audio=useRef<VoiceControls|null>(null),timer=useRef<number>(0),picker=useRef<HTMLInputElement>(null),seq=useRef(0)
 const source=useMemo(()=>mode===0?corpus.filter(p=>(voice==='全部例句'||(voice==='真人原声'?recorded(p.de):!recorded(p.de)))&&(!q.trim()||(p.de+' '+p.zh).toLowerCase().includes(q.trim().toLowerCase()))):local,[mode,q,voice,local])
 const offset=Math.floor(index/10)*10
 const speed=useRef(rate),repeat=useRef(loop);speed.current=rate;repeat.current=loop
 function stop(){clearTimeout(timer.current);audio.current?.stop();P(false)}
 useEffect(()=>()=>{seq.current++;clearTimeout(timer.current);audio.current?.stop()},[])
 function reset(){stop();I(0)}
 function run(i:number,once=false){
  stop();const row=source[i];if(!row)return
  I(i);P(true)
  audio.current=playGerman(row.de,parseFloat(speed.current),()=>{
   const n=repeat.current==='单句循环'?i:i+1
   if(once||n>=source.length||repeat.current==='播完暂停'){P(false);return}
   timer.current=window.setTimeout(()=>run(n),450)
  },s=>{P(false);ctx.notify(s)},0,()=>P(false))
 }
 function save({de,zh,id:lesson,line}:Pair){
  if(lesson!==undefined&&line!==undefined){
   const id='audio-'+lesson+'-'+line
   ctx.save({saved:toggleClip(ctx.p.saved,de,id)})
   ctx.notify(hasClip(ctx.p.saved,de,id)?'已移除收藏':'已加入生词本')
   return
  }
  const id=sentenceId(de),item=ctx.p.custom.find(w=>w.id===id)
  if(item){ctx.star(item);return}
  if(ctx.p.custom.length>=500)return ctx.notify('自建词库已满，请先整理已有的单词。')
  ctx.save({saved:unique([id,...ctx.p.saved]),custom:[{id,level:'句子',topic:'我的例句',word:de,zh:zh||'待补充中文',example:'',translation:''},...ctx.p.custom]});ctx.notify('已加入生词本')
 }
 function parse(){
  const rows=draft.trim().split(/\r?\n/).flatMap(line=>{
   const [s,zh='']=line.split('\t')
   const parts=zh?[s]:s.replace(/([.!?])\s+(?=[A-ZÄÖÜ„"])/g,'$1\n').split('\n')
   return parts.map(v=>({de:v.trim(),zh:zh.trim()||paired.get(v.trim())||''}))
  }).filter(x=>x.de)
  if(rows.length>300||rows.some(r=>r.de.length>1000||r.zh.length>1000))return E('一次最多 300 句，每句不超过 1000 字，请分段导入。')
  reset();H([]);L(rows);E('')
 }
 async function file(f?:File){
  if(!f)return
  if(f.size>6000000)return E('请选择小于 6 MB 的文件。')
  try{
   if(f.type.startsWith('image/')){
    const Detector=services().TextDetector
    if(!Detector)return E('当前浏览器未提供本地图片识字。可用手机相册的提取文字功能，将德文粘贴进来。')
    const bitmap=await createImageBitmap(f)
    try{const result=await new Detector().detect(bitmap);if(!result.length)throw Error();D(result.map(x=>x.rawValue).join('\n').slice(0,30000))}finally{bitmap.close()}
   }else{const raw=await f.text();if(raw.startsWith('%PDF')||raw.includes('\0'))throw Error()
    D(raw.slice(0,30000));if(raw.length>30000)return E('只保留了前 30000 个字符。')}
   E('')
  }catch{E('无法读取，请使用 UTF-8 文本、双语 TSV 或清晰照片。')}
 }
 async function translate(){
  const engine=services().Translator
  if(!engine)return E('此浏览器没有内置翻译。可导入德中双语 TSV，或点德文单词逐个查看释义。')
  B(true);E('正在准备浏览器本机翻译，首次使用可能需要下载语言包…')
  const id=++seq.current
  let machine
  try{
   machine=await engine.create({sourceLanguage:'de',targetLanguage:'zh'})
   for(let i=0;i<local.length;i++){
    if(id!==seq.current)return
    if(local[i].zh)continue
    const zh=await machine.translate(local[i].de)
    if(id!==seq.current)return
    L(old=>old.map((p,j)=>i===j?{...p,zh}:p));E('翻译中 '+(i+1)+' / '+local.length)
   }
   E('已生成对照译文，可逐句修改。')
  }catch{E('当前设备未能加载德中语言包。可以直接在每句下方补充译文。')}
  finally{machine?.destroy();B(false)}
 }
 function exportPairs(only=false){
  const cell=(s:string)=>s.replace(/[\t\n\r]/g,' ').replace(/^([=+@-])/,"'$1")
  download('德途对照-'+stamp()+'.tsv',local.filter((_,i)=>!only||marked.includes(i)).map(p=>cell(p.de)+'\t'+cell(p.zh)).join('\n'),'text/tab-separated-values;charset=utf-8')
 }
 return <div className={'readerApp'+(night?' darkRead':'')}>
 <div className="heading"><h1>双语精读</h1><div className="readTools"><button aria-label="减小字号" onClick={()=>Z(Math.max(15,size-2))}>A−</button><button aria-label="放大字号" onClick={()=>Z(Math.min(31,size+2))}>A+</button><button aria-label="切换明暗" onClick={()=>N(!night)}>{night?<Sun size={19}/>:<Moon size={19}/>}</button></div></div>
 <div className="switch">{['例句库','读自己的文章'].map((s,i)=><button key={s} className={mode===i?'chosen':''} onClick={()=>{reset();M(i)}}>{s}</button>)}</div>
 {!mode?<div className="readFilters"><Field value={q} set={s=>{reset();Q(s)}} placeholder="查德文或中文例句"/><Select value={voice} label="例句音源" change={s=>{reset();F(s)}} options={['真人原声','合成示范','全部例句']}/></div>:<div className="readEditor">
 <textarea rows={5} aria-label="德语原文" maxLength={30000} value={draft} onChange={e=>D(e.target.value)} placeholder="粘贴德语文章，或每行一组德文和中文，用 Tab 分隔。"/>
 <div className="readTools"><input ref={picker} hidden type="file" accept=".txt,.tsv,image/*" onChange={e=>{file(e.target.files?.[0]);e.target.value=''}}/><button onClick={()=>picker.current?.click()}><ArrowUpFromLine size={16}/>文本或照片</button>
 <SpeechInput ctx={ctx} write={s=>D(v=>(v+'\n'+s).slice(0,30000))}/><button className="primary" disabled={busy||!draft.trim()} onClick={parse}>开始精读</button></div>
 {!!local.length&&<div className="readTools"><button disabled={busy} onClick={translate}>本机翻译</button><button onClick={()=>exportPairs()}>导出双语 TSV</button>{!!marked.length&&<button onClick={()=>exportPairs(true)}>导出标记 {marked.length} 句</button>}</div>}
 <small>仅在本页处理。收藏的句子会进入个人生词本。设备朗读可能使用系统在线语音服务。</small><p role="status">{message}</p></div>}
 {source.length>0?<><div className="readTransport"><button className="playReader" onClick={()=>play?stop():run(index)} aria-label={play?'停止连播':'开始连播'}>{play?<Square size={17} fill="currentColor"/>:<Play size={17} fill="currentColor"/>}</button><b>{index+1} / {source.length}</b>
 <Select label="朗读速度" value={rate} change={x=>{R(x);audio.current?.rate(parseFloat(x))}} options={['0.75×','0.9×','1×','1.15×']}/><Select label="朗读模式" value={loop} change={T} options={['顺序播放','单句循环','播完暂停']}/><button onClick={()=>U(!hide)}>{hide?'显示译文':'隐藏译文'}</button></div>
 <div className="readerPaper">{source.slice(offset,offset+10).map((p,j)=>{
 const i=offset+j,saved=p.id?hasClip(ctx.p.saved,p.de,'audio-'+p.id+'-'+p.line):ctx.p.saved.includes(sentenceId(p.de)),mark=mode===1&&marked.includes(i)
 return <div key={i} className={'readRow'+(i===index?' here':'')+(mark?' lit':'')}>
 <button aria-label={'播放第 '+(i+1)+' 句'} onClick={()=>run(i,true)}><Volume2 size={19}/></button>
 <div style={{fontSize:size}}><ReadLine ctx={ctx} before={stop} text={p.de}/>
 {!hide&&(mode?<textarea aria-label={'第 '+(i+1)+' 句译文'} rows={1} disabled={busy} maxLength={1000} placeholder="补充中文翻译…" value={p.zh} onChange={e=>L(local.map((r,n)=>i===n?{...r,zh:e.target.value}:r))}/>:<p>{p.zh}</p>)}
 <div className="readBy">{recorded(p.de)?<details><summary>真人 · {speaker(p.de)}</summary><SourceLine text={p.de}/></details>:<small>合成朗读</small>}{p.id&&<button onClick={()=>ctx.go('listen/'+p.id+'/'+p.line)}>跟读 <ChevronRight size={13}/></button>}</div></div>
 <div><button aria-label={saved?'移出例句':'收藏例句'} onClick={()=>save(p)}><Bookmark size={17} fill={saved?'currentColor':'none'}/></button>{!!mode&&<button aria-label="标记句子" aria-pressed={mark} onClick={()=>H(mark?marked.filter(n=>n!==i):[...marked,i])}><Highlighter size={17}/></button>}</div></div>})}</div>
 {source.length>10&&<div className="readTools pager"><button disabled={!offset} onClick={()=>{stop();I(offset-10);window.scrollTo(0,0)}}><ChevronLeft size={16}/>上一页</button><span>{offset/10+1} / {Math.ceil(source.length/10)}</span><button disabled={offset+10>=source.length} onClick={()=>{stop();I(offset+10);window.scrollTo(0,0)}}>下一页<ChevronRight size={16}/></button></div>}</>:!mode&&<div className="empty">没找到匹配例句。试试切换到「全部例句」。</div>}
 </div>
}
