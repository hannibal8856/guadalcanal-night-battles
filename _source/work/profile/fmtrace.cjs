// 識別手冊直立側影頁的自動描繪（FM 30-58／FM 30-50，pdftoppm -r 200 -gray 輸出）
// 慣例：頁面直立，艦艏在下（bowTop 時在上），桅杆朝左；長度軸在艦體右側，水線即艦體右緣
const read=require('./png.cjs'),toPath=require('./mask.cjs')
module.exports=function trace(file,Lft,opt={}){const {w,h,g}=read(file),D=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&g[y*w+x]<128
// 長度軸：細直線，取最長連續段（容許 1px 斷點）
let ax=opt.wlx?{x:opt.wlx+8,y0:0,y1:h}:null;if(!ax)for(let x=300;x<w-200;x++){let run=0,gap=0,s=0,best=null;for(let y=0;y<h;y++){const d=D(x,y)||D(x-1,y)||D(x+1,y);if(d){if(!run)s=y;run=y-s+1;gap=0;if(!best||run>best[1]-best[0])best=[s,y]}else if(run&&++gap>2)run=0}
if(!best||best[1]-best[0]<300)continue;let thin=0,n=0;for(let y=best[0];y<best[1];y+=5){n++;if(!D(x-5,y)&&!D(x+5,y))thin++}if(thin/n<0.6)continue;if(!ax||best[1]-best[0]>ax.y1-ax.y0+8)ax={x,y0:best[0],y1:best[1]}}
if(opt.axis)Object.assign(ax,opt.axis)

// 水線：各列在軸線左側 6px 起往左第一個暗像素（艦體右緣），取上下兩段中位數擬合
const edge=[];for(let y=ax.y0+5;y<ax.y1-5;y+=2){for(let x=ax.x-6;x>ax.x-120;x--)if(D(x,y)&&D(x-1,y)&&D(x-2,y)){edge.push([y,x]);break}}
const med=a=>{a=[...a].sort((p,q)=>p-q);return a[a.length>>1]},half=edge.length>>1
const ya=med(edge.slice(0,half).map(e=>e[0])),xa=med(edge.slice(0,half).map(e=>e[1])),yb=med(edge.slice(half).map(e=>e[0])),xb=med(edge.slice(half).map(e=>e[1]))
const wl=y=>xa+(y-ya)*(xb-xa)/(yb-ya)+0.5
// 全長以艦體像素範圍為準（水線左側 25px 帶內連續暗列）
{let st=-1,b=[0,0];for(let y=0;y<h;y++){let c=0;const W=wl(y);for(let x=Math.round(W)-25;x<W;x++)if(D(x,y))c++;if(c>=3){if(st<0)st=y;if(y-st>b[1]-b[0])b=[st,y]}else if(st>=0&&y+2<h){let c2=0;for(let k=1;k<=2;k++)for(let x=Math.round(W)-25;x<W;x++)if(D(x,y+k))c2++;if(c2<3)st=-1}}
if(!opt.axis){ax.y0=b[0];ax.y1=b[1]+1}}
const s=(ax.y1-ax.y0)/Lft
const m=new Uint8Array(w*h),M=0.3048
for(let y=ax.y0-2;y<=ax.y1+2;y++){const W=wl(y);for(let x=40;x<W;x++)if(D(x,y))m[y*w+x]=1}
// 斜線網紋（如西姆斯級）以形態學閉運算填實：膨脹後侵蝕
if(opt.close){const R=opt.close,tmp=new Uint8Array(w*h),dil=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!m[y*w+x])continue;for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<w&&Y<h&&X<wl(Y))dil[Y*w+X]=1}}
for(let y=R;y<h-R;y++)for(let x=R;x<w-R;x++){if(!dil[y*w+x])continue;let ok=1;for(let dy=-R;dy<=R&&ok;dy++)for(let dx=-R;dx<=R;dx++){const X=x+dx;if(!dil[(y+dy)*w+X]&&X<wl(y+dy)){ok=0;break}}if(ok)tmp[y*w+x]=1}m.set(tmp)}
for(const [x0,y0,x1,y1] of opt.erase||[])for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m[y*w+x]=0
const r=toPath(m,w,h,{eps:opt.eps||0.6,minArea:opt.minArea||8,f:(x,y)=>[(opt.bowTop?y-ax.y0:ax.y1-y)/s*M,-(wl(y)-x)/s*M]})
return {ax,s,wl:[xa,xb],r,m,w,h}}
