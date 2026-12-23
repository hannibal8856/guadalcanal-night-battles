const fs=require('fs'),zlib=require('zlib')
module.exports=function read(f){const b=fs.readFileSync(f);let p=8,w,h,bd,ct,idat=[]
while(p<b.length){const len=b.readUInt32BE(p),type=b.toString('ascii',p+4,p+8),d=b.slice(p+8,p+8+len)
if(type==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);bd=d[8];ct=d[9]}if(type==='IDAT')idat.push(d);p+=12+len}
const ch={0:1,2:3,4:2,6:4}[ct];if(bd!==8)throw 'bitdepth '+bd;const raw=zlib.inflateSync(Buffer.concat(idat)),st=w*ch,out=Buffer.alloc(w*h*ch)
for(let y=0;y<h;y++){const f=raw[y*(st+1)],r=raw.slice(y*(st+1)+1,(y+1)*(st+1)),o=y*st
for(let x=0;x<st;x++){const a=x>=ch?out[o+x-ch]:0,u=y?out[o-st+x]:0,c=(y&&x>=ch)?out[o-st+x-ch]:0;let v=r[x]
if(f===1)v+=a;else if(f===2)v+=u;else if(f===3)v+=(a+u)>>1;else if(f===4){const pp=a+u-c,pa=Math.abs(pp-a),pb=Math.abs(pp-u),pc=Math.abs(pp-c);v+=(pa<=pb&&pa<=pc)?a:pb<=pc?u:c}
out[o+x]=v&255}}
const g=new Float32Array(w*h);for(let i=0;i<w*h;i++){const k=i*ch;g[i]=ch>=3?(out[k]*.299+out[k+1]*.587+out[k+2]*.114):out[k]}
return {w,h,g}}
