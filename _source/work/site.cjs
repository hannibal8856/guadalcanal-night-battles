const fs=require('fs')
const dir='work/site/guadalcanal/'
fs.mkdirSync(dir,{recursive:true})
const pages=['鐵底灣逐艦推演','第二次瓜島夜戰逐艦推演']
for(let i=0;i<2;i++){
let source=fs.readFileSync('outputs/'+pages[i]+'.html','utf8')
let page=source.replace('<header>','<div class="bar"><a href="./index.html">← 瓜島夜戰首頁</a>　<a href="night'+(2-i)+'.html">切換至第'+(2-i)+'夜 →</a></div><header>').replace('<main>','<div style="padding:10px 14px;background:#112e40;margin-top:10px;border-left:3px solid #90ccda" id="weather"></div><main>')
page=page.replace('function draw(){', 'function draw(){document.getElementById("weather").textContent='+ (i?`'南風偏東 170° · 7 節 · 約 28°C · 海面平靜　｜　'+(t<42?'有月光，局部散雲':t<50?'22:57 陣雨遮蔽日軍視線，接觸一度中斷':t<103?'月落前，遠處艦影仍可能被誤認':'23:58 已月落，探照燈和炮火更加顯眼')`:`'東南風約 10 節 · 輕浪 · 陰天，月已落　｜　'+(t<28?'斯特雷特號估計對艦能見度約 3.66 公里':'交火後光源改變，不能沿用固定目視範圍')`)+';')
fs.writeFileSync(dir+'night'+(i+1)+'.html',page)
}
fs.writeFileSync(dir+'index.html',`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>瓜達康納爾海戰</title>
<style>*{box-sizing:border-box}body{margin:0;background:#071522;color:#eaf4fa;font:17px/1.8 system-ui,sans-serif}main{width:min(1080px,90%);margin:7vh auto}small,footer{color:#9cbccb}h1{font-size:clamp(34px,6vw,68px);letter-spacing:.05em;line-height:1.3;margin:16px 0}section{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin:36px 0}section a{padding:25px;border:1px solid #2e4e62;background:#10283a;border-radius:12px;color:inherit;text-decoration:none}section a:hover{border-color:#ffd18a}b{color:#ffd18a}h2{margin:5px 0}svg{width:100%}footer{font-size:14px}footer a{color:#b9dfea}@media(max-width:720px){section{grid-template-columns:1fr}}</style>
<main><small>1942 年 11 月　／　所羅門群島</small><h1>瓜達康納爾海戰</h1>切換美軍、日軍與戰後全景，逐分鐘追蹤艦隊。先看當時的接觸報告，再核對敵艦實際動向。
<section>${pages.map((_,i)=>`<a href="night${i+1}.html"><small>${i?'11 月 14–15 日　22:15 – 00:35　20 艘':'11 月 13 日　01:20 – 02:30　27 艘'}</small>
<svg viewBox="0 0 400 140" aria-hidden="true"><defs><pattern id="p${i}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#24475c" fill="none"/></pattern></defs><rect width="400" height="140" fill="url(#p${i})"/><g stroke="#416b7b" fill="none"><circle cx="200" cy="70" r="65"/><circle cx="200" cy="70" r="40"/></g><path d="M0 15L115 32 205 86 247 42" stroke="#ff9584" stroke-width="2" fill="none" stroke-dasharray="6 4"/><path d="M400 130L314 108 221 107 ${i?'122 100':'155 38'}" stroke="#69d9ff" stroke-width="2" fill="none"/><circle cx="247" cy="42" r="5" fill="#ff9584"/><circle cx="${i?122:155}" cy="${i?100:38}" r="5" fill="#69d9ff"/></svg>
<h2>${i?'第二夜 · 月落前後':'第一夜 · 雨後接敵'}</h2><p>${i?'華盛頓號已追蹤到大型回波。李少將怎麼確認眼前的目標不是友艦？':'海倫娜號率先取得雷達接觸。為什麼兩軍還是陷入近距離混戰？'}</p><b>進入第${i?'二':'一'}夜推演 →</b></a>`).join('')}</section>
<footer>航跡為史料重建與插值示意，請使用觀測距離圖比較史料數值。氣象欄依各艦紀錄與戰史更新，沒有模擬雨區邊界。筆記只保留在當前頁面，切換前請先匯出。<br>氣象資料　<a href="https://www.ibiblio.org/hyperwar/USN/rep/WDR/U.S.S.%20STERETT%20%28DD-407%29%2C%20GUNFIRE%20DAMAGE%20-%20Battle%20of%20Guadalcanal%2C%20November%2013%2C%201942.pdf#page=4">斯特雷特號</a>　<a href="https://scottdavis61.com/bb56.htm">華盛頓號</a></footer></main></html>`)
