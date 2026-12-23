// 艦艇側影集：outputs/profiles.html 與 outputs/profiles/*.svg（同一比例尺並列）
const fs=require('fs'),{svg,P,box}=require('./render.cjs')
fs.mkdirSync('outputs/profiles',{recursive:true})
for(const k of Object.keys(P)){const {top,h}=box(P[k]);const s=svg(k).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('>',`><rect x="-4" y="${top}" width="${P[k].length_m+8}" height="${h}" fill="${P[k].bg}"/>`)
fs.writeFileSync('outputs/profiles/'+P[k].file+'.svg',s)}
const photo=Object.keys(P).filter(k=>P[k].kind!=='manual'),man=Object.keys(P).filter(k=>P[k].kind==='manual'),fm=man.filter(k=>P[k].layer!=='oni'),oni=man.filter(k=>P[k].layer==='oni')
// 等比例：每張圖寬度依全長占最長艦的比例
const Lmax=Math.max(...Object.values(P).map(p=>p.length_m))
const sec=k=>{const p=P[k],w=((p.length_m+8)/(Lmax+8)*100).toFixed(1);return `<section><h2>${p.name}　<small>全長 ${p.length_m} m${p.ships?'　名冊：'+p.ships:''}</small></h2>
<div class="pic" style="background:${p.bg}"><div style="width:${w}%">${svg(k)}</div></div>
<p><b>${p.kind==='manual'?'來源':'照片'}</b>　<a href="${p.photo.url}">${p.photo.title}</a>。${p.photo.note}。</p>
<p><b>描繪方法</b>　${p.method}</p>
<p>${p.kind==='manual'?'':`<a href="${p.file}.html">艦艇檔案</a>　·　`}<a href="profiles/${p.file}.svg">下載 SVG</a></p></section>`}
// 名冊對照
const PAGE={'BB-56':'BB56-1942','BB-57':'BB57-1942','Kirishima':'Kirishima-1942','Atago':'Atago-1942',...Object.fromEntries(fs.readdirSync(__dirname+'/../ships').filter(f=>f.endsWith('.json')).map(f=>{const d=JSON.parse(fs.readFileSync(__dirname+'/../ships/'+f,'utf8'));return [d.rid,d.file]}))}
const csv=fs.readFileSync('outputs/Guadalcanal-roster.csv','utf8').replace(/^﻿/,'').trim().split('\n').slice(1).map(l=>l.split(','))
const own={'BB-56':'BB56','Kirishima':'Kirishima'}
const find=n=>man.filter(k=>P[k].ships.split('、').includes(n))
let have=0;const tr=csv.map(([n,id,nav,cls])=>{const ph=own[id],fm=find(n);if(ph||fm.length)have++
const pg=PAGE[id];return `<tr><td>${pg?'<a href="'+pg+'.html">'+n+'</a>':n}</td><td>${id}</td><td>${nav}</td><td>${cls}</td><td>${ph?'✓ '+P[ph].name:'—'}</td><td>${fm.map(k=>P[k].name).join('、')||'—'}</td></tr>`}).join('')
const html=`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>艦艇側影集｜瓜島夜戰</title>
<style>*{box-sizing:border-box}body{background:#0e1419;color:#e6eef2;font:16px/1.75 system-ui,sans-serif;max-width:1180px;margin:auto;padding:3vw}a,small{color:#9ad3e2}h1{font-size:clamp(28px,5vw,44px);margin:8px 0}h2{border-top:1px solid #33444f;padding-top:16px;margin-top:28px}.pic{border-radius:10px;padding:6px}svg{width:100%;display:block}b{color:#ffd18a}li{margin:4px 0}.t{overflow-x:auto}table{border-collapse:collapse;font-size:14px;width:100%}td,th{border-bottom:1px solid #33444f;padding:4px 8px;text-align:left;white-space:nowrap}@media print{body{background:white;color:#111}a,small,b{color:#245}}</style>
<small>艦艇資料庫　／　外型</small><h1>艦艇側影集</h1>
<p>左舷側影，以公尺為單位，水平與垂直同比例；每張圖的寬度依全長縮放，各艦可直接比較大小與上層建築配置。分兩層：</p>
<ul><li><b>照片描繪</b>：依該艦照片描出的實際外型。照片多非正橫拍攝，高度誤差估計 ±15%。</li>
<li><b>1943 年美國海軍識別卡</b>：海軍情報局 ONI 54-R（美艦）與 ONI 41-42（日艦）的單艦卡，附高度與長度刻度，比 1941 年手冊精細。補上手冊沒有的南達科他、亞特蘭大、佛萊契爾、馬漢與秋月型。秋月型被美方稱為照月級，全長估為 405 呎（實際約 440 呎）。</li>
<li><b>1941 年美軍識別手冊</b>：美國陸軍部 FM 30-58（日艦）與 FM 30-50（美艦）的側影圖，屬美國政府出版品。描繪的是美方開戰前<em>認為</em>的外型，同型艦合用一張，部分過時或有誤（例如把陽炎型併入朝潮型、把班漢級併入格里德利級）。可作遊戲中「瞭望員腦中的識別圖」，與照片層對照即是戰爭迷霧。</li></ul>
<p>細部機銃與天線不在輪廓內。遊戲中可作為外型辨識、目視輪廓與遮蔽判讀的依據，不能當作肋位或裝甲位置資料。</p>
<h2>名冊對照　<small>${have} / ${csv.length} 艘已有側影</small></h2>
<div class="t"><table><tr><th>艦名</th><th>識別</th><th>海軍</th><th>艦級</th><th>照片描繪</th><th>美軍識別圖</th></tr>${tr}</table></div>
<h1 style="font-size:28px;margin-top:40px">照片描繪</h1>${photo.map(sec).join('')}
<h1 style="font-size:28px;margin-top:40px">1943 年美國海軍識別卡</h1>${oni.map(sec).join('')}
<h1 style="font-size:28px;margin-top:40px">1941 年美軍識別手冊</h1>${fm.map(sec).join('')}
<h2>待收集</h2><p>名冊每艘都已有美軍識別圖。照片描繪的優先順序與艦艇研究相同：南達科他、愛宕、高雄，每艘須記錄照片來源、拍攝年代與描繪方法。1943 年識別卡也有 1941 年手冊各艦級的新版，可再比對美方認知的變化。</p>
<p>艦名有連結者已有艦艇檔案。<a href="Guadalcanal-roster.csv">參戰艦艇名冊 CSV</a></p></html>`
fs.writeFileSync('outputs/profiles.html',html)
console.log('profiles',Object.keys(P).length,'roster',have+'/'+csv.length)
