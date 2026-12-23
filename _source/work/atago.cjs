// 愛宕 1942 年 11 月艦艇檔案產生器。輸出 outputs/Atago-1942.json 與 .html。
// 層級：本艦＝愛宕本身紀錄；同級＝高雄型資料；推定＝研究者推論。時間：Lundgren 原文為當地時，比本專案主鐘快 1 小時。
const fs=require('fs'),prof=require('./profile/render.cjs')
const src=[
['CombinedFleet・愛宕 TROM','http://www.combinedfleet.com/atago_t.htm'],
['Lundgren・第二夜戰艦交戰（含「愛宕艦上」各節）','https://www.navweaps.com/index_lundgren/bbActionGuadalcanal.php'],
['日文維基・愛宕（重巡洋艦）','https://ja.wikipedia.org/wiki/%E6%84%9B%E5%AE%95_(%E9%87%8D%E5%B7%A1%E6%B4%8B%E8%89%A6)'],
['日文維基・高雄型重巡洋艦','https://ja.wikipedia.org/wiki/%E9%AB%98%E9%9B%84%E5%9E%8B%E9%87%8D%E5%B7%A1%E6%B4%8B%E8%89%A6'],
['英文維基・Japanese cruiser Atago','https://en.wikipedia.org/wiki/Japanese_cruiser_Atago'],
['英文維基・Takao-class cruiser','https://en.wikipedia.org/wiki/Takao-class_cruiser'],
['NavWeaps・20 cm/50 三年式二號','https://www.navweaps.com/Weapons/WNJAP_8-50_3ns.php'],
['NavWeaps・二戰日本魚雷','https://www.navweaps.com/Weapons/WTJAP_WWII.php'],
['NavWeaps・12.7 cm/40 八九式','https://www.navweaps.com/Weapons/WNJAP_5-40_t89.php'],
['NavWeaps・25 mm 九六式','https://navweaps.com/Weapons/WNJAP_25mm-60_mg.htm']
].map(([title,url],i)=>({id:i+1,title,url}))
const shift=t=>{let h=+t.slice(0,2)-1;if(h<0)h+=24;return String(h).padStart(2,'0')+':'+t.slice(2)}
// [Lundgren 原文時間, 事件, 來源]
const tl=[
['1835','近藤中將坐鎮愛宕領航，高雄、霧島依序跟進（11 月 14 日）',[2]],
['0030','愛宕增速至 30 節，高雄、霧島成單縱陣跟隨',[2]],
['0100','近藤與伊集院艦長同時下令；華盛頓號主炮同刻開火（主鐘對齊點）',[2]],
['0101','伊集院令「開始照射」，探照燈照向南達科他',[2]],
['0102','報「方位 100° 敵艦向我開火」（南達科他）',[2]],
['0103','主炮開火；同刻發射九三式魚雷 8 枚，第 1–3 枚入水後即有一枚早爆',[2]],
['0104','第三次齊射；令「停止照射」',[2]],
['0105','第四、五次齊射，12.7 cm 高角炮與 25 mm 機銃加入',[2]],
['0106','第六次即最後一次齊射，停火；左舷 030° 報雷跡，為誤報',[2]],
['0108','近藤轉向北，希望讓霧島脫離',[2]],
['0114','向左舷 015° 敵戰艦（南達科他）發射魚雷 4 枚；改航向 300°',[2]],
['0118','再發一波魚雷（枚數未列）',[2]],
['0122','主炮再開火，方位 072°、距離 14,000 m',[2]],
['0123','最後一波魚雷',[2]],
['0128','轉向 330°',[2]],
['0131','伊集院令施放煙幕',[2]],
['0135','失去接觸，退出戰場',[2]]]
const d={id:'IJN_Atago_194211',ship:'Atago',class:'Takao',date:'1942-11-14–15',
scope:'第二次瓜島夜戰（日方稱第三次所羅門海戰第二夜）。null 表示未知或不適用，並非零。方位自艦艏順時針量起。level：本艦、同級、推定。',
role:'第二艦隊旗艦，近藤信竹中將坐鎮，艦長伊集院松治大佐（TROM 依任免推得，Lundgren 稱 Captain Ijuin）。射擊隊領艦。',
config:'1938-04 起舞鶴、橫須賀大改裝，1939-10-30 完工；1942-04-23 至 05-21 橫須賀換裝 12.7 cm 連裝高角炮。1943-07 以後才再增 25 mm，1943-11 首裝二二號電探。',
hull:{sources:[3,4,5,6],level:'同級',length_m:203.76,waterline_m:192.5,perpendiculars_m:192.5,beam_m:[20.73,20.4],draft_m:6.32,standard_t:13400,full_load_t:null,complement:[835,900,773],
conflicts:['192.5 m 日文艦級頁作水線長，英文艦級頁作垂線間長','改裝後寬 20.73 m（日文本艦頁）／20.4 m（艦級）','英文頁滿載 15,490 t、14,851 t 兩數未標年代，不採用','編制 835／900／773 人三說','日文本艦頁註明要目多為高雄之值']},
power:{sources:[3,4,5,6],level:'同級',boilers:12,boiler_type:'艦本式口號重油專燒（6 座附空氣預熱器）',turbine_sets:4,shafts:4,shp:[130000,132000,133100],design_kn_refit:34,
trial:{date:'1939-08-30',place:'館山沖',kn:34.2,level:'本艦'},trial_new:{date:'1932-02-12',kn:35.2,shp:135000,displacement_t:12214,level:'本艦'},range_nm:[5000,5050],range_speed_kn:18,fuel_t:2318,
rudders:null,tactical_diameter_m:null,boiler_rooms:null,note:'日文本艦頁提及第一、二、六、七缶室與機關室縱壁（1944 年沉沒時加速翻覆），推定至少 7 個缶室。'},
main:{sources:[4,6,7],level:'同級',gun:'三年式二號 20 cm/50',caliber_mm:203.2,mount:'E 型連裝',
turrets:[{id:'1',position:'前',axis_deg:0},{id:'2',position:'前・背負',axis_deg:0},{id:'3',position:'前・艦橋前',axis_deg:0,note:'前部三塔呈金字塔配置，3 號塔能否越過 2 號塔直射正前方待核',layout_level:'推定'},{id:'4',position:'後・背負',axis_deg:180},{id:'5',position:'後',axis_deg:180}],
train_deg:120,train_note:'NavWeaps 作「約 ±120°」，逐塔極限與上層建築遮蔽未查得',train_deg_s:4,elevation_deg:[-5,70],elevation_practical_max:55,elevation_deg_s:12,loading_deg:5,
rpm:[3,4],rpm_high_angle:'+55° 時 2–3、+70° 時至多 2 發／分',propellant_kg:33.8,shell_kg:125.85,muzzle_m_s:840,stowage_per_gun:[120,126],
conflicts:['日文艦級頁作每塔 125 發，應為每門之誤（推定）'],
shells:[{type:'九一式徹甲彈',kg:125.85,burst_kg:3.11},{type:'零式通常彈',kg:125.85,burst_kg:8.2,note:'可裝時限信管對空'},{type:'三式燒霰彈',kg:125.85,note:'對空'}],
ap:{table_columns:['range_m','elevation_deg','impact_m_s','fall_deg'],table:[[5000,2.4,650,3],[10000,5.3,498,7.5],[15000,10.5,396,15.8],[20000,18,364,29],[25000,30,380,47],[28900,40,null,null],[29400,45,null,null]],flight_s:null,
penetration_side_mm:[[10000,190],[18000,120],[29400,74]]}},
dual_purpose:{sources:[1,3,6,9],level:'本艦',gun:'八九式 12.7 cm/40',twin_mounts:4,fitted:'1942-04／05 橫須賀，取代 12 cm 單裝 4 門'},
aa:{sources:[3,4,10],level:'本艦（日文頁 1942 年數）',twin_25mm:4,twin_13mm:[2,4],conflicts:['13 mm 雙聯 2（日文本艦頁）／4（日文艦級頁）'],note:'英文頁列的 60 門 25 mm 為 1944 年數。'},
torpedoes:{sources:[4,6,8],level:'同級',tube:'61 cm 四聯裝（九二式）',mounts:4,tubes:16,per_side:8,per_side_level:'推定（兩舷各 2 座，與當晚每次 8 枚吻合）',reloads:8,total:24,reload_gear:'左右舷各一組四聯快速裝填架',reload_s:null,position:'上甲板',
type93:{kg:2700,charge_kg:490,length_m:9,settings:[{kn:'36–38',range_m:40000},{kn:'40–42',range_m:32000},{kn:'48–50',range_m:20000}],wander:[[20000,500],[32000,1000],[40000,1500]],note:'1936 年起的一型二號；信管過敏，爪哇海戰約三分之一早爆或觸航跡爆炸。'}},
aircraft:{sources:[3,5,6],level:'同級',catapults:2,aircraft:[3,4],types:'零式水偵 1、零式觀測機 2（英文頁）',night_of_battle:null},
armor_mm:{sources:[4,5,6],level:'同級',belt_magazine:127,belt_machinery:102,belt_lower:38,deck:[34,46],deck_alt:[37,35],turret:25,barbette:[38,25],magazine_side:[38,76],magazine_crown:47,bulkheads:[76,100],
note:'炮塔只有 25 mm，戰艦副炮即可貫穿；主帶可擋 5 吋彈。'},
sensors:{sources:[1,2,3,5],level:'本艦',radar:null,radar_note:'首次裝電探為 1943-11 橫須賀的二二號（TROM、英文頁），推定 1942 年 11 月無雷達。Lundgren 亦只記目視辨識。',
fire_control:'一四式射擊方位盤、6 m 測距儀、艦橋兩側 1.5 m 測距儀；各炮塔 6 m 測距儀',fire_control_level:'同級',searchlights:null,searchlight_note:'型式與數量未查得。'},
battle_n2:{sources:[1,2,3,5,6],level:'本艦',
expended:{by:'Lundgren 引愛宕戰鬥摘要',type1_ap:55,type0:6,dp_127:49,mm25:15,torpedoes:19},
torpedo_claims:['Lundgren：19 枚（0103 發 8、0114 發 4、0118 與 0123 合計 7，後者為減算）','日文本艦頁：19 枚，全對華盛頓號','TROM、英文本艦頁：愛宕、高雄各 8 枚射華盛頓號，全未中','Lundgren 另記高雄 0102–0114 發射徹甲彈 36 發、魚雷 20 枚'],
torpedo_note:'16 管只能一次齊射 16 枚，19 枚表示當晚已用快速裝填架再裝；0103 至 0114 相隔 11 分鐘，但兩次可能出自不同舷，不能據此訂裝填時間。',
hits_on_sd:['TROM：愛宕、高雄合計 20 cm 17、15 cm 5、12.7 cm 1','英文本艦頁：20 cm 17、12.7 cm 1','英文艦級頁：16–19 發','日文本艦頁：兩艦合計 23 發','愛宕自身戰鬥報告：未命中南達科他，歸功高雄與霧島（Lundgren 註 24）'],
hits_received:['Lundgren：南達科他命中 2 發，一發入右舷醬油庫引起艦艏火災；一發中左舷第 293 肋，被主帶擋下，破片在防雷突出部開小孔','TROM：「12 cm」彈 1 發命中豆類／醬油庫，輕傷','日文本艦頁：5 吋彈 1 發命中艦艏醬油庫','英文艦級頁：華盛頓號副炮 5 吋彈 1 發'],
casualties:null,casualty_note:'各來源均未列本戰傷亡。',
searchlight:'Lundgren：0101 開始照射、0104 停止；華盛頓號第 3 副炮指揮所向探照燈艦射擊，約第四次齊射燈即熄。愛宕與高雄報告是自行關燈、探照燈無損（註 26）。南達科他艦錄把照射記在 0048 的「縱隊第二艦」，Lundgren 認為時間有誤，早先照射應為長良與川內（註 12、14）。',
identification:'愛宕把華盛頓號認作北卡羅來納級，把第二艘戰艦認作愛達荷級（Lundgren）。',
after:'0135 退出；與高雄、浦波北返，15 日 1500 會合金剛、榛名；18 日抵特魯克；12 月 17 日抵吳修理（TROM、英文頁）。'},
time_basis:'Lundgren 記為當地時，比本專案主鐘快 1 小時：0100 華盛頓號向霧島開火即主鐘 00:00。main_clock 欄為減 1 小時換算。',
timeline:tl.map(([t,e,s])=>({source_time:t,main_clock:shift(t),event:e,sources:s})),
fog_of_war:{points:['愛宕無雷達，靠探照燈、炮焰與瞭望辨識，把兩艘美艦都認錯艦級','探照燈照射 3 分鐘即關，期間成為華盛頓號副炮的目標；愛宕報告稱自行關燈','魚雷早爆在發射後數秒內即發生，艦上可見；遠處目標則無法判斷是否命中','愛宕報告自稱未命中南達科他，美方與其他來源卻記兩艦合計 17–23 發','愛宕所受命中由哪艘美艦打出，各說為南達科他或華盛頓號'],
game:'日方巡洋艦的觀測以目視與照明為主，照射時自身暴露；魚雷齊射可設早爆機率，發射後的命中回報要延遲且可能錯誤。'},
sources:src}
fs.writeFileSync('outputs/Atago-1942.json',JSON.stringify(d,null,2))
const ref=(...ids)=>ids.map(i=>'<a href="'+src[i-1].url+'">['+i+']</a>').join(' ')
const tag=t=>'<i class="lv">'+t+'</i>'
const rows=a=>a.map(x=>'<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>').join('')
const li=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>'
const AX=d.main.turrets.map(t=>t.axis_deg),TR=d.main.train_deg
let html=`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>愛宕｜1942 年 11 月艦艇檔案</title>
<style>*{box-sizing:border-box}body{background:#1d0f12;color:#f1e6e3;font:16px/1.75 system-ui,sans-serif;max-width:1080px;margin:auto;padding:3vw}small,a{color:#f0a99a}h1{font-size:clamp(28px,5vw,48px);margin:10px 0}h2{margin:32px 0 8px;border-top:1px solid #5d3a3e;padding-top:18px}article{background:#33191d;padding:18px;border-radius:12px}b,output{color:#ffd58a}svg{width:100%;display:block}table{width:100%;border-collapse:collapse}td,th{padding:8px;text-align:left;border-bottom:1px solid #553236;vertical-align:top}th{color:#e9b8ae}.t{white-space:nowrap}input{width:100%;accent-color:#ffd58a}button{padding:7px;background:#562c31;color:white;border:0;margin:4px;cursor:pointer}nav{display:flex;gap:15px;flex-wrap:wrap}p{margin:10px 0}li{margin:6px 0}.lv{font-style:normal;font-size:13px;border:1px solid #a86d66;border-radius:4px;padding:0 5px;margin-left:4px;color:#f0c3b8}@media(max-width:600px){td,th{padding:4px;font-size:13px}}@media print{body{background:white;color:#2b1518}article{print-color-adjust:exact;color:white}a,small,b,th{color:#7a3a33}table,article{break-inside:avoid}}</style>
<small>艦艇資料庫　04　／　大日本帝國海軍　·　第二次瓜島夜戰　·　1942.11.14–15</small>
<h1>愛宕　Atago</h1>
<nav><a href="#shape">外型</a><a href="#battery">射界</a><a href="#shell">火炮</a><a href="#torp">魚雷</a><a href="#armor">防護</a><a href="#power">動力</a><a href="#sense">觀測</a><a href="#timeline">當晚經過</a><a href="#damage">戰果與損傷</a><a href="#fog">戰爭迷霧</a><a href="#src">史源</a></nav>
<p>高雄型二號艦。${d.role}標籤：${tag('本艦')} 愛宕本身紀錄、${tag('同級')} 高雄型資料、${tag('推定')} 研究推論。${d.config}</p>
<article>改裝後基準排水量 <b>13,400 t</b>　全長 <b>203.76 m</b>　寬 <b>20.73 m</b>　吃水 <b>6.32 m</b>　主炮 <b>10 × 20 cm</b>　魚雷 <b>16 管、24 枚</b> ${tag('同級')}<br>1939-08-30 改裝後試航 <b>34.2 節</b> ${tag('本艦')}。日文本艦頁註明要目多取高雄之值；寬度、編制各說並列於 JSON。${ref(3,4,6)}</article>
<h2 id="shape">01　外型與建模依據</h2>
<article>${prof.svg('FM-Atago')}
側影取自 1941 年美軍識別手冊 FM 30-58 的高雄型（手冊稱愛宕級），是美方開戰前的認知，屬同級識別圖 ${tag('同級')}，不是本艦照片。1943 年 ONI 41-42 識別卡另有高雄型卡，待補。主炮 5 座：前部 3 座呈金字塔配置，後部 2 座背負式 ${tag('推定')}。完整方法見 <a href="profiles.html">艦艇側影集</a>。</article>
<h2 id="battery">02　主炮水平迴旋檢視</h2>
<article><p>艦艏 000°，右舷 090°，艦艉 180°。拖曳改變相對方位。<b>綠色表示落在名義機械範圍，灰色表示超界。</b>${tag('同級')}</p>
<svg viewBox="0 0 850 400"><g transform="translate(177 190)"><circle r="126" fill="#1d0f12" stroke="#93605d"/><path d="M0 -123V123M-123 0H123" stroke="#5a3a3c"/><path d="M0 -100Q16 -60 13 70Q9 100 0 100Q-9 100 -13 70Q-16 -60 0 -100" fill="#8e7375"/><g id="aim"></g><g font-size="16" fill="white"><text x="-16" y="-133">000°</text><text x="132" y="5">090°</text><text x="-16" y="149">180°</text><text x="-176" y="5">270°</text></g></g><g id="arcs" transform="translate(400 30)"></g></svg>
<input id="bearing" type="range" min="0" max="359" value="90" aria-label="相對方位"><output id="answer"></output><br>
${[0,30,60,90,120,150,180,270].map(n=>'<button onclick="change('+n+')">'+n+'°</button>').join('')}
<p>NavWeaps 列 E 型炮塔「約 ±120°」。前三塔朝前，正後方各有 120° 死角；後兩塔朝後，正前方 120° 死角。正橫可用 10 門，正前 6 門，正後 4 門。3 號塔能否越過 2 號塔直射正前方、逐塔極限與上層建築遮蔽均未查得。${ref(7)}</p></article>
<h2 id="shell">03　火力與彈種</h2>
<table><tr><th>項目</th><th>主炮 三年式二號 20 cm/50</th><th>高角炮 八九式 12.7 cm/40</th></tr>
<tr><td>配置</td><td>E 型連裝 5 座，共 10 門 ${tag('同級')}</td><td>連裝 4 座，1942 年 4–5 月換裝 ${tag('本艦')}</td></tr>
<tr><td>射速</td><td>3–4 發／分；+55° 時 2–3、+70° 時至多 2</td><td>見 NavWeaps</td></tr>
<tr><td>俯仰</td><td>設計 −5° 至 70°，實用上限 55°；俯仰 12°／秒、旋轉 4°／秒；固定 +5° 裝填</td><td>—</td></tr>
<tr><td>彈與裝藥</td><td>各彈種皆 125.85 kg，初速 840 m/s，裝藥 33.8 kg 分兩包；備彈每門 120–126 發</td><td>—</td></tr></table>
<p>${ref(4,6,7,9)}　九一式徹甲彈有風帽與被帽，但 NavWeaps 認為並非真正的被帽徹甲彈；零式通常彈可配時限信管對空。日文艦級頁「每塔 125 發」推定為每門之誤。</p>
<table><tr><th>距離 m</th><th>仰角 °</th><th>末速 m/s</th><th>落角 °</th></tr>${d.main.ap.table.map(r=>'<tr>'+r.map(v=>'<td>'+(v??'—')+'</td>').join('')+'</tr>').join('')}</table>
<p>九一式徹甲彈射表，來源未列飛行時間，資料檔保留空值，不可自行內插。舷側貫穿：10,000 m 190 mm、18,000 m 120 mm、29,400 m 74 mm。${ref(7)}</p>
<p><b>近程防空</b>　25 mm 九六式雙聯 4 座、13 mm 九三式雙聯 2 或 4 座（日文本艦頁與艦級頁不同）${tag('本艦')}。英文頁的 60 門 25 mm 為 1944 年數。${ref(3,4,10)}</p>
<h2 id="torp">04　魚雷</h2>
<article>${rows([['發射管','61 cm 四聯裝 4 座，共 16 管，在上甲板 '+tag('同級')+'；兩舷各 2 座、每舷 8 管 '+tag('推定')],['備雷','8 枚，左右舷各一組四聯快速裝填架；總數 24 枚 '+tag('同級')],['裝填時間','未查得，資料檔保留空值'],['九三式（一型二號）','重 2,700 kg、炸藥 490 kg、長 9 m；36–38 節 40,000 m、40–42 節 32,000 m、48–50 節 20,000 m；最大偏移 20,000 m 時 500 m、32,000 m 時 1,000 m、40,000 m 時 1,500 m']])}
<p>${d.torpedoes.type93.note}${ref(4,6,8)}</p>
<p><b>當晚發射數</b>　${d.battle_n2.torpedo_claims.join('；')}。${d.battle_n2.torpedo_note}${ref(1,2,3,5)}</p></article>
<h2 id="armor">05　裝甲</h2>
<p>單位 mm，艦級名義值 ${tag('同級')}。${d.armor_mm.note}${ref(4,5,6)}</p>
<table>${rows([['舷側','彈藥庫段 127，漸減至 38；機艙段 102（英文艦級頁）'],['甲板','34–46（日文）；英文頁 37 或 35'],['炮塔／炮座','炮塔 25；炮座甲板上 38、甲板下 25'],['彈藥庫','側 38–76、頂 47'],['橫向艙壁','76–100']])}</table>
<h2 id="power">06　動力與操舵</h2>
<p>艦本式鍋爐 12 座（6 座附空氣預熱器）、艦本式全齒輪減速渦輪 4 組、4 軸，出力 130,000、132,000 或 133,100 匹各說。1939-08-30 館山沖改裝後試航 34.2 節 ${tag('本艦')}；新造時 1932-02-12 試航 35.2 節、135,000 匹。續航 18 節 5,000 或 5,050 浬，重油 2,318 t。${ref(3,4,5,6)}</p>
<p>舵數、戰術直徑、轉舵時間、缶室數均未查得。日文本艦頁提及第一至第七缶室與機關室縱壁，推定至少 7 個缶室 ${tag('推定')}。</p>
<h2 id="sense">07　觀測與夜戰條件</h2>
<table>${rows([['雷達','無 '+tag('推定')+'。'+d.sensors.radar_note],['射擊指揮','一四式射擊方位盤、6 m 測距儀，艦橋兩側 1.5 m 測距儀，各炮塔 6 m 測距儀 '+tag('同級')],['探照燈','當晚 0101–0104（主鐘 00:01–00:04）照射南達科他 '+tag('本艦')+'；型式與數量未查得'],['水上機','彈射器 2；機 3 或 4（零式水偵 1、零式觀測機 2）。當晚搭載未確認']])}</table>
<p>${d.battle_n2.identification}${ref(2)}</p>
<h2 id="timeline">08　當晚經過</h2>
<p>${d.time_basis}${ref(2)}</p>
<table><tr><th>原文</th><th>主鐘</th><th>事件</th></tr>${d.timeline.map(e=>'<tr><td class="t">'+e.source_time+'</td><td class="t"><b>'+e.main_clock+'</b></td><td>'+e.event+' '+ref(...e.sources)+'</td></tr>').join('')}</table>
<p><b>彈藥消耗</b>（愛宕戰鬥摘要，Lundgren 轉引）20 cm 一式徹甲 55、零式 6，12.7 cm 49，25 mm 15，九三式魚雷 19 ${tag('本艦')}。${ref(2)}</p>
<p><b>探照燈</b>　${d.battle_n2.searchlight}${ref(2)}</p>
<h2 id="damage">09　戰果與損傷</h2>
<p><b>對南達科他命中</b>　${d.battle_n2.hits_on_sd.join('；')}。南達科他艦艇頁另列各說總命中數。${ref(1,2,3,5,6)}</p>
<p><b>愛宕所受命中</b>　${d.battle_n2.hits_received.join('；')}。${d.battle_n2.casualty_note}${ref(1,2,3,6)}</p>
<p><b>戰後</b>　${d.battle_n2.after}${ref(1,5)}</p>
<h2 id="fog">10　戰爭迷霧</h2>
<article>${li(d.fog_of_war.points)}<p><b>遊戲設計</b>　${d.fog_of_war.game}${ref(2)}</p></article>
<h2 id="src">11　資料來源與後續核對</h2><ol>${src.map(x=>'<li><a href="'+x.url+'">'+x.title+'</a></li>').join('')}</ol>
<p>NavWeaps 20 cm 頁舊網址已失效，改用 WNJAP_8-50_3ns。待查：舵數、戰術直徑、缶室與機械室配置、軸系、主炮飛行時間、逐塔射界、魚雷裝填時間與發射管射界、探照燈數與口徑、1942 年 11 月 13 mm 確數、當晚傷亡、1943 年 ONI 識別卡側影。查核日期 2026-12-23。</p>
<script>
const AX=${JSON.stringify(AX)},TR=${TR}
function ok(v,i){return Math.abs((((v-AX[i])%360)+540)%360-180)<=TR}
function change(v){v=Number(v);document.getElementById('bearing').value=v;let n=0,a='',b=''
AX.forEach((t,i)=>{let g=ok(v,i),c=g?'#90e6ba':'#9d8c8d';if(g)n+=2
a+='<g transform="translate(0 '+[-68,-48,-28,48,68][i]+') rotate('+(g?v:t)+')" fill="'+c+'"><circle r="7"/><path d="M-3 0v-17 M3 0v-17" stroke="'+c+'" stroke-width="2"/></g>'
let seg=t?'M66 22H329':'M0 22H132 M263 22H395'
b+='<g transform="translate(0 '+(26+i*66)+')"><text fill="'+c+'" font-size="20" y="0">'+['1 號　前塔','2 號　前高塔','3 號　艦橋前','4 號　後高塔','5 號　後塔'][i]+'　'+(g?'可轉向':'超出範圍')+'</text><path d="M0 22H395" stroke="#5d3c3f" stroke-width="10"/><path d="'+seg+'" stroke="'+c+'" stroke-width="9"/><circle cx="'+v/360*395+'" cy="22" r="7" fill="#ffd58a"/></g>'})
document.getElementById('aim').innerHTML=a+'<path transform="rotate('+v+')" stroke="#ffd58a" stroke-width="3" d="M0 -100V-125"/>'
document.getElementById('arcs').innerHTML=b+'<text y="350" fill="#dcbcb6" font-size="15">0°　　　　　　　　　180°　　　　　　　　360°</text>'
document.getElementById('answer').textContent='相對方位 '+v+'°　／　名義可指向 '+n+' 門主炮'}
document.getElementById('bearing').oninput=e=>change(e.target.value);change(90)
</script></html>`
fs.writeFileSync('outputs/Atago-1942.html',html)
// 自我檢查：時間換算、射界門數
if(shift('0100')!=='00:00'||shift('0135')!=='00:35'||shift('0030')!=='23:30')throw new Error('時間換算錯誤')
const document={getElementById:id=>({})};eval(html.split('<script>')[1].split('</script>')[0]+';for(let i=0;i<360;i++)change(i)')
const cnt=v=>AX.reduce((s,a,i)=>s+(ok(v,i)?2:0),0)
for(const [v,n] of [[0,6],[60,10],[90,10],[120,10],[121,4],[180,4],[300,10],[330,6]])if(cnt(v)!==n)throw new Error('射界錯誤 '+v+'° 得 '+cnt(v)+' 應為 '+n)
if(d.torpedoes.tubes+d.torpedoes.reloads!==d.torpedoes.total)throw new Error('魚雷總數不符')
console.log('Atago-1942 ok')
