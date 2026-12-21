'use client'
import {useEffect,useRef,useState} from 'react'
import {Share2,Bookmark,CalendarDays,Calculator,ClipboardCheck,Search,Wallet,Menu,X,UserRound,Plus,LibraryBig,Files,MessageSquareText,Check,GraduationCap,Languages,BookOpen,Layers,MapPin} from 'lucide-react'
import {DeckStage} from './deck-stage'
import {Landing,Chapters,QuickListen} from './cinema'
import {allGuides} from './all'
import {direct,type Context,Flash,Section,Mark} from './ui'

export const tools=[
 ['申请进度','申请状态、材料与截止日','tracker',Files],
 ['大学申请模拟器','换算成绩，核对入学条件','calc',GraduationCap],
 ['德语进度规划','按学习时间估算达标日期','plan',CalendarDays],
 ['生活费预算','算出每月开支与结余','budget',Wallet],
 ['签证与入境','按目的和领区准备材料','visa',ClipboardCheck],
 ['德语邮件助手','预约、看房、求职与咨询','letter',MessageSquareText]
] as const
const nav=[
 {name:'德语学习',to:'learn',big:[['德汉词典','dictionary'],['单词卡','learn'],['听写练习','learn/listen'],['听力与跟读','listen'],['歌德备考','exam']],links:[['生词本','notebook'],['双语精读','reader'],['中译德','learn/write'],['语法练习','learn/grammar'],['阅读训练','exam/read'],['错题本','learn/errors']],more:[['词库','learn/library'],['德语小测','@test'],['德语进度规划','@plan'],['添加单词','@add']]},
 {name:'听力跟读',to:'listen',big:[['原声随身听','listen/radio'],['原声辨词','listen/ear'],['影子跟读','listen'],['听力测验','listen/quiz'],['情景对话','listen/dialogue']],links:[['火车站广播','listen/platform'],['预约医生','listen/doctor'],['合租看房','listen/flat'],['双元制面试','listen/interview']],more:[['歌德备考','exam'],['单词听写','learn/listen'],['错题本','learn/errors']]},
 {name:'德国生活',to:'life',big:[['所有生活指南','life'],['落地办事','life/arrive'],['找房与搬家','life/house'],['日常购物','life/food']],links:[['看病与医保','life/health'],['出行与交通','life/travel'],['职场与税务','life/work'],['社区与家庭','life/community']],more:[['我的办事清单','life/saved'],['生活费预算','@budget'],['德国新闻','life/news'],['紧急求助','!health-help']]},
 {name:'大学留学',to:'study',big:[['探索专业','study'],['本科项目','study/bachelor'],['硕士项目','study/master']],links:[['申请流程','study/process'],['留学资讯','study/news'],['APS 审核','!aps'],['留学签证','visa/study']],more:[['申请模拟器','@calc'],['我的申请','@tracker'],['给学校写信','@letter/uni'],['生活费预算','@budget']]},
 {name:'签证申请',to:'visa',big:[['签证与入境','visa'],['留学与预科','visa/study'],['职业培训','visa/training'],['双元大学','visa/dual']],links:[['工作签证','visa/work'],['欧盟蓝卡','visa/blue'],['机会卡','visa/chance'],['家庭团聚','visa/family']],more:[['语言班','visa/language'],['探亲访友','visa/visit'],['旅游签证','visa/tour'],['申根停留试算','@stay']]},
 {name:'双元制',to:'jobs',big:[['全部岗位','jobs'],['职业培训','jobs/ausbildung'],['双元大学','jobs/dual']],links:[['合作院校与申请','jobs/schools'],['两条路径怎么选','jobs/routes'],['企业语言要求','jobs/language'],['职业培训签证','visa/training']],more:[['我的申请','@tracker'],['德语进度规划','@plan'],['求职邮件','@letter/job'],['赴德路线清单','@journey']]},
 {name:'实用工具',to:'tools',big:[['申请进度','@tracker'],['大学申请模拟器','@calc'],['德语进度规划','@plan'],['歌德备考','exam']],links:[['赴德路线清单','@journey'],['德语邮件助手','@letter'],['生活费预算','@budget'],['德语小测','@test']],more:[['我的德途','@profile'],['我的收藏','@saved'],['数据更新','@sources'],['使用与隐私','@privacy']]}
]
export function jump(ctx:Context,s:string){
 if(s.startsWith('@'))ctx.open(s.slice(1))
 else if(s.startsWith('!'))ctx.open(allGuides.find(g=>g.id===s.slice(1))||null)
 else ctx.go(s)
}
export function Header({ctx,page,signedIn}:{ctx:Context,page:string,signedIn:boolean}){
 const [show,Show]=useState(-1),[mobile,Mobile]=useState(false)
 const hover=useRef<ReturnType<typeof setTimeout>|undefined>(undefined),header=useRef<HTMLElement>(null),toggle=useRef<HTMLButtonElement>(null)
 function close(){clearTimeout(hover.current);Show(-1);Mobile(false)}
 function intent(i:number){clearTimeout(hover.current);hover.current=setTimeout(()=>Show(i),i<0?170:show<0?225:70)}
 function select(s:string){close();jump(ctx,s)}
 useEffect(()=>{
 function key(e:KeyboardEvent){if(e.key==='Escape'){close();if(mobile)toggle.current?.focus()}}
 function click(e:Event){if(!header.current?.contains(e.target as Node))close()}
 function resize(){if(mobile&&window.innerWidth>840)close()}
 document.addEventListener('keydown',key);document.addEventListener('focusin',click);window.addEventListener('hashchange',close);window.addEventListener('close-navigation',close);window.addEventListener('resize',resize)
 if(mobile)document.documentElement.classList.add('hasmenu')
 return()=>{document.documentElement.classList.remove('hasmenu');document.removeEventListener('keydown',key);document.removeEventListener('focusin',click);window.removeEventListener('hashchange',close);window.removeEventListener('close-navigation',close);window.removeEventListener('resize',resize)}
 },[mobile])
 const menu=nav[show]
 return <><a className="skip" href="#content" onClick={e=>{e.preventDefault();document.querySelector<HTMLElement>('main')?.focus()}}>跳到主要内容</a>
 {(menu||mobile)&&<div className="shade" aria-hidden="true" onClick={close} onPointerEnter={e=>{if(e.pointerType==='mouse'&&!mobile)intent(-1)}}/>}
 <header ref={header} className={menu||mobile?'expanded':''} onPointerLeave={e=>{if(e.pointerType==='mouse')intent(-1)}}>
 <div className="head"><a className="logo" href="#home" onPointerEnter={e=>{if(e.pointerType==='mouse')close()}} onClick={e=>{e.preventDefault();select('home')}} aria-label="德途首页"><Mark/><b>德途</b></a>
 <nav aria-label="主导航">{nav.map(({name,to},i)=><a key={to} href={'#'+to} aria-expanded={show===i} aria-current={page===to?'page':undefined} onPointerEnter={e=>e.pointerType==='mouse'&&intent(i)} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();Show(i);setTimeout(()=>header.current?.querySelector<HTMLButtonElement>('.mega button')?.focus(),20)}}} onClick={e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();select(to)}}>{name}</a>)}</nav>
 <div className="user" onPointerEnter={e=>{if(e.pointerType==='mouse'&&!mobile)close()}}>
 <button className="headDict" aria-label="德汉词典" onClick={()=>select('dictionary')}>词典</button>
 <button className="searchOpen" aria-label="搜索" aria-keyshortcuts="/ Control+K Meta+K" title="全站搜索（/ 或 Ctrl / ⌘ + K）" onClick={()=>select('@search')}><Search/><kbd aria-hidden="true">/</kbd></button>
 <button aria-label="我的收藏" className="hasbook" onClick={()=>select('@saved')}><Bookmark/>{ctx.p.saved.length>0&&<i/>}</button>
 <button aria-label="微信直达" title="微信直达" onClick={()=>select('@wechat')}><Share2/></button>
 <button aria-label={signedIn?'个人中心':direct()?'访客记录':'登录或注册'} className={signedIn||direct()?'signedUser':'enterUser'} onClick={()=>select('@profile')}>{signedIn||direct()?<UserRound/>:<span>登录</span>}</button>
 <button className="menubtn" aria-label={mobile?'关闭菜单':'打开菜单'} aria-expanded={mobile} ref={toggle} onClick={()=>{close();Mobile(!mobile)}}>{mobile?<X/>:<Menu/>}</button></div></div>
 {menu&&!mobile&&<div className="mega" onPointerEnter={()=>clearTimeout(hover.current)}><div key={show}>{[menu.big,menu.links,menu.more].map((links,i)=><div key={i}><small>{[menu.name,'更多内容','快捷入口'][i]}</small>{links.map(([name,s])=><button key={name} onClick={()=>select(s)}>{name}</button>)}</div>)}</div></div>}
 {mobile&&<div className="mobilemenu"><div>{nav.map(({name,to,big,links,more},i)=><div className="mobitem" key={to}>
 <div><a href={'#'+to} onClick={e=>{e.preventDefault();select(to)}}>{name}</a><button aria-expanded={show===i} aria-label={'展开'+name} onClick={()=>Show(show===i?-1:i)}><Plus/></button></div>
 {show===i&&<section>{[...big,...links,...more].map(([name,s])=><button key={name} onClick={()=>select(s)}>{name}</button>)}</section>}
 </div>)}<div className="mobfoot"><button onClick={()=>select('dictionary')}>德汉词典</button><button onClick={()=>select('notebook')}>生词本</button><button onClick={()=>select('@tracker')}>申请进度</button><button onClick={()=>select('@journey')}>赴德路线清单</button><button onClick={()=>select('@profile')}>我的德途</button></div></div></div>}
 </header></>
}
function Toolbox({ctx}:{ctx:Context}){
 return <div className="toolbox">{tools.map(([t,s,k,Icon])=><button key={k} onClick={()=>k==='visa'?ctx.go('visa'):ctx.open(k)}><Icon/><span><b>{t}</b><small>{s}</small></span></button>)}</div>
}
export function Tools({ctx}:{ctx:Context}){
 return <><div className="heading"><h1>实用工具</h1></div><Toolbox ctx={ctx}/><h2 className="display subspace">常用入口</h2><div className="toolbox">{[['德语小测','选择练习起点','test',Languages],['办事清单','继续未完成的事项','check',ClipboardCheck],['我的收藏','查看已存的内容','saved',Bookmark]] .map(([t,s,k,I])=>{const Icon=I as typeof Languages;return <button key={String(k)} onClick={()=>ctx.open(String(k))}><Icon/><span><b>{String(t)}</b><small>{String(s)}</small></span></button>})}</div></>
}
export function Home({ctx}:{ctx:Context}){
 const {go,open}=ctx
 return <><Landing ctx={ctx}/><Chapters ctx={ctx}/>
 <DeckStage ctx={ctx}/><div className="homebody"><div className="wrap"><h2 className="display">今天，从这里开始。</h2><div className="dashboard"><Section title="今日单词卡" action={<button className="minor" onClick={()=>go('learn')}>进入学习</button>} cls="today"><Flash ctx={ctx} home/></Section>
 <QuickListen ctx={ctx}/></div>
 <h2 className="display subspace">实用工具</h2><Toolbox ctx={ctx}/>
 <div className="line subspace"><h2 className="display">德国生活指南</h2><button className="minor" onClick={()=>go('life')}>全部指南</button></div><div className="recommend">{['anmeldung','noodles','de-ticket','dorm','bank','health-help'].map(id=>{const g=allGuides.find(x=>x.id===id)!;return <button key={id} onClick={()=>open(g)}><small>{g.category}</small><b>{g.title}</b></button>})}</div></div></div></>
}
export function Footer({ctx}:{ctx:Context}){
 return <footer><div className="wrap">
 <div className="footlinks">{nav.map(g=><div key={g.to}><a href={'#'+g.to}>{g.name}</a>{g.big.slice(0,3).map(([t,s])=><button key={s} onClick={()=>jump(ctx,s)}>{t}</button>)}</div>)}</div>
 <div className="footline"><span><Mark/>德途 Deutschweg</span><button onClick={()=>ctx.open('wechat')}>微信直达</button><button onClick={()=>ctx.open('sources')}>数据更新</button><button onClick={()=>ctx.open('privacy')}>使用与隐私</button><button onClick={()=>ctx.open('profile')}>我的德途</button></div>
 </div></footer>
}
