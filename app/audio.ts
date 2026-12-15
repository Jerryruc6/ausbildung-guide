'use client'
import tracks from './tracks.json'
let player:HTMLAudioElement|undefined
let serial=0
export function stopVoice(){
 serial++
 if(player){player.onended=player.onerror=player.onloadedmetadata=null;player.pause()}
 if(typeof speechSynthesis!=='undefined'&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel()
}
export function playGerman(text:string,rate=1,ended=()=>{},error:(msg:string)=>void=()=>{}){
 stopVoice()
 const run=serial,valid=()=>run===serial
 let fallback=false
 function tts(){
 if(!valid()||fallback)return
 fallback=true
 if(!('speechSynthesis' in window)&&valid())return error('设备没有可用的语音服务，请切换浏览器或稍后再试。')
 try{
 const u=new SpeechSynthesisUtterance(text)
 u.lang='de-DE';u.rate=.92*rate
 const available=speechSynthesis.getVoices()
 const voice=available.find(v=>v.lang.startsWith('de')&&v.localService)||available.find(v=>v.lang.startsWith('de'))
 if(voice)u.voice=voice
 u.onend=()=>{if(valid())ended()}
 u.onerror=()=>{if(valid())error('朗读不可用，请核对设备的德语语音包。')}
 speechSynthesis.speak(u)
 }catch{if(valid())error('当前浏览器无法朗读。')}
 }
 const src=(tracks as Record<string,string>)[text]
 if(!src)return tts()
 if(!player)player=new Audio()
 const audio=player
 audio.onended=()=>{if(valid())ended()}
 audio.onerror=tts
 audio.onloadedmetadata=()=>{audio.playbackRate=rate}
 const path='/de/'+src+'.mp3'
 if(!audio.src.endsWith(path)||audio.error)audio.src=path
 else audio.currentTime=0
 audio.defaultPlaybackRate=rate;audio.playbackRate=rate
 audio.play()?.catch(e=>{if(!valid())return;if(e.name==='NotAllowedError')error('请点播放，允许浏览器播放声音。');else tts()})
}
