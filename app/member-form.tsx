'use client'
import {useState,type FormEvent} from 'react'
import {Check,Copy,Eye,EyeOff} from 'lucide-react'
import type {Context} from './ui'
import {download} from './tracker'
type Mode='login'|'join'|'recover'
async function prepare(name:string,password:string){
 const encoder=new TextEncoder()
 const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits'])
 const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encoder.encode('deutschweg-pass-v1:'+name),iterations:600000},key,256)
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
async function post(body:object){
 const r=await fetch('/api/member',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','x-deutschweg':'member-v1'},body:JSON.stringify(body),signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(25000):undefined})
 const msg=await r.json() as {code?:string,ok?:boolean,error?:string}
 if(!r.ok||!msg.ok)throw Error(msg.error||'操作未完成，请稍后再试。')
 return msg as {code?:string}
}
const err=(e:unknown)=>e instanceof Error&&/[\u4e00-\u9fa5]/.test(e.message)?e.message:'暂时连不上服务器，请检查网络后再试。'
export function SignOut(){
 const [busy,B]=useState(false),[error,E]=useState('')
 return <div><button type="button" className="soft" disabled={busy} onClick={async()=>{B(true);try{await post({action:'logout'});location.reload()}catch(e){E(err(e));B(false)}}}>{busy?'正在退出…':'退出德途账号'}</button>{error&&<p role="alert">{error}</p>}</div>
}
export function MemberForm({ctx,guest,loading}:{ctx:Context,guest:boolean,loading:boolean}){
 const [show,Show]=useState(guest),[mode,M]=useState<Mode>('login'),[user,U]=useState(''),[password,P]=useState(''),[again,A]=useState(''),[recovery,R]=useState(''),[visible,V]=useState(false)
 const [busy,B]=useState(false),[code,C]=useState(''),[error,E]=useState(''),[copied,D]=useState(false)
 const join=mode==='join',reset=mode==='recover'
 const name=user.normalize('NFKC').toLowerCase().trim()
 function change(m:Mode){M(m);P('');A('');E('');V(false);R('')}
 async function submit(e:FormEvent){
 e.preventDefault()
 if(busy)return
 E('')
 if(!/^[a-z0-9\u4e00-\u9fff_-]{3,24}$/.test(name))return E('用户名请用 3–24 位中文、字母、数字、下划线或短横线。')
 if(password.length<10||password.length>128||!password.trim())return E('请使用 10–128 位密码。')
 if((join||reset)&&password!==again)return E('两次输入的密码不同。')
 const rescue=recovery.trim().replace(/[\s-]/g,'').toLowerCase()
 if(reset&&!/^[a-f0-9]{32}$/.test(rescue))return E('请填写注册时保存的完整恢复码。')
 B(true)
 try{
 const proof=await prepare(name,password)
 const result=await post({action:mode,name,proof,...(reset?{rescue}:{})})
 P('');A('');R('');V(false)
 if(result.code){
 C(result.code.match(/.{1,4}/g)?.join('-')||result.code)
 }else{
 const r=await fetch('/api/profile',{cache:'no-store'})
 if(!r.ok||(await r.json() as {member:string}).member!==name)throw Error('浏览器没有保留登录状态。请允许本站使用 Cookie 后重试。')
 location.reload()
 }
 }catch(e){E(err(e))}finally{B(false)}
 }
 if(loading)return <small role="status">正在核对登录状态…</small>
 if(code)return <div data-rescue="pending" className="form memberForm"><h3><Check size={22}/> {reset?'密码已重置':'注册成功'} · {name}</h3><p>请单独保管这份恢复码。忘记密码时，需要它来重设密码。关闭后将不再显示。</p><code translate="no">{code}</code><div className="line"><button className="minor" onClick={async()=>{try{await navigator.clipboard.writeText(code);D(true)}catch{E('请长按恢复码复制，或下载保存。')}}}><Copy size={16}/>{copied?'已复制':'复制恢复码'}</button><button className="minor" onClick={()=>download('Deutschweg-recovery.txt','德途用户名  '+name+'\n恢复码  '+code+'\n仅供本人找回账号使用。请勿转发。','text/plain')}>下载保存</button></div>{error&&<p role="alert">{error}</p>}<button className="primary" onClick={()=>location.reload()}>已保存，进入德途</button></div>
 if(!show)return <button type="button" className="soft" onClick={()=>Show(true)}>使用其他德途账号</button>
 return <form className="form memberForm" onSubmit={submit}>
 <div className="switch">{([['login','登录'],['join','注册']] as const).map(([m,l])=><button type="button" key={m} disabled={busy} className={mode===m?'chosen':''} aria-pressed={mode===m} onClick={()=>change(m)}>{l}</button>)}{reset&&<button type="button" className="chosen">找回密码</button>}</div>
 <small>{join?'无需邮箱。用户名支持中文、字母、数字、下划线或短横线。':reset?'请输入用户名和上一次保存的恢复码。重置后其他设备将退出登录。':'用德途账号，在不同设备上接着学。'}</small>
 <label>用户名<input required autoComplete="username" autoCapitalize="none" autoCorrect="off" spellCheck={false} name="username" value={user} disabled={busy} onChange={e=>U(e.target.value)} placeholder={join?'设置 3–24 位用户名':'输入德途用户名'} maxLength={24}/></label>
 {reset&&<label>恢复码<input aria-label="恢复码" required autoComplete="off" spellCheck={false} value={recovery} onChange={e=>R(e.target.value)} placeholder="注册时保存的恢复码" maxLength={64}/></label>}
 <label htmlFor="memberPwd">{reset?'新密码':'密码'}</label><div className="passInput"><input id="memberPwd" required autoComplete={mode==='login'?'current-password':'new-password'} value={password} name="password" type={visible?'text':'password'} maxLength={128} onChange={e=>P(e.target.value)} disabled={busy} placeholder={mode==='login'?'输入密码':'至少 10 位，建议使用独立长密码'}/><button className="square" type="button" aria-label={visible?'隐藏密码':'显示密码'} onClick={()=>V(!visible)}>{visible?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
 {(join||reset)&&<label>确认密码<input type={visible?'text':'password'} required name="confirm" maxLength={128} autoComplete="new-password" placeholder="再次输入密码" value={again} disabled={busy} onChange={e=>A(e.target.value)}/></label>}
 {error&&<p role="alert">{error}</p>}
 <button className="primary" disabled={busy} type="submit">{busy?'正在处理…':join?'创建德途账号':reset?'重置密码并登录':'登录德途'}</button>
 <div className="line"><button type="button" className="minor" disabled={busy} onClick={()=>change(reset?'login':'recover')}>{reset?'返回登录':'忘记密码'}</button>
 {guest?<button type="button" className="minor" onClick={()=>ctx.open(null)}>以访客身份继续</button>:<button type="button" className="minor" onClick={()=>Show(false)}>取消切换</button>}</div>
 <small>账号间的进度独立保存，访客记录不会自动合并。<button type="button" className="minor" onClick={()=>ctx.open('privacy')}>了解隐私</button></small>
 </form>
}
