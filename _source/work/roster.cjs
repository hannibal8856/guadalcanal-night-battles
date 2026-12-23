const DONE=Object.fromEntries(require('fs').readdirSync(__dirname+'/ships').filter(f=>f.endsWith('.json')).map(f=>[JSON.parse(require('fs').readFileSync(__dirname+'/ships/'+f,'utf8')).rid,'初稿完成']))
const urls=["https://www.navypedia.org/ships/usa/us_bb_ncarolina.htm","https://www.navypedia.org/ships/usa/us_bb_sdakota.htm","https://navypedia.org/ships/usa/us_cr_new_orleans.htm","https://navypedia.org/ships/usa/us_cr_portland.htm","https://navypedia.org/ships/usa/us_cr_brooklyn.htm","https://navypedia.org/ships/usa/us_cr_atlanta.htm","https://www.navypedia.org/ships/usa/us_dd_mahan.htm","https://navypedia.org/ships/usa/us_dd_benson.htm","https://navypedia.org/ships/usa/us_dd_benson.htm","https://www.navypedia.org/ships/usa/us_dd_fletcher.htm","https://navypedia.org/ships/usa/us_dd_sims.htm","https://navypedia.org/ships/usa/us_dd_benham.htm","https://www.navypedia.org/ships/japan/jap_bb_kongo.htm","https://www.navypedia.org/ships/japan/jap_cr_takao.htm","https://www.navypedia.org/ships/japan/jap_cr_nagara.htm","https://navypedia.org/ships/japan/jap_cr_sendai.htm","https://www.navypedia.org/ships/japan/jap_dd_fubuki.htm","https://www.navypedia.org/ships/japan/jap_dd_akatsuki.htm","https://navypedia.org/ships/japan/jap_dd_shiratsuyu.htm","https://www.navypedia.org/ships/japan/jap_dd_asashio.htm","https://www.navypedia.org/ships/japan/jap_dd_kagero.htm","https://www.navypedia.org/ships/japan/jap_dd_akitsuki.htm"]
const classes="北卡羅來納 南達科他 紐奧良 波特蘭 聖路易斯（布魯克林改型） 亞特蘭大 馬漢 班森 格里夫斯 佛萊契爾 西姆斯 班漢 金剛 高雄 長良 川內 吹雪（含綾波型） 曉 白露 朝潮 陽炎 秋月".split(' ')
let r=['艦名,識別,海軍,艦級,第一夜,第二夜,研究狀態,艦級查考']
let n1=0,n2=0
for(let s of `華盛頓 BB-56 0 2
南達科他 BB-57 1 2
舊金山 CA-38 2 1
波特蘭 CA-33 3 1
海倫娜 CL-50 4 1
亞特蘭大 CL-51 5 1
朱諾 CL-52 5 1
庫欣 DD-376 6 1
普雷斯頓 DD-379 6 2
拉菲 DD-459 7 1
巴頓 DD-599 7 1
艾倫沃德 DD-483 8 1
蒙森 DD-436 8 1
格溫 DD-433 8 2
佛萊契爾 DD-445 9 1
奧班農 DD-450 9 1
沃克 DD-416 10 2
斯特雷特 DD-407 11 1
班漢 DD-397 11 2
比叡 Hiei 12 1
霧島 Kirishima 12 12
高雄 Takao 13 2
愛宕 Atago 13 2
長良 Nagara 14 12
川內 Sendai 15 2
浦波 Uranami 16 2
敷波 Shikinami 16 2
綾波 Ayanami 16 2
白雪 Shirayuki 16 2
初雪 Hatsuyuki 16 2
曉 Akatsuki 17 1
雷 Ikazuchi 17 12
電 Inazuma 17 1
夕立 Yudachi 18 1
春雨 Harusame 18 1
村雨 Murasame 18 1
五月雨 Samidare 18 12
朝雲 Asagumo 19 12
天津風 Amatsukaze 20 1
雪風 Yukikaze 20 1
照月 Teruzuki 21 12`.split('\n')){
let [name,id,c,t]=s.split(' '),a=t.includes('1'),b=t.includes('2');n1+=a;n2+=b;r.push([name,id,c<12?'美':'日',classes[c],a?'是':'否',b?'是':'否',({'BB-56':'補充二稿','Kirishima':'初稿完成','BB-57':'初稿完成','Atago':'初稿完成',...DONE})[id]||'待逐艦查證',urls[c]].join(','))}
console.log(r.length-1,n1,n2);require('fs').writeFileSync('outputs/Guadalcanal-roster.csv','\ufeff'+r.join('\r\n'))
