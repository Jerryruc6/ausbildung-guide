'use client'
import {useEffect,useMemo,useRef,useState,type KeyboardEvent} from 'react'
import {ArrowLeft,ArrowRight,Bookmark,Check,ChevronDown,ChevronLeft,ChevronRight,Copy,History,Keyboard,MoreHorizontal,Pause,Play,Search,Star,Volume2,X,AudioLines,BookOpen,PanelTop,BookMarked,NotebookPen,Plus,RotateCcw} from 'lucide-react'
import {strip,baseInfo,getLex,asHit,part,expandKey,loadIndex,clean,findLex,extendedForms,initialHit,toWord,type Lex,type Hit} from './lex'
import {Flash,Field,Listen,Save,unique,type Context} from './ui'
import {playlistPath,pickClips} from './radio'
import {SpeechInput} from './reader'
import {Stack} from './stack'
import {recorded,SourceLine,speaker} from './voice-credits'
import {ReadLine} from './read-line'
import {lessons} from './dialogues'
import {words,type Word} from './words'
import {playGerman,stopVoice,waveData,type VoiceControls} from './audio'
import {stamp} from './logic'
import {download} from './tracker'

const unpack=(value:string)=>{try{return decodeURIComponent(value)}catch{return ''}}
const cases=['第一格 · 主格','第四格 · 宾格','第三格 · 与格','第二格 · 属格']
const people=['ich','du','er / sie / es','wir','ihr','sie / Sie']
const tenses=['现在时 Präsens','过去时 Präteritum','现在完成时 Perfekt','过去完成时 Plusquamperfekt','将来时 Futur I','将来完成时 Futur II','第一虚拟式 Konjunktiv I','第二虚拟式 Konjunktiv II']
const nounProps:Record<string,string[]>={der:['阳性','der','den','dem','des'],die:['阴性','die','die','der','der'],das:['中性','das','das','dem','des']}
const examples:Record<string,[string,string][]>={
 Bahnhof:[['Ich suche den Bahnhof.','我在找火车站。'],['Lass uns zusammen zum Bahnhof gehen.','我们一起去火车站吧。'],['Kommst du noch mit zum Bahnhof?','你还一起去火车站吗？']],
 Anmeldung:[['Die Anmeldung ist auch online möglich.','也可以在网上报名。'],['Die Anmeldung ist im Erdgeschoss.','接待处在底层。']],
 gehen:[['Wie geht es dir?','你最近怎么样？'],['Gestern ging ich zu Fuß nach Hause.','昨天我走路回的家。']],
 sein:[['Wir waren gestern in Berlin.','我们昨天在柏林。'],['Bist du schon da?','你已经到了吗？']],
 Haus:[['Unser Haus steht am Fluss.','我们的房子在河边。'],['Die Häuser hier sind sehr alt.','这里的房子都很老。']],
 Termin:[['Kann ich den Termin verschieben?','我能改一下预约时间吗？']],
 Feierabend:[['Wann hast du heute Feierabend?','你今天几点下班？']],
 wohnen:[['Wo wohnst du jetzt?','你现在住在哪里？']],
 machen:[['Was machst du beruflich?','你是做什么工作的？']],
 kommen:[['Woher kommst du?','你来自哪里？']]
}
function PlayWord({text,ctx,label='播放发音',slow=false}:{text:string,ctx:Context,label?:string,slow?:boolean}){
 const [playing,set]=useState(false),voice=useRef<VoiceControls|null>(null)
 useEffect(()=>{set(false);return()=>voice.current?.stop()},[text])
 function play(){
  if(playing){voice.current?.stop();set(false);return}
  set(true)
  voice.current=playGerman(text,slow ? .75 : 1,()=>set(false),m=>{set(false);ctx.notify(m)},0,()=>set(false))
 }
 return <button className={'speakEntry'+(playing?' isPlaying':'')} title={label} aria-label={playing?'停止发音':label} onClick={play}>{playing?<AudioLines size={19}/>:<Volume2 size={20}/>}</button>
}
function FormTest({row,tense,ctx}:{row:Lex,tense:number,ctx:Context}){
 const [active,A]=useState(false),[cursor,C]=useState(0),[value,V]=useState(''),[checked,G]=useState(false),[missed,M]=useState<number[]>([]),[only,O]=useState<number[]>([])
 const forms=row.f?.[tense]||[],all=people.map((_,i)=>i).filter(i=>!!forms[i]),list=only.length?only:all
 const n=list[cursor],answer=forms[n]||'',valid=answer.split(/, | \/ /).some(s=>s.normalize('NFC')===value.normalize('NFC').trim().replace(/\s+/g,' '))
 function restart(ids:number[]=[]){C(0);G(false);V('');M([]);O(ids);A(true)}
 function submit(){
  if(!checked){
   if(!valid)M([...missed,n])
   G(true)
   if(cursor+1===list.length){
    const k=stamp()+'-变位测试'
    ctx.save({practice:{...ctx.p.practice,[k]:(ctx.p.practice[k]||0)+list.length}})
   }
  }else{C(cursor+1);V('');G(false)}
 }
 if(!list.length)return null
 if(!active)return <button className="minor startFormTest" onClick={()=>restart()}><NotebookPen size={17}/>练习这个时态</button>
 return <div className="formTest">
 <div className="line"><b>{row.w} · {cursor<list.length?(cursor+1)+' / '+list.length:'已完成'}</b><button className="minor" onClick={()=>A(false)}>结束练习</button></div>
 {cursor<list.length?<><div className="line"><span lang="de">{people[n]}</span><input lang="de" key={n} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} disabled={checked} placeholder="只填动词形式" aria-label="填写动词变位" value={value} onChange={e=>V(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing)submit()}}/></div>
 <div className="line"><span role="status">{checked?(valid?'正确！':'参考答案　'+answer):'按回车核对'}</span>
 <button className="primary" onClick={submit}>{checked?cursor+1===list.length?'看结果':'下一题':'核对'}</button></div></>:<>
 <div>答对 {list.length-missed.length} / {list.length}</div>
 {missed.map(i=><p key={i}>{people[i]}　<b>{forms[i]}</b></p>)}
 <div className="line"><button className="minor" onClick={()=>restart()}>再练一次</button>{!!missed.length&&<button className="primary" onClick={()=>restart(missed)}>只练错题</button>}</div></>}
 </div>
}
function Grammar({row,ctx}:{row:Lex,ctx:Context}){
 const [tense,S]=useState(()=>Math.max(0,row.f?.slice(0,8).findIndex(x=>x.some(Boolean))||0)),f=row.f||[]
 if(!f.length)return <p>这个词条暂无词形表。</p>
 if(row.p==='v')return <div className="grammarBox"><div className="select"><select aria-label="动词时态" value={tense} onChange={e=>S(+e.target.value)}>{tenses.map((v,n)=>f[n]?.some(Boolean)&&<option key={v} value={n}>{v}</option>)}</select><ChevronDown size={16}/></div>
 <FormTest key={tense} row={row} tense={tense} ctx={ctx}/><div className="pronouns">{people.map((s,k)=>{const form=f[tense]?.[k];return <div key={s}><small>{s}</small><b lang="de">{form||'—'}</b>{form&&<PlayWord ctx={ctx} text={s.split(' /')[0]+' '+form} label={'朗读 '+s+' '+form}/>}</div>})}</div>
 {f[8]?.some(Boolean)&&<p className="formsCaption">{f[8][0]?'第二分词 '+f[8][0]+'　':''}{f[8][1]?'助动词 '+f[8][1]+'　':''}{f[8][2]?'命令式 '+f[8][2]:''}</p>}</div>
 if(row.p==='n')return <div className="grammarBox"><table><thead><tr><th>格</th><th>单数</th><th>复数</th></tr></thead>
 <tbody>{cases.map((c,j)=><tr key={c}><th>{c}</th>{[0,1].map(k=>{
 const form=f[j]?.[k],article=k?['die','die','den','der'][j]:nounProps[row.g||'']?.[j+1]||''
 return <td lang="de" key={k}>{form?<><small>{article} </small>{form}</>:'—'}</td>
 })}</tr>)}</tbody></table></div>
 return <div className="grammarBox">{['原级','比较级','最高级'].map((t,n)=>f[0][n]&&<div className="formPair" key={t}><small>{t}</small><b>{f[0][n]}</b><PlayWord ctx={ctx} text={f[0][n]}/></div>)}</div>
}
function formInfo(row:Lex){
 const f=row.f
 if(!f)return []
 if(row.p==='n')return f[0]?.[1]?[['复数','die '+f[0][1]]]:[]
 if(row.p==='v')return [['第三人称',f[0]?.[2]],['过去时',f[1]?.[2]],['第二分词',f[8]?.[0]]].filter(([,v])=>!!v)
 if(row.p==='a')return [['比较级',f[0]?.[1]],['最高级',f[0]?.[2]]].filter(([,v])=>!!v)
 return []
}
type VoicePair={de:string,zh:string,answer:string}
function WordEar({ctx,pairs}:{ctx:Context,pairs:VoicePair[]}){
 const [round,R]=useState<VoicePair[]>([]),[idx,I]=useState(0),[checked,C]=useState(false),[draft,D]=useState(''),[mistakes,M]=useState<VoicePair[]>([])
 const [hint,H]=useState(false),[playing,P]=useState(false)
 const voice=useRef<VoiceControls|null>(null),field=useRef<HTMLInputElement>(null),locked=useRef(false)
 const r=round[idx]
 function stop(){voice.current?.stop();P(false)}
 function play(item:VoicePair,rate=1){
  stop();P(true)
  voice.current=playGerman(item.de,rate,()=>P(false),msg=>{P(false);ctx.notify(msg)},0,()=>P(false))
 }
 useEffect(()=>()=>voice.current?.stop(),[])
 function show(items:VoicePair[],n:number){
  stop();locked.current=false;D('');I(n);H(false);C(false)
  if(items[n]){play(items[n]);requestAnimationFrame(()=>field.current?.focus())}
 }
 function begin(items:VoicePair[]){
  const take=items.slice(0,10)
  R(take);M([]);show(take,0)
 }
 const normalized=draft.trim().normalize('NFC')
 const correct=r&&r.answer===normalized
 function judge(){
  if(checked){show(round,idx+1);return}
  if(locked.current||!r)return
  locked.current=true
  C(true)
  if(!correct)M([...mistakes,r])
  const key=stamp()+'-查词听写'
  ctx.save({practice:{...ctx.p.practice,[key]:(ctx.p.practice[key]||0)+1}})
 }
 function insert(ch:string){
  const el=field.current
  if(!el)return
  const a=el.selectionStart??draft.length,b=el.selectionEnd??a
  D(draft.slice(0,a)+ch+draft.slice(b));el.focus()
  requestAnimationFrame(()=>el.setSelectionRange(a+1,a+1))
 }
 if(!pairs.length)return null
 if(!round.length)return <div className="termAudio"><button onClick={()=>ctx.go(playlistPath(pairs.map(x=>x.de)))}><AudioLines size={18}/>原声连播 · {pairs.length} 句</button>
 <button onClick={()=>begin(pairs)}><NotebookPen size={16}/>听写这个词</button></div>
 return <section className="termQuiz">
 <div className="line"><b>{r?'原声听写　'+(idx+1)+' / '+round.length:'答对 '+(round.length-mistakes.length)+' / '+round.length+' 题'}</b>
 <button className="minor" onClick={()=>{stop();R([])}}>退出听写</button></div>
 {r?<><div className="termSentence" lang="de">{r.de.split(/([a-zA-ZäöüßÄÖÜẞéÉ]+(?:[-’'][a-zA-ZäöüßÄÖÜẞéÉ]+)*)/g).map((v,j)=>j%2&&v===r.answer?<mark key={j}>{checked?v:'　　　'}</mark>:v)}</div>
 {hint||checked?<p>{r.zh}</p>:<button className="minor" onClick={()=>H(true)}>看中文提示</button>}
 <div className="termInput"><button onClick={()=>play(r)} aria-label="重听例句">{playing?<AudioLines size={18}/>:<Volume2 size={19}/>}</button>
 <input ref={field} lang="de" value={draft} onChange={e=>D(e.target.value)} placeholder="按原句填写，区分大小写" maxLength={60} aria-label="原声听写填空" autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} readOnly={checked} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing&&!e.repeat){e.preventDefault();judge()}}}/>
 <button onClick={()=>play(r,.8)}>0.8×</button></div>
 {checked?<strong role="status">{correct?'答对了！':normalized.toLowerCase()===r.answer.toLowerCase()?'注意大小写，应写作 '+r.answer:'原句用的是 '+r.answer}</strong>:<div className="termKeys">{Array.from('äöüßÄÖÜ').map(ch=><button key={ch} onClick={()=>insert(ch)}>{ch}</button>)}</div>}
 <button className="primary" onClick={judge}>{checked?idx===round.length-1?'查看听写成绩':'下一句':normalized?'核对答案':'显示答案'}</button>
 <details className="radioCredit"><summary>录音与原句来源</summary><SourceLine text={r.de}/></details>
 </>:<><p>{mistakes.length?'再听一遍这些词　'+unique(mistakes.map(x=>x.answer)).join('、'):'本组听写完成'}</p>
 <div className="line"><button className="minor" onClick={()=>begin(pairs)}>再练一次</button>{!!mistakes.length&&<button className="primary" onClick={()=>begin(mistakes)}>只练错题</button>}</div></>}
 </section>
}
function Lookup({ctx,hit}:{ctx:Context,hit:Hit}){
 const [remote,set]=useState<Lex>(),[tab,T]=useState('释义'),[busy,B]=useState(false),[problem,E]=useState(false)
 const core=hit.word?baseInfo(hit.word):undefined
 const d=remote||core,w=toWord(hit,d)
 const article=d?.g||w.word.match(/^(der|die|das) /)?.[1]||''
 const head=d?.w||strip(w.word),ipa=d?.i
 const known=ctx.p.saved.includes(w.id)
 const [note,N]=useState(ctx.p.notes?.[hit.key]||'')
 const desc=unique([hit.word?.zh||'',...(d?.d||[hit.d])].filter(t=>!!t&&!t.endsWith('：')&&!t.endsWith(':')))
 useEffect(()=>{
  if(!hit.key.startsWith('mine-wb-'))return
  let keep=true
  B(true);getLex(hit.key.slice(8)).then(x=>{if(keep)set(x)}).catch(()=>{if(keep)E(true)}).finally(()=>{if(keep)B(false)})
  return()=>{keep=false}
 },[hit.key])
 useEffect(()=>N(ctx.p.notes?.[hit.key]||''),[hit.key,ctx.p.notes?.[hit.key]])
 const {lines,voices}=useMemo(()=>{
  const items:[string,string][]=[]
  
  for(const pair of Object.prototype.hasOwnProperty.call(examples,head)?examples[head]:[])if(!items.some(e=>e[0]===pair[0]))items.push(pair)
  if(hit.word?.example&&!hit.key.startsWith('mine-wb-')&&!items.some(([de])=>de===hit.word?.example))items.push([hit.word.example,hit.word.translation])
  const tokens=new Set([head,...(d?.p==='v'?d.f?.slice(0,2).flat()||[]:d?.p==='n'?[d.f?.[0]?.[1]||'']:[])].filter(Boolean).map(s=>s.toLowerCase()))
  const contains=(s:string)=>s.toLowerCase().split(/[^a-zäöüß-]+/).some(t=>tokens.has(t))
  for(const l of lessons)for(const [s,zh] of l.lines)if(contains(s)&&!items.some(v=>v[0]===s))items.push([s,zh])
  if(items.length<5)for(const w of words){
   if(contains(w.example)&&!items.some(v=>v[0]===w.example))items.push([w.example,w.translation])
   if(items.length>=8)break
  }
  const voices:VoicePair[]=[]
  for(const [de,zh] of items){
   if(!recorded(de))continue
   const answer=de.match(/[a-zA-ZäöüßÄÖÜẞéÉ]+(?:[-’'][a-zA-ZäöüßÄÖÜẞéÉ]+)*/g)?.find(v=>tokens.has(v.toLowerCase()))
   if(answer)voices.push({de,zh,answer})
  }
  return {lines:items.sort((a,b)=>Number(recorded(b[0]))-Number(recorded(a[0]))),voices}
 },[head,hit.key,d])
 const variants=d?formInfo(d):[]
 const source=encodeURIComponent(head)
 function save(){
  if(known||ctx.deck.some(v=>v.id===hit.key)){ctx.star(w);return}
  if(ctx.p.custom.length>=500)return ctx.notify('自建词库已满，请先整理已有的单词。')
  ctx.save({custom:[w,...ctx.p.custom],saved:unique([w.id,...ctx.p.saved])});ctx.notify('已加入生词本')
 }
 const showForms=!!d?.f?.some(v=>v.some(Boolean)),tabs=['释义',...(lines.length?['例句']:[]),...(showForms?[d?.p==='v'?'动词变位':'词形']:[]),'笔记']
 return <article className="lookupBody">
 {hit.via&&<p className="viaWord"><span lang="de">{hit.via}</span> 的原形</p>}
 <div className="headwordLine"><div className="entryName"><h2 lang="de">{article&&<span className={article}>{article} </span>}{article?head:w.word}</h2>
 <PlayWord ctx={ctx} text={w.word} label={'朗读 '+w.word}/></div>
 <button className={'bookmarkTerm'+(known?' collected':'')} onClick={save} aria-pressed={known} aria-label={known?'移出生词本':'加入生词本'}><Bookmark size={18} fill={known?'currentColor':'none'}/><span>{known?'已收藏':'加入生词本'}</span></button></div>
 <div className="wordMeta">{ipa&&<span lang="de" className="ipa">{ipa}</span>}<span>{(article? nounProps[article]?.[0]||'':'')+part(d?.p||hit.p)}</span>{w.level!=='词典'&&<span className="cefrPill">{w.level}</span>}{w.topic!=='我的单词'&&<span>{w.topic}</span>}</div>
 <div className="wordTabs">{tabs.map(v=><button key={v} aria-pressed={v===tab} onClick={()=>T(v)}>{v}</button>)}</div>
 <div key={tab} className="readingPane">
 {tab==='释义'&&<>
 <div className="meanings">{desc.slice(0,5).map((v,j)=><div key={v}>{desc.length>1&&<span>{j+1}</span>}<strong>{v}</strong></div>)}</div>
 {!!variants.length&&<button className="wordSummary" onClick={()=>T(d?.p==='v'?'动词变位':'词形')}>{variants.map(([name,value])=><span key={name}><small>{name}</small><b lang="de">{value}</b></span>)}<ChevronRight size={16}/></button>}
 {busy&&<small>正在载入词形…</small>}{problem&&<small>暂时无法读取完整词形，稍后请重新打开。</small>}
 </>}
 {(tab==='释义'||tab==='例句')&&!!lines.length&&<div className="exampleList">
 <div className="line"><h3>双语例句</h3>{tab==='释义'&&lines.length>3&&<button className="minor" onClick={()=>T('例句')}>全部 {lines.length} 句</button>}</div>
 <WordEar ctx={ctx} pairs={voices}/>
 {lines.slice(0,tab==='释义'?3:lines.length).map(([de,zh])=><div className="exampleLine" key={de}><div><ReadLine ctx={ctx} text={de} mark={voices.find(c=>c.de===de)?.answer||head}/><p>{zh}{recorded(de)&&<button className="originalTag" title="打开原声跟读" onClick={()=>{const l=lessons.find(x=>x.lines.some(r=>r[0]===de));if(l)ctx.go('listen/'+l.id+'/'+l.lines.findIndex(r=>r[0]===de))}}>原声跟读</button>}</p></div><PlayWord text={de} ctx={ctx} label={'朗读例句 '+de}/></div>)}</div>}
 {(tab==='词形'||tab==='动词变位')&&d&&<Grammar row={d} ctx={ctx}/>}
 {tab==='笔记'&&<div className="notePad"><textarea rows={5} maxLength={700} placeholder="写下搭配、易错点，或者自己造个句子…" aria-label="单词笔记" value={note} onChange={e=>N(e.target.value)}/><div className="line"><small>{note.length} / 700</small>
 <button className="primary" disabled={note===(ctx.p.notes?.[hit.key]||'')} onClick={()=>{const notes={...ctx.p.notes};if(note.trim())notes[hit.key]=note.trim();else delete notes[hit.key];if(note.trim()&&w.id.startsWith('mine-wb-')&&!ctx.p.custom.some(v=>v.id===w.id)){
 if(ctx.p.custom.length>=500)return ctx.notify('自建词库已满，请先整理已有单词。')
 ctx.save({notes,custom:[w,...ctx.p.custom]})
 }else ctx.save({notes});ctx.notify('笔记已保存')}}>保存笔记</button></div></div>}
 </div>
 <div className="entryLinks"><button onClick={()=>ctx.open('settings')}><Volume2 size={14}/>发音设置</button><a target="_blank" rel="noreferrer" href={'https://de.wiktionary.org/wiki/'+source}>德德释义 ↗</a><a target="_blank" rel="noreferrer" href={'https://en.wiktionary.org/wiki/'+source+'#German'}>德英释义 ↗</a></div>
 <details className="wordCredit"><summary>词条来源与授权</summary><p>德途学习词库与<a target="_blank" rel="noreferrer" href={'https://zh.wiktionary.org/wiki/'+source}>中文维基词典</a>、<a target="_blank" rel="noreferrer" href={'https://de.wiktionary.org/wiki/'+source}>德语维基词典</a>贡献者。经 <a href="https://kaikki.org/" target="_blank" rel="noreferrer">Kaikki</a> 提取，简体化并整理词形，派生数据依 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> 共享。</p>{lines.filter(([de])=>recorded(de)).map(([de])=><div key={de}>{de} <SourceLine text={de}/></div>)}</details>
 </article>
}
function SearchField({ctx,pick,value='',quick=false}:{ctx:Context,pick:(h:Hit)=>void,value?:string,quick?:boolean}){
 const [q,Q]=useState(value),[keypad,K]=useState(false),[open,O]=useState(false),[pos,P]=useState(0)
 const [more,M]=useState<Hit[]>([]),[busy,B]=useState(false),[loaded,L]=useState(false),[failed,E]=useState(false)
 const input=useRef<HTMLInputElement>(null),parent=useRef<HTMLDivElement>(null)
 const data=useMemo(()=>findLex(q,more,ctx.p.custom),[q,more,loaded,ctx.p.custom])
 const clips=useMemo(()=>q.trim().replace(/[?!.。？！]+$/,'').length>1?pickClips(q.trim().replace(/[?!.。？！]+$/,''),'所有等级','所有声音',[],false):[],[q])
 function listen(){enter.current='';O(false);K(false);ctx.go(playlistPath(clips.map(r=>r.de)))}
 const at=Math.min(pos,data.length-1)
 const enter=useRef('')
 const listid=quick?'quick-options':'lookup-options'
 function accept(h:Hit){enter.current='';K(false);O(false);Q('');P(0);input.current?.blur();pick(h)}
 useEffect(()=>{
  const outside=(event:Event)=>{if(!parent.current?.contains(event.target as Node)){enter.current='';O(false);K(false)}}
  const focus=(e:globalThis.KeyboardEvent)=>{
   if(!quick&&e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)&&!document.querySelector('dialog[open]')){
    e.preventDefault();e.stopImmediatePropagation();input.current?.focus();input.current?.select()
   }
  }
  document.addEventListener('pointerdown',outside);window.addEventListener('keydown',focus,true)
  return()=>{document.removeEventListener('pointerdown',outside);window.removeEventListener('keydown',focus,true)}
 },[])
 useEffect(()=>{
  let current=true
  if(enter.current!==q)enter.current=''
  M([]);P(0)
  if(!q.trim()){B(false);return}
  const immediate=findLex(q,[],ctx.p.custom)
  if(quick&&value===q&&!open&&immediate.length&&(immediate[0].score||0)>135)pick(immediate[0])
  B(true);E(false)
  const timer=window.setTimeout(async()=>{
   const [entries,forms]=await Promise.allSettled([loadIndex(),extendedForms(q)])
   if(!current)return
   const extra=forms.status==='fulfilled'?forms.value:[]
   L(entries.status==='fulfilled');E(entries.status==='rejected');M(extra);B(false)
   if(enter.current===q){
    enter.current=''
    const top=findLex(q,extra,ctx.p.custom)[0]
    if(top){accept(top);return}
    if(clips.length){listen();return}
   }
   if(quick&&value===q&&!open){
    const opts=findLex(q,extra,ctx.p.custom)
    if(opts[0]&&(opts[0].score||0)>125)pick(opts[0])
    else O(true)
   }
  },quick?0:125)
  return()=>{current=false;clearTimeout(timer)}
 },[q])
 function onKey(e:KeyboardEvent<HTMLInputElement>){
  if(e.nativeEvent.isComposing||e.keyCode===229)return
  if(e.key==='Escape'&&(open||keypad)){e.preventDefault();e.stopPropagation();enter.current='';K(false);O(false);return}
  if(e.key==='Enter'&&clips.length&&e.altKey){e.preventDefault();listen();return}
  if(e.key==='Enter'&&busy&&q.trim()&&(!data.length||(data[0].score||0)<160)&&pos===0){e.preventDefault();enter.current=q;return}
  if(e.key==='Enter'&&clips.length&&!data.length){e.preventDefault();listen();return}
  if(e.key==='Enter'&&data.length){e.preventDefault();accept(data[Math.max(0,at)]);return}
  if(data.length&&['ArrowUp','ArrowDown'].includes(e.key)){
   e.preventDefault();O(true)
   const next=(at+(e.key==='ArrowDown'?1:-1)+data.length)%data.length
   P(next);document.getElementById(listid+next)?.scrollIntoView({block:'nearest'})
  }
 }
 return <div className="dictionaryInput" ref={parent}>
 <div className="queryLine"><Search size={21}/>
 <input ref={input} type="search" placeholder="输入德语、中文或变位形式" aria-label="德汉查词" maxLength={120} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck="false" enterKeyHint="search" role="combobox" aria-expanded={open&&!!q} aria-controls={listid} aria-activedescendant={open&&at>=0?listid+at:undefined} value={q} onFocus={()=>{O(true);void loadIndex().catch(()=>{})}} onChange={e=>{Q(e.target.value);O(true)}} onKeyDown={onKey}/>
 {!q&&<SpeechInput ctx={ctx} write={s=>{Q(s.replace(/[.?!]+$/,''));O(true);input.current?.focus()}}/>}
 {q&&<button className="queryClear" aria-label="清空" onClick={()=>{Q('');input.current?.focus()}}><X size={16}/></button>}
 <button aria-label="输入德语特殊字符" aria-pressed={keypad} title="德语字符" onClick={()=>K(!keypad)}><Keyboard size={21}/></button></div>
 {keypad&&<div className="umlautKeys">{Array.from('äöüßÄÖÜ').map(ch=><button key={ch} onClick={()=>{const field=input.current!,a=field.selectionStart??q.length,b=field.selectionEnd??a;Q(q.slice(0,a)+ch+q.slice(b));O(true);field.focus({preventScroll:true});requestAnimationFrame(()=>field.setSelectionRange(a+1,a+1))}}>{ch}</button>)}</div>}
 {open&&q.trim()&&<div className="lookupList" id={listid} role="listbox" aria-label="词条联想">
 {!!clips.length&&<button className="termSuggestion" role="option" aria-selected={false} onClick={listen}><AudioLines size={17}/><span>听原声例句 · {clips.length} 句</span><small lang="de">{clips[0].de}</small><ChevronRight size={16}/></button>}
 {data.map((h,n)=><div key={h.key} className="lexMatch" role="option" id={listid+n} aria-selected={at===n} onPointerMove={e=>{if(e.pointerType==='mouse')P(n)}} onClick={()=>accept(h)}>
 <div><strong lang="de">{h.w}</strong><small>{h.via?'原形 · ':''}{part(h.p)}</small></div><span>{h.d}</span></div>)}
 {busy&&<small className="lookupInfo" role="status">正在查扩展词库…</small>}
 {!data.length&&!clips.length&&!busy&&<div className="lookupMiss"><b>{failed?'扩展词典暂时不可用':'没找到这个词'}</b><small>可以检查拼写，或在全站查例句、学校和办事指南。</small>
 <button className="minor" onClick={()=>ctx.open('search')}>打开全站搜索</button></div>}
 </div>}
 </div>
}
function StudyAudio({ctx}:{ctx:Context}){
 const [playing,P]=useState(false),player=useRef<VoiceControls|null>(null)
 const lesson=lessons.find(l=>l.id===ctx.p.lastLesson)||lessons.find(l=>l.id==='station-live')||lessons[0]
 const i=ctx.p.lastLesson===lesson.id?Math.min(ctx.p.lastLine||0,lesson.lines.length-1):0
 const de=lesson.lines[i][0],level=lesson.level
 useEffect(()=>()=>player.current?.stop(),[de])
 function toggle(){
  if(playing){player.current?.stop();P(false);return}
  P(true)
  player.current=playGerman(de,1,()=>P(false),m=>{P(false);ctx.notify(m)},0,()=>P(false))
 }
 const pool=lessons.filter(l=>l.kind==='真人原声').flatMap(l=>l.lines.map(([de,zh],n)=>({de,zh,n,id:l.id})))
 const day=new Date(ctx.now),daily=pool[Math.floor(Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/86400000)%pool.length]
 const [show,V]=useState(false)
 return <section className="studyAudio">
 <div className="miniHead"><h2>{ctx.p.lastLesson?'继续听力':'今日听力'}</h2><button className="quietText" onClick={()=>ctx.go('listen/'+lesson.id)}>进入练习</button></div>
 <div className="audioPost">
 <img src="/bahn-small.webp" alt="" draggable={false}/>
 <button className="audioPostTitle" onClick={()=>ctx.go('listen/'+lesson.id)}><small>{level} · {lesson.kind}</small><b>{lesson.title}</b></button>
 <button className="audioPlay" onClick={toggle} aria-label={playing?'停止听力预览':'播放听力预览'}>{playing?<Pause size={19} fill="currentColor"/>:<Play size={19} fill="currentColor"/>}</button>
 <div aria-hidden="true" className={'audioProgress'+(playing?' active':'')}>{waveData(de).points.filter((_,n)=>n%2===0).map((v,n)=><i key={n} style={{height:Math.max(3,v*.22),animationDelay:-.1*(n%9)+'s'}}/>)}</div>
 </div>
 <button className="queueLink" onClick={()=>ctx.go('listen/radio')}><AudioLines size={17}/>原声随身听<ChevronRight size={15}/></button>
 {daily&&<div className="dailyNative"><div className="line"><b>每日一句</b><PlayWord label="播放每日原声" text={daily.de} ctx={ctx}/></div>
 <ReadLine text={daily.de} ctx={ctx}/>{show&&<p>{daily.zh}</p>}<div className="line"><button className="quietText" onClick={()=>V(!show)}>{show?'隐藏中文':'看中文'}</button><button className="quietText" onClick={()=>ctx.go('listen/'+daily.id+'/'+daily.n)}>原声跟读</button></div>
 <details><summary>{speaker(daily.de)} · 来源</summary><SourceLine text={daily.de}/></details></div>}
 </section>
}
export function WordDesk({ctx}:{ctx:Context}){
 const [steps,A]=useState<Hit[]>([initialHit]),[idx,I]=useState(0),[recent,R]=useState<Hit[]>([])
 const hit=steps[idx]||initialHit
 const previous=ctx.p.recent||[]
 function pick(next:Hit){
  if(hit.key!==next.key){const arr=[...steps.slice(0,idx+1),next].slice(-54);A(arr);I(arr.length-1)}
  if(previous[0]!==next.key)ctx.save({recent:unique([next.key,...previous]).slice(0,20)})
 }
 useEffect(()=>{
  let live=true
  if(ctx.route.startsWith('id-'))expandKey(ctx.route.slice(3),ctx.deck).then(x=>{if(x&&live){A([x]);I(0)}}).catch(()=>{})
  return()=>{live=false}
 },[ctx.route,ctx.p.custom])
 useEffect(()=>{
  let live=true
  Promise.all(previous.slice(0,6).map(k=>expandKey(k,ctx.p.custom).catch(()=>undefined))).then(list=>{if(live)R(list.filter((x):x is Hit=>!!x))})
  return()=>{live=false}
 },[ctx.p.recent,ctx.p.custom])
 return <div className="deskGrid">
 <div className="dictionaryPane">
 <div className="dictHead"><h1>德汉词典</h1>
 <div className="dictArrows"><button className="bareIcon" disabled={!idx} aria-label="上一个查词结果" onClick={()=>I(idx-1)}><ChevronLeft size={21}/></button><button className="bareIcon" disabled={idx===steps.length-1} aria-label="下一个查词结果" onClick={()=>I(idx+1)}><ChevronRight size={21}/></button></div>
 <button className="minor mobileCards" onClick={()=>ctx.open('cards')}><PanelTop size={17}/> 3D 词卡</button><button className="minor toWords" onClick={()=>ctx.go('notebook')}><BookMarked size={17}/> 生词本</button></div>
 <SearchField ctx={ctx} pick={pick}/>
 <Lookup key={hit.key} hit={hit} ctx={ctx}/>
 </div>
 <aside className="studySide">
 <Stack ctx={ctx}/><StudyAudio ctx={ctx}/>
 <section className="recentLex"><div className="miniHead"><h2>{recent.length?'最近查词':'常用词'}</h2>
 {recent.length>0&&<button className="quietText" onClick={()=>ctx.save({recent:[]})}>清空</button>}</div>
 {(recent.length?recent:[words[0],words[2],words[3],words[6]].map(asHit)).map(row=><button key={row.key} onClick={()=>{pick(row);if(innerWidth<1040)window.scrollTo({top:0,behavior:'instant'})}}><span lang="de">{row.w}</span><small>{row.d}</small></button>)}
 </section>
 </aside>
 </div>
}
export function PopWord({ctx,term}:{ctx:Context,term:string}){
 const [hit,H]=useState<Hit>()
 return <div className="popupLookup"><SearchField ctx={ctx} pick={H} value={unpack(term)} quick/>{hit&&<Lookup key={hit.key} hit={hit} ctx={ctx}/>}</div>
}
export function Notebook({ctx}:{ctx:Context}){
 const [q,Q]=useState(''),[review,study]=useState(false),[scope,S]=useState(0)
 const saved=ctx.p.saved.map(k=>ctx.deck.find(w=>w.id===k)).filter((w):w is Word=>!!w)
 const list=(scope===1?ctx.p.custom:scope===2?ctx.deck.filter(w=>ctx.p.notes?.[w.id]):saved).filter(w=>clean(w.word+' '+w.zh+' '+(ctx.p.notes?.[w.id]||'')).includes(clean(q)))
 const [limit,L]=useState(40)
 function exportWords(){
  const cell=(s:string)=>s.replace(/[\t\r\n]+/g,' ').replace(/^([=+@-])/,"'$1")
  download('德途生词本-'+stamp()+'.tsv',list.map(w=>[w.word,w.zh,w.example,w.translation].map(cell).join('\t')).join('\n'),'text/tab-separated-values;charset=utf-8')
 }
 return <div className="myTerms"><div className="heading"><h1>生词本</h1><button className="primary" disabled={!list.length&&!review} onClick={()=>study(!review)}>{review?'退出复习':'复习这组词'}</button></div>
 {review?<section className="reviewPanel"><Flash ctx={{...ctx,deck:list,p:{...ctx.p,studyLevel:'',topic:'生词本复习'}}}/></section>:<>
 <div className="notebookTools"><div className="switch">{['收藏词句','我的单词','有笔记'].map((s,i)=><button className={scope===i?'chosen':''} aria-pressed={scope===i} key={s} onClick={()=>{S(i);Q('')}}>{s}</button>)}</div><div><button className="minor" onClick={()=>ctx.open('add')}>导入单词</button><button className="minor" onClick={exportWords} disabled={!list.length}>导出 TSV</button></div></div>
 <Field placeholder={'在 '+list.length+' 个词句中查找'} value={q} set={Q}/>
 <div className="notebookList">{list.slice(0,limit).map(w=><div key={w.id}><PlayWord text={w.word} ctx={ctx} label={'朗读 '+w.word}/><button className="termRow" onClick={()=>ctx.go('dictionary/id-'+w.id)}><span>{w.word}<small>{w.zh}</small></span><small>{ctx.p.notes?.[w.id]||w.topic}</small></button><Save word item={w} ctx={ctx}/></div>)}</div>
 {list.length>limit&&<button onClick={()=>L(limit+40)} className="more soft">查看更多</button>}
 {!list.length&&<div className="empty"><BookMarked/><h3>{q?'没有匹配的词句':scope===2?'还没写过词条笔记':'这组词还是空的'}</h3><p>在词典里查一个词，点书签就能加入生词本。</p><button className="primary" onClick={()=>ctx.go('dictionary')}>去查词</button></div>}
 </>}
 </div>
}
