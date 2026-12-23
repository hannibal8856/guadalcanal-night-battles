# 瓜達康納爾海戰｜專案交接

交接日期 2026-12-23。工作暫停在史料研究階段。請先讀本文件，再依使用者下一次指示繼續。

## 成果入口

- [線上首頁](https://hannibal8856.github.io/guadalcanal-night-battles/) · [公開儲存庫](https://github.com/hannibal8856/guadalcanal-night-battles)
- [第一夜](https://hannibal8856.github.io/guadalcanal-night-battles/night1.html)　11 月 13 日 01:20–02:30，27 艘。重點為海倫娜的雷達接觸、旗艦收到情報的延遲及近戰誤擊。
- [第二夜](https://hannibal8856.github.io/guadalcanal-night-battles/night2.html)　11 月 14 日 22:15 至 15 日 00:35，20 艘。主鐘依美國海軍年表，艦錄快一小時。主鐘 23:58 月落、00:00 華盛頓向霧島開火、00:07 停火。
- [初版三視角圖冊](https://hannibal8856.github.io/guadalcanal-night-battles/research/atlas.html)　每五分鐘一格，共 45 張示意圖。
- [GNB 設計研究與互動決策示例](https://hannibal8856.github.io/guadalcanal-night-battles/research/game-design.html)　列出原作畫面和規則來源。沒有完整手冊，示例分支為原創設計。
- [華盛頓號互動艦艇檔案](https://hannibal8856.github.io/guadalcanal-night-battles/research/BB56-1942.html) · [BB-56 JSON](https://github.com/hannibal8856/guadalcanal-night-battles/blob/main/research/BB56-1942.json) · [參戰艦艇 CSV](https://github.com/hannibal8856/guadalcanal-night-battles/blob/main/research/Guadalcanal-roster.csv)

## 已完成與限制

兩份逐艦圖可切換美軍、日軍與戰後全景，逐分鐘播放，每五分鐘記筆記，支援縮放、失聯標示、觀測紀錄和天氣提示。筆記須在離開前匯出。這是固定歷史回放，玩家不會改變戰果。主圖用手繪節點插值，沒有真實比例尺。僅獨立觀測圖使用實際距離。天候文字與報告依時間觸發，尚無動態視線或彈道運算。各方圖彙整己方報告，不能當成旗艦實時所知。

名冊按既有劇本整理，兩夜合計 41 艘不同艦艇，6 艘重複出戰。逐艦裝備仍須核實。僅 BB-56 完成首份研究初稿。JSON 的 null 代表未知或不適用；魚雷數量 0 是確認無裝備。主炮名義迴旋不等於安全射界。14.5 節、575 碼戰術直徑是艦級二手資料，不可外推高速曲線。20 mm 炮數、橫向裝甲壁厚、各副炮禁射區、水密分艙及軸系對應仍待核查。外型已有示意和照片索引，未製作 3D 模型。

## 續作順序

1. 使用者已選華盛頓號為起點。先補上述資料，再按同一結構研究 1942 年 11 月的霧島號，接續南達科他、愛宕、高雄等。每筆記錄區分本艦、同級、遊戲假設，附來源與日期。魚雷分管數、備雷、裝填和各速段射程。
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
~~~

check.cjs 和 make2.cjs 會重建未加入觀測圖的中間檔，之後必須跑 add.cjs 一次。site.cjs 會生成 work/site/guadalcanal 下三頁，核對差異後才更新儲存庫根目錄。bb.cjs 和 roster.cjs 產出至 outputs，發布時同步至 research。game-design.html 為獨立手寫檔。測試使用模擬 DOM，仍須實機確認版面、手機操作及列印。公開資料不含私人對話或登入資訊。

## 史料起點

[美國海軍戰史](https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/b/battle-of-guadalcanal.html) · [第一夜研究](https://www.navweaps.com/index_lundgren/The_Naval_Battle_for_Henderson_Airfield.pdf) · [第二夜研究](https://www.navweaps.com/index_lundgren/bbActionGuadalcanal.php) · [華盛頓號戰鬥報告](https://scottdavis61.com/bb56.htm)。BB-56 資料檔另附 16 筆來源。最早參考影片沒有完整逐字稿，不應將研究結果稱為逐字還原。
