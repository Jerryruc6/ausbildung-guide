'use client'
import {useState,useEffect,useRef,type ReactNode} from 'react'
import {BookOpenText,Bookmark,BookMarked,Layers3,AudioLines,NotebookPen,ClipboardCheck,Home,GraduationCap,BriefcaseBusiness,WalletCards,Compass,PanelLeft,Menu,X,UserRound,SlidersHorizontal,Search,ChevronRight,Share2,Ellipsis,House,MapPinned} from 'lucide-react'
import {direct,setDialog,type Context,Mark} from './ui'
import {jump} from './site'

const links=[
 ['德汉词典','dictionary',BookOpenText],
 ['生词本','notebook',BookMarked],
 ['单词复习','learn',Layers3],
 ['听力跟读','listen',AudioLines],
 ['双语精读','reader',NotebookPen],
 ['歌德备考','exam',ClipboardCheck],
 ['生活指南','life',House],
 ['签证入境','visa',ClipboardCheck],
 ['大学留学','study',GraduationCap],
 ['双元制','jobs',BriefcaseBusiness],
 ['实用工具','tools',WalletCards],
 ['德途首页','home',Home]
] as const
const bottom=[links[0],links[2],links[3],links[6]]
export function ShareEntry({ctx,page}:{ctx:Context,page:string}){
 const [manual,M]=useState(false)
 const ref=useRef<HTMLInputElement>(null)
 const publicPath=page==='listen'&&['radio','ear','dictation'].includes(ctx.route)?page+'/'+ctx.route:page
 const root='https://wx.jojo666.cc.cd/'
 const url=publicPath==='home'?root:root+'?go='+encodeURIComponent(publicPath)
 async function copy(){
  try{await navigator.clipboard.writeText(url);M(false);ctx.notify('已复制，可粘贴到微信')}
  catch{M(true);ref.current?.focus();ref.current?.select()}
 }
 return <div className="wxEntry">
 <img alt="微信扫码打开德途首页" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMYAAADGCAAAAACs8KCBAAAB60lEQVR4nO3QQY7cMAwEQP//08llECTQkGjJxi6zU30yLJrq8vXrR+T67gLPBGNSMCYFY1IwJgVjUjAmBWNSMCYFY1IwJgVjUkrGFaff0G9+7C4MDIwPZlSn60wOW2d273pzevbZOoOB8ef07LN1BuOrGNeSanU/kzDyuzAwMDDuMKqdu1QMDAyMZxnVaR8MDAyMpxj5zHp9cnp21z+nZ59VMxgYGO9nhjKSrNecPed3YWBgYNxJdWXy5ta9Ty16rcO4de9Ti17rMG7d+9Si17ppjL+vSZ77N3npMzAGBgZGf3oVOdt22AcDA+MjGeuKqtxKqmZ2MRvfYmBgfDAjr96T+q92O2BgYGBUi6rcYfdvcjAGBsYnM6rVyUwC3v0dGBgYGLuLqirr+35mdz8GBgZGv6jnJaRqf/77MDAwMJJ1FS+fSdJXx8DAwNhNXmX3NIFhYGB8JqOqlRSttvVFMTAwMM4Yebm8dPJt/oNeX+1WzKv0tTDeNdmtmFfpa2G8a7JbMa/S1/oGxrWkmqnmK0YfDAwMjGcZ1Zt88g4GAwMDI2H0z3m5/EdgYGBg9J9VMwmgh/U/CwMDA2MtdHZ9UmstV9Wt5jEwMDD+r2BMCsakYEwKxqRgTArGpGBMCsakYEwKxqRgTMoPYfwGiSIusndiL5cAAAAASUVORK5CYII=" width="210" height="210"/>
 <h3>微信扫一扫，打开德途首页</h3>
 <p>也可以长按识别二维码。免登录，访客记录只保存在当前标签页。</p>
 <div><input ref={ref} aria-label="微信直达链接" value={url} readOnly onFocus={e=>e.currentTarget.select()}/>
 <button className="primary" onClick={copy}>{publicPath==='home'?'复制首页链接':'复制本栏目链接'}</button></div>
 {manual&&<p role="status">请长按上方链接，选择「复制」。</p>}
 <small>只分享公开栏目，不包含个人笔记、收藏或练习记录。</small>
 </div>
}
export function Workspace({ctx,page,member,account,children}:{ctx:Context,page:string,member:string,account:string,children:ReactNode}){
 const [rail,compact]=useState(false),[menu,M]=useState(false)
 const panel=useRef<HTMLDialogElement>(null)
 const signed=!!account&&account!=='guest',user=signed?(ctx.p.name||member||'我的德途'):direct()?'访客记录':'登录或注册'
 const total=ctx.deck.filter(v=>ctx.p.saved.includes(v.id)).length
 function navigate(to:string){M(false);jump(ctx,to)}
 useEffect(()=>{
  try{compact(localStorage.getItem('de-compact')==='1')}catch{}
  const dismiss=()=>M(false)
  window.addEventListener('hashchange',dismiss);window.addEventListener('close-navigation',dismiss)
  return()=>{window.removeEventListener('hashchange',dismiss);window.removeEventListener('close-navigation',dismiss)}
 },[])
 useEffect(()=>{
  const node=panel.current
  if(!node)return
  setDialog(node,menu)
  const m=matchMedia('(min-width:781px)')
  const handle=()=>{if(m.matches)M(false)}
  if(!m.addEventListener){m.addListener(handle);return()=>m.removeListener(handle)}
  m.addEventListener('change',handle)
  return()=>m.removeEventListener('change',handle)
 },[menu])
 const collapse=()=>{try{localStorage.setItem('de-compact',rail?'0':'1')}catch{}compact(!rail)}
 const side=(mobile:boolean)=><>
 <div className="railBrand"><button className="railLogo" aria-label="德途首页" onClick={()=>navigate('home')}><Mark/><strong>德途</strong></button>
 <button className="bareIcon" aria-label={mobile?'关闭菜单':rail?'展开侧栏':'收起侧栏'} onClick={()=>mobile?M(false):collapse()}>{mobile?<X size={21}/>:<PanelLeft size={18}/>}</button></div>
 <div className="railMain">
 <button className="wholeSearch" title="全站搜索" aria-label="全站搜索" aria-keyshortcuts="Control+K Meta+K" onClick={()=>navigate('@search')}><Search size={18}/><span>全站搜索</span><kbd>Ctrl K</kbd></button>
 <div className="railNav" role="navigation" aria-label="主导航">
 {links.map(([label,to,Icon],i)=><div key={to}>
 {(i===0||i===6)&&<div className="railGroup">{i===0?'德语学习':'在德国'}</div>}
 <a href={'#'+to} title={label} aria-label={label} aria-current={page===to?'page':undefined} onClick={e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(to)}}>
 <Icon size={19}/><span>{label}</span>{to==='notebook'&&total>0&&<small>{total}</small>}
 </a></div>)}
 </div>
 </div>
 <div className="railTail">
 <button className="railLink" aria-label="全部收藏" title="全部收藏" onClick={()=>navigate('@saved')}><Bookmark size={18}/><span>全部收藏</span></button>
 <button className="railLink" aria-label="微信直达" title="微信直达" onClick={()=>navigate('@wechat')}><Share2 size={18}/><span>微信直达</span></button>
 <button className="railLink" aria-label="学习设置" title="学习设置" onClick={()=>navigate('@settings')}><SlidersHorizontal size={18}/><span>学习设置</span></button>
 <button className="railUser" aria-label={signed?'个人中心':direct()?'访客记录':'登录或注册'} title={user} onClick={()=>navigate('@profile')}><i>{signed?user.slice(0,1).toUpperCase():<UserRound size={18}/>}</i><span>{user}</span><ChevronRight size={15}/></button>
 </div></>
 return <div className={'workspace'+(rail?' folded':'')+(page==='dictionary'?' isDesk':'')}>
 <a className="skip" href="#content" onClick={e=>{e.preventDefault();document.getElementById('content')?.focus()}}>跳到主要内容</a>
 <aside className="leftRail">{side(false)}</aside>
 <div className="mobileTop"><button aria-label="打开菜单" onClick={()=>M(true)}><Menu size={22}/></button><button aria-label="德途首页" onClick={()=>navigate('home')}><Mark/><b>德途</b></button><div/><button aria-label="微信直达" onClick={()=>navigate('@wechat')}><Share2 size={19}/></button>
 <button aria-label="全站搜索" onClick={()=>navigate('@search')}><Search size={21}/></button><button aria-label={signed?'个人中心':direct()?'访客记录':'登录或注册'} onClick={()=>navigate('@profile')}><UserRound size={21}/></button></div>
 <dialog aria-label="站点菜单" ref={panel} className="mobileDrawer" onClick={e=>{if(e.target===e.currentTarget)M(false)}} onCancel={()=>M(false)}><div>{side(true)}</div></dialog>
 <div className="workArea">{children}</div>
 <div className="bottomTabs" role="navigation" aria-label="常用功能">{bottom.map(([label,to,Icon],i)=><button key={to} aria-label={label} aria-current={page===to?'page':undefined} onClick={()=>navigate(to)}><Icon size={21}/><span>{['词典','复习','听力','生活'][i]}</span></button>)}
 <button aria-current={bottom.some(x=>x[1]===page)?undefined:'page'} onClick={()=>M(true)}><Ellipsis size={21}/><span>更多</span></button></div>
 </div>
}
