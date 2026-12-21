'use client'
import {useEffect,useRef,useState} from 'react'
import {ClipboardCheck} from 'lucide-react'
import {direct,initial,Avatar,type Profile,type Context,unique} from './ui'
import {levels,stamp} from './logic'
import {download} from './tracker'
import {MemberForm,SignOut} from './member-form'
const prefix='deutschweg-1:'
const storage=(key:string)=>key==='guest'?sessionStorage:localStorage
export function useProfile(){
 const [p,P]=useState<Profile>(initial),[sync,S]=useState('正在读取个人记录'),[account,K]=useState(''),[member,M]=useState('')
 const last=useRef(0),current=useRef(''),revision=useRef(0)
 function save(v:Partial<Profile>){P(old=>({...old,...v,updated:Math.max(Date.now(),old.updated+1)}))}
 useEffect(()=>{
 let mounted=true,busy=false
 async function fetchUser(){
 if(busy||document.querySelector('[data-rescue]'))return
 busy=true
 try{
 const r=direct()?new Response(null,{status:401}):await fetch('/api/profile',{cache:'no-store'})
 if(!mounted)return
 const value=r.status===401?{key:'guest',member:'',profile:null}:r.ok?await r.json() as {key:string,member?:string,profile:Profile|null}:null
 if(!mounted)return
 if(!value?.key)throw Error()
 const key=value.key
 if(current.current&&current.current!==key){
 P(initial);S('账号已切换，正在重新载入');current.current='';location.reload();return
 }
 const first=!current.current
 current.current=key;K(key);M(value.member||'')
 const remote=value.profile
 last.current=Math.max(last.current,remote?.updated||0)
 let cached:Profile=initial
 try{const v=JSON.parse(storage(key).getItem(prefix+key)||'null');if(v?.updated)cached={...initial,...v}}catch{}
 const received=remote&&remote.updated>=cached.updated?{...initial,...remote}:cached
 P(old=>{
 if(!first)return received.updated>old.updated?received:old
 if(!old.updated)return received
 const edits=Object.fromEntries(Object.entries(old).filter(([k,v])=>v!==initial[k as keyof Profile]))
 return {...received,...edits,history:{...received.history,...old.history},saved:unique([...received.saved,...old.saved]),checked:unique([...received.checked,...old.checked]),updated:Math.max(received.updated+1,old.updated)}
 })
 if(first)S(key==='guest'?'访客模式 · 仅保存在此标签页':'已开启账号同步')
 }catch{if(mounted)S(current.current?'连接中断，请稍后重试':'无法读取账号，本次记录暂留在页面内')}
 finally{busy=false}
 }
 fetchUser()
 function visible(){if(document.visibilityState==='visible')fetchUser()}
 document.addEventListener('visibilitychange',visible)
 window.addEventListener('focus',visible);window.addEventListener('pageshow',visible);window.addEventListener('online',visible)
 return()=>{mounted=false;window.removeEventListener('focus',visible);document.removeEventListener('visibilitychange',visible);window.removeEventListener('pageshow',visible);window.removeEventListener('online',visible)}
 },[])
 useEffect(()=>{
 if(!p.updated||!account||current.current!==account)return
 const record=JSON.stringify(p)
 if(account==='guest'){
 try{storage(account).setItem(prefix+account,record)}catch{S('本机存储不可用，记录暂留在页面内')}
 return
 }
 if(p.updated<=last.current){try{const old=JSON.parse(localStorage.getItem(prefix+account)||'null');if(old?.updated<=last.current)localStorage.removeItem(prefix+account)}catch{}return}
 try{localStorage.setItem(prefix+account,record)}catch{S('本机缓存不可用')}
 const id=++revision.current
 let stopped=false
 async function write(){
 S('正在保存')
 try{
 const response=await fetch('/api/profile',{method:'PUT',headers:{'Content-Type':'application/json','x-profile-key':account},body:record,keepalive:new Blob([record]).size<58000})
 if(stopped||account!==current.current||id!==revision.current)return
 if(response.status===401||response.status===409){current.current='';P(initial);location.reload();return}
 if(response.ok){
 last.current=Math.max(last.current,p.updated)
 try{if(localStorage.getItem(prefix+account)===record)localStorage.removeItem(prefix+account)}catch{}
 S('已同步到当前账号')
 }else S(response.status===413?'记录较大，请导出后精简自建词库':'未同步，请先备份并稍后重试')
 }catch{if(!stopped)S('网络中断，恢复后将重试')}
 }
 write()
 function retry(){if(!stopped&&p.updated>last.current)write()}
 window.addEventListener('online',retry);const timer=setInterval(retry,60000)
 return()=>{stopped=true;window.removeEventListener('online',retry);clearInterval(timer)}
 },[p,account])
 return {p,save,sync,account,member}
}
export function Privacy({ctx}:{ctx:Context}){
 return <div className="form"><h3>访问与账号</h3><p>无需登录即可使用德途。访客进度保存在当前网站的浏览器标签页，关闭标签页后可能丢失。访客和已登录账号的资料分开保存，不会自动合并。</p>
 <p>可以使用德途用户名和密码注册，无需邮箱。密码在浏览器中先进行派生处理，服务器保存带独立盐值的校验结果。登录状态最长 30 天。每个账号分别保存进度。昵称、学习计划、练习、词卡、收藏、办事勾选和申请记录会保存到本站数据库。未完成同步的记录可能暂存在本机，成功同步后清除相应缓存。</p>
 <p>恢复码只在注册或重置密码后显示一次，请单独保管。请只在本站的找回密码页面输入恢复码。登录次数受短时限制，限流记录使用带时间段的摘要。清空学习数据会保留账号。</p><h3>本机处理的内容</h3><p>跟读录音只在本页播放。成绩、预算、签证日期、常住地和邮件草稿仅在页面内试算或编辑。请勿在备注或词卡里填写密码、证件号、病历或银行资料。</p><p>标有真人原声的课程使用获授权的录音，其他课程为合成示范。普通词句可使用系统朗读，在线声音和语音输入可能将文字或语音发送给设备的语音服务商。选择的声音保存在此浏览器。精读文章和照片仅在本页处理。主动收藏的内容和查词记录会随学习档案保存。</p>
 <h3>数据管理</h3><p>可以在“我的德途”中下载个人记录或清空当前空间。共用设备请在离开前退出账号。下载的备份和日历文件由你自行保管。</p>
 <h3>关于资料来源</h3><p>德途是中文学习与生活信息工具。招聘与资讯列表定期读取外部公开来源，申请、签证、医疗及办事信息以相应机构的最新说明为准。图片为生成的场景配图。外部网站有自己的使用和隐私规则。</p>
 <button className="soft" onClick={()=>ctx.open('sources')}>查看来源与更新时间</button></div>
}
export function Me({ctx,sync,account,member}:{ctx:Context,sync:string,account:string,member:string}){
 const {p,open}=ctx,guest=account==='guest'
 const [name,N]=useState(p.name),[clear,C]=useState(false)
 return <div className="form"><div className="employer"><Avatar/><div><h3>Hallo, {p.name||member||'朋友'}!</h3><small role="status">{member&&member+' · '}{sync}</small></div></div>
 {direct()&&<div className="note"><b>微信直达版</b><p>当前记录仅保存在这个标签页，关闭后可能丢失。主站支持账号同步，访客练习不会自动转入主站。</p><a className="minor" href="https://jojo666.cc.cd/">前往主站登录或注册</a></div>}{!direct()&&!member&&<MemberForm ctx={ctx} guest={guest} loading={!account&&sync.includes('正在读取')}/>}{member&&<SignOut/>}
 <div className="profileStats">{[[Object.keys(p.history).length,'已学卡片'],[p.saved.length,'已收藏'],[p.checked.length,'已办步骤']].map(([n,s])=><div key={s}><b>{n}</b><small>{s}</small></div>)}</div>
 <div><button className="task" onClick={()=>open('plan')}>德语目标 <span>{levels[p.level]} 至 {levels[p.target]} · 每周 {p.hours} 小时</span></button>
 <button className="task" onClick={()=>open('settings')}>学习设置 <span>每日 {p.limit} 个新词</span></button>
 <button className="task" onClick={()=>open('tracker')}>我的申请 <span>{p.applications.length} 个项目</span></button>
 <button className="task" onClick={()=>open('journey')}>赴德路线清单 <span>{p.track}</span></button><button className="task" onClick={()=>open('check')}>我的办事清单 <ClipboardCheck size={18}/></button>
 <button className="task" onClick={()=>open('saved')}>我的收藏 <span>{p.saved.length} 项</span></button></div>
 <details><summary>昵称与个人数据</summary><div className="form">
 <label>昵称<input placeholder="怎么称呼你？" maxLength={24} value={name} onChange={e=>N(e.target.value)}/></label>{name!==p.name&&<button className="primary" onClick={()=>{N(name.trim());ctx.save({name:name.trim()});ctx.notify('昵称已保存')}}>保存昵称</button>}
 <button className="soft" onClick={()=>download('Deutschweg-'+stamp()+'.json',JSON.stringify(p,null,2),'application/json')}>下载个人记录</button>
 {clear?<div className="note"><p>将清空{guest?'这个访客标签页':'当前账号'}的词卡、学习记录、收藏、申请和清单，无法撤销。请先下载备份。</p><div className="line"><button className="minor" onClick={()=>C(false)}>保留记录</button><button className="danger" onClick={()=>{ctx.save(initial);open(null);ctx.notify('已重置当前空间')}}>确认清空</button></div></div>:<button className="danger" disabled={!account} onClick={()=>C(true)}>清空当前空间的个人记录</button>}
 </div></details>
 <div className="line"><button className="minor" onClick={()=>open('privacy')}>使用与隐私</button>{account&&!guest&&!member&&<a className="minor" target="_top" href="/api/member/signout">退出账号</a>}</div>
 </div>
}
