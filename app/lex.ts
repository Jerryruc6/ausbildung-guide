import grammar from './grammar.json'
import {words,type Word} from './words'
export type Lex={w:string,p:string,d:string[],i?:string,g?:string,f?:string[][],k:string}
export type Hit={w:string,p:string,d:string,key:string,word?:Word,score?:number,via?:string}
export const grammarData=grammar as unknown as Record<string,Lex>
const tag:Record<string,string>={n:'名词',v:'动词',a:'形容词',adv:'副词',pro:'代词',prep:'介词',int:'感叹词',conj:'连词',ph:'短语',nm:'专名',num:'数词',det:'限定词',art:'冠词',ab:'缩写',co:'缩合形式',pf:'前缀',sf:'后缀',part:'小品词',other:'词条'}
export const part=(p:string)=>tag[p]||'词条'
export const strip=(s:string)=>s.replace(/^(?:(?:der|die|das|sich) )(?=.)/,'')
export const clean=(s:string)=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replaceAll('ß','ss').replaceAll('ae','a').replaceAll('oe','o').replaceAll('ue','u').trim()
const original=new Map(words.map(w=>[w.id,w]))
const unprefixed=new Map(words.map(w=>[strip(w.word),w]))
export function baseInfo(word:Word):Lex|undefined{
 const key=strip(word.word)
 return Object.prototype.hasOwnProperty.call(grammarData,key)?grammarData[key]:undefined
}
export function asHit(word:Word):Hit{
 const row=baseInfo(word)
 return {w:word.word,p:row?.p||(/^(der|die|das) /.test(word.word)?'n':'other'),d:word.zh,key:word.id,word}
}
const basics=words.map(asHit)
const reverse=new Map<string,Hit[]>()
for(const hit of basics){
 const d=baseInfo(hit.word!)
 for(const word of (d?.f||[]).flat()){
  const q=clean(word)
  if(!q||q===clean(strip(hit.w))||q==='sein'||q==='haben'||q==='haben/sein')continue
  const list=reverse.get(q)||[]
  if(!list.includes(hit))list.push(hit)
  reverse.set(q,list)
 }
}
export const initialHit=asHit(words[1])
type Term=[string,string,string,string]
let index:Term[]|undefined
let pending:Promise<Term[]>|undefined
const cache=new Map<string,unknown>()
const shards=new Map<string,Promise<unknown>>()
function file<T>(name:string):Promise<T>{
 if(cache.has(name))return Promise.resolve(cache.get(name) as T)
 const job=shards.get(name)
 if(job)return job as Promise<T>
 const p=fetch('/wb1/'+name+'.json',{credentials:'omit',cache:'force-cache'}).then(async res=>{
  if(!res.ok||!(res.headers.get('Content-Type')||'').includes('json'))throw Error('dictionary')
  const data=await res.json() as T
  if(cache.size>19)cache.delete(cache.keys().next().value!)
  cache.set(name,data)
  return data
 }).finally(()=>shards.delete(name))
 shards.set(name,p)
 return p
}
export function loadIndex(){
 if(index)return Promise.resolve(index)
 if(!pending)pending=file<Term[]>('terms').then(x=>{index=x;return x}).finally(()=>pending=undefined)
 return pending
}
function bucket(s:string){let n=0;for(const c of s)n=(n*31+c.charCodeAt(0))%128;return String(n).padStart(3,'0')}
export async function getLex(k:string){
 if(!/^[0-9a-f]{13}$/.test(k))return
 const list=await file<Record<string,Lex>>('r'+bucket(k))
 return list[k]
}
export function termToHit([w,p,d,k]:Term):Hit{
 const match=unprefixed.get(w)
 if(match&&baseInfo(match)?.p===p)return asHit(match)
 return {w,p,d,key:'mine-wb-'+k}
}
export async function expandKey(key:string,custom:Word[]=[]):Promise<Hit|undefined>{
 const w=original.get(key)||custom.find(x=>x.id===key)
 if(w)return asHit(w)
 const row=await getLex(key.slice(8))
 if(row)return termToHit([row.w,row.p,row.d.join('，'),row.k])
}
export async function extendedForms(value:string){
 const q=clean(strip(value.trim()))
 if(!/^[a-z. ’'-]{1,55}$/.test(q))return []
 const shard=await file<Record<string,string[]>>('f'+bucket(q))
 if(!Object.prototype.hasOwnProperty.call(shard,q))return []
 const rows=await Promise.all(shard[q].slice(0,5).map(k=>getLex(k)))
 return rows.filter((v):v is Lex=>!!v).map(d=>termToHit([d.w,d.p,d.d.join('，'),d.k]))
}
let normalized:string[]|undefined
export function findLex(query:string,extra:Hit[]=[],custom:Word[]=[]){
 const q=clean(strip(query.trim())),full=clean(query.trim()),cn=/[\u3400-\u9fff]/.test(q)
 if(!q)return []
 const exact=strip(query.trim()).normalize('NFC').toLowerCase()
 const written=(s:string)=>strip(s).normalize('NFC').toLowerCase().replaceAll('ä','ae').replaceAll('ü','ue').replaceAll('ö','oe').replaceAll('ß','ss')
 const wanted=written(exact)
 const items=new Map<string,Hit>()
 function add(hit:Hit,score:number,via?:string){
  if(!cn&&!via&&score>=160){
   if(written(hit.w)!==wanted)score-=29
   if(/的变位形式|的屈折形式|的复数形式|的单数形式/.test(hit.d))score-=27
   if(strip(hit.w).toLowerCase()===exact)score+=2
  }
  if(!items.has(hit.key)||(items.get(hit.key)?.score||0)<score)items.set(hit.key,{...hit,score,via})
 }
 const grade=(name:string,def:string)=>{
  if(cn)return def===q?160:def.startsWith(q)?125:def.includes(q)?85:0
  return name===q?165:name.startsWith(q)?105:name.includes(q)&&q.length>2?69:0
 }
 for(const hit of [...custom.map(asHit),...basics]){
  const s=grade(clean(strip(hit.w)),hit.d)
  if(s||clean(hit.w)===full)add(hit,(clean(hit.w)===full?168:s)+9)
 }
 if(!cn)for(const hit of [...reverse.get(q)||[],...extra])add(hit,hit.word?160:154,query.trim())
 if(index){
  if(!cn&&!normalized)normalized=index.map(x=>clean(x[0]))
  const q0=strip(query.trim())
  let loose=0
  for(let n=0;n<index.length;n++){
   const t=index[n],score=grade(cn?'':normalized![n],t[2])
   if(!score||score<125&&loose>95)continue
   if(score<125)loose++
   add(termToHit(t),score+(t[0]===q0?2:0)-(t[1]==='other'?12:0))
  }
 }
 return [...items.values()].sort((a,b)=>(b.score||0)-(a.score||0)||a.w.length-b.w.length).slice(0,42)
}
export function toWord(hit:Hit,row?:Lex):Word{
 if(hit.word)return hit.word
 const word=(row?.g?row.g+' ':'')+(row?.w||hit.w)
 const phrase=row?.p==='v'?row.f?.[0]?.[2]||'':row?.p==='n'?row.f?.[0]?.[1]||'':''
 return {id:hit.key,topic:'我的单词',level:'词典',word,zh:row?.d.join('；')||hit.d,example:phrase,translation:phrase?(row?.p==='n'?'复数形式':'第三人称单数'):'',}
}
