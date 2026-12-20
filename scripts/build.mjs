import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {createRequire} from 'node:module'
import {build} from 'esbuild'
const read=n=>fs.readFileSync(n,'utf8')
const hash=s=>createHash('sha256').update(s,'utf8').digest('hex')
let commit=process.env.WORKERS_CI_COMMIT_SHA||''
if(!/^[a-f0-9]{40}$/.test(commit)){
 try{commit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()}catch{}
}
if(!/^[a-f0-9]{40}$/.test(commit))commit='0'.repeat(40)
const bundle=(contents,server=false)=>build({stdin:{contents,loader:'tsx',resolveDir:process.cwd()},bundle:true,minify:true,write:false,format:server?'cjs':'iife',target:server?'node22':['safari15.4','chrome97','firefox101'],platform:server?'node':'browser',jsx:'automatic',charset:'utf8',define:{'process.env.NODE_ENV':'"production"'},legalComments:'none'})
const [cli,ssr]=await Promise.all([bundle("import App from './app/page';import {createRoot} from 'react-dom/client';createRoot(document.getElementById('deutschweg')).render(<App/>)"),bundle("import App from './app/page';import {renderToStaticMarkup} from 'react-dom/server';export const start=()=>renderToStaticMarkup(<App/>)",true)])
const mod={exports:{}}
new Function('module','exports','require',ssr.outputFiles[0].text)(mod,mod.exports,createRequire(import.meta.url))
const html=mod.exports.start().replace(/<link[^>]*>/g,''),css=['globals','deck','motion','experience','desk'].map(s=>read('app/'+s+'.css')).join('\n')
const js=cli.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
if(!html.includes('id="content"')||!html.includes('德途')||/<script|<iframe|<object|<base|<form/i.test(html)||/<\/style/i.test(css)||/<\/script/i.test(js))throw Error('Unexpected public payload')
if(!fs.existsSync('public/favicon.svg'))throw Error('Missing favicon')
const payload=JSON.stringify({schema:'deutschweg.frontend.v1',commit,html,css,js})
if(Buffer.byteLength(payload)>4000000)throw Error('Client edition exceeds 4 MB')
fs.mkdirSync('dist',{recursive:true})
fs.cpSync('public','dist/public',{recursive:true})
fs.writeFileSync('dist/edition-v1.json',payload)
fs.writeFileSync('dist/version.json',JSON.stringify({commit,sha256:hash(payload),api:1}))
fs.copyFileSync('index.html','dist/index.html')
fs.copyFileSync('index.html','dist/404.html')
fs.writeFileSync('dist/_headers','/edition-v1.json\n  Cache-Control: public, max-age=30, must-revalidate\n  X-Content-Type-Options: nosniff\n/version.json\n  Cache-Control: no-store\n')
console.log('Frontend ready',commit,hash(payload).slice(0,12),Buffer.byteLength(payload))
