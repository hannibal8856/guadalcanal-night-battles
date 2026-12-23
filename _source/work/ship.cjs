// 通用艦艇檔案產生器：讀 work/ships/*.json，輸出 outputs/<file>.json 與 .html。
// 層級：本艦、同級、推定。時間 basis：main＝本專案主鐘（美國海軍年表）；lundgren＝Lundgren 當地時，比主鐘快 1 小時；jst＝日本時間，比主鐘慢 2 小時（兩夜皆同，2026-12-24 核定）。
// 資料格式見 ships/README.md。
const fs=require('fs'),path=require('path'),prof=require('./profile/render.cjs')
const dir=path.join(__dirname,'ships')
const OFF={main:0,lundgren:-60,jst:120}
const toMain=(t,b)=>{if(!(b in OFF))throw Error('未知時間基準 '+b);const m=+t.slice(0,2)*60+ +t.slice(2,4)+OFF[b];const n=((m%1440)+1440)%1440;return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
if(toMain('0100','lundgren')!=='00:00'||toMain('0125','jst')!=='03:25'||toMain('2133','jst')!=='23:33'||toMain('2316','main')!=='23:16'||toMain('0030','lundgren')!=='23:30')throw Error('時間換算錯誤')
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const THEME={日:{bg:'#1d0f12',fg:'#f1e6e3',a:'#f0a99a',h:'#5d3a3e',art:'#33191d',b:'#ffd58a',td:'#553236',th:'#e9b8ae',btn:'#562c31',lv:'#a86d66',lvt:'#f0c3b8',pr:'#7a3a33',hull:'#8e7375',ring:'#93605d',grid:'#5a3a3c',off:'#9d8c8d',bar:'#5d3c3f',navy:'大日本帝國海軍'},
美:{bg:'#0b1c1a',fg:'#e2efec',a:'#8fdccb',h:'#2f5550',art:'#123430',b:'#ffd18a',td:'#2c4f4a',th:'#a8d8cc',btn:'#22504a',lv:'#5e9c90',lvt:'#bfe6dc',pr:'#2c6a5e',hull:'#6f8f8a',ring:'#4d7d75',grid:'#2f5550',off:'#8a9c98',bar:'#2f5550',navy:'美國海軍'}}
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.json')&&(!process.env.ONLY||process.env.ONLY.split(',').includes(f.replace('.json','')))).sort()
const OUT=process.env.OUT||'outputs'
const out=[]
for(const f of files){const d=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),T=THEME[d.navy]
if(!T)throw Error(f+' navy 須為 日 或 美')
const src=d.sources.map((s,i)=>({id:i+1,...s}))
const ref=a=>(a||[]).map(i=>{if(!src[i-1])throw Error(f+' 來源編號 '+i+' 不存在');return '<a href="'+esc(src[i-1].url)+'">['+i+']</a>'}).join(' ')
const tag=t=>t?'<i class="lv">'+esc(t)+'</i>':''
const row=r=>'<tr><th>'+esc(r.k)+'</th><td>'+esc(r.v)+' '+tag(r.lv)+' '+ref(r.src)+'</td></tr>'
const tl=(d.timeline||[]).map(e=>({...e,main_clock:toMain(e.t,e.basis)}))
const M=d.main,AX=M.mounts.map(m=>m.axis),TR=M.mounts.map(m=>m.train),G=M.mounts.map(m=>m.guns)
const ok=(v,i)=>Math.abs((((v-AX[i])%360)+540)%360-180)<=TR[i]
const cnt=v=>G.reduce((s,g,i)=>s+(ok(v,i)?g:0),0)
for(const [v,n] of M.checks||[])if(cnt(v)!==n)throw Error(f+' 射界錯誤 '+v+'° 得 '+cnt(v)+' 應為 '+n)
if(!(M.checks||[]).length)throw Error(f+' 缺射界自我檢查')
const tp=d.torpedoes;if(tp&&tp.tubes!=null&&tp.reloads!=null&&tp.total!=null&&tp.tubes+tp.reloads!==tp.total)throw Error(f+' 魚雷總數不符')
const json={...d,timeline:tl,sources:src,generated_by:'work/ship.cjs'}
fs.writeFileSync(OUT+'/'+d.file+'.json',JSON.stringify(json,null,2))
const secs=d.sections||[]
const n=M.mounts.length,H=Math.max(330,40+n*62)
const html=`<!doctype html><html lang="zh-Hant"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${esc(d.name_zh)}｜1942 年 11 月艦艇檔案</title>
<style>*{box-sizing:border-box}body{background:${T.bg};color:${T.fg};font:16px/1.75 system-ui,sans-serif;max-width:1080px;margin:auto;padding:3vw}small,a{color:${T.a}}h1{font-size:clamp(28px,5vw,48px);margin:10px 0}h2{margin:32px 0 8px;border-top:1px solid ${T.h};padding-top:18px}article{background:${T.art};padding:18px;border-radius:12px}b,output{color:${T.b}}svg{width:100%;display:block}table{width:100%;border-collapse:collapse}td,th{padding:8px;text-align:left;border-bottom:1px solid ${T.td};vertical-align:top}th{color:${T.th}}.t{white-space:nowrap;font-variant-numeric:tabular-nums}input{width:100%;accent-color:${T.b}}button{padding:7px;background:${T.btn};color:white;border:0;margin:4px;cursor:pointer}nav{display:flex;gap:15px;flex-wrap:wrap}p{margin:10px 0}li{margin:6px 0}.lv{font-style:normal;font-size:13px;border:1px solid ${T.lv};border-radius:4px;padding:0 5px;margin-left:4px;color:${T.lvt}}@media(max-width:600px){td,th{padding:4px;font-size:13px}}@media print{body{background:white;color:#222}article{print-color-adjust:exact;color:white}a,small,b,th{color:${T.pr}}table,article{break-inside:avoid}}</style>
<small>艦艇資料庫　${esc(d.num)}　／　${T.navy}　·　${esc(d.battle)}　·　${esc(d.dates)}</small>
<h1>${esc(d.name_zh)}　${esc(d.name_en)}</h1>
<nav><a href="#shape">外型</a><a href="#battery">射界</a>${secs.map(s=>'<a href="#'+s.id+'">'+esc(s.title)+'</a>').join('')}${tl.length?'<a href="#timeline">當晚經過</a>':''}<a href="#damage">戰果與損傷</a><a href="#fog">戰爭迷霧</a><a href="#src">史源</a></nav>
<p>${esc(d.lead)} 標籤：${tag('本艦')} ${esc(d.name_zh)}本身紀錄、${tag('同級')} ${esc(d.class_zh)}資料、${tag('推定')} 研究推論。${esc(d.config)}</p>
<article>${d.summary.map(r=>esc(r.k)+' <b>'+esc(r.v)+'</b>'+tag(r.lv)+' '+ref(r.src)).join('<br>')}</article>
<h2 id="shape">01　外型與建模依據</h2>
<article>${d.profile&&d.profile.key?prof.svg(d.profile.key):''}${esc(d.profile&&d.profile.note)} 完整方法見 <a href="profiles.html">艦艇側影集</a>。</article>
<h2 id="battery">02　${esc(M.title)}水平迴旋檢視</h2>
<article><p>艦艏 000°，右舷 090°，艦艉 180°。拖曳改變相對方位。<b>綠色表示落在名義機械範圍，灰色表示超界。</b>${tag(M.lv)}</p>
<svg viewBox="0 0 850 ${H}"><g transform="translate(177 ${H/2})"><circle r="126" fill="${T.bg}" stroke="${T.ring}"/><path d="M0 -123V123M-123 0H123" stroke="${T.grid}"/><path d="M0 -100Q14 -60 11 70Q8 100 0 100Q-8 100 -11 70Q-14 -60 0 -100" fill="${T.hull}"/><g id="aim"></g><g font-size="16" fill="white"><text x="-16" y="-133">000°</text><text x="132" y="5">090°</text><text x="-16" y="149">180°</text><text x="-176" y="5">270°</text></g></g><g id="arcs" transform="translate(400 30)"></g></svg>
<input id="bearing" type="range" min="0" max="359" value="90" aria-label="相對方位"><output id="answer"></output><br>
${[0,30,60,90,120,150,180,270].map(v=>'<button onclick="change('+v+')">'+v+'°</button>').join('')}
<p>${esc(M.arc_note)} ${ref(M.src)}</p></article>
${secs.map((s,i)=>`<h2 id="${s.id}">${String(i+3).padStart(2,'0')}　${esc(s.title)}</h2>${s.text?'<p>'+esc(s.text)+' '+ref(s.src)+'</p>':''}${s.rows&&s.rows.length?'<table>'+s.rows.map(row).join('')+'</table>':''}`).join('\n')}
${tl.length?`<h2 id="timeline">${String(secs.length+3).padStart(2,'0')}　當晚經過</h2><p>${esc(d.time_basis)}</p>
<table><tr><th>原文</th><th>主鐘</th><th>事件</th></tr>${tl.map(e=>'<tr><td class="t">'+esc(e.t)+(e.basis!=='main'?' <small>'+{lundgren:'當地時',jst:'日本時'}[e.basis]+'</small>':'')+'</td><td class="t"><b>'+e.main_clock+'</b></td><td>'+esc(e.e)+' '+ref(e.src)+'</td></tr>').join('')}</table>`:''}
<h2 id="damage">${String(secs.length+(tl.length?4:3)).padStart(2,'0')}　戰果與損傷</h2>
${(d.damage||[]).map(x=>'<p><b>'+esc(x.k)+'</b>　'+x.items.map(esc).join('；')+'。 '+ref(x.src)+'</p>').join('')}
<h2 id="fog">戰爭迷霧</h2><article><ul>${(d.fog||[]).map(p=>'<li>'+esc(p)+'</li>').join('')}</ul><p><b>遊戲設計</b>　${esc(d.game)}</p></article>
<h2 id="src">資料來源與後續核對</h2><ol>${src.map(x=>'<li><a href="'+esc(x.url)+'">'+esc(x.title)+'</a></li>').join('')}</ol>
<p>${esc(d.gaps)} 查核日期 ${esc(d.checked||'2026-12-23')}。</p>
<script>
const AX=${JSON.stringify(AX)},TR=${JSON.stringify(TR)},G=${JSON.stringify(G)},NM=${JSON.stringify(M.mounts.map(m=>m.name))}
function ok(v,i){return Math.abs((((v-AX[i])%360)+540)%360-180)<=TR[i]}
function change(v){v=Number(v);document.getElementById('bearing').value=v;let n=0,a='',b='';const L=AX.length
AX.forEach((t,i)=>{let g=ok(v,i),c=g?'#90e6ba':'${T.off}';if(g)n+=G[i]
a+='<g transform="translate(0 '+(-80+160*(i+0.5)/L)+') rotate('+(g?v:t)+')" fill="'+c+'"><circle r="6"/><path d="M0 0v-17" stroke="'+c+'" stroke-width="3"/></g>'
let lo=(t-TR[i])/360*395,hi=(t+TR[i])/360*395,seg=TR[i]>=180?'M0 22H395':(lo<0?'M0 22H'+hi+' M'+(395+lo)+' 22H395':hi>395?'M'+lo+' 22H395 M0 22H'+(hi-395):'M'+lo+' 22H'+hi)
b+='<g transform="translate(0 '+(26+i*62)+')"><text fill="'+c+'" font-size="19" y="0">'+NM[i]+'　'+(g?'可轉向':'超出範圍')+'</text><path d="M0 22H395" stroke="${T.bar}" stroke-width="10"/><path d="'+seg+'" stroke="'+c+'" stroke-width="9"/><circle cx="'+v/360*395+'" cy="22" r="7" fill="${T.b}"/></g>'})
document.getElementById('aim').innerHTML=a+'<path transform="rotate('+v+')" stroke="${T.b}" stroke-width="3" d="M0 -100V-125"/>'
document.getElementById('arcs').innerHTML=b
document.getElementById('answer').textContent='相對方位 '+v+'°　／　名義可指向 '+n+' 門'}
document.getElementById('bearing').oninput=e=>change(e.target.value);change(90)
</script></html>`
fs.writeFileSync(OUT+'/'+d.file+'.html',html)
new Function('document',html.split('<script>')[1].split('</script>')[0]+';for(let i=0;i<360;i++)change(i)')({getElementById:()=>({})})
out.push(d.file)}
console.log('ships '+out.length+' ok')
module.exports={toMain}
