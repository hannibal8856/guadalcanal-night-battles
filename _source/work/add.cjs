const fs=require('fs')
for(let night of [1,2]){
let path='outputs/'+(night===1?'鐵底灣':'第二次瓜島夜戰')+'逐艦推演.html'
let s=fs.readFileSync(path,'utf8')
if(s.includes('function sightDraw'))throw Error('already')
s=s.replace('</style>',`
#ranges{margin-top:12px;background:#091e2f;padding:12px;border-radius:8px;font-size:14px}
.dist{display:grid;grid-template-columns:minmax(116px,30%) 1fr 46px;align-items:center;text-align:left;font-size:13px;gap:4px;font-variant-numeric:tabular-nums}.dist div{background:repeating-linear-gradient(90deg,#35536b 0 1px,transparent 1px 25%)}.dist i{display:block;height:10px}.dist strong{text-align:right}
.rangeRow,.report{display:block;width:100%;background:transparent;text-align:left;padding:4px;border:0;border-bottom:1px solid #1e3e55}.report{font-size:13px}#ranges svg{max-height:235px}#ranges p{margin:6px 0} #ranges details{max-height:175px;overflow:auto}
</style>`).replace('<div id=fleet>', '<details open><summary>觀測距離圖　｜　依視角和時間更新</summary><div id="ranges"></div></details><div id=fleet>')
s=s.replace('<script>',`<details><summary>觀測資料來源與讀圖方式</summary>戰術主圖無比例尺，距離條與方位圖另用真實距離。優先顯示所選艦最近一筆有距離的報告，否則顯示其他己艦最近一筆。歷史報告不表示仍在追蹤。瞭望可使用光學器材，初見、識別和開火分開記錄。<br>
<a href="https://www.ibiblio.org/hyperwar/USN/ref/RADTHREE/RADTHREE-4.html">美軍雷達操作手冊 SG｜範例與限制</a>　`+(night===1?'<a href="https://www.ibiblio.org/hyperwar/USN/rep/WDR/U.S.S.%20STERETT%20%28DD-407%29%2C%20GUNFIRE%20DAMAGE%20-%20Battle%20of%20Guadalcanal%2C%20November%2013%2C%201942.pdf#page=4">斯特雷特戰損報告</a>　<a href="https://www.navweaps.com/index_lundgren/The_Naval_Battle_for_Henderson_Airfield.pdf#page=7">比叡目視紀錄</a>':'<a href="https://www.history.navy.mil/research/histories/ship-histories/danfs/s/south-dakota-ii-bb57-1941-42.html">南達科他艦史</a>　<a href="https://www.navweaps.com/index_lundgren/bbActionGuadalcanal.php">日美目擊與月落時間</a>')+'</details><script>\nconst night='+night+'\n'+fs.readFileSync('work/sight.txt','utf8')+'\n')
s=s.replace('function draw(){','function draw(){ sightDraw();').replace('const obs=[',night===1?`const obs=[
[2,23,27,13,[[472,328]],'01:43 比叡右舷 5° 見四個黑影，約 8 公里，距離不確定。'],`:`const obs=[
[2,0,12,9,[[887,474]],'22:13 川內已見兩個艦影，尚未確認艦種。'],
[1,61,64,5,[[740,325]],'南達科他月光下見三個模糊艦影，約 18,100 碼。'],
[1,72,74,2,[[361,275]],'普雷斯頓目視估距 9,000 碼。'],
[2,97,100,6,[[459,315]],'愛宕瞭望員報告方位 125°，約 10 公里。'],`).replace('接觸先頭驅逐艦。','長良報右舷 25°、4 公里。').replace('[2,75,82,12,','[2,75,82,13,').replace('前衛與主隊各自','前衛與主隊各自')
s=s.replace("function jumpSight(i){","function jumpSight(i){if(timer)run();").replace('let data=records.filter(r=>r[3]),hot=data.find(r=>r[1]===sel)||data[0]','let data=records.filter(r=>r[3]),hot=data.find(r=>r[1]===sel&&r[0]===t)||data.find(r=>r[0]===t)||data.find(r=>r[1]===sel)||data[0]').replace('優先顯示所選艦','優先顯示當分鐘的報告，再顯示所選艦')
fs.writeFileSync(path,s)
}
