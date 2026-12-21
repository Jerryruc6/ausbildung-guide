import {strict as assert} from 'node:assert'
import {readFileSync,statSync} from 'node:fs'
import {exams} from '../app/exams.ts'
import {lessons} from '../app/dialogues.ts'
import {visas,provinces,district,countStay,checklist} from '../app/visas.ts'
import {words} from '../app/words.ts'
import {guides} from '../app/life.ts'
import {cities,career,daily,family} from '../app/social.ts'
import {extraGuides} from '../app/more.ts'
import {createHash} from 'node:crypto'
import {jobs} from '../app/jobs.ts'
import {universities} from '../app/unis.ts'
const tracks=JSON.parse(readFileSync('app/tracks.json'))
const life=[...guides,...cities,...career,...daily,...family,...extraGuides]
assert.equal(new Set(words.map(w=>w.word.toLocaleLowerCase('de').normalize())).size,words.length)
assert.equal(new Set(Object.values(provinces).flat()).size,31)
assert.equal(district('黑龙江'),'沈阳')
assert.equal(district('安徽'),'上海')
assert.equal(district('广东'),'广州')
assert.equal(district('湖南'),'北京')
assert.equal(district('重庆'),'成都')
assert.deepEqual(countStay([],'2027-01-01','2027-03-31'),{length:90,peak:90,over:''})
assert.equal(countStay([],'2027-01-01','2027-04-01').over,'2027-04-01')
assert.equal(countStay([['2026-10-01','2026-10-31'],['2026-10-12','2026-10-31']],'2027-01-01','2027-03-01').over,'2027-03-01')
assert.equal(countStay([['2026-01-01','2026-03-31']],'2026-06-30','2026-09-27').peak,90)
assert.equal(countStay([],'2027-04-19','2027-03-03'),null)
assert.equal(countStay([['2027-04-19','']],'2027-04-20','2027-05-02'),null)
assert.equal(countStay([],'2028-02-29','2028-02-29').length,1)
for(const item of [...life,...jobs,...universities,...visas]){
 assert.match(item.id,/^[a-zA-Z0-9_-]+$/)
 assert.ok(new URL(item.url).hostname)
}
assert.equal(new Set(visas.map(x=>x.id)).size,visas.length)
for(const v of visas)assert.ok(checklist(v).length>=7)
for(const e of exams){
 assert.equal(e.questions.length,4);assert.equal(e.tasks.length,2)
 assert(e.questions.every(q=>q.length===5&&q.every(s=>s.trim())&&new Set(q.slice(1,4)).size===3))
 assert(e.tasks.every(t=>t.length===5&&t.every(x=>x.trim())))
}
for(const l of lessons)assert.ok(l.lines.length>3&&l.options.length===3&&l.lines.every(([d,z])=>d&&z))
const text=[...exams.flatMap(s=>[s.read,s.audio,s.tasks[1][1]]),...lessons.flatMap(l=>l.lines.map(x=>x[0])),...words.flatMap(w=>[w.word,w.example]),...life.map(g=>g.phrase)]
for(const s of new Set(text)){
 assert.equal(tracks[s],createHash('sha256').update(s).digest('hex').slice(0,12))
 assert(statSync('public/de/'+tracks[s]+'.mp3').size>800,'audio missing '+s)
}
console.log(JSON.stringify({tracks:Object.keys(tracks).length,lessons:lessons.length,spoken:lessons.flatMap(l=>l.lines).length,topics:new Set(words.map(w=>w.topic)).size,levels:exams.map(e=>e.level),visas:visas.length,visaSteps:visas.reduce((n,v)=>n+checklist(v).length,0),regions:Object.keys(provinces).length}))

const peaks=JSON.parse(readFileSync('app/peaks.json'))
for(const lesson of lessons){
 for(const [text] of lesson.lines){
  const [ms,...wave]=peaks[tracks[text]]
  assert(ms>200 && ms<90000)
  assert.equal(wave.length,96)
  assert(wave.some(a=>a>70) && wave.every(n=>Number.isInteger(n)&&n>=0&&n<=100))
 }
}
console.log('Real speech envelopes verified',Object.keys(peaks).length)

const originals=JSON.parse(readFileSync('app/spoken-source.json'))
const live=lessons.filter(l=>l.kind==='真人原声').flatMap(l=>l.lines.map(([s])=>s))
assert.deepEqual(Object.keys(originals).sort(),[...new Set(live)].sort())
const digests=new Set()
for(const text of live){
 const [sid,author,aid,speaker,digest]=originals[text]
 assert(Number.isInteger(sid)&&author&&Number.isInteger(aid)&&speaker,'Missing attribution')
 const bytes=readFileSync('public/de/'+tracks[text]+'.mp3')
 assert.equal(createHash('sha256').update(bytes).digest('hex'),digest,'Original recording changed: '+text)
 digests.add(digest)
}
assert.equal(digests.size,live.length)
console.log('Verified original recordings',digests.size)

const earData=JSON.parse(readFileSync('app/ear-data.json'))
const earLessons=lessons.filter(l=>l.kind==='真人原声')
assert.deepEqual(Object.keys(earData).sort(),earLessons.map(l=>l.id).sort())
for(const l of earLessons){
 assert.equal(earData[l.id].length,l.lines.length)
 l.lines.forEach(([de],i)=>{
  const options=earData[l.id][i]
  assert.equal(options.length,3)
  assert.equal(new Set(options.map(s=>s.trim().toLowerCase())).size,3)
  assert.ok(options.every(s=>s.length>0))
  assert.equal(de.split(options[0]).length,2,de)
  assert.ok(de.split(/[^a-zA-ZäöüßÄÖÜẞéÉ’-]+/).includes(options[0]),de)
 })
}
console.log('Native cloze exercises verified',Object.values(earData).flat().length)
