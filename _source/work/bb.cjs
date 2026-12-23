const fs=require('fs')
const urls=["https://www.history.navy.mil/content/history/nhhc/research/histories/ship-histories/danfs/w/washington-viii.html","https://www.navypedia.org/ships/usa/us_bb_ncarolina.htm","https://www.navweaps.com/Weapons/WNUS_16-45_mk6.php","https://www.navweaps.com/Weapons/WNUS_5-38_mk12.php","https://npgallery.nps.gov/NRHP/GetAsset/NHLS/82004893_text#page=2","https://chuckhawks.com/treaty_battleships.htm","https://tile.loc.gov/storage-services/service/gdc/gdcosrdmicrofilmpublic/2020666451/2020666451.pdf#page=5","https://scottdavis61.com/bb56.htm","https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/19-N-34000/19-N-34623.html","https://www.history.navy.mil/our-collections/photography/us-navy-ships/battleships/washington-bb-56/19-N-33803.html","https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/19-N-34000/19-N-34627.html","https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/19-N-34000/19-N-34624.html","https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/19-N-33000/19-N-33801.html","https://naval-encyclopedia.com/ww2/us/north-carolina-class-battleships.php","https://www.navweaps.com/Weapons/WNUS_1-1-75_mk1.php","https://en.wikipedia.org/wiki/USS_Washington_%28BB-56%29","https://en.wikipedia.org/wiki/North_Carolina-class_battleship","https://www.historyofwar.org/articles/weapons_north_carolina_class_battleships.html","https://de.wikipedia.org/wiki/North-Carolina-Klasse","https://ja.wikipedia.org/wiki/%E3%83%8E%E3%83%BC%E3%82%B9%E3%82%AB%E3%83%AD%E3%83%A9%E3%82%A4%E3%83%8A%E7%B4%9A%E6%88%A6%E8%89%A6","https://en.wikipedia.org/wiki/Talk:USS_Washington_(BB-56)"]
const sources='美國海軍 DANFS・華盛頓號|Navypedia・北卡羅來納級|NavWeaps・16 吋 Mk 6|NavWeaps・5 吋 Mk 12|美國國家公園署・BB-55 機艙|Chuck Hawks・艦級迴轉資料|美國國會圖書館・雙舵研究引述 BB-56 試驗|華盛頓號戰鬥報告轉錄|19-N-34623 船艉與彈射器|19-N-33803 全艦與水上機|19-N-34627 右後舷 20 mm 炮廊|19-N-34624 後部上層建築|19-N-33801 全艦輪廓|Naval Encyclopedia・水下防護|NavWeaps・1.1 吋炮|華盛頓號改裝年表（二手彙編）|英文維基・北卡羅來納級（轉引 Friedman、Garzke & Dulin）|History of War・北卡羅來納級|德文維基・北卡羅來納級|日文維基・ノースカロライナ級戦艦|英文維基討論頁・BB-56 前甲板 20 mm 疑義'.split('|').map((title,i)=>({id:i+1,title,url:urls[i]}))
const d={id:'USS_BB56_194211',ship:'USS Washington',class:'North Carolina',date:'1942-11-14/15',scope:'第二次瓜島夜戰。null 表示未知或不適用，並非零。方位自艦艏順時針量起。level：本艦、同級、推定。',hull:{sources:[1,2],level:'本艦',length_m:222.1,waterline_m:217.8,beam_m:33,standard_long_t:35000,battle_displacement_t:null,battle_draft_m:null,listed_draft_ft:38,listed_complement:1880},
power:{sources:[1,2,5],boilers:8,turbine_sets:4,shafts:4,shp:121000,listed_kn:27,class_max_kn:28,machinery_rooms:4,boilers_per_room:2,turbines_per_room:1,level:'同級',shaft_assignment:{engine_room_1:'右外軸',engine_room_2:'左外軸',engine_room_3:'右內軸',engine_room_4:'左內軸',sources:[17]},inner_shafts_in_skegs:true,propeller_diameter_m:{outer:4.67,inner:5.067,conflict:'德文維基內外相反'},propeller_blades_nov1942:null,propeller_note:'1942 年 2 月起數度更換螺旋槳，11 月葉數未定；本艦四具青銅槳各約 35,000 磅'},
maneuver:{sources:[6,7],rudders:2,class_estimate:{kn:14.5,tactical_diameter_yd:575,diameter_m:525.78},ship_trial_high_speed_diameter_m:null,hard_over_s:null,turn_rate_deg_s:null,action_report:{level:'本艦',sources:[8],battle_kn:26,max_pitometer_kn:26.6,note:'報告擬在 25–27 節時滿舵規避'}},
main:{sources:[1,3],gun:'Mk 6',caliber_mm:406.4,length_calibers:45,barrels_per_turret:3,turrets:[{id:'I',axis_deg:0,min_deg:-2},{id:'II',axis_deg:0,min_deg:0},{id:'III',axis_deg:180,min_deg:-2}],max_deg:45,train_each_side_deg:150,rotation_deg_s:4,elevation_deg_s:12,reload_elevation_deg:5,nominal_rpm:2,actual_safe_arcs:null,ap:{projectile:'Mk 8',mass_lb:2700,muzzle_m_s:701,table_columns:['range_yd','elevation_deg','flight_s','impact_m_s'],table:[[5000,2.79,6.83,637],[10000,5.99,14.45,579],[15000,9.73,22.94,528],[20000,14.16,32.55,489],[35000,36.18,74.42,466],[40180,45,95.4,467]]}},
secondary:{sources:[2,4],gun:'Mk 12',mount:'Mk 28 Mod 0',caliber_mm:127,length_calibers:38,twin_mounts_per_side:5,train_each_side_approx_deg:80,arcs_level:'同級',arcs:{bow_and_stern_mounts_deg:150,broadside_mounts_deg:80},arcs_sources:[4,17],per_mount_limits:null,actual_safe_arcs:null,rotation_deg_s:25,elevation_deg_s:15,elevation_limits_deg:[-15,85],rpm_per_barrel:[15,22],sample_range_yd:14000,sample_flight_s:35.81,max_range_m:null},
aa:{sources:[1,8,9,11,15,16,21],quad_28mm:4,single_20mm_provisional:40,confirmed_20mm_count:null,bofors_40mm:0,mg_50cal:0,level:'同級／推定',history_20mm:'Friedman（經英文維基轉引）：1942 年初 20 門、9 月 40 門、1943 年 4 月 64 門',history_50cal:'18 → 1942 年初 12 → 6 月 28 → 9 月全拆',doubt:'維基討論頁依航行紀念冊及 1942 年 8 月照片，認為 11 月前甲板 20 mm 可能尚未裝設，40 門或偏高',conflicts:['NavSource 一則說明稱 11 月艉部有 40 mm 四聯裝，疑為 1.1 吋炮誤認','德文維基稱 1942 年夏裝 40 mm，與 Friedman 不符，不採用'],action_report:'戰鬥報告提及 20 mm 環形照門與彈匣受損，未列門數；提及 1.1 吋 5、6 號座及 Mk 45 指揮儀 1、2、5'},
torpedoes:{tubes:0,rounds:0,range_m:null,sources:[1,2]},
armor_mm:{sources:[2,14],belt_top:305,belt_lower_edge:168,belt_inclination_deg:15,belt_backing_sts:19,upper_deck:37,main_deck:[127,140],splinter_deck:[16,19],barbette:[292,406],turret:{face:406,side:249,rear:300,roof:178},secondary:51,conning_tower_sides:[373,406],transverse_bulkhead_candidates:[279,282],transverse_bulkhead_by_source:[{mm:282,source:[19,20]},{mm:279.4,note:'11 吋',source:[18]},{mm:[279,282],note:'同頁兩值',source:[2]},{mm:278,note:'艉部舵機上方',source:[19]}]},
subdivision:{sources:[5,14,17,20],level:'同級',side_protection_layers_class:5,side_layers:'突出部＋五層縱艙；第 3、4 層裝液體，外兩層、最內層及突出部為空艙；端部炮塔旁省去第五層並加裝最多 3.75 吋裝甲',tds_depth_m:5.64,design_charge_kg_tnt:317.5,triple_bottom_m:1.75,tds_plating_mm:[10,10,16,19,11],exact_compartment_count:null,main_transverse_bulkheads:null,watertight_connections:null},
sensors:{sources:[8,16,17],level:'本艦',report_date:'1942-11-27',search:[{type:'SG',note:'主要水面搜索，前桅遮蔽艉向約 60°（NavSource 作 80°）'},{type:'CXAM',note:'陸地回波干擾，效果不佳'},{type:'SC',note:'報告僅一處提及，可能為誤植；Friedman 只列 CXAM 與 SG'}],main_fc:{radar:'FC（Mk 3）',count:2,directors:'Mk 38 主炮指揮儀 2 座'},secondary_fc:{radar:'FD（Mk 4）',directors_inferred:4,note:'報告提及 FD 7、9、10 及副炮指揮儀 3、4；初裝數 Friedman 3 Mk 3＋4 Mk 4，艦級頁 2＋3，相互衝突'},searchlights:null,searchlight_note:'報告僅提及一具 24 吋燈罩破裂；艦級頁稱舯部兩具探照燈改為 1.1 吋炮座。數量與 36 吋口徑未證實',star_shell:'副炮 9 號座及指揮儀 4 發射照明彈'},
ammunition:{sources:[3,4,8],main_stowage_rounds:{I:404,II:525,III:404,total:1333,drill:27,level:'同級'},main_per_gun_approx:148,secondary_per_gun:450,secondary_level:'同級',expended_night:{level:'本艦',main_16in:117,phase1:42,phase2:75,secondary_5in:460,star_shell:62}},sources}
fs.writeFileSync('outputs/BB56-1942.json',JSON.stringify(d,null,2))
let link=i=>'<a href="'+urls[i-1]+'">'+sources[i-1].title+'</a>'
let ref=(...ids)=>ids.map(i=>'<a href="'+urls[i-1]+'">['+i+']</a>').join(' ')
let html=`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>BB-56 華盛頓號｜1942 年 11 月艦艇檔案</title>
<style>*{box-sizing:border-box}body{background:#081722;color:#e3eef2;font:16px/1.75 system-ui,sans-serif;max-width:1080px;margin:auto;padding:3vw}small,a{color:#91d7e5}h1{font-size:clamp(28px,5vw,48px);margin:10px 0}h2{margin:32px 0 8px;border-top:1px solid #345163;padding-top:18px}article{background:#102b3b;padding:18px;border-radius:12px}b,output{color:#ffcf83}svg{width:100%;display:block}table{width:100%;border-collapse:collapse}td,th{padding:8px;text-align:left;border-bottom:1px solid #2e4c5e}th{color:#9ecbd9}input{width:100%;accent-color:#ffcf83}button{padding:7px;background:#234557;color:white;border:0;margin:4px;cursor:pointer}nav{display:flex;gap:15px;flex-wrap:wrap}p{margin:10px 0}li{margin:6px 0}@media(max-width:600px){td,th{padding:4px;font-size:13px}}@media print{body{background:white;color:#132736}article{print-color-adjust:exact;color:white}a,small,b,th{color:#326881}table,article{break-inside:avoid}}</style>
<small>艦艇資料庫　01　／　美國海軍　·　第二次瓜島夜戰　·　1942.11.14–15</small>
<h1>華盛頓號　USS Washington</h1>
<nav><a href="#shape">外型</a><a href="#battery">射界</a><a href="#shell">火炮</a><a href="#armor">防護與隔艙</a><a href="#turn">動力與操舵</a><a href="#sense">觀測與彈藥</a><a href="#src">史源</a></nav>
<p>北卡羅來納級二號艦 · BB-56 · 威利斯・李少將旗艦。資料層級分為本艦紀錄、艦級設計與遊戲示意。日期以瓜島海戰為準。</p>
<article>標準排水量 <b>35,000 長噸</b>　全長 <b>222.1 m</b>　水線長 <b>217.8 m</b>　寬 <b>33.0 m</b>　艦史列速 <b>27 節</b><br>艦史另列吃水 38 呎（約 11.58 m）、編制 1,880 人。當晚載重、實際吃水及在艦人數待考。${ref(1,2)}</article>
<h2 id="shape">01　外型與建模依據</h2>
<article><svg viewBox="0 0 940 210"><g fill="#809caa" stroke="#c3dce3" stroke-width="1.5">
<path d="M36 136L194 145H890L869 176H88Z"/><path d="M272 145V116H348V87H421V111H635V128H707V145Z"/>
<path d="M330 108V64H343V42H383V65H399V108Z M351 42V23H373V42Z M450 112V58H483V112Z M536 112V67H568V112Z M581 112V76H622V112Z"/>
<path d="M159 145V125H220L233 145Z M254 117V95H310V117Z M719 145V124H776L789 145Z"/>
<path stroke-width="6" d="M171 133L89 123M266 101L185 91M765 130L842 120"/><path fill="none" d="M361 24V5M593 77V27L617 78M444 39L584 58M361 14L593 30M820 144L878 133"/>
${[368,417,465,514,562].map((x,i)=>'<rect x="'+x+'" y="'+(i%2?117:128)+'" width="32" height="15"/>').join('')}</g>
<path d="M18 176H920" stroke="#6ec8e9"/><g fill="#d5e2e9" font-size="17"><text x="108" y="73">前二塔 · 背負式</text><text x="461" y="25">雙煙囪</text><text x="696" y="91">後一塔</text><text x="369" y="201">左舷示意　艦艏朝左</text></g></svg>
輪廓由配置資料重繪，垂直比例放大。建模時先定位高聳的艦橋射控塔、雙煙囪、艉部航空甲板，再對照片校正桅杆與防空炮廊。圖形不提供肋位座標。</article>
<p>美國海軍照片，1942 年 8 月 21 日　${link(10)}　${link(13)}</p><p>8 月 18 日　${link(9)}　${link(11)}　${link(12)}</p>
<p>艦艉兩具彈射器，艦史列 3 架 OS2U-3，不能據此確定夜戰當晚搭載數量。避免混用 1943 年換裝後照片。${ref(1,2,16)}</p>
<h2 id="battery">02　主炮水平迴旋檢視</h2>
<article><p>艦艏 000°，右舷 090°，艦艉 180°。拖曳改變相對方位。<b>綠色表示落在名義機械範圍，灰色表示超界。</b></p>
<svg viewBox="0 0 850 315"><g transform="translate(177 152)"><circle r="126" fill="#091c29" stroke="#528092"/><path d="M0 -123V123M-123 0H123" stroke="#345465"/><path d="M0 -94Q21 -60 15 64Q10 96 0 96Q-10 96 -15 64Q-21 -60 0 -94" fill="#68889b"/><g id="aim"></g><g font-size="16" fill="white"><text x="-16" y="-133">000°</text><text x="132" y="5">090°</text><text x="-16" y="149">180°</text><text x="-176" y="5">270°</text></g></g><g id="arcs" transform="translate(400 64)"></g></svg>
<input id="bearing" type="range" min="0" max="359" value="90" aria-label="相對方位"><output id="answer"></output><br>
${[0,30,90,148,151,180,270].map(n=>'<button onclick="change('+n+')">'+n+'°</button>').join('')}
<p>前兩塔以艦艏為中心，後塔以艦艉為中心，各向左右約 150°。艦體遮蔽、炮口爆風、俯仰與聯鎖仍可能禁止發射。此處只算機械可達性。戰鬥報告提及前炮塔接近 148° 極限，可作個案對照。${ref(3,8)}</p></article>
<h2 id="shell">03　火力與彈道</h2>
<table><tr><th>項目</th><th>主炮 Mk 6</th><th>高平兩用副炮 Mk 12</th></tr>
<tr><td>配置</td><td>406.4 mm／45，3 座三聯</td><td>127 mm／38，10 座雙聯 Mk 28 Mod 0，每舷 5 座</td></tr>
<tr><td>每管射速</td><td>名義 2 發／分</td><td>有揚彈機型約 15–22 發／分</td></tr>
<tr><td>旋轉／俯仰速率</td><td>4°／秒、12°／秒</td><td>25°／秒、15°／秒</td></tr>
<tr><td>俯仰角</td><td>I、III −2° 至 45°，II 0° 至 45°，裝填角 5°</td><td>−15° 至 85°</td></tr>
<tr><td>水平射界</td><td>名義每塔 300°</td><td>艦艏、艦艉炮座約 ±150°，舷側炮座以正橫為中心約 ±80°（同級）；逐座極限待核</td></tr>
<tr><td>距離資料</td><td>45° 穿甲彈表列約 36.74 km</td><td>55.18 磅彈射表取樣 12.80 km、35.81 秒，非最大射程</td></tr></table>
<p>主炮 Mk 8 穿甲彈 2,700 磅（約 1,225 kg），初速約 701 m/s。表列理想值與當晚實射不同，不能直接當作命中率。${ref(3,4)}</p>
<table><tr><th>距離（碼）</th><th>仰角 °</th><th>飛行秒數</th><th>末速 m/s</th></tr>${d.main.ap.table.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</table>
<p><b>近程防空</b>　1.1 吋／75（約 28 mm）四聯裝 4 座。照片與戰鬥報告確認有 20 mm。Friedman（經英文維基轉引）列 1942 年初 20 門、9 月 40 門單裝，.50 機槍同月全拆，故 11 月為 0。維基討論頁依 8 月照片與航行紀念冊，認為前甲板 20 mm 當時可能未裝，40 門或偏高，故仍列待核。40 mm 波佛斯 1943 年 4 月才裝；艉部 40 mm 之說疑為 1.1 吋炮誤認。${ref(1,8,9,11,15,16,21)}</p>
<p><b>魚雷</b>　無發射管、攜行 0 枚，射程不適用。水下防護另計。${ref(1,2)}</p>
<h2 id="armor">04　裝甲與隔艙</h2>
<p>下列為艦級名義厚度，單位 mm。不同層與不同材料分開建模，避免相加成一塊等厚裝甲。${ref(2,14)}</p>
<table>${[['主裝甲帶','上部 305，下緣減至 168，傾斜 15°，另有 19 STS 背板'],['水平防護','上甲板 37，主裝甲甲板 127–140，防破片甲板 16–19'],['主炮塔','正面 406、側 249、後 300、頂 178，炮座護筒 292–406'],['副炮座／司令塔','副炮座 51，司令塔側壁 373–406'],['橫向裝甲艙壁','德文、日文維基 282；History of War 11 吋（279.4）；Navypedia 同頁 279 與 282 並見；德文維基另列艉部舵機上方 278。Garzke & Dulin 原值未取得。保留差異，不套用到普通水密隔艙']].map(x=>'<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>').join('')}</table>
<article>艦艏 → 前彈藥區 → <b>機艙 1 ｜ 2 ｜ 3 ｜ 4</b> → 後彈藥區 → 操舵區 → 艦艉
<p>同級艦資料指向四個主機艙，各含兩鍋爐及一組渦輪機。舷側水下防護為突出部加五層縱艙：第 3、4 層裝液體，外兩層、最內層及突出部為空艙；深約 5.64 m，設計抵擋 700 磅（約 318 kg）TNT。端部炮塔旁省去第五層，改加最多 3.75 吋裝甲。三重底深約 1.75 m。上列僅為功能區示意，五層不等同全艦五個隔艙。${ref(5,14,17,20)}</p></article>
<p>待查 BB-56 本艦總布置圖、主橫艙壁數、水密門連通、泵路與配電盤。首版可讓各主機艙獨立受損，保留共用供電的影響，不假設損失一艙必定少四分之一航速。</p>
<h2 id="turn">05　動力與操舵</h2>
<p>8 座 Babcock & Wilcox 鍋爐，4 組 GE 減速蒸汽渦輪，4 軸、雙舵，約 121,000 軸馬力。採本艦艦史 27 節作基準；艦級表另列 28 節。${ref(1,2,7)}</p>
<p>艦級二手資料列 14.5 節時戰術直徑約 575 碼（526 m，約 2.37 倍全長）。戰術直徑指改向 180° 時相對原航線的橫向位移，不能直接當作穩態圓直徑。${ref(6)}</p>
<p>雙舵研究轉引 BB-56 試驗，單舵置中時內側舵與外側舵效果不同。缺少高速試驗曲線、滿舵時間及失速表，因此資料檔保留空值。${ref(7)}</p>
<p><b>軸系</b>　四個主機艙縱列，1 號驅動右外軸、2 號左外軸、3 號右內軸、4 號左內軸；內軸位於雙尾鰭內。外槳 4.67 m、內槳 5.067 m（德文維基內外相反）。1942 年 2 月起數度更換螺旋槳，11 月葉數未定 ${ref(17,19)}。主機艙受損時可依此決定哪一軸停轉，但不必假設航速按比例下降。</p>
<p><b>當晚實際</b>　戰鬥報告記主要交戰航速 26 節，緊急全速以測程儀量得 26.6 節，並擬在 25–27 節滿舵規避。${ref(8)}</p>
<h2 id="sense">06　觀測、射控與彈藥</h2>
<table>${[['水面搜索','SG（Radar 2），當晚主要搜索雷達；前桅遮蔽艉向約 60°（NavSource 作 80°）'],['對空搜索','CXAM，受陸地回波干擾效果不佳。報告一處提及 SC，可能誤植'],['主炮射控','Mk 38 指揮儀 2 座，各附 FC（Mk 3）雷達'],['副炮射控','報告提及副炮指揮儀 3、4 號及 FD 7、9、10，推定 Mk 37 共 4 座；初裝雷達數 Friedman 與艦級頁說法衝突'],['探照燈','報告僅提及一具 24 吋燈罩破裂；舯部兩具已改為 1.1 吋炮座。總數與 36 吋口徑待核'],['照明彈','副炮 9 號座經指揮儀 4 發射照明彈']].map(x=>'<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>').join('')}</table>
<p>雷達資料來自本艦 1942 年 11 月 27 日戰鬥報告。前桅遮蔽艉向是遊戲中「失聯」的實際成因之一。${ref(8,16,17)}</p>
<p><b>彈藥</b>　主炮艙載 1,333 發（I 404、II 525、III 404），約每門 148 發，另 27 發操練彈；副炮每門約 450 發，均為同級值。當晚實耗主炮 117 發（第一段 42、對霧島 75）、副炮 460 發另照明彈 62 發。${ref(3,4,8)}</p>
<h2 id="src">07　資料來源與後續核對</h2><ol>${sources.map(x=>'<li>'+link(x.id)+'</li>').join('')}</ol>
<script>
function change(v){v=Number(v);document.getElementById('bearing').value=v;let count=0,a='',b=''
;[0,0,180].forEach((axis,i)=>{let ok=Math.abs((v-axis+540)%360-180)<=150;let c=ok?'#90e6ba':'#8796a0';if(ok)count+=3
a+='<g transform="translate(0 '+[-54,-32,53][i]+') rotate('+(ok?v:axis)+')" fill="'+c+'"><circle r="7"/><path d="M-4 0v-19 M0 0v-19 M4 0v-19" stroke="'+c+'" stroke-width="2"/></g>'
b+='<g transform="translate(0 '+i*78+')"><text fill="'+c+'" font-size="21" y="0">'+['I　前塔','II　前高塔','III　後塔'][i]+'　'+(ok?'可轉向':'超出範圍')+'</text><path d="M0 22H395" stroke="#446274" stroke-width="10"/><path d="'+(i<2?'M0 22H164 M230 22H395':'M33 22H362')+'" stroke="'+c+'" stroke-width="9"/><circle cx="'+v/360*395+'" cy="22" r="7" fill="#ffd18a"/></g>'})
document.getElementById('aim').innerHTML=a+'<path transform="rotate('+v+')" stroke="#ffd18a" stroke-width="3" d="M0 -100V-125"/>'
document.getElementById('arcs').innerHTML=b+'<text y="218" fill="#b5cfdf" font-size="15">0°　　　　　　　　　180°　　　　　　　　360°</text>'
document.getElementById('answer').textContent='相對方位 '+v+'°　／　名義可指向 '+count+' 門主炮'}
document.getElementById('bearing').oninput=e=>change(e.target.value);change(90)
</script></html>`
fs.writeFileSync('outputs/BB56-1942.html',html)
const document={getElementById:id=>({})};eval(html.split('<script>')[1].split('</script>')[0]+';for(let i=0;i<360;i++)change(i)')
