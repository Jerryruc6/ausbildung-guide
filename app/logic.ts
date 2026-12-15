export const levels=['零基础','A1','A2','B1','B2','C1']
export const hours=[0,105,205,375,525,675]
export function estimate(a:number,b:number,h:number){
 if(a>=b||h<=0||h>100||!Number.isFinite(h))return null
 const remaining=hours[b]-hours[a],weeks=Math.ceil(remaining/h)
 const end=new Date()
 end.setDate(end.getDate()+weeks*7)
 return {remaining,weeks,end:end.toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric'})}
}
export function convert(score:number,max:number,min:number){
 if(![score,max,min].every(Number.isFinite)||max<=min||min<0||score>max||score<min)return null
 return 1+3*(max-score)/(max-min)
}
export function stamp(date=new Date()){
 return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
}
export type Review={due:number,days:number,seen:string,first:string,done:boolean}
export function schedule(old:Review|undefined,rating:number,now=Date.now()){
 const last=old?.days||0
 const days=[0,Math.max(1,Math.ceil(last*1.25)),Math.max(2,Math.ceil(last*2.4)),Math.max(4,Math.ceil(last*3.6))][rating]
 const date=new Date(now),seen=stamp(date)
 if(!days)date.setMinutes(date.getMinutes()+1)
 else {date.setDate(date.getDate()+days);date.setHours(0,0,0,0)}
 return {days,due:date.getTime(),seen,first:old?.first||seen,done:rating!==0}
}
