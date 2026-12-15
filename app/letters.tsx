'use client'
import {useState} from 'react'
import {Copy,Download} from 'lucide-react'
import {type Context,Select} from './ui'
import {download} from './tracker'

const templates=[
 ['flat','预约看房','房源名称或地址','Wohnung in der Gartenstraße','可看房的时间','am Samstag ab 14 Uhr','Besichtigungsanfrage – $0','ich interessiere mich für Ihre Anzeige „$0“. Ist die Wohnung noch verfügbar? Ich würde sie mir gerne ansehen. Hätten Sie $1 Zeit für eine Besichtigung?\n\nFalls der Termin nicht passt, freue ich mich über einen Alternativvorschlag.','说明你对房子感兴趣，询问能否安排指定时间看房，并接受其他时间。'],
 ['job','双元制岗位咨询','岗位的德语原名','Ausbildung zum Mechatroniker','意向开始时间','September 2027','Rückfrage zu Ihrer Ausschreibung – $0','ich interessiere mich für die Stelle „$0“ mit Beginn im $1. Ich möchte mich aus China bewerben. Welche Deutschkenntnisse und welche Nachweise zu meinem Schulabschluss setzen Sie voraus?\n\nKönnten Sie mir bitte auch mitteilen, welche Schule mit Ihrem Betrieb zusammenarbeitet?','说明从中国申请，询问语言、学历证明及合作学校。'],
 ['uni','询问大学申请条件','专业名称与学位','Informatik (M.Sc.)','计划入学学期','Wintersemester 2027/28','Bewerbung für den Studiengang $0','ich möchte mich für den Studiengang $0 für das $1 bewerben. Meinen bisherigen Abschluss habe ich in China erworben.\n\nKönnten Sie mir bitte mitteilen, über welches Portal ich mich bewerben soll und welche Unterlagen ich vor Ablauf der Frist einreichen muss?','说明已有中国学历，询问申请渠道以及截止前必须提交的材料。'],
 ['appointment','预约办事时间','办理事项','meine Wohnsitzanmeldung','方便的时间','dienstags am Vormittag','Terminanfrage – $0','ich würde gerne einen Termin für $0 vereinbaren. Ich könnte $1 zu Ihnen kommen. Wäre das möglich?\n\nKönnten Sie mir bitte auch mitteilen, welche Unterlagen ich mitbringen soll?','预约办理时间，询问需要带哪些文件。'],
 ['shift','调整排班','原排班日期','12. Mai','想换到的日期','15. Mai','Anfrage zum Schichttausch am $0','wäre es möglich, meine Schicht vom $0 auf den $1 zu verlegen? Falls das nicht möglich ist, bespreche ich gerne andere Optionen mit Ihnen.\n\nIch freue mich auf Ihre Rückmeldung, damit ich entsprechend planen kann.','礼貌提出换班请求，等待对方确认后再调整安排。'],
 ['repair','联系房东报修','需要维修的地方','die Heizung im Schlafzimmer','方便上门的时间','am Freitag ab 15 Uhr','Reparaturanfrage – $0','seit Kurzem funktioniert $0 nicht mehr richtig. Könnten Sie bitte eine Reparatur veranlassen?\n\nFür einen Termin vor Ort wäre ich $1 zu Hause. Bitte bestätigen Sie mir den Termin vorab.','描述故障，给出可以上门的时间并请求事先确认。'],
 ['delay','跟进申请进度','申请的岗位或项目','Duales Studium Informatik','递交日期','20. April','Nachfrage zu meiner Bewerbung – $0','am $1 habe ich meine Bewerbung für „$0“ eingereicht. Ich bin weiterhin sehr interessiert und möchte mich nach dem aktuellen Stand erkundigen.\n\nSollten noch Unterlagen fehlen, reiche ich diese gerne nach.','说明投递日期，询问处理进度，并表示可补交材料。'],
 ['cancel','改约时间','原定日期和时间','12. Juni um 10 Uhr','希望更换的时间','am 18. Juni vormittags','Bitte um Terminverschiebung – $0','leider kann ich den vereinbarten Termin am $0 nicht wahrnehmen. Wäre es möglich, stattdessen $1 einen Termin zu bekommen?\n\nBitte entschuldigen Sie die Umstände.','取消原预约并礼貌提出备选时间。']
]
export function Letter({ctx,which}:{ctx:Context,which?:string}){
 const [i,I]=useState(Math.max(0,templates.findIndex(t=>t[0]===which))),[name,N]=useState(''),[values,V]=useState(['','']),[edit,E]=useState<string|null>(null)
 const t=templates[i]
 const fill=(s:string)=>s.replace(/\$(0|1)/g,(_,k)=>values[+k].trim()||'['+t[2+Number(k)*2]+']')
 const result=edit??('Betreff: '+fill(t[6])+'\n\nSehr geehrte Damen und Herren,\n\n'+fill(t[7])+'\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\n'+(name.trim()||'[你的姓名]'))
 return <div className="form">
 <label>邮件场景<Select label="邮件场景" options={templates.map(x=>x[1])} value={t[1]} change={s=>{I(templates.findIndex(x=>x[1]===s));V(['','']);E(null)}}/></label>
 <p>{t[8]}</p>
 {edit===null&&<>{[0,1].map(n=><label key={n}>{t[2+n*2]}<input value={values[n]} lang="de" maxLength={130} onChange={e=>V(values.map((v,j)=>j===n?e.target.value:v))} placeholder={'例如 '+t[3+n*2]}/></label>)}
 <label>落款姓名<input value={name} maxLength={60} placeholder="用拼音填写" onChange={e=>N(e.target.value)}/></label></>}
 <div className="line"><strong>德语草稿</strong><button className="minor" onClick={()=>E(edit===null?result:null)}>{edit===null?'自由编辑':'恢复模板'}</button></div>
 <textarea aria-label="德语邮件草稿" readOnly={edit===null} rows={12} lang="de" value={result} onChange={e=>E(e.target.value)} onFocus={e=>{if(edit===null)e.currentTarget.select()}}/>
 <small>请补全方括号中的内容并核对称谓和日期。草稿仅在本页生成，关闭后清空，网站不会代发邮件。</small>
 <div className="pair"><button className="primary" onClick={async()=>{try{await navigator.clipboard.writeText(result);ctx.notify('草稿已复制')}catch{ctx.notify('请选中上方草稿并手动复制')}}}><Copy size={17}/>复制草稿</button><button className="soft" onClick={()=>download(t[1]+'.txt',result,'text/plain')}><Download size={17}/>下载文本</button></div>
 </div>
}
