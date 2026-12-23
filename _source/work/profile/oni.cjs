// 1943 年美國海軍識別卡（ONI 54-R 美艦、ONI 41-42 日艦）側影 → profiles.json（ONI- 開頭的項目）
// 來源：東卡羅來納大學數位典藏《Recognition Pictorial Manual of Naval Vessels》（1943-06，FM 30-50／NAVAER 00-80V-57），https://digital.lib.ecu.edu/11462
// 該站擋自動下載，分塊為在瀏覽器以 IIIF 原解析度 1:1 顯示後截圖；檔名 pNNN_xX_yY_wW_hH.jpg 為掃描頁與全解析度座標（頁寬 4188 px）
// 用法：node profile/oni.cjs <分塊目錄>
const fs=require('fs'),path=require('path'),{build}=require('./onitrace.cjs')
const dir=process.argv[2],F='profile/profiles.json',P=JSON.parse(fs.readFileSync(F,'utf8'))
const JP={fill:'#c9b0b2',bg:'#1d0f12'},US={fill:'#9fb6c2',bg:'#081722'},SRC='https://digital.lib.ecu.edu/11462'
// stern/bow：艦艉、艦艏端點 x；wl：零高度線（含掃描傾斜）；sV：高度比例 px/ft（無則同長度比例）
// 佛萊契爾、馬漢的高度比例依卡上桅高（83、84 呎）校正；亞特蘭大桅高 114 呎與長度比例吻合；南達科他與秋月型依卡上高度刻度
const C={
'ONI-SouthDakota':{page:39,card:'[33] BB 57—SOUTH DAKOTA (South Dakota Class)',name:'南達科他級',ships:'南達科他',nat:US,T:120,R:3,lineMin:350,strip:200,keep:5000,stern:587,bow:3092,Lft:680,sV:57.3/15,wl:X=>847-(X-620)*9/2460,
 note:'卡列同級：南達科他、印第安納、麻薩諸塞、阿拉巴馬；附 0–143 呎高度刻度與 0–680 呎長度刻度',how:'實線高度刻度逐列偵測後清除'},
'ONI-Atlanta':{page:111,card:'[101] ATLANTA, OAKLAND Classes—CL',name:'亞特蘭大級',ships:'亞特蘭大、朱諾',nat:US,T:150,R:4,lineMin:99999,stern:451,bow:2861,Lft:541,wl:X=>784+(X-854)*15/1863,erase:[[420,260,1000,625]],
 note:'卡上數據：全長 541 呎，艏 29、艉 13、艦橋 53、煙囪 68、桅 114 呎（描繪結果桅高 114 呎，吻合）。卡列同級為聖地牙哥、聖胡安、奧克蘭（1943 年亞特蘭大、朱諾均已沉沒）',how:''},
'ONI-Fletcher':{page:121,card:'[111] FLETCHER Class—DD',name:'佛萊契爾級',ships:'佛萊契爾、奧班農',nat:US,T:150,R:4,lineMin:99999,stern:2730,bow:3918,Lft:376,sV:(3918-2730)/376*80/83,wl:X=>738-(X-3148)*4/535,erase:[[2700,360,2960,615]],
 note:'卡上數據：全長 376 呎，艏 19、艉 9、艦橋 41、煙囪 47、桅 83 呎',how:'高度比例依桅高 83 呎校正（約 3.6%）'},
'ONI-Mahan':{page:139,card:'[129] MAHAN-DUNLAP Classes—DD',name:'馬漢級',ships:'庫欣、普雷斯頓',nat:US,T:150,R:4,lineMin:99999,stern:2668,bow:3878,Lft:341,sV:(3878-2668)/341*91/84,wl:X=>688-(X-3106)*0.003,erase:[[2650,330,3010,580]],
 note:'卡上數據：全長 341 呎，艏 22、艉 10、艦橋 43、煙囪 55、桅 84 呎',how:'高度比例依桅高 84 呎校正（約 8%）'},
'ONI-Terutsuki':{page:395,card:'[372] ONI 41-42 TERUTSUKI CLASS*—DD 111—（1943-03）',name:'秋月型（卡稱照月級）',ships:'照月',nat:JP,T:135,R:3,lineMin:99999,stern:443,bow:3767,Lft:405,sV:125.2/15,wl:X=>999-(X-385)*11/3470,lines:[499,624,749,873],slope:-11/3470,xref:385,lw:9,
 note:'美方以照月為級名，估全長 405 呎（實際約 440 呎），附註「依照片與設計趨勢推估」；水彩式陰影畫，附 0–75 呎點線高度刻度',how:'點線高度刻度依位置與掃描傾斜逐欄清除'}}
const tiles=fs.readdirSync(dir).map(f=>{const m=f.match(/^p(\d+)_x(\d+)_y(\d+)_w(\d+)_h(\d+)\.jpg$/);return m&&{f:path.join(dir,f),page:+m[1],x:+m[2],y:+m[3],w:+m[4],h:+m[5]}}).filter(Boolean)
for(const [k,c] of Object.entries(C)){const t=tiles.filter(q=>q.page===c.page).sort((a,b)=>a.y-b.y||a.x-b.x).reverse()
const X0=Math.min(...t.map(q=>q.x)),Y0=Math.min(...t.map(q=>q.y)),W=Math.max(...t.map(q=>q.x+q.w))-X0,H=Math.max(...t.map(q=>q.y+q.h))-Y0
const r=build({...c,tiles:t,X0,Y0,W,H,fillHoles:1}).r
const ys=[...r.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m=>+m[2]),top=-Math.ceil(-Math.min(...ys)+10)
P[k]={name:c.name,file:k,kind:'manual',layer:'oni',length_m:+(c.Lft*0.3048).toFixed(1),top,path:r.d,...c.nat,ships:c.ships,
photo:{title:'1943 年美國海軍識別卡 '+c.card+'（ECU 數位典藏掃描第 '+c.page+' 頁）',url:SRC,note:c.note},
method:'掃描以 IIIF 原解析度分塊截圖後拼接；網點以形態學閉運算填實，內部孔洞（窗、舷窗）填滿；長度依卡上全長 '+c.Lft+' 呎對應艦艏艉端點'+(c.how?'；'+c.how:'')+'。描繪的是美方 1943 年的識別圖，可能與實艦不同。',labels:[]}
console.log(k,r.n,'pts',top)}
fs.writeFileSync(F,JSON.stringify(P,null,1))
