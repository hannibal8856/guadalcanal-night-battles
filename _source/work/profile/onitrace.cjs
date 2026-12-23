// ONI 54-R／ONI 41-42 識別卡側影描繪：拼接分塊 → 去除高度線（實線逐列、點線依位置）→ 閉運算填網點 → 填內部孔洞 → 輪廓
// 需要 jpeg-js（npm i jpeg-js，於暫存副本安裝即可）
const jpeg=require('jpeg-js'),fs=require('fs'),toPath=require('./mask.cjs')
function stitch(tiles,X0,Y0,W,H){const g=new Uint8Array(W*H).fill(255)
for(const t of tiles){const im=jpeg.decode(fs.readFileSync(t.f),{useTArray:true});for(let y=0;y<Math.min(t.h||580,im.height);y++)for(let x=0;x<Math.min(t.w||780,im.width);x++){const X=t.x+x-X0,Y=t.y+y-Y0;if(X<0||Y<0||X>=W||Y>=H)continue;const i=(y*im.width+x)*4;g[Y*W+X]=(im.data[i]*0.3+im.data[i+1]*0.59+im.data[i+2]*0.11)|0}}return g}
function build(o){const {X0,Y0,W,H}=o,g=stitch(o.tiles,X0,Y0,W,H),T=o.T||120
let m=new Uint8Array(W*H);for(let i=0;i<W*H;i++)m[i]=g[i]<T?1:0
// 高度線：整列暗像素比例高的列（在船體範圍外延伸很長）
const lineRows=[];for(let y=0;y<H;y++){let run=0,best=0;for(let x=0;x<W;x++){if(m[y*W+x]){run++;if(run>best)best=run}else run=0}if(best>o.lineMin&&y+Y0<o.wl(X0+W/2)-15)lineRows.push(y)}
const band=new Set();for(const y of lineRows)for(let k=-2;k<=2;k++)band.add(y+k)
// 點線（如 ONI 41-42）：依已知高度線位置與傾斜逐欄清除
if(o.lines){const m3=m.slice();for(let x=0;x<W;x++){const X=x+X0;for(const L of o.lines){const yc=Math.round(L+o.slope*(X-o.xref))-Y0;for(let y=yc-(o.lw||4);y<=yc+(o.lw||4);y++){if(y<0||y>=H||!m[y*W+x])continue;const dense=k=>{let c=0;for(let dy=-2;dy<=2;dy++)for(let dx=-4;dx<=4;dx++){const XX=x+dx,YY=k+dy;if(XX>=0&&XX<W&&YY>=0&&YY<H&&g[YY*W+XX]<T)c++}return c>=12};if(!(dense(yc-(o.lw||4)-6)&&dense(yc+(o.lw||4)+6)))m3[y*W+x]=0}}}m=m3}
const isBand=y=>band.has(y);const m2=m.slice()
for(const y of band){if(y<0||y>=H)continue;let up=y,dn=y;while(isBand(up))up--;while(isBand(dn))dn++;up-=2;dn+=2;for(let x=0;x<W;x++){if(!m[y*W+x])continue;const inside=k=>{let c=0;for(let dy=-2;dy<=2;dy++)for(let dx=-4;dx<=4;dx++){const X=x+dx,Y=k+dy;if(X>=0&&X<W&&Y>=0&&Y<H&&g[Y*W+X]<T)c++}return c>=4};if(!(up>=0&&dn<H&&inside(up)&&inside(dn)))m2[y*W+x]=0}}
m=m2
// 掃描微傾時長線會跨列：分成 200 px 寬的直條，各自找暗像素佔 85% 以上的列，再做同樣的內外判斷
if(o.strip){const SW=o.strip,m4=m.slice();for(let x0=0;x0<W;x0+=SW){const x1=Math.min(W,x0+SW),rows=new Set();for(let y=0;y<H;y++){if(y+Y0>=o.wl(X0+x0)-15)continue;let c=0;for(let x=x0;x<x1;x++)if(m[y*W+x])c++;if(c>(x1-x0)*0.85)for(let k=-2;k<=2;k++)rows.add(y+k)}
for(const y of rows){if(y<0||y>=H)continue;let up=y,dn=y;while(rows.has(up))up--;while(rows.has(dn))dn++;up-=2;dn+=2;for(let x=x0;x<x1;x++){if(!m[y*W+x])continue;const inside=k=>{let c=0;for(let dy=-2;dy<=2;dy++)for(let dx=-4;dx<=4;dx++){const X=x+dx,Y=k+dy;if(X>=0&&X<W&&Y>=0&&Y<H&&g[Y*W+X]<T)c++}return c>=4};if(!(up>=0&&dn<H&&inside(up)&&inside(dn)))m4[y*W+x]=0}}}m=m4}
// 閉運算填網點
const R=o.R||2,dil=new Uint8Array(W*H),cl=new Uint8Array(W*H)
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(m[y*W+x])for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<H)dil[Y*W+X]=1}
for(let y=R;y<H-R;y++)for(let x=R;x<W-R;x++){let ok=1;for(let dy=-R;dy<=R&&ok;dy++)for(let dx=-R;dx<=R;dx++)if(!dil[(y+dy)*W+x+dx]){ok=0;break}if(ok)cl[y*W+x]=1}
// 水線以下、船艏艉以外清除
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+X0,Y=y+Y0;if(Y>=o.wl(X)||X<o.stern-2||X>o.bow+2)cl[y*W+x]=0}
for(const [a,b,c,d] of o.erase||[])for(let Y=b;Y<=d;Y++)for(let X=a;X<=c;X++){const x=X-X0,y=Y-Y0;if(x>=0&&y>=0&&x<W&&y<H)cl[y*W+x]=0}
// 內部孔洞填實：從邊界灌水，碰不到的背景即為孔洞
if(o.fillHoles){const out=new Uint8Array(W*H),st=[];for(let x=0;x<W;x++){st.push(x,(H-1)*W+x)}for(let y=0;y<H;y++){st.push(y*W,y*W+W-1)}
while(st.length){const c=st.pop();if(out[c]||cl[c])continue;out[c]=1;const x=c%W,y=(c/W)|0;if(x>0)st.push(c-1);if(x<W-1)st.push(c+1);if(y>0)st.push(c-W);if(y<H-1)st.push(c+W)}
for(let i=0;i<W*H;i++)if(!out[i]&&!cl[i])cl[i]=1}
// 只留與主體相連或面積夠大的連通塊
const lab=new Int32Array(W*H),sizes=[0];let id=0
for(let i=0;i<W*H;i++)if(cl[i]&&!lab[i]){id++;let n=0;const st=[i];lab[i]=id;while(st.length){const c=st.pop();n++;const x=c%W,y=(c/W)|0;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const k=ny*W+nx;if(cl[k]&&!lab[k]){lab[k]=id;st.push(k)}}}sizes.push(n)}
const big=Math.max(...sizes);for(let i=0;i<W*H;i++)if(cl[i]&&sizes[lab[i]]<Math.max(o.keep||400,big*0.002))cl[i]=0
const s=(o.bow-o.stern)/o.Lft,sV=o.sV||s,M=0.3048
const r=toPath(cl,W,H,{eps:0.7,minArea:30,f:(x,y)=>[(o.bow-(x+X0))/s*M,-(o.wl(x+X0)-(y+Y0))/sV*M]})
return {r,lineRows:lineRows.length,cl,g,W,H}}
module.exports={build,stitch}
