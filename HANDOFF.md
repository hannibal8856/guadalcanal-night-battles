# 瓜達康納爾海戰｜專案交接

交接日期 2026-12-23，同日更新：BB-56 補充二稿、霧島、南達科他與愛宕初稿完成；12-24 第二夜其餘 16 艘初稿完成（第二夜 20 艘全數有艦艇檔案），同日第一夜其餘 20 艘初稿完成（名冊 41 艘全數有艦艇檔案），新增艦艇側影集（照片描繪 2 艘＋1943 年美國海軍識別卡 5 級＋1941 年美軍識別手冊 15 級，名冊 41/41 艘均有側影）。工作仍在史料研究階段。請先讀本文件，再依使用者下一次指示繼續。

## 成果入口

- [線上首頁](https://hannibal8856.github.io/guadalcanal-night-battles/) · [公開儲存庫](https://github.com/hannibal8856/guadalcanal-night-battles)
- [第一夜](https://hannibal8856.github.io/guadalcanal-night-battles/night1.html)　11 月 13 日 01:20–02:30，27 艘。重點為海倫娜的雷達接觸、旗艦收到情報的延遲及近戰誤擊。
- [第二夜](https://hannibal8856.github.io/guadalcanal-night-battles/night2.html)　11 月 14 日 22:15 至 15 日 00:35，20 艘。主鐘依美國海軍年表，艦錄快一小時。主鐘 23:58 月落、00:00 華盛頓向霧島開火、00:07 停火。
- [初版三視角圖冊](https://hannibal8856.github.io/guadalcanal-night-battles/research/atlas.html)　每五分鐘一格，共 45 張示意圖。
- [GNB 設計研究與互動決策示例](https://hannibal8856.github.io/guadalcanal-night-battles/research/game-design.html)　列出原作畫面和規則來源。沒有完整手冊，示例分支為原創設計。
- [華盛頓號互動艦艇檔案](https://hannibal8856.github.io/guadalcanal-night-battles/research/BB56-1942.html) · [BB-56 JSON](https://github.com/hannibal8856/guadalcanal-night-battles/blob/main/research/BB56-1942.json) · [參戰艦艇 CSV](https://github.com/hannibal8856/guadalcanal-night-battles/blob/main/research/Guadalcanal-roster.csv)
- [霧島互動艦艇檔案](https://hannibal8856.github.io/guadalcanal-night-battles/research/Kirishima-1942.html) · [霧島 JSON](https://github.com/hannibal8856/guadalcanal-night-battles/blob/main/research/Kirishima-1942.json)　1942 年 11 月配置，含四塔射界、兩夜彈種與第二夜損傷各說並列。
- [南達科他號互動艦艇檔案](https://hannibal8856.github.io/guadalcanal-night-battles/research/BB57-1942.html) · [BB-57 JSON](https://github.com/hannibal8856/guadalcanal-night-battles/blob/main/research/BB57-1942.json)　含電力故障成因、原文時間與主鐘對照、損傷各說、旗艦所知。
- [愛宕互動艦艇檔案](https://hannibal8856.github.io/guadalcanal-night-battles/research/Atago-1942.html) · [愛宕 JSON](https://github.com/hannibal8856/guadalcanal-night-battles/blob/main/research/Atago-1942.json)　近藤旗艦，含五塔射界、魚雷 16 管＋備雷 8、Lundgren 艦上時序（換算主鐘）、命中各說。
- 第二夜其餘 16 艘艦艇檔案（research/<英文艦名>-1942.html／.json）：高雄、普雷斯頓、格溫、沃克、班漢、長良、川內、綾波、浦波、敷波、白雪、初雪、雷、五月雨、朝雲、照月；12-24 名冊改採電後補電（雷檔改為第一夜）。
- 第一夜其餘 20 艘艦艇檔案：舊金山、波特蘭、海倫娜、亞特蘭大、朱諾、庫欣、拉菲、巴頓、艾倫沃德、蒙森、佛萊契爾、奧班農、斯特雷特（班漢級）、比叡、曉、夕立、春雨、村雨、天津風、雪風。主要依據 Lundgren 與 Sposato《The Naval Battle for Henderson Airfield, First Night》（navweaps PDF，逐分鐘重建）、ONI 戰鬥紀要、BuShips 損害報告、TROM 與英日文維基；巴頓、艾倫沃德、蒙森、佛萊契爾、奧班農五檔已於 12-24 以 Lundgren 第一夜重建補強（蒙森報告時刻依 Lundgren 減 20 分鐘；艾倫沃德、蒙森當晚 5 吋為 4 門；Lundgren 推定佛萊契爾魚雷誤擊波特蘭，列為待證）。[艦艇側影集](https://hannibal8856.github.io/guadalcanal-night-battles/research/profiles.html) 的名冊表可點艦名進入。
- [艦艇側影集](https://hannibal8856.github.io/guadalcanal-night-battles/research/profiles.html)　公尺比例側影，分三層：照片描繪（華盛頓號、霧島）、1943 年美國海軍識別卡（ONI 54-R／ONI 41-42 5 級）與 1941 年美軍識別手冊（FM 30-58 日艦 9 級、FM 30-50 美艦 6 級），附名冊對照表，可下載 SVG。

## 已完成與限制

兩份逐艦圖可切換美軍、日軍與戰後全景，逐分鐘播放，每五分鐘記筆記，支援縮放、失聯標示、觀測紀錄和天氣提示。筆記須在離開前匯出。這是固定歷史回放，玩家不會改變戰果。主圖用手繪節點插值，沒有真實比例尺。僅獨立觀測圖使用實際距離。天候文字與報告依時間觸發，尚無動態視線或彈道運算。各方圖彙整己方報告，不能當成旗艦實時所知。

名冊按既有劇本整理，兩夜合計 41 艘不同艦艇，6 艘重複出戰。逐艦裝備仍須核實。41 艘均已有研究稿（BB-56 為補充二稿，其餘初稿）。JSON 的 null 代表未知或不適用；魚雷數量 0 是確認無裝備。主炮名義迴旋不等於安全射界。各區段以 level 標示本艦、同級或推定，衝突值並列於 conflicts，不擇一。外型已有示意和照片索引，未製作 3D 模型。

- BB-56 已補：軸系對應（同級：1 號主機艙右外軸、2 號左外、3 號右內、4 號左內）、副炮艏艉座 ±150°／舷側 ±80°（同級）、舷側水下防護五層加突出部及設計抗爆量、SG／CXAM／FC／FD 雷達與指揮儀、艙載及當晚實耗彈藥、.50 機槍 0 挺。20 mm 依 Friedman 轉引為 40 門，但前甲板炮位疑未裝，仍列待核。橫向裝甲壁 279／282 並列，各來源分記。
- BB-56 仍缺：逐座副炮極限、主橫艙壁數、高速迴轉試驗、探照燈數與口徑、1942 年 11 月螺旋槳葉數、Garzke & Dulin 原值。14.5 節、575 碼戰術直徑是艦級二手資料，不可外推高速曲線。
- 霧島：無雷達、無魚雷（第二次改裝拆除）。第二夜炮內預裝三式岸轟彈，換徹甲彈需 3–5 分鐘。華盛頓號命中數有 9 發（傳統）與 20 發（Lundgren）兩說，舵角、沉沒時間、翻覆方向及位置亦有多說，全數並列。各來源時間未換算，尚未對齊第二夜主鐘。3 號塔射界採 NavWeaps 金剛級註腳（兩舷各自相對 030° 至正後方），與通則 30°–150° 衝突。
- 南達科他：當晚 2 號塔僅 1 門可用（聖塔克魯茲損傷），主炮實射 115 發。電力故障是本艦 3 號塔向艉射擊震動使匯流排切換開關誤閉、配電盤異相並聯所致，艦後半部斷電約 3 分鐘。防空推定為 40 mm 四聯 4 座加 1.1 吋四聯 5 座（戰損報告兩者皆見），20 mm 數未定。命中數戰損報告至少 26（14 吋 1），Lundgren 26–27（14 吋 6），DANFS 42；裝甲區無貫穿。戰損報告、Lundgren、海軍情報局戰鬥紀要的時間比主鐘快 1 小時，頁面並列原文與換算主鐘。
- 南達科他仍缺：試航速度、主機艙與軸系、舵數、戰術直徑、旗艦編制、Mk 37 與探照燈數、20 mm 與 .50 確數、分段發射數、外型側影。
- 側影：華盛頓號在天空背景下自動分割；霧島背景為山景，山脊以下依放大網格人工判讀。照片非正橫拍攝，高度誤差約 ±15%；照片年代與 1942 年 11 月配置可能不同。原始照片為使用者提供的截圖，未放入儲存庫；描繪程式在 _source/work/profile，成果資料為 profiles.json。
- 識別手冊層：FM 30-58（1941-12-29）與 FM 30-50（1941-10-11）為美國政府出版品，PDF 在 hyperwar。頁圖以 Poppler `pdftoppm -r 200 -gray` 輸出後由 profile/fm.cjs 自動描繪（fmtrace.cjs 直立頁、benson.cjs 橫向網紋頁），結果已寫入 profiles.json，平常重建不需頁圖。手冊圖是美方開戰前認知的外型：陽炎型併入朝潮型、班漢級併入格里德利級、比叡註記為練習艦；可作遊戲中瞭望員的識別圖，與照片層對照。手冊未列全長的美艦以常用全長換算（推定）。
- 1943 年識別卡層：東卡羅來納大學數位典藏的《Recognition Pictorial Manual of Naval Vessels》（https://digital.lib.ecu.edu/11462，1943-06，584 頁，收 ONI 54-R 美艦卡與 ONI 41-42 日艦卡）。補上南達科他（掃描第 39 頁）、亞特蘭大（111）、佛萊契爾（121）、馬漢（139）、秋月型（395，美方稱照月級，估全長 405 呎，實際約 440 呎）。該站擋自動下載；分塊是在瀏覽器以 IIIF 原解析度 1:1 顯示後截圖，存於本機 photos-review/oni-tiles（未入庫，檔名含頁碼與座標）。profile/oni.cjs 讀分塊重建（需 npm i jpeg-js），onitrace.cjs 負責拼接、清除高度線（掃描微傾，實線分 200 px 直條偵測；點線依位置清除）、填網點與內部孔洞。佛萊契爾、馬漢高度依卡上桅高校正。南達科他艦艇頁已改用此側影（同級識別圖）。同一本手冊也有 1941 手冊各級的 1943 年版，可再比對。
- 愛宕：近藤旗艦，艦長伊集院松治大佐。1942 年 11 月無雷達（首裝二二號為 1943-11），推定。主炮 E 型 5 座，NavWeaps 列約 ±120°，設計仰角 70°、實用 55°。魚雷 61 cm 四聯 4 座 16 管、備雷 8、共 24 枚（同級），兩舷各 8 管為推定。Lundgren 引愛宕戰鬥摘要：20 cm 徹甲 55＋零式 6、12.7 cm 49、25 mm 15、魚雷 19 枚（超過 16 管，表示當晚已再裝填）；TROM 與英文頁作 8 枚。探照燈 0101–0104（主鐘 00:01–00:04）。所受命中 Lundgren 2 發（南達科他），其他來源 1 發（5 吋或「12 cm」，射手南達科他或華盛頓各說）；愛宕自報未命中南達科他。愛宕把華盛頓號認作北卡羅來納級、第二艘認作愛達荷級。側影暫用 1941 手冊 FM-Atago。
- 愛宕仍缺：舵數、戰術直徑、缶室與軸系、主炮飛行時間、逐塔射界與 3 號塔前射、魚雷裝填時間與發射管射界、探照燈數與口徑、13 mm 確數（2／4 座）、當晚傷亡、1943 年 ONI 高雄型識別卡側影。
- 通用艦艇檔案：work/ship.cjs 讀 work/ships/*.json（格式見 ships/README.md），每艘一份資料檔，產生器自我檢查時間換算、射界門數、魚雷總數與來源編號；名冊與側影集名冊表自動依資料檔標示完成並加連結。16 艘由六組研究代理分頭查證，各檔 gaps 欄列待查。
- 時間基準（2026-12-24 核定）：主鐘＝日本時（東京時）＋2 小時，兩夜相同；ship.cjs 的 jst 基準已改為加 2 小時，各檔明確的日方時刻已以 jst 入時間軸，異常者（如電詳報二三四二）只寫文字。第一夜主鐘＝瓜島當地時（ONI 紀要第一部 −11 區）。第二夜美方戰鬥報告、ONI 紀要（−12 區）、DANFS、Lundgren 敘述與多數 TROM 為當地時，比主鐘快 1 小時。核定依據是日方記錄與美方觀測的同一事件：綾波魚雷命中日本時 21:33＝沃克中雷主鐘 23:33；電第一次雷擊二一三一＝長良隊接觸約 23:30；朝雲發射 2203＝愛宕發射 00:03；第一夜日本時 23:51＝美方 01:50、天津風 2359＝01:59、夕立沉沒 04:30＝06:30；Lundgren 第一夜 PDF 註 11 亦同。先前「＋1」的依據是 Lundgren 霧島損傷分析「日本時 01:25／當地 03:25」，但那只是他把日本時加 2 小時，未對照美方觀測，其「當地」在此等於主鐘；霧島沉沒 03:23／03:25 以主鐘記。
- 名冊爭議：第二夜木村隊的曉型驅逐艦，Lundgren 作雷，電的 TROM、英日文維基戰役條與五月雨條作電；雷的 TROM 無 14–15 日紀錄、17 日抵特魯克修理。2026-12-24 經使用者同意，名冊與第二夜推演頁改為電，另建電的艦艇檔案（research/Inazuma-1942）；雷改為只列第一夜，雷檔並列爭議，遊戲可提供「依 Lundgren 名單」選項。電詳報記第二夜發射 4＋5 枚，日方時刻「二一三一／二三四二」兩次相隔過久，換算仍對不上。
- 其他值得注意：沃克、普雷斯頓 1942 年已拆 3 號 5 吋炮（各 4 門）；格溫 5 門與 Lundgren「四門齊射」不合；吹雪型、曉型 1942 年用九〇式而非九三式魚雷（推定，吹雪型部分艦 1943-08 起才換）；川內保留原八年式連裝發射管；所有日艦 1942 年 11 月均無雷達（多為推定）。
- 霧島仍缺：垂線間長、戰術直徑、鍋爐室與主機室數、軸系、主炮飛行時間、1942 年 11 月 25 mm 與 13.2 mm 確數、探照燈數與口徑、指揮所配置。研究時 Navypedia 回應錯誤，未採用其數字。

## 續作順序

1. 名冊 41 艘均已完成初稿；各檔 gaps 欄列待查，待有一手資料時再補。Godot 遊戲已另開專案：本機 D:/Guadacanal/ironbottom-fog（Godot 4.8、GDScript，本機 Git，尚未建立 GitHub 儲存庫）。第一階段為第二夜 23:54–00:10 華盛頓號情境，含戰爭迷霧核心、戰後檢討與 43 項自動測試，說明見該專案 README.md。沿用 bb.cjs／kirishima.cjs／sd.cjs／atago.cjs／ship.cjs 的結構與 level 標示。側影同步收集，缺項見上。每筆記錄區分本艦、同級、遊戲假設，附來源與日期。魚雷分管數、備雷、裝填和各速段射程。
2. 使用者希望另做原創 Godot 遊戲，借鑑 SSI Great Naval Battles II 的崗位分工，核心是戰爭迷霧。尚未建立新遊戲專案，不要覆寫既有歷史網站或其他 Godot 遊戲。建議另開專案，使用 GDScript，按階段自動測試、實際啟動、記錄效能、提交並讓本人驗收。
3. 建議第一個可玩情境為第二夜 23:54–00:03，以華盛頓號辨識不明回波為主。先做俯視圖與可暫停時鐘，保留失聯友艦、矛盾情報、延遲、錯判和照明暴露。玩家及 AI 都只能讀取己方觀測。戰後比對真實狀態。情境與架構仍是提案。
4. 驗收時固定亂數種子，改變未觀測敵艦航向，確認新報告抵達前介面、提示和 AI 不洩漏真實狀態。遊戲以公尺、秒、真方位運算，切勿沿用網頁像素位置作物理資料。

## 維護與驗證

GitHub Pages 從 main 根目錄發布，首頁和兩份夜戰頁均為獨立 HTML，無需建置服務。研究成果在 research。原始產生器及回歸測試保存在 _source/work。請在暫存副本操作，使用 Node.js，從 _source 目錄執行下列 PowerShell 指令。

~~~powershell
New-Item -ItemType Directory -Force outputs | Out-Null
node work/data.cjs
node work/build.cjs
node work/test.cjs
node work/check.cjs
node work/make2.cjs
node work/test2.cjs
node work/add.cjs
node work/testSight.cjs
node work/site.cjs
node work/siteTest.cjs
node work/bb.cjs
node work/roster.cjs
node work/kirishima.cjs
node work/sd.cjs
node work/atago.cjs
node work/ship.cjs
node work/profile/gallery.cjs
~~~

check.cjs 和 make2.cjs 會重建未加入觀測圖的中間檔，之後必須跑 add.cjs 一次。site.cjs 會生成 work/site/guadalcanal 下三頁，核對差異後才更新儲存庫根目錄。bb.cjs、kirishima.cjs、sd.cjs、atago.cjs、ship.cjs、profile/gallery.cjs 和 roster.cjs 產出至 outputs，發布時同步至 research（側影 SVG 在 research/profiles）；kirishima.cjs、sd.cjs 與 atago.cjs 內含射界與時間換算自我檢查。bb.cjs 與 kirishima.cjs 透過 profile/render.cjs 讀取 profiles.json 繪製側影。_source 須維持 LF 換行，已由 .gitattributes 強制；若取出為 CRLF，make2.cjs 的艦種正規式替換會失效，第二夜頁的艦種分類會變成第一夜的對照。game-design.html 為獨立手寫檔。測試使用模擬 DOM，仍須實機確認版面、手機操作及列印。公開資料不含私人對話或登入資訊。

## 史料起點

[美國海軍戰史](https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/b/battle-of-guadalcanal.html) · [第一夜研究](https://www.navweaps.com/index_lundgren/The_Naval_Battle_for_Henderson_Airfield.pdf) · [第二夜研究](https://www.navweaps.com/index_lundgren/bbActionGuadalcanal.php) · [華盛頓號戰鬥報告](https://scottdavis61.com/bb56.htm)。BB-56 資料檔另附 21 筆來源，霧島 11 筆，南達科他 15 筆（含[艦船局戰損報告 No. 57](https://www.ibiblio.org/hyperwar/USN/rep/WDR/U.S.S.%20SOUTH%20DAKOTA%20(BB-57),%20GUNFIRE%20DAMAGE%20-%20Battle%20of%20Guadalcanal,%20November%2014-15,%201942.pdf)）。最早參考影片沒有完整逐字稿，不應將研究結果稱為逐字還原。
