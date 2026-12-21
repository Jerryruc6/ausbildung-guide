'use client'
import {useEffect,useMemo,useRef,useState,type MutableRefObject,type KeyboardEvent} from 'react'
import {AudioLines,BookOpen,BriefcaseBusiness,ChevronRight,Compass,CornerDownLeft,GraduationCap,Headphones,House,Languages,Search,Stamp,Volume2,X} from 'lucide-react'
import {cityName,desc,label,Save,type Context,type Entity} from './ui'
import {jump,tools} from './site'
import {lessons} from './dialogues'
import {visas} from './visas'
import {playGerman,stopVoice} from './audio'

const groups=['全部','词句','听力','生活','签证','留学','岗位','工具'] as const
type Scope=typeof groups[number]
const glyphs={'全部':Compass,'词句':Languages,'听力':Headphones,'生活':House,'签证':Stamp,'留学':GraduationCap,'岗位':BriefcaseBusiness,'工具':BookOpen}
type Row={category:Scope,title:string,summary:string,detail:string,keywords:string,item?:Entity,route?:string,sample?:string}
type Indexed=Row&{head:string,terms:string,body:string}
export type FinderState={q:string,scope:Scope,at:number,top:number}
const popular=['Anmeldung','留学签证','方便面','APS','B2','租房','慕尼黑','护理']
const shortcuts:[Scope,string,string,string,string?][]=[
 ['听力','原声辨词','听真人原声，找出空缺的词并重练错题','listen/ear','听力 听辨 选择 填空 听写 原声 辨词 错题'],
 ['听力','原声随身听','按等级、场景或收藏连续播放真人例句','listen/radio','原声 播放列表 盲听 连播 听力 循环 睡眠 定时'],
 ['听力','原声逐句听写','听德文原句，核对拼写与大小写','listen/dictation','句子 听写 原声'],
 ['听力','双语精读','真人例句连播、逐词查阅，导入自己的文章','reader','德语阅读 翻译 文档 高亮 原声 连播 摄像头'],
 ['词句','德汉词典','查询原形、词性、变位和双语例句','dictionary','汉德翻译 查词 单词 翻译 字典'],
 ['词句','生词本','复习、导入与导出词句，查看学习笔记','notebook','记单词 导入'],
 ['听力','场景练习','从车站、校园或咖啡店开始','home','场景 3D'],
 ['词句','今日单词卡','按记忆情况安排下一次复习','learn','背单词 记单词 复习 闪卡 anki'],
 ['听力','影子跟读','逐句播放、录音，和示范对照','listen','听力训练 德语发音 口语 shadowing'],
 ['生活','落地办事','查看登记、开户、手机卡等生活指南','life/arrive','落地清单 住址登记'],
 ['签证','签证与入境','根据赴德目的和领区准备材料','visa','签证申请 签证材料 办签证 使馆 领馆'],
 ['留学','大学申请模拟器','换算成绩，查看申请要求','@calc','绩点 gpa 转分 均分 录取难度 成绩换算'],
 ['工具','赴德路线清单','选择目标，安排出发前后的任务','@journey','我的计划 规划'],
 ['工具','歌德模拟测试','分级练习听说读写','exam','Goethe 歌德考试 备考 A1 A2 B1 B2 C1 C2'],
 ['岗位','双元制岗位','按城市、专业和语言条件筛选','jobs','ausbildung Duales Studium 招聘 实习 学徒'],
 ['留学','大学与专业','筛选本科、硕士和授课语言','study','大学留学 选校 高校 学校 项目'],
 ['生活','紧急求助','查阅德国紧急服务指南','!health-help','紧急电话 求助 112 110 116117'],
 ['词句','浏览词库','按主题或等级查看单词','learn/library','单词表 词汇'],
 ['工具','听写练习','听德语，输入听到的单词','learn/listen','拼写'],
 ['工具','语法练习','练习语法与句型','learn/grammar','语序 德语语法'],
 ['工具','德语小测','用一组短题了解目前的水平','@test','分级 定级测试 德语测评'],
 ['听力','听力测验','听完一段，选出关键细节','listen/quiz','听力考试'],
 ['听力','情景对话','选一个角色，在对话中开口','listen/dialogue','角色扮演 情境'],
 ['签证','申根停留试算','根据出入境日期试算停留天数','@stay','短期签证 申根天数 90 180'],
 ['岗位','合作院校与申请','按培训路径查看合作院校和入口','jobs/schools','双元制学校 双元大学 合作学校'],
 ['工具','我的办事清单','回到已收藏或开始办理的事项','@check','签证清单 生活清单'],
 ['工具','我的收藏','查看收藏的词句、岗位、指南和院校','@saved','书签 星标'],
 ['工具','添加单词','输入自己的单词和例句','@add','自定义词库 导入'],
 ['工具','我的德途','查看练习统计和账号设置','@profile','登录 注册 个人中心 账户 进度'],
 ['工具','错题本','集中练习还没记住的内容','learn/errors','订正'],
 ['工具','学习设置','设置每日目标、词卡主题和难度','@settings','每日上限 数量 等级'],
 ['生活','生活指南','浏览住房、保险、交通和德国日常','life','德国生活 日常 社会'],
 ['工具','数据更新','查看岗位与资讯来源，手动获取更新','@sources','刷新时间 最新'],
 ['工具','使用与隐私','了解数据存储和学习材料','@privacy','安全'],
]
for(const [name,description,key] of tools){
 if(key!=='calc'&&key!=='visa')shortcuts.push(['工具',name,description,'@'+key,key==='budget'?'花费 生活成本 月开支 租金':key==='plan'?'进阶 到B2 学习时间 到达水平 德语学习计划':key==='letter'?'写邮件 模板 写信 德文邮件':'我的申请 截止日'])
}

function norm(value:string){
 return value.toLocaleLowerCase('de').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replaceAll('ß','ss').replaceAll('ae','a').replaceAll('oe','o').replaceAll('ue','u').replace(/[，,。·•/|、()（）„“”?!！：:；;]+/g,' ').replace(/\s+/g,' ').trim()
}
function index(r:Row):Indexed{
 const head=norm(r.title),terms=norm([r.category,r.keywords,r.summary].join(' '))
 return {...r,head,terms,body:head+' '+terms+' '+norm(r.detail)}
}
const shortcutsIndex=shortcuts.map(([category,title,summary,route,keywords])=>index({category,title,summary,detail:'',route,keywords:keywords||''}))
const fixed=[
 ...shortcutsIndex,
 ...visas.map(v=>index({category:'签证',title:v.name,summary:v.description,route:'visa/'+v.id,detail:v.tasks.join(' '),keywords:v.name+'签证 '+(v.id==='study'?'留学签证 学生签证 办留学签证':v.id==='dual'?'双元制签证 双元大学签证':v.id==='training'?'职业培训签证 Ausbildung签证':'')})),
 ...lessons.map(l=>index({category:'听力',title:l.title,summary:l.level+' · '+l.kind,detail:l.lines.map(x=>x.join(' ')).join(' '),keywords:'跟读 练听力',route:'listen/'+l.id,sample:l.lines[0][0]}))
]
const cache=new WeakMap<Entity,Indexed>()
function entry(item:Entity){
 const previous=cache.get(item)
 if(previous)return previous
 const common={title:label(item),summary:desc(item),item}
 let row:Indexed
 if('word'in item)row=index({...common,category:'词句',keywords:item.level+' '+item.zh+' '+item.topic,detail:item.example+' '+item.translation,sample:item.word})
 else if('degree'in item)row=index({...common,category:'留学',keywords:cityName(item.city)+' '+item.schoolDe+' '+item.level,detail:item.requirements})
 else if('company'in item)row=index({...common,category:'岗位',keywords:['双元制',item.de,item.kind,item.sector,item.level,item.school,cityName(item.city),item.kind==='职业培训'?'Ausbildung':'Duales Studium'].join(' '),detail:item.detail})
 else row=index({...common,category:'生活',keywords:item.category+' '+item.phrase,detail:item.steps.join(' ')+' '+item.zh,sample:item.phrase})
 cache.set(item,row)
 return row
}
export function findRows(items:Entity[],query:string,scope:Scope){
 const q=norm(query)
 if(!q&&scope==='全部')return shortcutsIndex.slice(0,10)
 const tokens=q.split(' '),out:{r:Indexed,points:number}[]=[]
 for(const r of [...fixed,...items.map(entry)]){
  if(scope!=='全部'&&r.category!==scope||q&&!tokens.every(t=>r.body.includes(t)))continue
  const points=!q?0:r.head===q?120:r.route?.startsWith('visa/')&&r.terms.includes(' '+q+' ')?112:r.category==='词句'&&r.head.replace(/^(der|das|die) /,'')===q?109:r.head.startsWith(q)?96:r.head.includes(q)||r.head.replaceAll(' ','').includes(q)?85:tokens.every(t=>r.head.includes(t))?78:r.terms.startsWith(q)||r.terms.includes(' '+q+' ')?72:r.terms.includes(q)?57:tokens.every(t=>r.terms.includes(t))?42:24
  out.push({r,points:points+(r.route?3:0)})
 }
 return out.sort((a,b)=>b.points-a.points).map(x=>x.r)
}

export function Finder({ctx,items,memory}:{ctx:Context,items:Entity[],memory:MutableRefObject<FinderState|null>}){
 const [q,Q]=useState(memory.current?.q||''),[scope,S]=useState<Scope>(memory.current?.scope||'全部')
 const [position,P]=useState(memory.current?.at||0),[limit,L]=useState(Math.max(32,(memory.current?.at||0)+24))
 const box=useRef<HTMLInputElement>(null),list=useRef<HTMLDivElement>(null),pointer=useRef('')
 const rows=useMemo(()=>findRows(items,q,scope),[q,scope,items])
 const at=Math.min(position,Math.max(0,rows.length-1)),active=rows[at]
 const saved=memory.current,initial=!q.trim()&&scope==='全部'
 useEffect(()=>{
  box.current?.focus({preventScroll:true})
  if(list.current&&saved)list.current.scrollTop=saved.top
  return()=>stopVoice()
 },[])
 useEffect(()=>{stopVoice()},[active?.title])
 function reset(next:string,category=scope){
  Q(next);S(category);P(0);L(32)
  if(list.current)list.current.scrollTop=0
 }
 function choose(r:Indexed,n=at){
  P(n)
  memory.current={at:n,q,scope,top:list.current?.scrollTop||0}
  if(r.item)ctx.open(r.item)
  else if(r.route)jump(ctx,r.route)
 }
 function move(n:number){
  if(!rows.length)return
  const value=(n+rows.length)%rows.length
  if(value>=limit)L(value+32)
  P(value)
  requestAnimationFrame(()=>document.getElementById('match-'+value)?.scrollIntoView({block:'nearest'}))
 }
 function keys(e:KeyboardEvent<HTMLInputElement>){
  if(e.nativeEvent.isComposing||e.keyCode===229)return
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();move(at+(e.key==='ArrowDown'?1:-1))
  }else if(e.key==='Enter'&&active){e.preventDefault();choose(active)}
  else if(e.key==='Escape'&&q){e.preventDefault();e.stopPropagation();reset('')}
  else if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();move(Math.min(rows.length-1,Math.max(0,at+(e.key==='PageDown'?5:-5))))}
 }
 const query=(v:string)=>{reset(v,'全部');box.current?.focus({preventScroll:true})}
 const examples=<div className="finderExamples">{popular.map(s=><button key={s} onClick={()=>query(s)}>{s}</button>)}</div>
 return <div className="finder">
  <label className="finderInput"><Search size={23}/><input type="search" ref={box} value={q} autoComplete="off" spellCheck={false} enterKeyHint="go" role="combobox" aria-label="全站搜索" placeholder="搜词句、生活、签证或学校" aria-expanded="true" aria-controls="finderResults" aria-activedescendant={active?'match-'+at:undefined} aria-autocomplete="list" onChange={e=>reset(e.target.value)} onKeyDown={keys}/>
  {q&&<button onClick={()=>query('')} aria-label="清空关键词"><X size={16}/></button>}</label>
  <div className="filterBand" aria-label="搜索范围">{groups.map(g=><button key={g} aria-pressed={g===scope} onClick={e=>{reset(q,g);e.currentTarget.scrollIntoView({block:'nearest',inline:'nearest'});if(matchMedia('(pointer:fine)').matches)box.current?.focus({preventScroll:true})}}>{g}</button>)}</div>
  <div className="finderLayout">
   <div className="finderList" ref={list} onScroll={e=>{const el=e.currentTarget;if(el.scrollTop+el.clientHeight>=el.scrollHeight-86&&limit<rows.length)L(v=>v+32)}}>
    {initial&&<div className="mobileExamples">{examples}</div>}
    <div className="matchCount" aria-live="polite">{initial?'快速打开':rows.length+' 条结果'}</div>
    <div role="listbox" aria-label="匹配内容" id="finderResults">
    {rows.slice(0,limit).map((r,n)=>{
     const Glyph=glyphs[r.category]
     return <div key={r.route||r.item?.id} role="option" id={'match-'+n} aria-selected={n===at} aria-posinset={n+1} aria-setsize={rows.length} onPointerMove={e=>{const loc=e.clientX+'-'+e.clientY;if(e.pointerType==='mouse'&&loc!==pointer.current){pointer.current=loc;P(n)}}} onClick={()=>choose(r,n)} className="matchRow">
      <span className={'findIcon s'+groups.indexOf(r.category)}><Glyph size={19}/></span>
      <div><strong>{r.title}</strong><small>{r.summary}</small></div>
      <ChevronRight size={16}/></div>
    })}
    </div>
    {!active?<div className="notFound"><Search/><b>没有匹配的内容</b><p>{scope==='全部'?'试试中文或德语里的关键词。':'换个范围，再找一次。'}</p>{scope!=='全部'&&<button className="soft" onClick={()=>query(q)}>在全部内容中搜索</button>}{examples}</div>
    :rows.length>limit&&<button className="soft more" onClick={()=>L(limit+32)}>查看更多</button>}
   </div>
   <aside className="findPreview">
    {active&&<Preview key={active.route||active.item?.id} row={active} ctx={ctx} open={()=>choose(active)}/>}
    {initial&&<div className="suggestions"><b>常用搜索</b>{examples}</div>}
    {!active&&<div className="suggestions"><b>试试这些关键词</b>{examples}</div>}
   </aside>
  </div>
  <div className="finderFoot"><span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd><CornerDownLeft size={13}/></kbd> 打开</span><span><kbd>Esc</kbd>{q?' 清空':' 关闭'}</span></div>
 </div>
}
function Preview({row,ctx,open}:{row:Indexed,ctx:Context,open:()=>void}){
 const {category,item,title,summary,sample}=row,Glyph=glyphs[category]
 const [playing,P]=useState(false)
 const play=()=>{
  if(!sample)return
  if(playing){stopVoice();P(false);return}
  P(true);playGerman(sample,1,()=>P(false),msg=>{P(false);ctx.notify(msg)})
 }
 const more=!item?sample:'degree'in item?item.schoolDe+' · '+item.level:'company'in item?item.kind+' · '+item.level:'word'in item?(item.example||item.level):item.steps[0]
 return <div className="previewPane">
 <div className="line"><div className="previewType"><Glyph size={18}/>{category}</div>{item&&<Save item={item} ctx={ctx}/>}</div>
 <h3>{title}</h3><p>{summary}</p>{more&&<p className="previewExample">{more}</p>}
 <div className="previewActions"><button className="primary" onClick={open}>{item?'查看详情':'打开'}</button>{sample&&<button className="soft" aria-label={playing?'停止试听':'试听发音'} onClick={play}>{playing?<AudioLines size={18}/>:<Volume2 size={18}/>}{playing?'停止':'试听'}</button>}</div>
 </div>
}
