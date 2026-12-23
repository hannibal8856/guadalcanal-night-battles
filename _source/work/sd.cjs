// 南達科他號 BB-57 1942 年 11 月艦艇檔案產生器。輸出 outputs/BB57-1942.json 與 .html。
// 層級：本艦、同級、推定。時間：原文時間保留；戰損報告、Lundgren、海軍情報局戰鬥紀要比本專案主鐘快 1 小時。
const fs=require('fs'),prof=require('./profile/render.cjs')
const src=[
['艦船局戰損報告 No. 57・南達科他號炮擊損傷（1942-11-14/15）','https://www.ibiblio.org/hyperwar/USN/rep/WDR/U.S.S.%20SOUTH%20DAKOTA%20(BB-57),%20GUNFIRE%20DAMAGE%20-%20Battle%20of%20Guadalcanal,%20November%2014-15,%201942.pdf'],
['海軍歷史中心・快速戰艦作戰經驗','https://ibiblio.org/hyperwar/NHC/OpExpFastBBs/OpExpFastBBs.htm'],
['英文維基・USS South Dakota (BB-57)','https://en.wikipedia.org/wiki/USS_South_Dakota_(BB-57)'],
['英文維基・南達科他級（轉引 Garzke & Dulin、Friedman）','https://en.wikipedia.org/wiki/South_Dakota-class_battleship_(1939)'],
['NavWeaps・16 吋 Mk 6','https://www.navweaps.com/Weapons/WNUS_16-45_mk6.php'],
['NavWeaps・5 吋 Mk 12','https://www.navweaps.com/Weapons/WNUS_5-38_mk12.php'],
['NavWeaps・40 mm 波佛斯','https://www.navweaps.com/Weapons/WNUS_4cm-56_mk12.php'],
['History of War・南達科他級','https://www.historyofwar.org/articles/weapons_south_dakota_class_battleships2.html'],
['Lundgren・第二夜戰艦交戰','https://www.navweaps.com/index_lundgren/bbActionGuadalcanal.php'],
['Lundgren・南達科他號損傷分析','https://www.navweaps.com/index_lundgren/South_Dakota_Damage_Analysis.php'],
['海軍情報局戰鬥紀要・瓜島海戰第三部','https://www.ibiblio.org/hyperwar/USN/USN-CN-Guadalcanal/USN-CN-Guadalcanal-3.html'],
['英文維基・Naval Battle of Guadalcanal','https://en.wikipedia.org/wiki/Naval_Battle_of_Guadalcanal'],
['Warfare History Network・瓜島戰艦夜戰','https://warfarehistorynetwork.com/article/night-battleship-action-off-guadalcanal/'],
['DANFS・南達科他號（ibiblio 轉錄）','https://www.ibiblio.org/hyperwar/USN/ships/dafs/BB/bb57.html'],
['漢普頓錨地海軍博物館・戰艦之夜','https://hamptonroadsnavalmuseum.blogspot.com/2019/11/november-15-1942-night-of-battleships.html']
].map(([title,url],i)=>({id:i+1,title,url}))
const tl=[
['0000','13.5 浬於薩沃島東南，航向 270，南達科他為縱隊第二艦，在華盛頓號之後。',[1]],
['0007','於薩沃島以東約 18,000 碼發現三艦（Lundgren：0008，真方位 330°、18,300 碼）。',[1,9]],
['0014','旗艦以艦際無線電准許開火。',[9]],
['0016','華盛頓號開火，南達科他約一分鐘後跟進。',[11]],
['0018','主炮向第二艦開火，距離約 15,700 碼（Lundgren：0017 對敷波，副炮對浦波）。',[1,9]],
['0024','目標自雷達消失，轉移目標射擊五輪。',[1]],
['0033','停火時，射擊震動引發連串電力故障，艦後半部逐步斷電。原因：3 號塔向艉射擊的震動使自動匯流排切換開關誤閉，第 4、2 號配電盤異相並聯，發電機斷路器接連跳脫。',[1]],
['0035','南達科他以無線電問華盛頓號是否安好。',[9]],
['0036','短路隔離，電力恢復，僅 5 吋 6、8 號炮座較晚修復。1、2 號塔 440 伏特電源始終未斷。轉向避開兩艘受損美驅逐艦，再取基準航向 300°。',[1]],
['0040','1、2 號塔向薩沃島附近目標射擊。',[1]],
['0041','SG 雷達失效至 0046（戰鬥紀要：SC 於 0041 失效，SG 於 0047 恢復，兩說不同）。',[1,11]],
['0042','3 號塔向艉射擊，爆風點燃艦艉水上機；下一輪齊射把兩架吹落海，大部分火勢熄滅。',[1,9]],
['0045','艦艉目標爆炸，主炮停火；戰損報告與戰鬥紀要認為可能是綾波。',[1,11]],
['0048','遭敵縱隊第二艦四具探照燈照射，約 30 秒後遭炮擊；第三艦接手照射。Lundgren 認為此時照射者為長良或川內，愛宕開燈在 0100。',[1,9]],
['0049','李少將問南達科他是否安好，回覆「一切似乎正常」；0054 旗艦收到。',[9]],
['0102','華盛頓號以艦際無線電令其靠攏，對方確認。',[9]],
['0105','敵方停止命中。',[1]],
['0107','旗艦發出航向 180，未獲確認。',[9]],
['0108','所有目標消失，停火，撤往會合點。',[1]],
['0110','全速以 235° 脫離。',[9]],
['0119','李少將找不到南達科他。',[9]],
['0155','火勢撲滅。',[11]]]
const shift=t=>{let h=+t.slice(0,2)-1;if(h<0)h+=24;return String(h).padStart(2,'0')+':'+t.slice(2)}
const d={id:'USS_BB57_194211',ship:'USS South Dakota',class:'South Dakota (1939)',date:'1942-11-14/15',
scope:'第二次瓜島夜戰。null 表示未知或不適用，並非零。方位自艦艏順時針量起。level：本艦、同級、推定。',
time_basis:'戰損報告、Lundgren、海軍情報局戰鬥紀要比本專案主鐘快 1 小時：Lundgren 所記 0100 華盛頓號向霧島開火、0058 月落，即主鐘 00:00、23:58。main_clock 欄為減 1 小時換算。英文維基、Warfare History Network、漢普頓錨地博物館使用主鐘。',
pre_battle:{sources:[2,3],level:'本艦',events:['1942-09-06 於東加塔布 Lahai 水道觸未標示礁石，約 150 呎船殼受損，由 Vestal 號臨時修補','09-23–28 修理（推定珍珠港），同期防空武裝更換','10-26 聖塔克魯茲海戰：炸彈命中 1 號塔頂未貫穿；破片傷及 2 號塔炮管（維基作中、左炮，作戰經驗作中、右炮）','10-30 與馬漢號碰撞，11-01–06 於努美阿修理']},
hull:{sources:[1,3,4],level:'本艦',length_m:207.4,waterline_m:203,waterline_level:'同級',beam_m:32.97,standard_design_t:35000,
conflicts:['平均吃水：8.69 m（28 呎 6 吋，戰損報告，標準排水量）／10.69 m（維基）／10.65 m（艦級正文，滿載）／11.02 m（艦級資訊框）','排水量：標準 37,970 短噸、滿載 44,519 t（維基、History of War）；艦級另列設計 35,412、1942 年 37,682（印第安納號數字）；作戰經驗列晚期 46,200'],
complement:{peacetime:1793,wartime_approx:2500,flag_staff:null},flagship:'作為艦隊旗艦建造：司令塔多一層，5 吋雙聯少兩座'},
power:{sources:[2,4],level:'同級',boilers:8,boiler_type:'Babcock & Wilcox 三鼓式，600 psi，850 °F',turbine_sets:4,turbine_maker:'GE',shafts:4,outboard_shafts_in_skegs:true,shp:130000,overload_shp:135000,design_kn:27.5,listed_kn_alt:27.8,trial_kn:null,
electric:{turbo_generators:7,tg_kw:1000,diesel_generators:2,diesel_kw:200},engine_rooms:null,shaft_assignment:null,
note:'北卡羅來納級內軸在雙尾鰭內，南達科他級為外軸在尾鰭內，不可互換。唯一試航數字為阿拉巴馬號 1945 年 27.08 節（42,740 t）。'},
maneuver:{sources:[],level:null,rudders:null,tactical_diameter_m:null,hard_over_s:null,turn_rate_deg_s:null},
main:{sources:[3,5],level:'同級',gun:'Mk 6',caliber_mm:406.4,length_calibers:45,barrels_per_turret:3,
turrets:[{id:'I',axis_deg:0,min_deg:-2},{id:'II',axis_deg:0,min_deg:0,night_usable_guns:1,note:'聖塔克魯茲破片損傷，兩門未用（本艦）'},{id:'III',axis_deg:180,min_deg:-2}],
max_deg:45,train_each_side_deg:150,rotation_deg_s:4,elevation_deg_s:12,reload_elevation_deg:5,nominal_rpm:2,gun_spacing_in:117,actual_safe_arcs:null,
ap:'Mk 8，2,700 磅，與 BB-56 同表，見 BB56-1942.json',
stowage_rounds:{I:404,II:525,III:404,total:1333},night_fired:{level:'本艦',rounds:115,salvos:23,turret_III_only_salvos:9},
blast_note:'3 號塔向艉射擊兩度造成自傷：點燃並吹落水上機，震動觸發電力故障（本艦）'},
secondary:{sources:[1,2,4,6],level:'本艦',gun:'Mk 12',mount:'Mk 28 Mod 0',caliber_mm:127,length_calibers:38,twin_mounts:8,guns:16,sister_twin_mounts:10,shield_mm:51,
elevation_limits_deg:[-15,85],rotation_deg_s:25,elevation_deg_s:15,rounds_per_gun_design:450,train_each_side_approx_deg:80,arcs_level:'推定（戰艦舷側炮座通則）',per_mount_limits:null},
aa:{sources:[1,3,4,7],level:'推定',quad_40mm:4,quad_1_1in:5,guns_20mm:null,mg_50cal:null,
evidence:'戰損報告記有 1.1 吋 4 號炮座、Mk 45 指揮儀與彈夾室，另有 40 mm 2 號炮座、肋位 73 右舷 40 mm 炮座（遭本艦 1、2 號塔爆風毀損）及 40 mm 指揮儀；故 1.1 吋未全拆，40 mm 已裝。',
conflicts:['完工（1942-03）：1.1 吋 7 座四聯、20 mm 16、.50 8（艦級頁）；維基另稱完工即有 40 mm 四聯 7 座、20 mm 34，疑為後期配置誤植','1942-09 改裝：維基（Evans）稱拆 1.1 吋、加 40 mm 四聯 4 座與 20 mm 22；艦級頁（Garzke & Dulin）稱 1.1 吋減為 5 座、加 40 mm 四聯 4 座、拆 .50','20 mm：約 16／約 38（16＋22，推定）／34 三說','.50 機槍：艦級頁稱 9 月拆除，維基稱 11 月再裝 8 挺'],
bofors:{elevation_deg:[-15,90],elevation_deg_s:24,train_deg_s:26,practical_rpm_per_barrel:[80,90]}},
torpedoes:{sources:[3,4],level:'同級',tubes:0,rounds:0,range_m:null,note:'所有武裝清單均無魚雷'},
armor_mm:{sources:[1,4,5,8],level:'同級',belt:310,belt_backing_sts:22,belt_inclination_deg:19,belt_type:'內傾式 A 級',lower_belt:[310,25],
transverse_bulkhead:287,transverse_bulkhead_alt:{mm:279,source:8},weather_deck:38,main_deck:[146,154],splinter_deck:16,over_magazines:25,
barbette:{centerline:287,sides:439,confirmed:'戰損報告證實 3 號塔炮座 17.3 吋（439）'},turret:{face:457,face_backing_sts:64,side:241,rear:305,roof:184,roof_grade_conflict:'NavWeaps 作 A 級，艦級頁作 B 級'},conning_tower:406,outer_hull:32},
subdivision:{sources:[4],level:'同級',longitudinal_bulkheads:4,belt_as_third:true,tds_depth_m:5.46,liquid_layers:'外兩層裝液體',design_charge_kg_tnt:317.5,exact_compartment_count:null},
sensors:{sources:[1,2,3],level:'本艦',search:[{type:'SG',count:1,place:'前部上層建築',note:'第二具裝於主桅為戰後改裝'},{type:'SC-1',place:'前桅',note:'天線遭擊落'}],
main_fc:{directors:'Mk 38',count:2,radar:'FC（Mk 3）',level:'同級',night:'僅主炮 2 號指揮儀雷達倖存'},secondary_fc:{directors:'Mk 37',count_min:3,count_inferred:4,radar:'FD（Mk 4）'},searchlights:{named:'36 吋 3 號燈',count:null}},
aircraft:{sources:[1,2,3],level:'本艦',catapults:2,aircraft:3,type:'OS2U 翠鳥',night:'3 號塔爆風點燃，兩架吹落海',conflict:'艦級資訊框作彈射器 1、機 2，疑誤'},
timeline:tl.map(([t,e,s])=>({source_time:t,main_clock:shift(t),event:e,sources:s})),
timeline_usn_sources:['英文維基：約 23:30 斷電、約 23:40 恢復；23:40 水上機起火；午夜前再度震動斷電 5 分鐘；00:05 敵停火；00:08 停火南轉；約 02:00 恢復與華盛頓號無線電聯繫','Warfare History Network：斷電 23:30–23:36；11:58 近藤發現並由愛宕開燈；00:12 李少將准許脫離','英文海戰條目：23:35 右轉避班漢號而成剪影；00:17 未通知李少將即轉離'],
hits:{level:'本艦',table:[{by:'戰損報告',in14:1,in8:18,in6:6,in5_5:0,in5:1,total:'至少 26'},{by:'Lundgren 損傷分析',in14:6,in8:7,in6_5:'13–14（5、5.5、6 吋合計）',total:'26 或 27'},{by:'英文海戰條目（轉引 Lundgren）',in14:6,in8:7,in6:8,in5_5:4,in5:2,total:27},{by:'DANFS',total:42}],
armor_box:'無一彈貫穿裝甲區。第 3、4、17、24、25、26 彈擊中裝甲未穿；第 25 彈嵌入 12.2 吋裝甲艙壁 7–8 吋。',
barbette_III:'第 26 彈（14 吋）穿過艙口圍板，在 3 號塔炮座頂下約 17 吋爆炸，鑿入 1.5 吋並造成艉向 8 呎裂紋；裝甲第二甲板擋下全部破片。之後旋轉不順，但判斷仍可射擊。Lundgren 判為霧島一式徹甲彈，記為 0110。',
type3:'戰損報告稱多數為徹甲彈，因延時引信長而穿出未爆。Lundgren 改判第 23 彈為 14 吋三式彈（穿過 5 吋 3、2 號指揮儀雷達天線與煙囪罩），第 2、11 彈為零式通常彈。',
systems:'所有無線電發射天線及除主炮 2 號指揮儀外的全部雷達失效；SC-1 天線擊落；雷達標圖室全毀起火（第 13–15 彈）；1.1 吋 Mk 45 指揮儀中彈，1.1 吋 4 號炮座與彈夾室全毀。艦長：「SG 與 SC 皆失」。一彈命中水線下，輕微進水，傾斜約 3/4°。',
morning_signal:'0951（11-15）：「已無戰力。3 號塔失效。射控嚴重受損。只剩一具雷達可用。燃油艙破損。」'},
casualties:[{by:'海軍情報局戰鬥紀要',killed:30,wounded:60},{by:'英文海戰條目（Frank、Hammel、Lundgren）',killed:39,wounded:59},{by:'英文維基（無註）',killed:40,wounded:180},{by:'Warfare History Network',killed:'39 具遺體',wounded:null}],
fog_of_war:{sources:[9,11,12,13],level:'本艦',
points:['南達科他在華盛頓號右舷後方，落在其雷達盲區，0045（主鐘 23:45）起僅斷續可見','李少將不知其雷達故障，以為她在更南方','李少將對大型回波（霧島）暫不開火，怕是南達科他，直到日艦照亮南達科他','戰後約 0121 華盛頓號在東南方發現「似是」南達科他的回波；約 0220 另一回波「可能是」格溫號'],
game:'電力故障宜做成連鎖事件：本艦主炮向艉射擊 → 配電盤異相並聯 → 艦後半部斷電 3 分鐘、部分副炮更久、雷達失效 5 分鐘；旗艦只會在無線電回報後得知，回報內容可能是「一切似乎正常」。'},
sources:src}
fs.writeFileSync('outputs/BB57-1942.json',JSON.stringify(d,null,2))
const ref=(...ids)=>ids.map(i=>'<a href="'+src[i-1].url+'">['+i+']</a>').join(' ')
const tag=t=>'<i class="lv">'+t+'</i>'
const rows=a=>a.map(x=>'<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>').join('')
let html=`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>BB-57 南達科他號｜1942 年 11 月艦艇檔案</title>
<style>*{box-sizing:border-box}body{background:#0b1c1a;color:#e2efec;font:16px/1.75 system-ui,sans-serif;max-width:1080px;margin:auto;padding:3vw}small,a{color:#8fdccb}h1{font-size:clamp(28px,5vw,48px);margin:10px 0}h2{margin:32px 0 8px;border-top:1px solid #2f5550;padding-top:18px}article{background:#123430;padding:18px;border-radius:12px}b,output{color:#ffd18a}svg{width:100%;display:block}table{width:100%;border-collapse:collapse}td,th{padding:8px;text-align:left;border-bottom:1px solid #2c4f4a;vertical-align:top}th{color:#a8d8cc}input{width:100%;accent-color:#ffd18a}button{padding:7px;background:#22504a;color:white;border:0;margin:4px;cursor:pointer}nav{display:flex;gap:15px;flex-wrap:wrap}p{margin:10px 0}li{margin:6px 0}.lv{font-style:normal;font-size:13px;border:1px solid #5e9c90;border-radius:4px;padding:0 5px;margin-left:4px;color:#bfe6dc}.t{white-space:nowrap;font-variant-numeric:tabular-nums}@media(max-width:600px){td,th{padding:4px;font-size:13px}}@media print{body{background:white;color:#10302b}article{print-color-adjust:exact;color:white}a,small,b,th{color:#2c6a5e}table,article{break-inside:avoid}}</style>
<small>艦艇資料庫　03　／　美國海軍　·　第二次瓜島夜戰　·　1942.11.14–15</small>
<h1>南達科他號　USS South Dakota</h1>
<nav><a href="#pre">戰前狀態</a><a href="#battery">射界</a><a href="#shell">火炮</a><a href="#armor">防護</a><a href="#power">動力與電力</a><a href="#sense">觀測</a><a href="#timeline">當晚經過</a><a href="#damage">損傷</a><a href="#fog">戰爭迷霧</a><a href="#src">史源</a></nav>
<p>南達科他級（1939）首艦 · BB-57 · 以艦隊旗艦規格建造。當晚為華盛頓號之後的縱隊第二艦，艦長蓋奇上校。標籤：${tag('本艦')} 南達科他本身紀錄、${tag('同級')} 南達科他級資料、${tag('推定')} 研究推論。</p>
<article>全長 <b>207.4 m</b>　寬 <b>32.97 m</b>　設計標準排水量 <b>35,000 t</b>　主炮 <b>9 × 406 mm</b>　副炮 <b>8 座雙聯 127 mm</b> ${tag('本艦')}<br>比華盛頓號短約 15 m，主裝甲帶改為內傾式，旗艦規格多一層司令塔、少兩座副炮。吃水與排水量各來源差異大，並列於 JSON。${ref(1,3,4)}</article>
<article>${prof.svg('ONI-SouthDakota')}
側影依 1943 年美國海軍識別卡 ONI 54-R（第 33 號，南達科他級）描繪，卡上附高度與長度刻度；網點填實、高度線清除後追蹤輪廓。這是同級識別圖 ${tag('同級')}，不是本艦照片：NHHC 只有 1942 年 7 月俯視空拍與 1943 年改裝後斜拍。完整方法見 <a href="profiles.html">艦艇側影集</a>。</article>
<h2 id="pre">01　戰前狀態</h2>
<ul>${d.pre_battle.events.map(e=>'<li>'+e+'</li>').join('')}</ul>
<p>結果：當晚 2 號塔只有一門炮可用，主炮名義 9 門、實際 7 門 ${tag('本艦')}。${ref(2,3,5)}</p>
<h2 id="battery">02　主炮水平迴旋檢視</h2>
<article><p>艦艏 000°，右舷 090°，艦艉 180°。拖曳改變相對方位。<b>綠色表示落在名義機械範圍，灰色表示超界。</b>計數同時列名義與當晚可用門數。${tag('同級')}</p>
<svg viewBox="0 0 850 315"><g transform="translate(177 152)"><circle r="126" fill="#0b1c1a" stroke="#4f8a80"/><path d="M0 -123V123M-123 0H123" stroke="#2f5550"/><path d="M0 -90Q21 -58 15 62Q10 92 0 92Q-10 92 -15 62Q-21 -58 0 -90" fill="#678e87"/><g id="aim"></g><g font-size="16" fill="white"><text x="-16" y="-133">000°</text><text x="132" y="5">090°</text><text x="-16" y="149">180°</text><text x="-176" y="5">270°</text></g></g><g id="arcs" transform="translate(400 64)"></g></svg>
<input id="bearing" type="range" min="0" max="359" value="90" aria-label="相對方位"><output id="answer"></output><br>
${[0,30,90,148,151,180,270].map(n=>'<button onclick="change('+n+')">'+n+'°</button>').join('')}
<p>與 BB-56 相同的 Mk 6 炮塔，各向左右約 150°。3 號塔向艉射擊時，爆風曾點燃本艦水上機，震動並觸發電力故障；遊戲可讓艉向射擊帶來自傷風險。${ref(1,5)}</p></article>
<h2 id="shell">03　火力</h2>
<table><tr><th>項目</th><th>主炮 Mk 6</th><th>副炮 Mk 12</th><th>防空</th></tr>
<tr><td>配置</td><td>406.4 mm／45，3 座三聯；當晚 2 號塔僅 1 門可用 ${tag('本艦')}</td><td>127 mm／38，雙聯 Mk 28 Mod 0 共 8 座 16 門，炮罩 51 mm ${tag('本艦')}</td><td>40 mm 四聯 4 座、1.1 吋四聯 5 座 ${tag('推定')}；20 mm 數量未定</td></tr>
<tr><td>性能</td><td>2 發／分，旋轉 4°／秒、俯仰 12°／秒，−2°（II 為 0°）至 45°</td><td>−15° 至 85°，旋轉 25°／秒，俯仰 15°／秒</td><td>40 mm：−15° 至 90°，實用 80–90 發／分／管</td></tr>
<tr><td>彈藥</td><td>艙載 1,333 發（I 404、II 525、III 404）</td><td>設計每門 450 發</td><td>—</td></tr>
<tr><td>當晚實射</td><td>115 發、23 輪齊射，其中 9 輪僅 3 號塔 ${tag('本艦')}</td><td>未查得</td><td>—</td></tr></table>
<p>穿甲彈 Mk 8 與 BB-56 同表，見<a href="BB56-1942.html#shell">華盛頓號檔案</a>。副炮舷側射界僅有戰艦通則約 ±80° ${tag('推定')}。${ref(4,5,6,7)}</p>
<p><b>防空的根據</b>　${d.aa.evidence}各說：${d.aa.conflicts.join('；')}。${ref(1,3,4)}</p>
<p><b>魚雷</b>　無。${ref(3,4)}</p>
<h2 id="armor">04　裝甲與水下防護</h2>
<p>單位 mm，艦級名義值 ${tag('同級')}。主帶改為內傾 19° 的內裝式，炮座側面 439 已由戰損報告證實。${ref(1,4,5,8)}</p>
<table>${rows([['主裝甲帶','310 A 級，背襯 22 STS，內傾 19°；下帶由 310 漸減至 25'],['橫向艙壁','287（History of War 作 279）'],['甲板','露天 38；主裝甲甲板 146–154；防破片 16；彈藥庫上方 25'],['炮座','中線 287、兩側 439'],['主炮塔','正面 457 B 級加 64 STS、側 241、後 305、頂 184（頂板等級兩說）'],['司令塔／外殼','406／32'],['水下防護','四道縱向艙壁，裝甲帶為第三道；深 5.46 m，外兩層裝液體，設計抵擋 700 磅 TNT']])}</table>
<h2 id="power">05　動力與電力</h2>
<p>Babcock & Wilcox 三鼓式鍋爐 8 座、GE 減速渦輪 4 組、4 軸，設計 130,000 匹馬力（超載 135,000）、27.5 節 ${tag('同級')}。外軸位於尾鰭內，與北卡羅來納級相反。BB-57 試航速度、主機艙配置、舵數與迴轉資料均未查得。${ref(2,4)}</p>
<article><b>電力是當晚的關鍵</b><p>發電：1,000 kW 渦輪發電機 7 部、200 kW 柴油發電機 2 部 ${tag('同級')}。故障並非敵彈造成，而是本艦 3 號塔向艉射擊的震動使自動匯流排切換開關誤閉，第 4、2 號配電盤異相並聯，發電機斷路器接連跳脫。艦後半部斷電約 3 分鐘（原文 0033–0036），5 吋 6、8 號炮座更久；1、2 號塔 440 伏特始終有電。之後另有戰損短路，使全艦內部通訊與射控電源失效約 3 分鐘 ${tag('本艦')}。${ref(1)}</p></article>
<h2 id="sense">06　觀測與射控</h2>
<table>${rows([['水面搜索','SG 一具，前部上層建築；原文 0041–0046 失效 '+tag('本艦')],['對空搜索','SC-1，前桅；天線遭擊落 '+tag('本艦')],['主炮射控','Mk 38 指揮儀 2 座附 FC 雷達 '+tag('同級')+'；戰後僅主炮 2 號指揮儀雷達倖存'],['副炮射控','Mk 37 指揮儀至少 3 座（推定 4）附 FD 雷達'],['探照燈','戰損報告提及 36 吋 3 號燈；總數未查得'],['水上機','彈射器 2、OS2U 翠鳥 3 架；當晚遭本艦爆風燒毀並吹落兩架 '+tag('本艦')]])}</table>
<p>${ref(1,2,3)}</p>
<h2 id="timeline">07　當晚經過</h2>
<p>原文時間取自戰損報告、Lundgren 與戰鬥紀要，比本專案主鐘快 1 小時；換算以 Lundgren 的「0100 華盛頓號向霧島開火、0058 月落」對齊主鐘 00:00、23:58。${ref(1,9,11)}</p>
<table><tr><th>原文</th><th>主鐘</th><th>事件</th></tr>${d.timeline.map(e=>'<tr><td class="t">'+e.source_time+'</td><td class="t"><b>'+e.main_clock+'</b></td><td>'+e.event+' '+ref(...e.sources)+'</td></tr>').join('')}</table>
<p>使用主鐘的來源各說：${d.timeline_usn_sources.join('；')}。${ref(3,12,13)}</p>
<h2 id="damage">08　損傷</h2>
<table><tr><th>來源</th><th>14 吋</th><th>8 吋</th><th>6 吋</th><th>5.5 吋</th><th>5 吋</th><th>合計</th></tr>
<tr><td>戰損報告</td><td>1</td><td>18</td><td>6</td><td>0</td><td>1</td><td>至少 26</td></tr>
<tr><td>Lundgren 損傷分析</td><td>6</td><td>7</td><td colspan="3">13–14（合計）</td><td>26 或 27</td></tr>
<tr><td>英文海戰條目（轉引 Lundgren）</td><td>6</td><td>7</td><td>8</td><td>4</td><td>2</td><td>27</td></tr>
<tr><td>DANFS</td><td colspan="5">未分口徑</td><td>42</td></tr></table>
<p>${d.hits.armor_box}${ref(1)}</p>
<p><b>3 號塔炮座</b>　${d.hits.barbette_III}${ref(1,10)}</p>
<p><b>彈種爭議</b>　${d.hits.type3}${ref(1,10)}</p>
<p><b>系統損失</b>　${d.hits.systems}${ref(1)}</p>
<p><b>次晨電報</b>　${d.hits.morning_signal}${ref(11)}</p>
<table><tr><th>傷亡來源</th><th>陣亡</th><th>受傷</th></tr>${d.casualties.map(c=>'<tr><td>'+c.by+'</td><td>'+c.killed+'</td><td>'+(c.wounded??'未列')+'</td></tr>').join('')}</table>
<h2 id="fog">09　戰爭迷霧</h2>
<article><ul>${d.fog_of_war.points.map(p=>'<li>'+p+'</li>').join('')}</ul><p><b>遊戲設計</b>　${d.fog_of_war.game}${ref(9,11,12,13)}</p></article>
<p>李少將「又聾又啞又瞎」一語出處與時間未能核實，本檔不採用。</p>
<h2 id="src">10　資料來源與後續核對</h2><ol>${src.map(x=>'<li><a href="'+x.url+'">'+x.title+'</a></li>').join('')}</ol>
<p>NavSource、NHHC 與 Navypedia 在研究時無法連線，本檔未採用。待查：試航速度、主機艙與軸系、舵數、戰術直徑、旗艦編制人數、Mk 37 與探照燈數、1942 年 11 月 20 mm 與 .50 確數、16 吋與 5 吋分段發射數。查核日期 2026-12-23。</p>
<script>
const G=[3,1,3]
function change(v){v=Number(v);document.getElementById('bearing').value=v;let n=0,u=0,a='',b=''
;[0,0,180].forEach((axis,i)=>{let ok=Math.abs((v-axis+540)%360-180)<=150;let c=ok?'#90e6ba':'#8a9c98';if(ok){n+=3;u+=G[i]}
a+='<g transform="translate(0 '+[-52,-30,51][i]+') rotate('+(ok?v:axis)+')" fill="'+c+'"><circle r="7"/><path d="M-4 0v-19 M0 0v-19 M4 0v-19" stroke="'+c+'" stroke-width="2"/></g>'
b+='<g transform="translate(0 '+i*78+')"><text fill="'+c+'" font-size="21" y="0">'+['I　前塔','II　前高塔（當晚 1 門）','III　後塔'][i]+'　'+(ok?'可轉向':'超出範圍')+'</text><path d="M0 22H395" stroke="#2f5550" stroke-width="10"/><path d="'+(i<2?'M0 22H164 M230 22H395':'M33 22H362')+'" stroke="'+c+'" stroke-width="9"/><circle cx="'+v/360*395+'" cy="22" r="7" fill="#ffd18a"/></g>'})
document.getElementById('aim').innerHTML=a+'<path transform="rotate('+v+')" stroke="#ffd18a" stroke-width="3" d="M0 -100V-125"/>'
document.getElementById('arcs').innerHTML=b+'<text y="218" fill="#b8d8d0" font-size="15">0°　　　　　　　　　180°　　　　　　　　360°</text>'
document.getElementById('answer').textContent='相對方位 '+v+'°　／　名義 '+n+' 門、當晚可用 '+u+' 門'}
document.getElementById('bearing').oninput=e=>change(e.target.value);change(90)
</script></html>`
fs.writeFileSync('outputs/BB57-1942.html',html)
// 自我檢查：時間換算與射界計數
if(shift('0000')!=='23:00'||shift('0105')!=='00:05')throw new Error('時間換算錯誤')
const document={getElementById:id=>({})};eval(html.split('<script>')[1].split('</script>')[0]+';for(let i=0;i<360;i++)change(i)')
const G=d.main.turrets.map(t=>t.night_usable_guns??3),cnt=v=>[0,0,180].reduce((s,a,i)=>s+(Math.abs((v-a+540)%360-180)<=150?G[i]:0),0)
if(cnt(90)!==7||cnt(0)!==4||cnt(180)!==3)throw new Error('可用門數錯誤')
console.log('BB57-1942 ok')
