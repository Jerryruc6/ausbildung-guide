'use client'
import {useState,useEffect,useRef} from 'react'
import {Bookmark,RefreshCw} from 'lucide-react'
import {allGuides} from './all'
import {universities} from './unis'
import {jobs as featured,dualLinks} from './jobs'
import {words} from './words'
import {stamp} from './logic'
import seed from './initial.json'
import {type Feed} from './sources'
import {Journey} from './journey'
import {Learn,Settings,AddWords,Plan,Placement} from './learn'
import {Budget,CalculatorForm,Detail,Directory,FeedStatus,Links} from './directory'
import {direct,type Context,type Entity,type Opportunity,Field,label,matches,Modal,names,paths,Results} from './ui'
import {Tracker,ApplicationForm,Compare,active} from './tracker'
import {Header,Footer,Home,Tools} from './site'
import {Workspace,ShareEntry} from './workspace'
import {WordDesk,Notebook,PopWord} from './book'
import {Reader} from './reader'
import {Stack} from './stack'
import {Me,useProfile,Privacy} from './account'
import {visas,checklist} from './visas'
import {VisaCenter,Stay} from './visa'
import {Letter} from './letters'
import {Studio,spokenWords} from './studio'
import {Exam} from './exam'
import {stopVoice} from './audio'
import {Finder,type FinderState} from './finder'
const withSnapshot=(feeds:Feed[])=>(seed as Feed[]).map(item=>feeds.find(f=>item.source===f.source)??item)
const scenes=allGuides.map(g=>({id:'phrase-'+g.id,topic:'生活常用句',level:'场景',word:g.phrase,zh:g.zh,example:'',translation:''}))
const modalTitles:Record<string,string>={wechat:'微信直达',cards:'立体词卡',lex:'查词',search:'全站搜索',saved:'我的收藏',profile:'我的德途',privacy:'使用与隐私',plan:'德语进度规划',calc:'大学申请模拟器',budget:'生活费预算',add:'添加单词',settings:'学习设置',sources:'数据更新',schools:'合作院校与申请',journey:'赴德路线清单',check:'我的办事清单',tracker:'我的申请',apply:'申请进度',compare:'对比项目',test:'德语小测',stay:'申根停留试算',letter:'德语邮件助手'}
function Favorites({ctx,items}:{ctx:Context,items:Entity[]}){
 const [q,Q]=useState('')
 const saved=ctx.p.saved.map(id=>items.find(e=>e.id===id)).filter(Boolean) as Entity[]
 return saved.length?<><Field value={q} set={Q} placeholder="在收藏中查找"/><Results ctx={ctx} items={saved.filter(x=>matches(x,q))}/></>:<div className="empty"><Bookmark/><h3>收藏夹还是空的</h3><p>点击卡片上的星标或书签，保存单词、岗位、专业与指南。</p><button className="primary" onClick={()=>ctx.open('search')}>去探索</button></div>
}

function Checklists({ctx}:{ctx:Context}){
 const {p}=ctx
 const items=allGuides.filter(g=>g.steps.some((_,i)=>p.checked.includes(g.id+'-'+i))||p.saved.includes(g.id))
 const visa=visas.filter(v=>p.checked.some(k=>k.startsWith('visa-'+v.id+'-')))
 return <div className="form">{visa.map(v=><button className="task" key={v.id} onClick={()=>ctx.go('visa/'+v.id)}>{v.name}<span>{p.checked.filter(k=>k.startsWith('visa-'+v.id+'-')).length} / {checklist(v).length}</span></button>)}
 {items.length>0?<Results ctx={ctx} items={items}/>:<p>收藏指南或勾选生活、签证步骤，之后可以在这里继续。</p>}<div className="pair"><button className="soft" onClick={()=>ctx.go('life')}>生活指南</button><button className="soft" onClick={()=>ctx.go('visa')}>签证准备</button></div></div>
}
type Dialog=Entity|string
export default function App(){
 const {p,save,sync,account,member}=useProfile()
 const searchMemory=useRef<FinderState|null>(null)
 const [route,P]=useState('home'),[dialogs,D]=useState<Dialog[]>([]),[now,Now]=useState(Date.now),[feeds,Feeds]=useState<Feed[]>(seed as Feed[]),[failed,Failed]=useState<string[]>([]),[busy,Busy]=useState(false),[toast,Toast]=useState(''),[compare,setCompare]=useState<Opportunity[]>([]),[deep,Deep]=useState('')
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null),working=useRef(false)
 const [page,section='']=route.split('/')
 const n=paths.indexOf(page),modal=dialogs[dialogs.length-1]
 function open(v:Dialog|null){
 if(!v||v==='search')searchMemory.current=null
 if(v)window.dispatchEvent(new Event('close-navigation'))
 D(old=>{if(!v)return [];const at=old.indexOf(v);if(at>=0)return old.slice(0,at+1)
 return [...old.slice(-5),v]})
 }
 function go(path:string){
 if(!paths.includes(path.split('/')[0]))return
 if(location.hash!=='#'+path)location.hash=path
 else{P(path);open(null);window.scrollTo(0,0)}
 }
 function notify(s:string){Toast(s);if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>Toast(''),3000)}
 function star(e:Entity){
 const yes=p.saved.includes(e.id)
 save({saved:yes?p.saved.filter(id=>id!==e.id):[e.id,...p.saved],pinned:yes?p.pinned.filter(x=>x.id!==e.id):'company'in e?[...p.pinned,e]:p.pinned})
 notify(yes?'已取消收藏':'已加入我的收藏')
 }
 async function refresh(manual=true){
 if(direct()){if(manual)notify('直达版使用内置资料，请到主站查看更新。');return}
 if(working.current)return
 working.current=true;Busy(true)
 try{const r=await fetch('/api/feed',{method:'POST'});if(!r.ok)throw Error();const j=await r.json() as {failed:string[],data:Feed[],cached?:boolean}
 if(!j.data)throw Error()
 Feeds(withSnapshot(j.data));Failed(j.failed)
 if(manual)notify(j.failed.length?j.failed.length+' 个来源未更新，已保留上次数据':j.cached?'已读取最近 30 分钟内的更新':'招聘和资讯列表已刷新')
 }catch{Failed(Object.keys(seed).map(i=>seed[Number(i)].source));if(manual)notify('连接未成功，已保留上次数据')}
 finally{Busy(false);working.current=false}
 }

 useEffect(()=>{
 function hash(){
 const raw=location.hash.slice(1)
 const s=raw==='discover'?'home':raw.startsWith('home/id-')?'dictionary/'+raw.slice(5):raw
 const parts=s.split('/')
 stopVoice();P(paths.includes(parts[0])?s:'home');D([]);Deep(parts[1]==='view'?parts[2]||'':'')
 setCompare([]);window.scrollTo({top:0})
 }
 function key(e:KeyboardEvent){if(!e.isComposing&&!e.altKey&&!e.repeat&&(e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'))&&!document.querySelector('dialog[open]')&&!/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)){e.preventDefault();open('search')}}
 const destination=new URLSearchParams(location.search).get('go')
 if(!location.hash&&destination&&[...paths,'discover','listen/radio','listen/ear','listen/dictation'].includes(destination)){
  try{history.replaceState(null,'',location.pathname+'#'+destination)}catch{location.hash=destination}
 }
 hash();window.addEventListener('hashchange',hash);window.addEventListener('keydown',key)
 let mounted=true
 async function load(){try{const r=await fetch('/api/feed');if(!r.ok)throw Error()
 const {data}=await r.json() as {data:Feed[]}
 if(!mounted||working.current)return
 Feeds(withSnapshot(data))
 if(data.some((f:Feed)=>Date.now()-f.updated>12*3600000))refresh(false)
 }catch{Failed(seed.map(f=>f.source))}}
 if(!direct())load()
 const tick=setInterval(()=>Now(Date.now()),10000),repeat=direct()?undefined:setInterval(load,3600000)
 return()=>{mounted=false;clearInterval(tick);clearInterval(repeat);window.removeEventListener('hashchange',hash);window.removeEventListener('keydown',key)}
 },[])

 const day=stamp(new Date(now))
 const deck=[...p.custom,...words,...scenes,...spokenWords]
 const jobs=[...new Map([...featured,...feeds.flatMap(f=>f.jobs)].filter(e=>active(e.id,e.start,day)).map(e=>[e.id,e])).values()]
 const ctx:Context={p,deck,jobs,open,go,save,star,notify,now,route:section,compare,setCompare}
 const all=[...allGuides,...jobs,...universities,...deck]
 useEffect(()=>{
 if(!deep)return
 const item=all.find(x=>!x.id.startsWith('mine-')&&x.id===deep)
 if(item){D([item]);Deep('')}
 else{const t=setTimeout(()=>{notify('该内容已变更或暂时无法访问，请重新搜索');Deep('')},3500);return()=>clearTimeout(t)}
 },[deep,feeds])
 useEffect(()=>{document.title=(section==='ear'?'原声辨词 · ':section==='radio'?'原声随身听 · ':n?names[n]+' · ':'')+'德途 Deutschweg'+(!n?' · 德语学习与德国生活':'')},[n,section])
 const refreshButton=direct()?<a className="minor" href={'https://jojo666.cc.cd/#'+page}>内置资料 · 到主站更新</a>:<button className="minor" onClick={()=>open('sources')}><RefreshCw size={15} className={busy?'spin':''}/>{busy?'刷新中':failed.length?'部分来源未更新':'数据更新'}</button>
 const key=typeof modal==='string'?modal.split('/')[0]:''
 const current=typeof modal==='object'?modal:null
 const content=()=>{if(current)return <Detail item={current} ctx={ctx}/>
 switch(key){
 case 'lex':return <PopWord ctx={ctx} term={String(modal).slice(4)}/>
 case 'wechat':return <ShareEntry ctx={ctx} page={page}/>
 case 'cards':return <Stack ctx={ctx} large/>
 case 'journey':return <Journey ctx={ctx}/>
 case 'search':return <Finder ctx={ctx} items={all} memory={searchMemory}/>
 case 'profile':return <Me key={account} ctx={ctx} sync={sync} account={account} member={member}/>
 case 'saved':return <Favorites ctx={ctx} items={[...all,...p.pinned]}/>
 case 'plan':return <Plan ctx={ctx} target={Number(String(modal).split("/")[1])}/>
 case 'budget':return <Budget/>
 case 'settings':return <Settings ctx={ctx}/>
 case 'add':return <AddWords ctx={ctx}/>
 case 'sources':return <FeedStatus feeds={feeds} failed={failed} busy={busy} refresh={()=>refresh()}/>
 case 'schools':return <Links items={dualLinks}/>
 case 'calc':return <CalculatorForm ctx={ctx} uni={universities.find(u=>modal==='calc/'+u.id)}/>

 case 'check':return <Checklists ctx={ctx}/>
 case 'apply':return <ApplicationForm ctx={ctx} id={String(modal).split('/')[1]}/>
 case 'tracker':return <Tracker ctx={ctx}/>
 case 'compare':return compare.length>=2?<Compare ctx={ctx}/>:null
 case 'stay':return <Stay/>
 case 'test':return <Placement ctx={ctx}/>
 case 'letter':return <Letter ctx={ctx} which={String(modal).split('/')[1]}/>
 case 'privacy':return <Privacy ctx={ctx}/>
 }}
 function close(){searchMemory.current=null;if(document.querySelector('[data-rescue]')){location.reload();return}D([]);if(section==='view')history.replaceState(null,'','#'+page)}
 const desk=page==='dictionary'||page==='notebook'
 const main=<main tabIndex={-1} id="content" key={route} className={page==='home'?'home':page==='dictionary'?'deskHome':'wrap inside'}>{page==='dictionary'?<WordDesk ctx={ctx}/>:page==='reader'?<Reader ctx={ctx}/>:page==='notebook'?<Notebook ctx={ctx}/>:page==='home'?<Home ctx={ctx}/>:n===1?<Learn ctx={ctx} scenes={scenes}/>:n===5?<Tools ctx={ctx}/>:n===6?<VisaCenter ctx={ctx}/>:n===7?<Studio ctx={ctx}/>:n===8?<Exam ctx={ctx}/>:<Directory kind={n} ctx={ctx} feeds={feeds} refreshButton={refreshButton} guides={allGuides}/>}</main>
 return <>{desk?<Workspace ctx={ctx} page={page} member={member} account={account}>{main}</Workspace>:<>
 <Header ctx={ctx} page={page} signedIn={!!account&&account!=='guest'}/>
 {main}
 <Footer ctx={ctx}/>
 </>}
 {modal&&<Modal key={current?.id||String(modal)} title={current?label(current):modalTitles[key]} close={close} wide={key==='compare'} back={dialogs.length>1?()=>D(x=>x.slice(0,-1)):undefined}>{content()}<div role="status" className={'toast '+(toast?'visible':'')}>{toast}</div></Modal>}
 {!modal&&<div role="status" className={'toast '+(toast?'visible':'')}>{toast}</div>}</>
}
