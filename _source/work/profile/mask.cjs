// 二值遮罩 → 外框與孔洞輪廓（像素邊界追蹤）→ RDP 簡化 → SVG 路徑
const {rdp}=require('./util.cjs')
function components(m,W,H,minArea){const lab=new Int32Array(W*H),keep=new Uint8Array(W*H);let id=0
for(let i=0;i<W*H;i++)if(m[i]&&!lab[i]){id++;const st=[i],cells=[];lab[i]=id;while(st.length){const c=st.pop();cells.push(c);const x=c%W,y=(c/W)|0
for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(m[n]&&!lab[n]){lab[n]=id;st.push(n)}}}
if(cells.length>=minArea)for(const c of cells)keep[c]=1}return keep}
function contours(m,W,H){const on=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&m[y*W+x];const out=new Map();const key=(x,y)=>x+','+y
const add=(a,b)=>{const k=key(...a);if(!out.has(k))out.set(k,[]);out.get(k).push(b)}
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(on(x,y)){
if(!on(x,y-1))add([x,y],[x+1,y]);if(!on(x+1,y))add([x+1,y],[x+1,y+1]);if(!on(x,y+1))add([x+1,y+1],[x,y+1]);if(!on(x-1,y))add([x,y+1],[x,y])}
const loops=[];for(const [k,list] of out){while(list.length){const start=k.split(',').map(Number);let loop=[start],cur=list.pop();
while(true){const kk=key(...cur);if(kk===k)break;loop.push(cur);const l=out.get(kk);if(!l||!l.length)break;cur=l.pop()}if(loop.length>3)loops.push(loop)}}return loops}
function simplify(loop,eps){let far=0,fi=0;for(let i=0;i<loop.length;i++){const d=Math.hypot(loop[i][0]-loop[0][0],loop[i][1]-loop[0][1]);if(d>far){far=d;fi=i}}
const a=rdp(loop.slice(0,fi+1),eps),b=rdp(loop.slice(fi).concat([loop[0]]),eps);return a.slice(0,-1).concat(b.slice(0,-1))}
module.exports=function toPath(m,W,H,o){const k=components(m,W,H,o.minArea||6);const L=contours(k,W,H);let d='',n=0
for(const loop of L){const s=simplify(loop,o.eps||0.7);if(s.length<3)continue;n+=s.length;d+='M'+s.map(([x,y])=>o.f(x,y).map(v=>v.toFixed(1)).join(' ')).join('L')+'Z'}return {d,n,loops:L.length}}
