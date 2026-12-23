// 1941 年美國陸軍識別手冊側影 → profiles.json（FM- 開頭的項目）
// 用法：node profile/fm.cjs <FM30-58 頁圖目錄> <FM30-50 頁圖目錄>
// 頁圖：pdftoppm -r 200 -gray -png -f N -l N FM30-58.pdf p（得 p-027.png 等）；PDF 見 hyperwar（ibiblio.org/hyperwar/USA/ref/FM/PDFs/）
const fs=require('fs'),path=require('path'),trace=require('./fmtrace.cjs'),benson=require('./benson.cjs')
const [J,U]=process.argv.slice(2),F='profile/profiles.json',P=JSON.parse(fs.readFileSync(F,'utf8'))
const JP={fill:'#c9b0b2',bg:'#1d0f12'},US={fill:'#9fb6c2',bg:'#081722'}
const FM58={t:'FM 30-58《日本海軍艦艇識別》（美國陸軍部，1941-12-29）',u:'https://ibiblio.org/hyperwar/USA/ref/FM/PDFs/FM30-58.PDF'}
const FM50={t:'FM 30-50《美國海軍艦艇識別》（美國陸軍部，1941-10-11）',u:'https://ibiblio.org/hyperwar/USA/ref/FM/PDFs/FM30-50.PDF'}
// [鍵, 名稱, 手冊, PDF 頁, 印刷頁, 全長呎, 長度依據, 名冊艦, 手冊列入艦, 選項]
const L=[
['FM-Kongo','金剛級（手冊稱榛名級）',FM58,27,22,704,'手冊資料頁','比叡、霧島','榛名、霧島、金剛、比叡',{}],
['FM-Atago','高雄型（手冊稱愛宕級）',FM58,63,58,650,'手冊資料頁','愛宕、高雄','愛宕、高雄、鳥海、摩耶',{}],
['FM-Jintsu','川內型（手冊稱神通級）',FM58,79,74,535,'手冊資料頁','川內','神通、川內、那珂',{}],
['FM-Natori','長良型（手冊稱名取級）',FM58,87,82,535,'手冊資料頁','長良','長良、名取、鬼怒、由良、五十鈴、阿武隈',{}],
['FM-Asashio','朝潮型（手冊併入陽炎型）',FM58,113,106,356,'手冊資料頁','朝雲、天津風、雪風','朝潮、夏雲、初風、荒潮、霞、夏潮、大潮、霰、雪風、滿潮、陽炎、磯風、朝雲、不知火、早潮、山雲、黑潮、天津風、峯雲、親潮、時津風',{}],
['FM-Shigure','白露型（手冊稱時雨級）',FM58,117,110,335,'手冊資料頁','夕立、春雨、村雨、五月雨','時雨、白露、村雨、夕立、春雨、五月雨、山風、涼風、江風、海風',{}],
['FM-Shinonome','吹雪型（手冊稱東雲級）',FM58,125,118,371,'手冊資料頁','白雪、初雪','東雲、吹雪、白雪、薄雲、白雲、磯波、初雪、叢雲',{axis:{y0:272,y1:1217}}],
['FM-Amagiri','綾波型（手冊稱天霧級）',FM58,129,122,371,'手冊資料頁','浦波、敷波、綾波','天霧、狹霧、浦波、潮、敷波、朧、綾波、曙、朝霧、漣、夕霧',{}],
['FM-Hibiki','曉型（手冊稱響級）',FM58,133,126,371,'手冊資料頁','曉、雷、電','響、曉、雷、電',{}],
['FM-NewOrleans','紐奧良級',FM50,66,62,588,'常用全長 588 呎（手冊只列水線長 574 呎）','舊金山','紐奧良、阿斯托利亞、明尼亞波利斯、舊金山、塔斯卡盧薩',{wlx:327,bowTop:1}],
['FM-Portland','波特蘭級',FM50,74,70,610.25,'常用全長 610 呎 3 吋（手冊只列水線長 582 呎）','波特蘭','波特蘭、印第安納波利斯',{wlx:304,bowTop:1}],
['FM-StLouis','聖路易斯級',FM50,108,104,608.33,'常用全長 608 呎 4 吋（手冊只列水線長 600 呎）','海倫娜','聖路易斯、海倫娜',{wlx:533,bowTop:1}],
['FM-Benson','班森級（早期艦）',FM50,114,110,348.33,'常用全長 348 呎 4 吋（手冊未列）','拉菲、巴頓、艾倫沃德、蒙森、格溫','DD-421～444（含格溫、蒙森）；拉菲、巴頓、艾倫沃德為其後同型艦，手冊未列',{benson:1}],
['FM-Sims','西姆斯級',FM50,118,114,348.33,'常用全長 348 呎 4 吋（手冊未列）','沃克','DD-409～420（含沃克）',{wlx:496,close:3}],
['FM-Gridley','格里德利級（手冊併入班漢級）',FM50,122,118,340.75,'常用全長 340 呎 9 吋（手冊只列水線長 334 呎）','斯特雷特、班漢','DD-380～408（含斯特雷特、班漢）',{wlx:344,bowTop:1}]]
const pad=n=>String(n).padStart(3,'0')
for(const [k,name,man,pg,pp,ft,lsrc,ships,listed,o] of L){
const file=path.join(man===FM58?J:U,'p-'+pad(pg)+'.png'),r=o.benson?benson(file):trace(file,ft,o).r
const ys=[...r.d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m=>+m[2]),top=-Math.ceil(-Math.min(...ys)+10)
P[k]={name,file:k,kind:'manual',length_m:+(ft*0.3048).toFixed(1),top,path:r.d,...(man===FM58?JP:US),ships,
photo:{title:man.t+' 第 '+pp+' 頁',url:man.u,note:'手冊列入：'+listed+'。全長 '+ft+' 呎，依'+lsrc},
method:o.benson?'橫向藝術線圖，艦體為直線網紋、水線處畫有浪花：以形態學閉運算（半徑 3 px）填實網紋，水線取浪花上緣的水平線，高度誤差約 ±0.6 m。'
:'直立側影頁：艦體右緣為水線，依艦體像素範圍對應全長換算公尺'+(o.close?'；斜線網紋以形態學閉運算（半徑 3 px）填實':'')+(o.bowTop?'；本頁艦艏在上，已翻轉為艦艏朝左':'')+'。描繪的是美方 1941 年認知的外型，不一定是 1942 年 11 月的實際配置。',labels:[]}
console.log(k,r.n,'pts',top)}
fs.writeFileSync(F,JSON.stringify(P,null,1))
