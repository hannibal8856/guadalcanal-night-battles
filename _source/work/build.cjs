const {rows,tracks,us,jp,times}=require('./data.json'),fs=require('fs')
let colors=['#66d9ff','#ff917e'],names=['上帝視角','美軍視角','日軍視角']
function map(i,k){
let s='<svg role="img" aria-label="'+times[i]+names[k]+'" viewBox="0 0 580 405"><rect width="580" height="405" fill="#0b2436"/>'
for(let j=0;j<580;j+=40)s+='<path d="M'+j+' 0v405 M0 '+j+'h580" stroke="#16374a"/>'
s+='<g fill="#294e50" stroke="#54817c"><path d="M0 372Q55 336 144 350L239 338 335 353 410 347 471 359 580 342V405H0Z"/><path d="M39 151Q44 126 72 134Q96 141 85 167Q69 187 46 174Z"/></g><g fill="#acd0c4" font-size="14"><text x="42" y="160">薩沃島</text><text x="130" y="378">瓜達康納爾島　北岸</text><text x="394" y="380">★ 亨德森機場</text><text x="400" y="116" fill="#527787" style="letter-spacing:7px">鐵底灣</text><text x="535" y="33">N</text><path d="M541 40l-7 23 7-5 7 5Z" fill="#bcd1d9"/></g>'
let contacts=k===1?us[i]:k===2?jp[i]:'',old=contacts.startsWith('~')
if(contacts)for(let xy of contacts.replace('~','').split(' ')){
let [x,y]=xy.split(',');s+='<g transform="translate('+x+' '+y+')" opacity="'+(old?.52:1)+'"><ellipse rx="26" ry="20" fill="#ffc96418" stroke="#ffd07a" stroke-dasharray="4 4"/><text text-anchor="middle" y="6" font-size="18" fill="#ffdb92">'+(old?'末見':k===1&&i<4?'R':'?')+'</text></g>'}
let labels=[]
tracks.forEach(({n,f,c,p},j)=>{
if(k&&k!==c+1||!p[i])return
let [x,y]=p[i], [a,b]=p[i-1]||p[1],ang=Math.atan2(y-b,x-a)*180/Math.PI+(i?0:180),col=colors[c]
s+='<polyline points="'+p.slice(Math.max(0,i-3),i+1).join(' ')+'" stroke="'+col+'" stroke-width="2" stroke-dasharray="6 4" fill="none" opacity=".76"/>'
s+='<g transform="translate('+x+' '+y+')" fill="'+col+'" stroke="#041a28" stroke-width="1.5">'+(x===a&&y===b?'<rect x="-6" y="-6" width="12" height="12"/>':'<path transform="rotate('+ang+')" d="M12 0L-8 -6 -5 0 -8 6Z"/>')+'</g>'
let l=c?Math.max(7,x-70):Math.min(521,x+17),v=y+(j%3-1)*22
if(i<4&&c)v=y-25
if(i>=5&&i<=10){v=y+([ -42,0,43,52,-45,15][j]);l=c?x-95:x+51}
v=Math.max(18,v)
while(labels.some(z=>Math.abs(z[0]-l)<61&&Math.abs(z[1]-v)<22))v+=23
labels.push([l,v,col,i<5?n:f,x,y])
})
for(let [l,v,col,n,x,y] of labels)s+='<path stroke="'+col+'" opacity=".58" d="M'+x+' '+y+'L'+(l+22)+' '+v+'"/><rect x="'+(l-3)+'" y="'+(v-10)+'" width="55" height="21" rx="4" fill="#081c2b"/><text x="'+l+'" y="'+(v+5)+'" font-size="14" fill="'+col+'">'+n+'</text>'
return s+'</svg>'}
let html=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>鐵底灣｜第一次瓜島夜戰</title><style>
*{box-sizing:border-box}body{background:#061522;color:#eaf3f6;font:16px/1.65 "Microsoft JhengHei",sans-serif;margin:auto;padding:3vw;max-width:1900px}small,a{color:#93bccb}h1,h2,h3,p{margin:0 0 10px}h1{font-size:clamp(25px,3vw,44px)}nav{display:flex;gap:5px;flex-wrap:wrap;margin:18px 0}button{background:#142f41;color:#bdd2de;border:1px solid #375363;padding:8px;border-radius:5px;cursor:pointer;font:bold 15px monospace}button.on{background:#ffd28a;color:#102335}h2 span,b{color:#ffd28a}main{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}article{border:1px solid #254456;background:#102636;border-radius:10px;overflow:hidden}article p,h3{padding:12px 15px;margin:0}svg{display:block;width:100%}footer,details{margin-top:16px;color:#b1cad6;font-size:15px}summary{cursor:pointer}section{display:none}section.show{display:block}body.single main{grid-template-columns:1fr;max-width:900px;margin:auto}body.single article:not(.focus){display:none} @media(max-width:950px){main{grid-template-columns:1fr}}@page{size:A3 landscape;margin:12mm}@media print{body{padding:0;print-color-adjust:exact;-webkit-print-color-adjust:exact}nav,details,header,footer{display:none}section{display:block;break-after:page}main,body.single main{display:grid;grid-template-columns:repeat(3,1fr);max-width:none}body.single article:not(.focus){display:block}section:last-child{break-after:auto}}
</style><header><small>所羅門群島　／　1942.11.13　／　瓜島當地時間</small><h1>鐵底灣的七十分鐘</h1><p>第一次瓜島夜戰　·　每格五分鐘　·　方向鍵切換時間，點選視角可放大</p></header><nav>`+times.map((t,i)=>'<button onclick="go('+i+')">'+t+'</button>').join('')+'</nav><nav>'+['三圖並列',...names].map((n,i)=>'<button onclick="mode('+i+')">'+n+'</button>').join('')+'<button onclick="print()">列印全部 15 頁</button></nav><div>'
rows.forEach(([title,...desc],i)=>{
html+='<section class="'+(i?'':'show')+'"><small>第一次瓜島夜戰　／　1942.11.13　　'+String(i+1).padStart(2,'0')+' / 15</small><h2><span>'+times[i]+'</span>　'+title+'</h2><main>'+names.map((n,k)=>'<article><h3 style="color:'+(colors[k-1]||'#ffd28a')+'">'+n+'　<small>'+['戰後重建','各艦觀測彙整','各艦觀測彙整'][k]+'</small></h3>'+map(i,k)+'<p>'+desc[k]+'</p></article>').join('')+'</main><p style="margin-top:14px"><span style="color:#66d9ff">▲ 美軍</span>　<span style="color:#ff917e">▲ 日軍</span>　┄ 前 15 分鐘示意航跡　■ 行動受限　<b>R</b> 雷達群　<b>？</b> 局部接觸或交火方向　<b>末見</b> 已失聯</p><small>北向上，無比例尺。艦影、接觸圈與航跡皆為敘事示意，不能量距。空白表示未標出可靠接觸。文字涵蓋時點附近事件，以內文時間為準。</small></section>'
})
html+=`</div><details open><summary>讀圖方法與史料限制</summary><p>六條線代表選定分隊或代表艦。進入混戰後改用艦名，前段線條仍代表所屬分隊。美前衛失去整體隊形後停止繪製。圖上消失不代表沉沒。薩沃島與海岸僅供辨向。</p><p>戰後圖依事件先後手繪相對位置，未將原始航海日誌逐艦配準。雙方圖保留己方參考航跡，敵情只取當時觀測或近處交火，不代表旗艦已收到所有報告。圈心與大小不表示測得座標或誤差半徑。01:40–41 的接觸列入 01:40 時格。</p><p>01:24 美國海軍年表折合兩群，詳報區分三群，本圖採詳報。01:35、01:42 及 02:09–14 參照 Lundgren 重建。02:20 蒙森受創採美國海軍艦史。其他混戰事件以約時呈現。</p></details><footer>史料　<a href="https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/b/battle-of-guadalcanal.html">美國海軍戰鬥詳報</a>　<a href="https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/guadalcanal/naval-battle-of-guadalcanal/guadalcanal-chronology.html">官方年表</a>　<a href="https://www.navweaps.com/index_lundgren/The_Naval_Battle_for_Henderson_Airfield.pdf">Lundgren 夜戰航跡研究</a>　<a href="https://www.combinedfleet.com/hiei2.htm">比叡行動紀錄</a></footer>
<script>let i=0;const all=s=>document.querySelectorAll(s);function go(n){i=Math.max(0,Math.min(14,n));all('section').forEach((e,j)=>e.classList.toggle('show',j===i));all('nav:first-of-type button').forEach((e,j)=>e.classList.toggle('on',j===i))}function mode(m){document.body.classList.toggle('single',!!m);all('article').forEach((e,j)=>e.classList.toggle('focus',j%3===m-1));all('nav:nth-of-type(2) button').forEach((e,j)=>e.classList.toggle('on',j===m))}document.onkeydown=e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)};go(0);mode(0)</script></html>`
if(/NaN|undefined/.test(html))throw Error('coordinates')
console.log(html.match(/<svg/g).length)
fs.writeFileSync('outputs/鐵底灣夜戰.html',html)
