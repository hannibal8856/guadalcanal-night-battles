// FM 30-50 p.110 班森級（早期艦）橫向藝術線圖：艦艏朝左，艦體為直線網紋，水線處為浪花，取 y=596 為水線
const read=require('./png.cjs'),toPath=require('./mask.cjs')
module.exports=function(file){const {w,h,g}=read(file),D=(x,y)=>g[y*w+x]<128
const X0=108,X1=915,WL=596,L=348.33,s=(X1-X0)/L,M=0.3048,R=3
let m=new Uint8Array(w*h);for(let y=340;y<WL;y++)for(let x=X0-4;x<=X1+4;x++)if(D(x,y))m[y*w+x]=1
const dil=new Uint8Array(w*h);for(let y=330;y<WL;y++)for(let x=X0-8;x<X1+8;x++)if(m[y*w+x])for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const Y=y+dy;if(Y<WL)dil[Y*w+x+dx]=1}
const cl=new Uint8Array(w*h);for(let y=330;y<WL;y++)for(let x=X0-8;x<X1+8;x++){if(!dil[y*w+x])continue;let ok=1;for(let dy=-R;dy<=R&&ok;dy++)for(let dx=-R;dx<=R;dx++){const Y=y+dy;if(Y<WL&&!dil[Y*w+x+dx]){ok=0;break}}if(ok)cl[y*w+x]=1}
return toPath(cl,w,h,{eps:0.6,minArea:20,f:(x,y)=>[(x-X0)/s*M,(y-WL)/s*M]})}
