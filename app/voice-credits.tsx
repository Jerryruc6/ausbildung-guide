'use client'
import clips from './spoken-source.json'
export const sounds=clips as Record<string,Array<number|string>>
export const recorded=(text:string)=>Object.prototype.hasOwnProperty.call(sounds,text)
export const speaker=(text:string)=>recorded(text)?String(sounds[text][3]||'MisterTrouser'):''
export function SourceLine({text}:{text:string}){
 if(!recorded(text))return null
 const [sid,author,aid]=sounds[text]
 return <span className="sourceLine">
 <a href={'https://tatoeba.org/en/sentences/show/'+sid} target="_blank" rel="noreferrer">Tatoeba · {author}</a>（<a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank" rel="noreferrer">CC BY 2.0 FR</a>）中文译自原句。
 <a href={'https://tatoeba.org/audio/download/'+aid} target="_blank" rel="noreferrer">录音</a>由 <a href={'https://tatoeba.org/en/user/profile/'+speaker(text)} target="_blank" rel="noreferrer">{speaker(text)}</a> 提供（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>）。
 </span>
}
export function Credits({lines}:{lines:string[][]}){
 return <details className="audioCredit"><summary>本课原声与例句来源</summary>{lines.map(([text],i)=><div key={text}>{i+1}. <SourceLine text={text}/></div>)}</details>
}

export const sentenceId=(text:string)=>{let n=17;for(const c of text)n=(Math.imul(n,31)+c.charCodeAt(0))>>>0;return 'mine-line-'+n.toString(36)}
export function hasClip(saved:string[],de:string,id:string){
 return saved.includes(id)||saved.includes(sentenceId(de))
}
export function toggleClip(saved:string[],de:string,id:string){
 const alias=sentenceId(de)
 return hasClip(saved,de,id)?saved.filter(v=>v!==id&&v!==alias):[id,...saved]
}
