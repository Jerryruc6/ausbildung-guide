'use client'
import {availableVoices,preference,playGerman,stopVoice} from './audio'
import {useState,useEffect} from 'react'
import {AudioLines,CalendarDays,Check,CircleCheck,Headphones,Layers,Mic,Plus,RotateCcw,Settings2,Square,Volume2} from 'lucide-react'
import {Recorder} from './studio'
import {download} from './tracker'
import {words as builtin} from './words'
import {estimate,hours,levels,stamp} from './logic'
import {type Context,External,Field,Flash,Listen,queue,Results,Section,Select,matches,Title,unique} from './ui'
import type {Word} from './words'

export function Plan({ctx,target}:{ctx:Context,target?:number}){
 const {p,save}=ctx
 const [a,A]=useState(p.level),[b,B]=useState(target&&target>p.level&&target<levels.length?target:p.target),[h,H]=useState(String(p.hours))
 const result=estimate(a,b,+h)
 return <div className="form"><div className="pair"><label>已完成等级<Select label="已完成等级" options={levels.slice(0,-1)} value={levels[a]} change={v=>{const i=levels.indexOf(v);A(i);B(Math.max(i+1,b))}}/></label><label>目标等级<Select label="目标等级" value={levels[b]} options={levels.slice(a+1)} change={v=>B(levels.indexOf(v))}/></label></div>
 <label>每周有效学习小时<input type="number" value={h} min="1" max="100" onChange={e=>H(e.target.value)}/></label>
 {result&&+h>=1?<><div className="estimate"><small>预计达到 {levels[b]} 的时间</small><strong>{result.end}</strong><span>约 {result.remaining} 小时 · {result.weeks} 周</span></div>
 <div className="timeline">{levels.slice(a+1,b+1).map((l,i)=><div key={l}><b>{l}</b><span>再学 {hours[i+a+1]-hours[i+a]} 小时</span><small>{estimate(a,i+a+1,+h)?.end}</small></div>)}</div>
 <p className="muted">取歌德学院各等级累计教学小时区间的中点，按起点与目标的差值除以每周小时数。个人练习效果和考试安排会影响实际进度。</p><External href="https://www.goethe.de/ins/be/en/m/spr/kur/ogf.html">歌德学院学时参考</External>
 <button className="primary" onClick={()=>{save({level:a,target:b,hours:+h});ctx.open(null);ctx.notify('已更新学习计划')}}>保存学习计划</button></>:<p>每周学习时长请填写 1 到 100 小时。</p>}</div>
}
function Pronunciation({ctx}:{ctx:Context}){
 const [list,L]=useState<SpeechSynthesisVoice[]>([]),[current,S]=useState('')
 useEffect(()=>{
  const update=()=>L(availableVoices())
  update();S(preference())
  if(typeof speechSynthesis==='undefined')return
  speechSynthesis.addEventListener?.('voiceschanged',update)
  return()=>{speechSynthesis.removeEventListener?.('voiceschanged',update);stopVoice()}
 },[])
 function change(id:string){
  stopVoice()
  try{if(id)localStorage.setItem('de-voice',id);else localStorage.removeItem('de-voice');S(id)}
  catch{ctx.notify('浏览器没有允许保存本机偏好。')}
 }
 return <div className="chooseVoice"><label>单词与例句发音
 <select aria-label="德语朗读声音" value={current} onChange={e=>change(e.target.value)}>
 <option value="">默认示范</option>
 {list.map((v,i)=><option key={i} value={v.voiceURI}>{v.name} · {v.lang} · {v.localService?'本机':'在线'}</option>)}
 </select></label>
 <div className="line"><button className="minor" onClick={()=>playGerman('der Bahnhof',1,undefined,ctx.notify)}><Volume2 size={16}/>试听单词</button><button className="minor" onClick={()=>playGerman('Wo ist der nächste Bahnhof?',1,undefined,ctx.notify)}><Volume2 size={16}/>试听例句</button></div>
 <small>{list.length?'设置只保存在此浏览器。在线声音可能将朗读文字发给系统语音服务。':'当前未检测到可选德语声音，可在系统中安装德语语音包。'}真人原声和带波形的听力课程保留原音。</small></div>
}
export function Settings({ctx}:{ctx:Context}){
 const {p,save}=ctx
 return <div className="form"><label>复习词组<Select value={p.topic} label="复习词组" options={unique(['全部主题','收藏单词',...ctx.deck.map(x=>x.topic),...ctx.deck.map(x=>x.level)])} change={t=>save({topic:t,studyLevel:''})}/></label>
 <label>每日新词上限<Select value={String(p.limit)} label="每日新词上限" options={['5','10','15','20','30','50','100']} change={n=>save({limit:Number(n)})}/></label>
 <Pronunciation ctx={ctx}/><p className="muted">先复习到期卡片，再学习所选词组的新词。空格键翻面，数字键 1 至 4 评定记忆程度。</p><button className="primary" onClick={()=>ctx.open(null)}>完成</button></div>
}
export function AddWords({ctx}:{ctx:Context}){
 const [raw,R]=useState(''),[level,L]=useState('A1')
 const usable=raw.trim().split('\n').filter(line=>!line.startsWith('#')).map(line=>line.split(/[|\t]/).map(s=>s.trim())).filter(r=>r[0]&&r[1]&&r.every(c=>c.length<=2000))
 const seen=new Set(ctx.deck.map(w=>w.word.normalize().toLowerCase()))
 const data=usable.filter(([s])=>{const k=s.normalize().toLowerCase();if(seen.has(k))return false;seen.add(k);return true})
 return <div className="form"><label>导入 TXT 或 TSV 文件<input type="file" accept=".txt,.tsv,text/plain,text/tab-separated-values" onChange={async e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>230000)return ctx.notify('请拆成较小的文本分批导入');try{R((await file.text()).replace(/^\uFEFF/,''))}catch{ctx.notify('请另存为 UTF-8 文本或直接粘贴')}}}/></label><label>德语和中文释义<textarea rows={6} value={raw} onChange={e=>R(e.target.value)} placeholder={'der Apfel | 苹果 | Ich esse einen Apfel. | 我吃一个苹果。\nlernen | 学习'}/></label><small>每行一张，按德语、中文、例句、例句翻译的顺序，用竖线或制表符分隔。后两项可省略。支持粘贴 Anki 导出的纯文本。</small>
 <Select value={level} label="单词等级" change={L} options={levels.slice(1)}/><span>可添加 {data.length} 张，已跳过重复或不完整的行。</span>
 {raw.length>65000?<p>每批最多 65,000 个字符，请分批导入。</p>:data.length+ctx.p.custom.length>500?<p>自建词库最多保存 500 张卡片，请减少本次导入数量。</p>:<button className="primary" disabled={!data.length||raw.length>65000} onClick={()=>{const words=data.map(([word,zh,example='',translation=''],i)=>({id:'mine-'+Date.now()+'-'+i,word,zh,example,translation,level,topic:'我的单词'}));ctx.save({custom:[...words,...ctx.p.custom],topic:'我的单词',studyLevel:''});ctx.open(null);ctx.notify('已切换到我的单词')}}>加入我的单词</button>}</div>
}
const grammar=[
 ['Ich ___ aus China.','komme','kommst','kommt','主语 ich 对应第一人称单数，kommen 变为 komme。'],
 ['___ du in Berlin?','Wohnst','Wohnt','Wohnen','一般疑问句中变位动词放在第一位，du 对应 wohnst。'],
 ['Ich brauche ___ Termin.','einen','ein','einem','brauchen 的宾语用第四格。阳性名词 Termin 前用 einen。'],
 ['Heute ___ ich zur Schule.','gehe','gehen','geht','时间词在句首时，陈述句的变位动词仍在第二位。'],
 ['Der Zug fährt um acht Uhr ___.','ab','zu','hinauf','abfahren 是可分动词。这里表示发车，前缀 ab 放在句末。'],
 ['Ich fahre mit ___ Bus.','dem','den','der','mit 支配第三格，阳性名词 Bus 搭配 dem。'],
 ['Wir ___ gestern nach Bonn gefahren.','sind','haben','werden','表示地点移动的 fahren 在此用 sein 构成完成时。'],
 ['Ich bleibe zu Hause, weil ich krank ___.','bin','ist','sein','weil 引导的原因从句中，变位动词放在句末。'],
 ['Ich interessiere mich ___ Informatik.','für','auf','mit','sich interessieren für 后接第四格，表示对某事感兴趣。'],
 ['___ Sie mir bitte helfen?','Könnten','Könntest','Kann','第二虚拟式 Könnten Sie … 是礼貌地提出请求的常用句式。'],
 ['Das ist die Frau, ___ mir geholfen hat.','die','der','den','关系代词在从句里是主语，先行词为阴性单数，所以用 die。'],
 ['Wenn ich mehr Zeit ___, würde ich öfter lesen.','hätte','habe','hatte','虚拟的现在条件用第二虚拟式 hätte，与 würde 搭配。'],
 ['Die Unterlagen müssen bis morgen eingereicht ___.','werden','worden','sein werden','带情态动词的过程被动态使用第二分词加 werden。'],
 ['Trotz ___ Regens gingen wir spazieren.','des','den','demselben','书面语中 trotz 常支配第二格，der Regen 变成 des Regens。'],
 ['Je mehr ich übe, ___ leichter fällt es mir.','desto','damit','so dass','je … desto … 搭配比较级，表示越……就越……。']
]
const modes=['单词卡','听写','中译德','语法','情景跟读','词库','错题本']
const routes=['','listen','write','grammar','speak','library','errors']
const shuffled=<T,>(a:T[])=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function Practice({ctx,mode,items,wrongOnly=false}:{ctx:Context,mode:string,items:Word[],wrongOnly?:boolean}){
 const grammarMode=mode==='语法'
 const [batch]=useState(()=>shuffled<{id:string,w?:Word,q?:string[],choices?:string[]}>(grammarMode?grammar.map((q,i)=>({id:'grammar'+i,q,choices:shuffled(q.slice(1,4))})):items.map(w=>({id:w.id,w}))).slice(0,10) as {id:string,w?:Word,q?:string[],choices?:string[]}[])
 const [i,I]=useState(0),[text,T]=useState(''),[result,F]=useState<null|boolean>(null),[count,C]=useState(0)
 const current=batch[i]
 if(!current)return <div className="finish flash"><CircleCheck size={40}/><h3>{!batch.length?'这里还没有练习':mode==='情景跟读'?'本轮跟读完成':'答对 '+count+' / '+batch.length+' 题'}</h3><span>{wrongOnly?'答对的词已移出错题本。':'使用上方的模式切换练习，或重新抽题。'}</span></div>
 const {w,q,choices,id}=current
 const answer=q?q[1]:w!.word
 function check(s:string){
 if(result!==null||!s.trim())return
 const yes=s.trim().normalize().replace(/\s+/g,' ')===answer.normalize()
 const key=stamp()+'-'+mode
 F(yes);T(s);if(yes)C(c=>c+1)
 ctx.save({errors:yes?ctx.p.errors.filter(x=>x!==id):unique([...ctx.p.errors,id]),practice:{...ctx.p.practice,[key]:(ctx.p.practice[key]||0)+1}})
 }
 function next(){F(null);T('');I(i+1)}
 return <div className="practice">
 <small>{mode} · {i+1} / {batch.length}</small>
 {q?<><h2>{q[0]}</h2><div className="choices">{choices!.map(s=><button className={result!==null&&s===answer?'correct':text===s?'wrong':''} key={s} onClick={()=>check(s)}>{s}</button>)}</div></>:w&&mode==='情景跟读'?<div key={w.id} className="shadowing"><h2>{w.word}<Listen ctx={ctx} text={w.word}/></h2><p>{w.zh}</p><Recorder/><button className="primary" onClick={()=>{const key=stamp()+'-'+mode;ctx.save({practice:{...ctx.p.practice,[key]:(ctx.p.practice[key]||0)+1}});next()}}>完成这句</button></div>:w&&<><h2>{mode==='听写'?<><Headphones/> 听德语，写出原词 <Listen ctx={ctx} text={w.word}/></>:w.zh}</h2>
 <form onSubmit={e=>{e.preventDefault();if(result===null)check(text);else next()}}><input aria-label="德语答案" placeholder="输入德语，名词请带冠词" lang="de" autoComplete="off" spellCheck={false} value={text} readOnly={result!==null} onChange={e=>T(e.target.value)}/>{result===null&&<><div className="choices">{['ä','ö','ü','ß'].map(s=><button key={s} type="button" onClick={()=>T(text+s)}>{s}</button>)}</div><button className="primary" disabled={!text.trim()}>检查答案</button></>}</form>
 {result===null&&mode==='听写'&&<details><summary>查看中文提示</summary>{w.zh}</details>}</>}
 {result!==null&&<div className={'feedback '+(result?'correct':'wrong')}><b>{result?'回答正确':'已加入错题本'} · {answer}</b>{w&&<Listen ctx={ctx} text={answer}/>}<p>{q?q[4]:w?.zh+' · '+w?.example}</p><button className="primary" onClick={next}>{i+1===batch.length?'查看结果':'下一题'}</button></div>}
 </div>
}
export function Learn({ctx,scenes}:{ctx:Context,scenes:Word[]}){
 const {p,deck,open}=ctx,[mode,M]=useState(modes[Math.max(0,routes.indexOf(ctx.route))]),[q,Q]=useState(''),[session,S]=useState(0),[incorrect,W]=useState(false)
 const {filtered,due,fresh}=queue(ctx)
 const plan=estimate(p.level,p.target,p.hours)
 const today=stamp(),count=(m:string)=>p.practice[today+'-'+m]||0
 const mins=Math.round(p.hours*60/7)
 const mix=deck,wrong=mix.filter(w=>p.errors.includes(w.id))
 const daily=[['单词卡',Math.ceil(mins*.4),p.log[today]||0],['听写',Math.floor(mins*.2),count('听写')],['中译德',Math.floor(mins*.15),count('中译德')],['语法',Math.floor(mins*.15),count('语法')],['情景跟读',Math.max(1,Math.floor(mins*.1)),count('情景跟读')]] as const
 const choose=(m:string)=>{M(m);W(false);S(s=>s+1);history.replaceState(null,'','#learn'+(routes[modes.indexOf(m)]?'/'+routes[modes.indexOf(m)]:''))}
 const week=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i-6);const k=stamp(d);return {key:k,label:'日一二三四五六'[d.getDay()],total:(p.log[k]||0)+Object.entries(p.practice).filter(([key])=>key.startsWith(k)).reduce((n,[,c])=>n+c,0)}})
 return <><Title n={1}><button className="primary" onClick={()=>open('add')}><Plus size={18}/>添加单词</button></Title>
 <div className="line tabline"><div className="switch">{modes.map(m=><button key={m} aria-pressed={mode===m} className={mode===m?'chosen':''} onClick={()=>choose(m)}>{m}{m==='错题本'?' '+p.errors.length:''}</button>)}</div><div className="line"><button className="minor" onClick={()=>ctx.go('listen')}>听力与跟读</button><button className="minor" onClick={()=>ctx.go('exam')}>歌德备考</button><button className="minor" onClick={()=>ctx.open('test')}>德语小测</button></div></div>
 <div className="split learn"><Section icon={<Layers/>} title={incorrect?'错词重练':mode} action={mode==='单词卡'?<button className="minor" onClick={()=>open('settings')}><Settings2 size={17}/>{p.studyLevel} {p.topic}</button>:<button className="minor" onClick={()=>{Q('');S(s=>s+1)}}><RotateCcw size={16}/>{['词库','错题本'].includes(mode)?'刷新':'重新抽题'}</button>}>
 {mode==='单词卡'?<><Flash ctx={ctx}/><p className="muted">当前词组共 {filtered.length} 张，待复习 {due} 张，今日新词剩余 {fresh} 张。</p></>:mode==='词库'?<Library ctx={ctx} key={session} start={()=>choose('单词卡')}/>:mode==='错题本'?<>{wrong.length>0&&<button className="primary" onClick={()=>{choose('中译德');W(true)}}>重练错词</button>}{p.errors.filter(id=>id.startsWith('grammar')).map(id=>{const g=grammar[+id.slice(7)];return <details key={id}><summary>{g[0]}</summary><p>{g[1]} · {g[4]}</p><button className="soft" onClick={()=>ctx.save({errors:p.errors.filter(x=>x!==id)})}>我已掌握</button></details>})}{wrong.length>0&&<Results ctx={ctx} items={wrong}/>}{!p.errors.length&&<p className="empty">目前没有错题。听写、翻译和语法中答错的题会自动放在这里。</p>}</>:<Practice key={mode+session} ctx={ctx} mode={mode} items={incorrect?wrong:mode==='情景跟读'?scenes:filtered} wrongOnly={incorrect}/>}
 </Section>
 <aside><Section icon={<CalendarDays/>} title="今日学习计划" action={<button className="minor" onClick={()=>open('plan')}>调整计划</button>}><p className="muted">{levels[p.level]} 至 {levels[p.target]} · 每周 {p.hours} 小时<br/>预计 {plan?.end} 达到目标</p>{daily.map(([m,t,c])=><button className="task" key={m} onClick={()=>choose(m)}><span>{c>0?<Check size={18}/>:<AudioLines size={18}/>}{m}</span><small>{c>0?'完成 '+c+' 次':'建议 '+t+' 分钟'}</small></button>)}</Section>
 <Section title="近七天练习"><div className="bars">{week.map(x=><div key={x.key}><small>{x.total}</small><i style={{height:4+60*x.total/Math.max(...week.map(d=>d.total),1)}}/><small>周{x.label}</small></div>)}</div></Section></aside>
 </div></>
}

export function Placement({ctx}:{ctx:Context}){
 const [i,I]=useState(0),[answers,A]=useState<string[]>([])
 const [options]=useState(()=>grammar.map(x=>shuffled(x.slice(1,4))))
 const groups=['基础变位与冠词','语序与格','复合句与介词','礼貌表达与虚拟式','被动态与进阶结构']
 const score=grammar.filter((g,j)=>answers[j]===g[1]).length
 const counts=groups.map((_,n)=>grammar.slice(3*n,3*n+3).filter((g,j)=>answers[n*3+j]===g[1]).length)
 const first=counts.findIndex(x=>x<2),start=['A1','A1','A2','B1','B2'][first<0?4:first]
 if(i===grammar.length)return <div className="form"><div className="estimate"><small>语法答对</small><strong>{score} / {grammar.length}</strong><span>建议先试 {start} 的综合练习</span></div>
 {groups.map((name,n)=><div key={name} className="line"><span>{name}</span><b>{counts[n]} / 3</b></div>)}
 <small>按首个答对不足两题的知识组推荐起点。这组题只检查语法，不能测定完整的语言等级。</small>
 {grammar.map((g,j)=>answers[j]!==g[1]&&<details key={j}><summary>{g[0]}</summary><p>{g[1]} · {g[4]}</p></details>)}
 <button className="primary" onClick={()=>ctx.go('exam/'+start)}>去做 {start} 综合短测</button><button className="soft" onClick={()=>ctx.open('plan')}>设置学习计划</button></div>
 const q=grammar[i]
 return <div className="form"><small>第 {i+1} / {grammar.length} 题 · 选择最合适的一项</small>
 <div className="estimate"><h3 lang="de">{q[0]}</h3></div>
 {options[i].concat('还不确定').map(s=><button className="soft" key={s} onClick={()=>{A([...answers,s]);I(i+1)}}>{s}</button>)}
 <small>仅作练习起点参考，不会修改你的自评等级。</small></div>
}

function Library({ctx,start}:{ctx:Context,start:()=>void}){
 const [q,Q]=useState(''),[t,T]=useState('全部分类'),[lev,L]=useState('全部等级'),[state,S]=useState('学习状态')
 const topics=unique(ctx.deck.map(w=>w.topic)),{p}=ctx
 const group=ctx.deck.filter(w=>(lev==='全部等级'||w.level===lev)&&(t==='全部分类'||w.topic===t||t==='收藏单词'&&p.saved.includes(w.id)))
 const list=group.filter(w=>(state==='学习状态'||state===(!p.history[w.id]?'未学':p.history[w.id].due<=ctx.now?'待复习':'已学习'))&&(!q||matches(w,q)))
 function launch(){
 const mixed=t==='全部分类'&&lev==='场景'
 ctx.save({topic:mixed?'生活常用句':t==='全部分类'?'全部主题':t,studyLevel:lev==='全部等级'?'':lev})
 start()
 }
 function exportCards(){
 const data=list.map(w=>[w.word,w.zh,w.example,w.translation].map(s=>s.replace(/[\t\r\n]/g,' ')).join('\t')).join('\r\n')
 download('Deutschweg-'+t+'.tsv',data,'text/tab-separated-values')
 }
 return <><div className="form"><p>{builtin.length.toLocaleString('zh-CN')} 个内置词条 · {unique(builtin.map(x=>x.topic)).length} 个主题 · 另有生活与听力场景</p>
 <Field value={q} set={Q} placeholder="搜索单词、中文或例句"/>
 <div className="pair"><Select value={lev} change={L} options={['全部等级',...levels.slice(1),'场景']} label="按等级筛选"/>
 <Select value={t} change={T} options={['全部分类','收藏单词',...topics]} label="按主题筛选"/></div>
 <div className="line"><Select value={state} change={S} options={['学习状态','未学','待复习','已学习']} label="按学习进度筛选"/><small>找到 {list.length} 条</small></div>
 <div className="line"><button className="primary" disabled={!group.some(w=>t!=='全部分类'||lev==='场景'||!w.id.startsWith('audio-'))} onClick={launch}>按等级与主题复习</button><button disabled={!list.length} className="minor" onClick={exportCards}>导出 TSV</button></div>
 <small>等级为练习建议。复习按所选等级和主题安排，全部主题默认只练单词。导出包含当前全部搜索结果，可用于 Anki。</small></div>
 <Results key={q+t+lev+state} items={list} ctx={ctx}/></>
}
