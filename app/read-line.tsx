'use client'
import {type Context} from './ui'
export function ReadLine({text,ctx,mark='',before}:{text:string,ctx:Context,mark?:string,before?:()=>void}){
 const words=text.split(/([a-zA-ZäöüßÄÖÜẞéÉ]+(?:[-’'][a-zA-ZäöüßÄÖÜẞéÉ]+)*)/g)
 return <span lang="de" className="readLine">{words.map((token,n)=>n%2?<button key={n} className={token.toLowerCase()===mark.toLowerCase()?'isHead':''} onClick={e=>{e.stopPropagation();before?.();ctx.open('lex/'+encodeURIComponent(token))}} title={'查词 '+token}>{token}</button>:token)}</span>
}
