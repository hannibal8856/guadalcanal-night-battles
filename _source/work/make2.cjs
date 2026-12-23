const fs=require('fs')
let h=fs.readFileSync('work/game.txt','utf8')
function sub(a,b,r){let i=h.indexOf(a),j=h.indexOf(b,i+1);if(i<0||j<0)throw Error(a);h=h.slice(0,i)+r+h.slice(j)}
h=h.replaceAll('鐵底灣','第二次瓜島夜戰').replace('1942 年 11 月 13 日　瓜島當地時間','1942.11.14–15　美國海軍年表時間').replace('max=70','max=140').replace('>美軍<','>美軍<').replace('>美軍</button>','>美軍</button>').replace('<main>',`<div class=bar style="margin-top:10px"><button onclick="go(13)">22:28 艦影</button><button onclick="go(45)">23:00 雷達</button><button onclick="go(78)">23:33 斷電</button><button onclick="go(93)">23:48 照射</button><button onclick="go(105)">00:00 主炮戰</button><button onclick="go(112)">00:07 停火</button><button onclick="step(-1)">−1 分</button><button onclick="step(1)">＋1 分</button></div><main>`).replace('<div id=log>','<div id=duel></div><div id=log>').replace('黃色扇形','全景限定交戰線。黃色扇形')
sub('<details open>','<script>',`<details open><summary>如何判讀兩套時鐘與戰爭迷霧</summary>主鐘採美國海軍歷史與遺產司令部年表。右欄另列 Lundgren 整理的艦上紀錄時間，比主鐘快一小時。跨午夜時日期亦隨之改變。報告欄只列最近的觀測，並非每艘艦都已收到。新接觸可能取代先前的顯示，空白不表示海面安全。<br>雙方圖的己方位置採戰後示意，敵方只畫局部接觸，虛線連至報告發出時的觀測艦。戰後全景才顯示雙方艦名與選定交戰關係。對照全景後再按一次即可回到原視角。筆記不改變歷史結果。<br>圖上 20 艘艦的航跡按分隊、相遇順序及撤離方向手工布置，逐分鐘插值。近戰拉開間距，線段不代表實際彈道、命中或連續射擊。× 為停止推算，不能當作沉沒時間。炮戰小圖另按開火瞬間的方位與距離繪製。霧島的確切中彈數有爭議，這裡只列華盛頓的發射數。</details>
<details><summary>史料與延伸閱讀</summary><a href="https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/guadalcanal/naval-battle-of-guadalcanal/guadalcanal-chronology.html">美國海軍年表｜主鐘</a>　<a href="https://www.navweaps.com/index_lundgren/bbActionGuadalcanal.php">Lundgren｜日美報告對讀、交戰與射擊時序</a>　<a href="https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/b/battle-of-guadalcanal.html">美國海軍戰史｜第 64 特遣艦隊</a></details>
`)
sub('const D=DATA','function side(n)',fs.readFileSync('work/second.txt','utf8'))
h=h.replace('last=k;sel=k===2?13:5','last=k;sel=k===2?6:4').replaceAll('Math.min(70','Math.min(140').replaceAll('t===70','t===140').replace('1250','1800').replace(/const cls=.*\n/,"const cls=j=>[4,5,8].includes(j)?'戰艦':[6,7].includes(j)?'重巡洋艦':[9,13].includes(j)?'輕巡洋艦':'驅逐艦'\n").replaceAll('j<13','j<6').replaceAll('j>=13','j>=6')
sub("$('#phase')","$('#note').value",fs.readFileSync('work/panel.txt','utf8'))
sub("$('#bio').textContent","let s='<defs>",`$('#bio').textContent=groups[sel]+' · '+(ended?'停止推算，保留末位':states.filter(e=>e[0]===sel&&e[1]<=t).at(-1)?.[2]||'按編隊航行')+(k?'':'。'+active.filter(e=>e[2]===sel||e[3]===sel).map(e=>e[5]).join(''))
`)
sub('<path d="M13 295','<path d="M0 591','<ellipse cx="410" cy="185" rx="61" ry="56"/>')
h=h.replace('x="34" y="298"','x="383" y="192"').replace("start===47?'末見':start<=20?'R':'◇'","start===45||start===99||start===122?'R':start===97?'末見':'◇'").replace('Math.max(0,t-15)','Math.max(0,t-20)').replace('>◇ 接觸','>◇ 接觸').replace('◇ 接觸','R 雷達　◇ 接觸').replace('if(scale>1)[cx,cy]=pos(sel,t);draw()','if(scale>1)[cx,cy]=pos(sel,t);draw()')
fs.writeFileSync('outputs/第二次瓜島夜戰逐艦推演.html',h)
