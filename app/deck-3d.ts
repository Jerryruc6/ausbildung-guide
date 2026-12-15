// A small, demand-driven WebGL renderer. The two faces are drawn on canvas so
// the system's German and Chinese fonts stay crisp at each pixel density.
import type {Word} from './words'

const vertex=`
attribute vec3 pt;
attribute vec3 normal;
attribute vec2 tex;
uniform vec3 rotation;
uniform vec3 shift;
uniform float aspect;
varying vec3 N;
varying vec2 uv;
varying vec3 P;
varying float face;
vec3 rotate(vec3 p,vec3 angle){
 vec3 c=cos(angle), s=sin(angle);
 p=vec3(c.y*p.x+s.y*p.z,p.y,-s.y*p.x+c.y*p.z);
 p=vec3(p.x,c.x*p.y-s.x*p.z,s.x*p.y+c.x*p.z);
 return vec3(c.z*p.x-s.z*p.y,s.z*p.x+c.z*p.y,p.z);
}
void main(){
 N=rotate(normal,rotation);P=rotate(pt,rotation)+shift;uv=tex;face=normal.z;
 float w=10.0-P.z;
 gl_Position=vec4(P.x*6.28/aspect,P.y*6.28,-P.z*.19*w,w);
}`
const fragment=`
precision mediump float;
uniform sampler2D front;
uniform sampler2D back;
uniform vec3 paper;
uniform float label;
varying vec3 N;
varying vec2 uv;
varying vec3 P;
varying float face;
void main(){
 vec3 n=normalize(N);
 vec3 light=normalize(vec3(-.24,.8,.86));
 vec3 view=normalize(vec3(-P.x,-P.y,10.-P.z));
 vec3 tint=paper;
 if(label>.5&&abs(face)>.9){
   if(face>0.)tint=texture2D(front,uv).rgb;
   else tint=texture2D(back,vec2(1.-uv.x,uv.y)).rgb;
 }
 float shine=pow(max(dot(normalize(view+light),n),0.),28.);
 float edge=pow(1.-abs(dot(view,n)),3.);
 float d=max(dot(n,light),0.);
 gl_FragColor=vec4(tint*(.775+d*.255+.025*P.y)+.13*edge+.13*shine,1.);
}`

function texture(w:Word,back:boolean){
 const canvas=document.createElement('canvas')
 canvas.width=1200;canvas.height=750
 const c=canvas.getContext('2d')!
 const fill=c.createLinearGradient(120,0,1100,850)
 fill.addColorStop(0,back?'#338ffb':'#ffffff');fill.addColorStop(1,back?'#0054c9':'#f5f8ff')
 c.fillStyle=fill;c.fillRect(0,0,1200,750)
 const main=back?'#fff':'#12243f',muted=back?'#dceeff':'#41638d'
 const font='-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif'
 c.fillStyle=muted;c.font='600 39px '+font;c.textAlign='left';c.fillText(w.level,70,94)
 c.textAlign='right';c.fillText('Deutschweg',1128,94)
 c.strokeStyle=back?'#ffffff5c':'#adc3df93';c.lineWidth=2;c.beginPath();c.moveTo(70,135);c.lineTo(1130,135);c.stroke()
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=main
 const headline=back?w.zh:w.word,sub=back?w.translation:w.example
 let size=back?96:108;c.font='650 '+size+'px '+font
 while(c.measureText(headline).width>1075&&size>44){size-=2;c.font='650 '+size+'px '+font}
 c.fillText(headline,600,321,1090)
 size=46;c.font='400 46px '+font;c.fillStyle=muted
 const units=back?Array.from(sub):sub.split(' ')
 const lines:string[]=[];let line=''
 for(const unit of units){
 const test=line+(back||!line?'':' ')+unit
 if(c.measureText(test).width>990&&line){lines.push(line);line=unit}else line=test
 }
 if(line)lines.push(line)
 lines.slice(0,3).forEach((t,n)=>c.fillText(t,600,469+62*n,1050))
 c.lineWidth=4;c.lineCap='round';c.strokeStyle=back?'#d3e7ff':'#0876e3'
 for(let k=0;k<17;k++){const h=[6,13,21,12,23,38,29,15,30,24,13,19,28,19,8,14,6][k];c.beginPath();c.moveTo(520+k*10,660-h);c.lineTo(520+k*10,660+h);c.stroke()}
 return canvas
}
function mesh(){
 const x=1.78,y=1.1125,r=.166,z=.024
 const shape:number[][]=[],vertices:number[]=[]
 for(let i=0;i<4;i++){
 const cx=(x-r)*((i===0||i===3)?1:-1),cy=(y-r)*(i<2?1:-1)
 for(let j=0;j<=10;j++){
 const a=(i+j/10)*Math.PI/2
 shape.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])
 }}
 const push=(p:number[],depth:number,n:number[])=>vertices.push(p[0],p[1],depth,...n,.5+p[0]/(2*x),.5-p[1]/(2*y))
 shape.forEach((p,i)=>{
 const q=shape[(i+1)%shape.length],n=[q[1]-p[1],p[0]-q[0],0],size=Math.hypot(...n)
 n[0]/=size;n[1]/=size
 for(let sign of [-1,1]){const face=[0,0,sign]
 push([0,0],z*sign,face);push(p,z*sign,face);push(q,z*sign,face)}
 push(p,z,n);push(p,-z,n);push(q,z,n);push(q,z,n);push(p,-z,n);push(q,-z,n)
 })
 return new Float32Array(vertices)
}
export function createDeck(canvas:HTMLCanvasElement,word:Word){
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true,powerPreference:'low-power',premultipliedAlpha:true})
 if(!gl)return null
 const program=gl.createProgram()!
 for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]] as const){
 const shader=gl.createShader(type)!;gl.shaderSource(shader,source);gl.compileShader(shader)
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null
 gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null
 gl.useProgram(program)
 const data=mesh(),buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
 for(const [name,n,offset] of [['pt',3,0],['normal',3,3],['tex',2,6]] as const){
 const i=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,32,offset*4)
 }
 const uniform=(s:string)=>gl.getUniformLocation(program,s)
 const rot=uniform('rotation'),shift=uniform('shift'),paper=uniform('paper'),main=uniform('label'),aspect=uniform('aspect')
 const textures=[gl.createTexture(),gl.createTexture()]
 const change=(w:Word)=>{
 for(let i=0;i<2;i++){
 gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i])
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,texture(w,i===1));gl.uniform1i(uniform(i?'back':'front'),i)
 }}
 change(word)
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)
 const draw=(turn:number,x:number,y:number)=>{
 const ratio=Math.min(window.devicePixelRatio||1,2.5),w=Math.floor(canvas.clientWidth*ratio),h=Math.floor(canvas.clientHeight*ratio)
 if(w<=0||h<=0)return
 if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(aspect,w/h)
 const tilt=-.18+y*.15,pan=-.19+x*.25,spin=.115+x*.05
 for(let k=8;k>=0;k--){
 const top=k===0
 if(top)gl.clear(gl.DEPTH_BUFFER_BIT)
 gl.uniform3f(rot,tilt,pan+(top?turn:0),spin-.022*k)
 gl.uniform3f(shift,-k*.013,.112-k*.038,top?.23+.24*Math.sin(turn):-.20-.065*k)
 gl.uniform1f(main,top?1:0)
 const light=1-.025*k
 if(k===8||k===7)gl.uniform3f(paper,.12,.43,.86)
 else if(k===4)gl.uniform3f(paper,.53,.75,1)
 else gl.uniform3f(paper,light-.035,light,1)
 gl.drawArrays(gl.TRIANGLES,0,data.length/8)
 }
 }
 return {draw,change,dispose(){textures.forEach(t=>gl.deleteTexture(t));gl.deleteBuffer(buf);gl.deleteProgram(program)}}
}
