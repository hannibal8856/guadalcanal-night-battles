// 霧島 1942 年 11 月艦艇檔案產生器。輸出 outputs/Kirishima-1942.json 與 .html。
// 層級：本艦＝霧島本身紀錄；同級＝金剛級資料；推定＝研究者推論；遊戲＝遊戲假設。
const fs=require('fs')
const src=[
['NavWeaps・36 cm/45 四一式','https://www.navweaps.com/Weapons/WNJAP_14-45_t41.php'],
['CombinedFleet・霧島 TROM','https://www.combinedfleet.com/Kirishima.htm'],
['Lundgren・第二夜戰艦交戰','https://www.navweaps.com/index_lundgren/bbActionGuadalcanal.php'],
['Lundgren・霧島損傷分析','https://navweaps.com/index_lundgren/kirishimaDamageAnalysis.php'],
['日文維基・霧島（戦艦）','https://ja.wikipedia.org/wiki/%E9%9C%A7%E5%B3%B6_(%E6%88%A6%E8%89%A6)'],
['日文維基・金剛型戦艦','https://ja.wikipedia.org/wiki/%E9%87%91%E5%89%9B%E5%9E%8B%E6%88%A6%E8%89%A6'],
['英文維基・Japanese battleship Kirishima','https://en.wikipedia.org/wiki/Japanese_battleship_Kirishima'],
['英文維基・Kongō-class battleship','https://en.wikipedia.org/wiki/Kong%C5%8D-class_battleship'],
['NavWeaps・15.2 cm/50 四一式','https://www.navweaps.com/Weapons/WNJAP_6-50_t41.php'],
['NavWeaps・12.7 cm/40 八九式','https://www.navweaps.com/Weapons/WNJAP_5-40_t89.php'],
['NavWeaps・25 mm 九六式','https://navweaps.com/Weapons/WNJAP_25mm-60_mg.htm']
].map(([title,url],i)=>({id:i+1,title,url}))
const d={id:'IJN_Kirishima_194211',ship:'Kirishima',class:'Kongō',date:'1942-11-13 / 1942-11-14–15',
scope:'第一、二次瓜島夜戰。null 表示未知或不適用，並非零。方位自艦艏順時針量起。level：本艦、同級、推定。時間依各來源原文，未換算時區。',
config:'第二次改裝 1936-06-08 完工；1940-11-15 中壓渦輪改良完工；1942 年 5 月佐世保、7 月吳另有防空改裝，細節不明。',
hull:{sources:[5,6,7],level:'本艦',length_m:222.65,waterline_m:219.61,waterline_level:'同級（榛名）',beam_m:31.02,beam_note:'含防雷突出部；水線寬 29.04 m 為同級',standard_t:31980,trial_t:[36668,36897],full_load_t:39141,draft_m:[9.72,10.29],complement:[1303,1318],between_perpendiculars_m:null,
conflicts:['全長 222.05 m 為榛名（同級）','標準排水量同級表另列 32,156 長噸','編制同級表 1,437 人','試航排水量 36,668／36,897 t 兩說','吃水 9.72／10.29 m 兩說']},
power:{sources:[5,6,7],level:'本艦',boilers:8,boiler_type:'艦本式口號重油專燒',turbine_sets:4,shafts:4,shp:136000,design_kn:29.8,trial:{date:'1936-04-27',shp:136940,kn:29.8},class_listed_kn:30.5,rpm:300,
range_nm:[9850,7000,10000],range_speed_kn:18,boiler_rooms:null,engine_rooms_min_inferred:4,shaft_assignment:null,
conflicts:['英文艦級頁列鍋爐 11 座，為榛名數字，不適用霧島','續航力 9,850／7,000／10,000 浬三說'],
note:'Lundgren 提及右舷外側主機室與左右舷主機室，推定至少四個主機室；鍋爐室數與軸對應未查得。'},
maneuver:{sources:[4,7],level:'本艦',rudders:2,rudders_enlarged:'1934–36',max_rudder_deg:30,tactical_diameter_m:null,hard_over_s:null,turn_rate_deg_s:null},
main:{sources:[1,6,8],level:'同級',gun:'四一式 36 cm/45',caliber_mm:356,barrels_per_turret:2,
turrets:[{id:'1',position:'前',axis_deg:0,train:'±150°'},{id:'2',position:'前・背負',axis_deg:0,train:'±150°'},{id:'3',position:'中部（Q 塔，煙囪後）',axis_deg:180,train:'兩舷各自正橫前 60° 至正後方；俯角約 10° 以下不能直射正後',layout_level:'推定'},{id:'4',position:'後',axis_deg:180,train:'±150°'}],
elevation_deg:[-5,43],rotation_deg_s:3,elevation_deg_s:5,loading_deg:[-5,20],nominal_rpm:2,propellant_kg:142.3,actual_safe_arcs:null,
conflicts:['NavWeaps 通則列中部炮塔兩舷各 30°–150°；金剛級 Q 塔註腳另列至正後方，本檔採註腳'],
shells:[{type:'九一式徹甲彈',kg:673.5,muzzle_m_s:[770,775]},{type:'三式燒霰彈',kg:622,muzzle_m_s:805,note:'對空／對地，非穿甲'},{type:'零式通常彈',kg:625,muzzle_m_s:805,max_range_m:28025}],
ap:{projectile:'九一式徹甲彈',table_columns:['range_m','elevation_deg','impact_m_s','fall_deg'],table:[[5000,2.6,670,3.5],[10000,6.1,576,7.5],[15000,9.9,510,12.4],[20000,14.4,459,18.9],[25000,20,420,27.5],[30000,28.7,414,35.9]],max:{range_m:35450,elevation_deg:43},flight_s:null}},
ammunition_night:{sources:[2,3],level:'本艦',
n1:'11-13：01:10 令備三式彈，01:42 改換一式徹甲彈。發射一式徹甲 27、三式 22、零式 8 發。',
n2:'11-14／15：炮內預裝三式彈並用三包裝藥（正常四包），各炮揚彈處備 6–10 發。連續射擊換回徹甲彈估計需 3–5 分鐘。',
fired_at_south_dakota:{total:117,type3:68,type0:22,type1_ap:27},
note:'命中南達科他者多為不穿甲的岸轟彈，僅一發徹甲彈在其三號炮座爆炸。'},
secondary:{sources:[5,6,7,9],level:'本艦',gun:'四一式 15.2 cm/50',casemates:14,casemates_per_side:7,removed:'最前一對於 1934–36 移除封板',count_nov1942_level:'推定',elevation_max_deg:30,train_approx_deg:70,rpm:[5,6],shell_kg:45.36,muzzle_m_s:[850,855],max_range_m:19500,actual_safe_arcs:null},
dual_purpose:{sources:[5,7,10],level:'本艦',gun:'八九式 12.7 cm/40',twin_mounts:4,shell_kg:23.45,muzzle_m_s:[700,725],rpm:[14,8],elevation_deg:[-7,90],train_deg_s:[6,7]},
aa:{sources:[2,5,7,11],level:'本艦（1936 年數）',twin_25mm:10,guns_25mm:20,count_nov1942:null,mg_13mm:null,rpm_effective:[110,120],muzzle_m_s:900,
note:'1942-05-11 佐世保將 7、8 號機銃移至前煙囪附近；英文頁稱「增設」，數量變化未明。1942 年 7 月吳另有防空強化，細節不明。13.2 mm 機槍同級曾有 4–8 座雙聯，本艦 1942 年數量未查得。'},
torpedoes:{sources:[6,7],level:'本艦',tubes:0,rounds:0,range_m:null,note:'第二次改裝全數拆除，確認。'},
armor_mm:{sources:[4,5,6,7,8],level:'同級',belt:203,belt_lower:76,deck:{class_listed:102,alt:[120,80],lundgren_added_middle_deck_cnc:63.5},barbette:343,turret:{face:254,side:254,roof:152},conning_tower:{side:254,roof:76},casemate:149,transverse_bulkhead:{diagonal:[127,203],ends:229,level:'同級（兩次大戰間）'},
lundgren:'Lundgren 另述主帶為 75 VC，3、4 號炮塔旁加 124 VC；前部炮塔未加厚。',
conflicts:['炮塔正面日文本艦頁作 250','甲板 102／120–80 兩說','主帶 203 KC 與 Lundgren 75＋124 VC 描述不同部位，未合併']},
subdivision:{sources:[4,6,8],level:'同級',bulges:true,bulge_fitted:'第一次改裝',exact_compartment_count:null,watertight_connections:null,named_compartments:['舵機室 89','液壓泵室 42（3 處）']},
sensors:{sources:[2,5,6,7],level:'本艦',radar:null,radar_note:'原定裝二一號電探，出航時未裝；1942 年 8 月裝設之說有爭議。英文頁所列 21／13／22 號為榛名後期資料，不採用。',
searchlights:null,searchlight_note:'第二夜約 6,000 m 照射南達科他。110 cm × 3 之說未能開啟原文，待核。',fire_control:'九四式一號射擊盤（1939–40 換裝）',rangefinder_m:10,rangefinder_level:'同級（前桅頂）',directors:null},
aircraft:{sources:[2,5],level:'本艦',catapults:1,aircraft:3,types:'1942-07-14 起零式水偵 1、零式觀測機 2（日文頁作 6 月 25 日）',night_of_battle:null},
battle_n2:{sources:[2,3,4,5,7],level:'本艦',
hits:[{by:'傳統／美國戰略轟炸調查（堀志）',in16:9,in5:40},{by:'李少將報告',in16:8,in5:null},{by:'Lundgren 依林氏草圖經池田轉引',in16:20,in5:17},{by:'小林',in16:20,in5:'10 餘'}],
hits_note:'Lundgren 認為其中 7 發先入水再命中，美方觀測記為未中；1992 年 Ballard 調查拍到 3 處彈痕。',
rudder:['TROM：舵卡於右 10°','日文頁：面舵 10 度固定','Lundgren 損傷分析：右舵約右 10°，左舵向內約 80°；約 01:07 艦底近失彈所致，第 15 彈使舵機室進水','Lundgren 交戰註 37：右舵右 12°，左舵右 85°'],
flooding:'右舷主機室漸進進水並右傾；後注水彈藥庫，傾斜加大後左舷主機室亦進水。自由液面造成負穩心高。舵機室 02:49 全淹（TROM）。',
sinking:{times:['03:25 當地（TROM、英文頁）','03:23（Lundgren）','01:25 日本時間／03:25 當地（Lundgren 損傷分析）','01:23 日本時間（日文頁）'],capsize:['向左（TROM、Lundgren）','向右（英文頁）'],position:['09°05′S 159°42′E，薩沃島西北 7.5 浬（TROM）','薩沃島 265° 方向 11 浬（Lundgren、日文頁）']},
casualties:{killed:[212,209],rescued:['1,098 人另艦長與副長（TROM）','軍官 61、士兵 1,031（Lundgren 交戰）','軍官 69、士兵 1,031（Lundgren 損傷分析）']},
fire_on_south_dakota:'00:52 開火，00:54 暫停，約 01:00 再射（Lundgren 原時間標示）。瞭望報稱首輪命中艦橋，聲稱 10 發 14 吋命中。'},
sources:src}
fs.writeFileSync('outputs/Kirishima-1942.json',JSON.stringify(d,null,2))
const ref=(...ids)=>ids.map(i=>'<a href="'+src[i-1].url+'">['+i+']</a>').join(' ')
const tag=t=>'<i class="lv">'+t+'</i>'
const rows=a=>a.map(x=>'<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>').join('')
let html=`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>霧島｜1942 年 11 月艦艇檔案</title>
<style>*{box-sizing:border-box}body{background:#1d0f12;color:#f1e6e3;font:16px/1.75 system-ui,sans-serif;max-width:1080px;margin:auto;padding:3vw}small,a{color:#f0a99a}h1{font-size:clamp(28px,5vw,48px);margin:10px 0}h2{margin:32px 0 8px;border-top:1px solid #5d3a3e;padding-top:18px}article{background:#33191d;padding:18px;border-radius:12px}b,output{color:#ffd58a}svg{width:100%;display:block}table{width:100%;border-collapse:collapse}td,th{padding:8px;text-align:left;border-bottom:1px solid #553236;vertical-align:top}th{color:#e9b8ae}input{width:100%;accent-color:#ffd58a}button{padding:7px;background:#562c31;color:white;border:0;margin:4px;cursor:pointer}nav{display:flex;gap:15px;flex-wrap:wrap}p{margin:10px 0}li{margin:6px 0}.lv{font-style:normal;font-size:13px;border:1px solid #a86d66;border-radius:4px;padding:0 5px;margin-left:4px;color:#f0c3b8}@media(max-width:600px){td,th{padding:4px;font-size:13px}}@media print{body{background:white;color:#2b1518}article{print-color-adjust:exact;color:white}a,small,b,th{color:#7a3a33}table,article{break-inside:avoid}}</style>
<small>艦艇資料庫　02　／　大日本帝國海軍　·　第一、二次瓜島夜戰　·　1942.11.13／14–15</small>
<h1>霧島　Kirishima</h1>
<nav><a href="#shape">外型</a><a href="#battery">射界</a><a href="#shell">火炮與彈種</a><a href="#armor">防護</a><a href="#turn">動力與操舵</a><a href="#sense">觀測</a><a href="#battle">第二夜損傷</a><a href="#src">史源</a></nav>
<p>金剛級四號艦。兩夜均參戰，第二夜為近藤信竹中將射擊隊主力，遭華盛頓號擊傷後自沉。標籤：${tag('本艦')} 霧島本身紀錄、${tag('同級')} 金剛級資料、${tag('推定')} 研究推論。${d.config}</p>
<article>標準排水量 <b>31,980 t</b>　滿載 <b>39,141 t</b>　全長 <b>222.65 m</b>　寬 <b>31.02 m</b>（含突出部）　設計航速 <b>29.8 節</b> ${tag('本艦')}<br>吃水 9.72 或 10.29 m、編制 1,303 或 1,318 人，來源不一，並列保留。當晚實際載重與在艦人數待考。${ref(5,6,7)}</article>
<h2 id="shape">01　外型與建模依據</h2>
<article><svg viewBox="0 0 940 210"><g fill="#a68a8c" stroke="#e5cfcf" stroke-width="1.5">
<path d="M32 138L180 146H894L872 177H84Z"/><path d="M250 146V118H330V100H640V122H720V146Z"/>
<path d="M300 112V60H318V30H352V12H366V30H378V60H392V112Z M440 104V58H478V104Z M520 104V66H556V104Z"/>
<path d="M150 146V126H210L222 146Z M226 118V98H284V118Z M590 122V104H646V122Z M738 146V126H796L808 146Z"/>
<path stroke-width="6" d="M160 134L90 126M234 106L166 98M640 112L708 104M786 134L852 126"/><path fill="none" d="M358 12V2M740 120V70M690 118L760 112"/>
${[400,486,620,668].map((x,i)=>'<rect x="'+x+'" y="'+(124+i%2*6)+'" width="24" height="12"/>').join('')}</g>
<path d="M18 177H920" stroke="#e8968a"/><g fill="#f1e0dd" font-size="17"><text x="112" y="78">1、2 號塔 · 背負式</text><text x="300" y="8">塔式艦橋</text><text x="560" y="88">3 號塔</text><text x="742" y="90">4 號塔</text><text x="369" y="202">左舷示意　艦艏朝左</text></g></svg>
依改裝後配置重繪，垂直比例放大，不提供肋位。建模重點：高聳的塔式艦橋、兩根煙囪、煙囪後方的 3 號塔、3 號塔後方的彈射器、舷側一列 15.2 cm 炮郭與防雷突出部。炮塔配置為 ${tag('推定')}，依射界分類與「彈射器位於 3 號塔後方」的記載推得。${ref(1,8)}</article>
<h2 id="battery">02　主炮水平迴旋檢視</h2>
<article><p>艦艏 000°，右舷 090°，艦艉 180°。拖曳改變相對方位。<b>綠色表示落在名義機械範圍，灰色表示超界。</b>${tag('同級')}</p>
<svg viewBox="0 0 850 330"><g transform="translate(177 160)"><circle r="126" fill="#1d0f12" stroke="#93605d"/><path d="M0 -123V123M-123 0H123" stroke="#5a3a3c"/><path d="M0 -96Q20 -60 15 64Q10 96 0 96Q-10 96 -15 64Q-20 -60 0 -96" fill="#8e7375"/><g id="aim"></g><g font-size="16" fill="white"><text x="-16" y="-133">000°</text><text x="132" y="5">090°</text><text x="-16" y="149">180°</text><text x="-176" y="5">270°</text></g></g><g id="arcs" transform="translate(400 30)"></g></svg>
<input id="bearing" type="range" min="0" max="359" value="90" aria-label="相對方位"><output id="answer"></output><br>
${[0,20,45,90,135,160,180,270].map(n=>'<button onclick="change('+n+')">'+n+'°</button>').join('')}
<p>1、2、4 號塔各向左右約 150°。3 號塔依金剛級註腳，兩舷各自正橫前 60°（相對 030°）起算至正後方；仰角約 10° 以下不能直射正後。NavWeaps 通則另列中部炮塔 30°–150°，屬衝突值。本圖只算機械可達性，不含爆風與上層建築遮蔽。${ref(1)}</p></article>
<h2 id="shell">03　火力與彈種</h2>
<table><tr><th>項目</th><th>主炮 四一式 36 cm/45</th><th>副炮 15.2 cm/50</th><th>高角炮 12.7 cm/40</th></tr>
<tr><td>配置</td><td>4 座雙聯，共 8 門 ${tag('同級')}</td><td>炮郭 14 門，每舷 7 ${tag('本艦')}</td><td>雙聯 4 座 ${tag('本艦')}</td></tr>
<tr><td>射速</td><td>名義 2 發／分</td><td>有效 5–6 發／分</td><td>初期 14、持續 8 發／分</td></tr>
<tr><td>俯仰</td><td>−5° 至 43°，旋轉 3°／秒、俯仰 5°／秒，裝填角 −5° 至 20°</td><td>最大 30°，人力操作</td><td>−7° 至 90°，旋轉 6–7°／秒</td></tr>
<tr><td>水平射界</td><td>見上圖</td><td>以各炮郭為中心約 ±70°，逐門另核</td><td>逐座待核</td></tr>
<tr><td>彈重與初速</td><td>九一式徹甲 673.5 kg，770–775 m/s</td><td>45.36 kg，850–855 m/s，30° 射程 19,500 m</td><td>23.45 kg，700–725 m/s</td></tr></table>
<p>${ref(1,5,7,9,10)}　15.2 cm 炮最前一對已於 1934–36 移除封板。金剛另於 1943–44 再減，故 1942 年 11 月仍為 14 門 ${tag('推定')}。</p>
<table><tr><th>距離 m</th><th>仰角 °</th><th>末速 m/s</th><th>落角 °</th></tr>${d.main.ap.table.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}<tr><td>35,450</td><td>43</td><td>—</td><td>—</td></tr></table>
<p>九一式徹甲彈射表，來源未列飛行時間，資料檔保留空值，不可自行內插。${ref(1)}</p>
<article><b>兩夜的彈種</b>${tag('本艦')}<p>第一夜：01:10 令備三式彈，01:42 改換一式徹甲彈。共發射一式徹甲 27、三式 22、零式 8 發。</p>
<p>第二夜：炮內預裝岸轟用三式燒霰彈，裝藥三包（正常四包），各炮揚彈處備 6–10 發。連續射擊換回徹甲彈估計需 3–5 分鐘。對南達科他共射 117 發：三式 68、零式 22、一式徹甲 27。命中多為不穿甲的岸轟彈，僅一發徹甲彈在其三號炮座爆炸。遊戲可把「換彈延遲」作為日方岸轟任務被打斷的代價。${ref(2,3)}</p></article>
<p><b>近程防空</b>　25 mm 九六式雙聯 10 座（20 門）為 1936 年數 ${tag('本艦')}。1942 年 5 月佐世保移設 7、8 號機銃，7 月吳另有防空強化，1942 年 11 月確數未明。13.2 mm 機槍數量未查得。${ref(2,7,11)}</p>
<p><b>魚雷</b>　無發射管、攜行 0 枚。第二次改裝全數拆除，已確認。${ref(6,7)}</p>
<h2 id="armor">04　裝甲與水下防護</h2>
<p>單位 mm，多為艦級名義值 ${tag('同級')}。金剛級原為巡洋戰艦，防護遠弱於 16 吋炮彈，近距離時主帶與炮座皆可被貫穿。${ref(4,5,6,7,8)}</p>
<table>${rows([['主裝甲帶','203 KC，下緣 76。Lundgren 另述主帶 75 VC，3、4 號塔旁加 124 VC，部位不同，不合併'],['甲板','同級表 102；英文頁 120–80；Lundgren 述中甲板加 63.5 CNC'],['炮塔／炮座','正面與側面 254（日文本艦頁正面作 250）、頂 152；炮座 343。前部炮塔未加厚'],['司令塔','側 254、頂 76'],['炮郭','149'],['橫向裝甲','斜向艙壁 127–203，端部 229（兩次大戰間同級）']])}</table>
<article>第一次改裝加裝防雷突出部。水密分艙的完整描述未查得，僅知舵機室 89 號、液壓泵室 42 號（3 處）等艙號。首版可沿用 BB-56 做法：各主機室獨立受損，但加入第二夜所見的漸進進水、注水反傾與自由液面失穩。${ref(4,6,8)}</article>
<h2 id="turn">05　動力與操舵</h2>
<p>艦本式口號重油專燒鍋爐 8 座、艦本式減速渦輪 4 組、4 軸，設計 136,000 匹馬力、29.8 節。1936-04-27 試航 136,940 匹、29.8 節 ${tag('本艦')}。英文艦級頁「11 座鍋爐」是榛名的數字，不適用。1940 年完成中壓渦輪改良。${ref(5,6,7)}</p>
<p>雙舵，1934–36 換大型舵，正常最大舵角 30°。鍋爐室數、軸系對應、戰術直徑及轉舵時間均未查得，資料檔保留空值。由主機室記載推定至少四個主機室 ${tag('推定')}。${ref(4,7)}</p>
<h2 id="sense">06　觀測與夜戰條件</h2>
<table>${rows([['雷達','無。原定裝二一號電探但出航時未裝；8 月裝設之說有爭議。英文頁所列 21／13／22 號為榛名後期資料，不採用 '+tag('本艦')],['射擊指揮','九四式一號射擊盤（1939–40 換裝）'+tag('本艦')+'；前桅頂 10 m 測距儀 '+tag('同級')+'；其他指揮所待核'],['探照燈','第二夜約 6,000 m 照射南達科他 '+tag('本艦')+'。110 cm × 3 之說未能取得原文，待核'],['水上機','彈射器 1、機 3；1942-07-14 起零式水偵 1、零式觀測機 2（日文頁作 6 月 25 日）。當晚搭載未確認']])}</table>
<p>沒有雷達，代表霧島只能靠瞭望、照明與炮焰辨識目標。對遊戲而言，日方觀測模型應以目視距離、月落與探照燈為主。${ref(2,5,6,7)}</p>
<h2 id="battle">07　第二夜損傷紀錄</h2>
<table><tr><th>來源</th><th>16 吋命中</th><th>5 吋命中</th></tr>${d.battle_n2.hits.map(h=>'<tr><td>'+h.by+'</td><td>'+h.in16+'</td><td>'+(h.in5??'未列')+'</td></tr>').join('')}</table>
<p>${d.battle_n2.hits_note}${ref(3,4,5)}</p>
<p><b>舵</b>　各說不一：${d.battle_n2.rudder.join('；')}。${ref(2,3,4,5)}</p>
<p><b>進水</b>　${d.battle_n2.flooding}${ref(2,3,4)}</p>
<p><b>沉沒</b>　時間：${d.battle_n2.sinking.times.join('；')}。翻覆方向：${d.battle_n2.sinking.capsize.join('；')}。位置：${d.battle_n2.sinking.position.join('；')}。戰死 212 或約 209 人；獲救 ${d.battle_n2.casualties.rescued.join('；')}。${ref(2,3,4,5,7)}</p>
<p><b>對南達科他射擊</b>　${d.battle_n2.fire_on_south_dakota}時間依來源原文，尚未與第二夜頁面主鐘對齊。${ref(3)}</p>
<h2 id="src">08　資料來源與後續核對</h2><ol>${src.map(x=>'<li><a href="'+x.url+'">'+x.title+'</a></li>').join('')}</ol>
<p>Navypedia 金剛級頁在研究時回應錯誤，本檔未採用其數字。待查：垂線間長、戰術直徑、鍋爐室與主機室數、軸系對應、主炮飛行時間、1942 年 11 月 25 mm 與 13.2 mm 確數、探照燈數與口徑、指揮所及測距儀配置。查核日期 2026-12-23。</p>
<script>
const T=[[0,150,0],[0,150,0],[180,150,1],[180,150,0]]
function ok(v,i){let r=((v%360)+360)%360;if(T[i][2])return r>=30&&r<=330;return Math.abs((r-T[i][0]+540)%360-180)<=T[i][1]}
function change(v){v=Number(v);document.getElementById('bearing').value=v;let count=0,a='',b=''
T.forEach((t,i)=>{let g=ok(v,i),c=g?'#90e6ba':'#9d8c8d';if(g)count+=2
a+='<g transform="translate(0 '+[-58,-36,22,58][i]+') rotate('+(g?v:t[0])+')" fill="'+c+'"><circle r="7"/><path d="M-3 0v-19 M3 0v-19" stroke="'+c+'" stroke-width="2"/></g>'
let seg=t[2]?'M33 22H362':(t[0]?'M33 22H362':'M0 22H164 M230 22H395')
b+='<g transform="translate(0 '+(26+i*70)+')"><text fill="'+c+'" font-size="20" y="0">'+['1 號　前塔','2 號　前高塔','3 號　中部 Q 塔','4 號　後塔'][i]+'　'+(g?'可轉向':'超出範圍')+'</text><path d="M0 22H395" stroke="#5d3c3f" stroke-width="10"/><path d="'+seg+'" stroke="'+c+'" stroke-width="9"/><circle cx="'+v/360*395+'" cy="22" r="7" fill="#ffd58a"/></g>'})
document.getElementById('aim').innerHTML=a+'<path transform="rotate('+v+')" stroke="#ffd58a" stroke-width="3" d="M0 -100V-125"/>'
document.getElementById('arcs').innerHTML=b+'<text y="300" fill="#dcbcb6" font-size="15">0°　　　　　　　　　180°　　　　　　　　360°</text>'
document.getElementById('answer').textContent='相對方位 '+v+'°　／　名義可指向 '+count+' 門主炮'}
document.getElementById('bearing').oninput=e=>change(e.target.value);change(90)
</script></html>`
fs.writeFileSync('outputs/Kirishima-1942.html',html)
const document={getElementById:id=>({})};eval(html.split('<script>')[1].split('</script>')[0]+';for(let i=0;i<360;i++)change(i)')
// 自我檢查：射界與已知方位
const chk=(v,n)=>{let c=0;for(let i=0;i<4;i++)if(ok(v,i))c+=2;if(c!==n)throw new Error('射界錯誤 '+v+'° 得 '+c+' 應為 '+n)}
chk(0,4);chk(20,4);chk(45,8);chk(90,8);chk(160,4);chk(180,4);chk(200,4);chk(330,8);chk(340,4)
console.log('Kirishima-1942 ok')
