'use client'
import clips from './spoken-source.json'
import tracks from './tracks.json'
import peaks from './peaks.json'
const track=(s:string)=>Object.prototype.hasOwnProperty.call(tracks,s)?(tracks as Record<string,string>)[s]:''
export function waveData(text:string){
 const [ms=0,...points]=(peaks as Record<string,number[]>)[track(text)]||[]
 return {duration:ms/1000,points}
}
export function preference(){
 try{return localStorage.getItem('de-voice')||''}catch{return ''}
}
export function availableVoices(){
 if(typeof speechSynthesis==='undefined')return []
 return speechSynthesis.getVoices().filter(v=>/^de(?:[-_]|$)/i.test(v.lang))
}
let player:HTMLAudioElement|undefined
let serial=0
let interrupted:(()=>void)|undefined
let currentSpeech:SpeechSynthesisUtterance|undefined
export function stopVoice(){
 serial++
 const notify=interrupted
 interrupted=undefined
 if(player){player.onended=player.onerror=player.onloadedmetadata=null;player.pause()}
 if(currentSpeech&&typeof speechSynthesis!=='undefined'){speechSynthesis.cancel();currentSpeech=undefined}
 notify?.()
}
export type VoiceControls={
 pause:()=>void,resume:()=>void,rate:(speed:number)=>void,seek:(sec:number)=>void,
 clock:()=>{sec:number,length:number}|undefined,stop:()=>void
}
export function playGerman(text:string,rate=1,ended=()=>{},error:(msg:string)=>void=()=>{},offset=0,onInterrupt?:()=>void):VoiceControls{
 stopVoice()
 const run=serial,valid=()=>run===serial
 const selected=preference()
 const preferred=selected&&!waveData(text).duration?availableVoices().find(v=>v.voiceURI===selected):undefined
 interrupted=onInterrupt
 let fallback=false,position=offset,paused=false
 const done=()=>{if(!valid())return;interrupted=undefined;currentSpeech=undefined;ended()}
 const fail=(msg:string)=>{if(!valid())return;interrupted=undefined;currentSpeech=undefined;error(msg)}
 function tts(){
  if(!valid()||fallback)return
  fallback=true
  if(Object.prototype.hasOwnProperty.call(clips,text))return fail('这条真人原声暂时未能加载，请稍后点播放重试。')
  if(!('speechSynthesis' in window))return fail('设备没有可用的语音服务，请切换浏览器或稍后再试。')
  try{
   const u=new SpeechSynthesisUtterance(text)
   currentSpeech=u
   u.lang='de-DE';u.rate=.92*rate
   const available=availableVoices()
   const voice=preferred||available.find(v=>v.localService&&v.lang==='de-DE')||available.find(v=>v.localService)||available[0]
   if(voice){u.voice=voice;u.lang=voice.lang}
   else if(speechSynthesis.getVoices().length)return fail('设备上没有德语声音，请安装德语语音包。')
   u.onend=done
   u.onerror=()=>fail('朗读不可用，请核对设备的德语语音包。')
   speechSynthesis.speak(u)
   if(paused)speechSynthesis.pause()
  }catch{fail('当前浏览器无法朗读。')}
 }
 function playback(){
  if(!player||!valid()||paused||fallback)return
  player.play()?.catch(e=>{
   if(!valid()||paused||e.name==='AbortError')return
   if(e.name==='NotAllowedError')fail('请点播放，允许浏览器播放声音。')
   else tts()
  })
 }
 function seek(sec:number){
  if(!valid()||fallback)return
  position=Math.max(0,sec)
  if(player&&player.readyState>=1&&Number.isFinite(player.duration)){
   player.currentTime=Math.max(0,Math.min(position,player.duration-.002))
  }
 }
 const controls:VoiceControls={
  pause(){if(!valid())return;paused=true;if(fallback)window.speechSynthesis?.pause();else player?.pause()},
  resume(){if(!valid())return;paused=false;if(fallback)window.speechSynthesis?.resume();else playback()},
  rate(speed){if(!valid())return;rate=speed;if(player&&!fallback)player.playbackRate=speed},
  seek,
  clock(){if(valid()&&!fallback&&player&&player.readyState>=1&&Number.isFinite(player.duration))return {sec:player.currentTime,length:player.duration}},
  stop(){if(valid()){interrupted=undefined;stopVoice()}}
 }
 const src=track(text)
 if(!src||preferred){tts();return controls}
 if(!player)player=new Audio()
 const audio=player
 audio.preservesPitch=true
 audio.onended=done
 audio.onerror=tts
 audio.onloadedmetadata=()=>{if(valid()){audio.playbackRate=rate;if(position)seek(position)}}
 const path='/de/'+src+'.mp3'
 if(!audio.src.endsWith(path)||audio.error)audio.src=path
 else seek(position)
 audio.defaultPlaybackRate=rate;audio.playbackRate=rate
 playback()
 return controls
}
