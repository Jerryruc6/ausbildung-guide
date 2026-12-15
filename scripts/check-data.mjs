import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {jobs,dualLinks} from '../app/jobs.ts'
import {universities,uniLinks} from '../app/unis.ts'
import {words} from '../app/words.ts'
import {sources,parseSource} from '../app/sources.ts'
import {estimate,convert,schedule,stamp} from '../app/logic.ts'
const feeds=JSON.parse(readFileSync('app/initial.json'))
const allJobs=[...jobs,...feeds.flatMap(f=>f.jobs)]
import {guides as basic} from '../app/life.ts'
import {cities,career,daily,family} from '../app/social.ts'
import {extraGuides} from '../app/more.ts'
const guides=[...basic,...cities,...family,...career,...daily,...extraGuides]
let items=[...guides,...allJobs,...universities,...words]
const ids=new Set()
for(const x of items){assert(x.id&&!ids.has(x.id),'duplicate '+x.id);ids.add(x.id)}
for(const x of [...guides,...allJobs,...universities,...dualLinks,...uniLinks,...feeds.flatMap(f=>f.stories)]){
 assert(/^https?:/.test(x.url));new URL(x.url)
}
for(const g of guides){assert(g.steps.length>=3&&g.phrase&&g.zh&&g.source&&g.summary&&g.category);assert(g.steps.every(x=>x.trim()))}
for(const w of words){assert(w.zh&&w.word&&w.translation&&w.example)}
assert.equal(new Set(feeds.map(f=>f.source)).size,Object.keys(sources).length)
for(const f of feeds){assert(f.jobs.length+f.stories.length>0);assert(f.updated>0);assert.equal(parseSource(f.source,'<h1>No data</h1>').jobs.length,0)}
assert.equal(convert(100,100,60),1)
assert.equal(convert(60,100,60),4)
assert.equal(convert(80,100,60),2.5)
assert.equal(convert(3.3,4,1).toFixed(1),'1.7')
assert.equal(convert(140,100,60),null)
assert.equal(convert(-1,5,0),null)
assert.equal(convert(4,4,4),null)
assert.equal(estimate(3,4,10).weeks,15)
assert.equal(estimate(1,3,0),null)
assert.equal(estimate(3,1,10),null)
const now=Date.now()
let review=schedule(undefined,0,now)
assert.equal(review.due-now,60000)
assert.equal(review.done,false)
assert.equal(review.first,stamp(new Date(now)))
review=schedule(review,2,now)
assert.equal(review.days,2)
assert.equal(schedule(review,2,now).days,5)
assert(schedule(review,3,now).due>schedule(review,2,now).due)
console.log(JSON.stringify({jobs:allJobs.length,training:allJobs.filter(j=>j.kind==='职业培训').length,employers:new Set(allJobs.map(x=>x.company)).size,programs:universities.length,schools:new Set(universities.map(u=>u.school)).size,words:words.length,guides:guides.length,categories:new Set(guides.map(g=>g.category)).size,steps:guides.reduce((n,g)=>n+g.steps.length,0),stories:feeds.flatMap(f=>f.stories).length},null,2))

