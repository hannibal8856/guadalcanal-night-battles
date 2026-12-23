// 需要原始照片 wash.png（使用者提供的截圖，未放入儲存庫）；產出 wash-path.txt 後貼入 profiles.json
const read=require('./png.cjs'),toPath=require('./mask.cjs'),fs=require('fs')
const {w,h,g}=read('wash.png')
const X0=51,X1=1077,len=222.1,s=(X1-X0)/len,wl=x=>761+(x-X0)/(X1-X0)*7
const m=new Uint8Array(w*h)
for(let x=X0;x<=X1;x++){const W=Math.round(wl(x));for(let y=345;y<=W;y++){if(x>=310&&x<=318&&y<690)continue;const T=(x>=585&&x<=640&&y>=570&&y<=650)?212:150;if(g[y*w+x]<T)m[y*w+x]=1}}
const r=toPath(m,w,h,{eps:0.6,minArea:5,f:(x,y)=>[(x-X0)/s,(y-wl(x))/s]})
console.log('Washington loops',r.loops,'pts',r.n,'bytes',r.d.length)
fs.writeFileSync('wash-path.txt',r.d)
