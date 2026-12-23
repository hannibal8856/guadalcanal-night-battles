// 艦艇側影集：outputs/profiles.html 與 outputs/profiles/*.svg（同一比例尺並列）
const fs=require('fs'),{svg,P}=require('./render.cjs')
fs.mkdirSync('outputs/profiles',{recursive:true})
for(const k of Object.keys(P)){const s=svg(k).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('>',`><rect x="-4" y="-56" width="${P[k].length_m+8}" height="72" fill="${P[k].bg}"/>`)
fs.writeFileSync('outputs/profiles/'+P[k].file+'.svg',s)}
const rows=Object.keys(P).map(k=>{const p=P[k];return `<section><h2>${p.name}　<small>全長 ${p.length_m} m</small></h2>
<div class="pic" style="background:${p.bg}">${svg(k)}</div>
<p><b>照片</b>　<a href="${p.photo.url}">${p.photo.title}</a>。${p.photo.note}。</p>
<p><b>描繪方法</b>　${p.method}</p>
<p><a href="${p.file}.html">艦艇檔案</a>　·　<a href="profiles/${p.file}.svg">下載 SVG</a></p></section>`}).join('')
const html=`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>艦艇側影集｜瓜島夜戰</title>
<style>*{box-sizing:border-box}body{background:#0e1419;color:#e6eef2;font:16px/1.75 system-ui,sans-serif;max-width:1180px;margin:auto;padding:3vw}a,small{color:#9ad3e2}h1{font-size:clamp(28px,5vw,44px);margin:8px 0}h2{border-top:1px solid #33444f;padding-top:16px;margin-top:28px}.pic{border-radius:10px;padding:6px}svg{width:100%;display:block}b{color:#ffd18a}li{margin:4px 0}@media print{body{background:white;color:#111}a,small,b{color:#245}}</style>
<small>艦艇資料庫　／　外型</small><h1>艦艇側影集</h1>
<p>依照片描繪的左舷側影，以公尺為單位，各艦同一比例，可直接比較大小與上層建築配置。照片多非正橫拍攝，高度誤差估計 ±15%；描繪時的照片年代可能與 1942 年 11 月配置不同，細部機銃與天線不在輪廓內。遊戲中可作為外型辨識、目視輪廓與遮蔽判讀的依據，不能當作肋位或裝甲位置資料。</p>
${rows}
<h2>待收集</h2><p>名冊其餘 39 艘尚無側影。優先順序與艦艇研究相同：南達科他、愛宕、高雄。每艘須記錄照片來源、拍攝年代與描繪方法。</p>
<p><a href="Guadalcanal-roster.csv">參戰艦艇名冊 CSV</a></p></html>`
fs.writeFileSync('outputs/profiles.html',html)
console.log('profiles',Object.keys(P).length)
