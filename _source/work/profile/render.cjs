// 共用：把 profiles.json 的側影畫成以公尺為單位的 SVG，附比例尺、水線與標註
const P=require('./profiles.json')
const box=p=>{const top=p.top||-56;return {top,h:-top+16}}
function svg(key,o={}){const p=P[key],L=p.length_m,{top,h}=box(p),ink=o.ink||'#e6eef2'
const tick=[0,50,100,150,200].filter(v=>v<=L)
const how=p.kind==='manual'?(p.layer==='oni'?'依 1943 年美國海軍識別卡描繪':'依 1941 年美軍識別手冊描繪'):'依照片描繪'
return `<svg viewBox="-4 ${top} ${L+8} ${h}" role="img" aria-label="${p.name}左舷側影，${how}">
<path d="${p.path}" fill="${p.fill}" fill-rule="evenodd"/>
<path d="M-4 0H${L+4}" stroke="#6ec8e9" stroke-width=".25"/>
<g font-size="2.6" fill="${ink}">${p.labels.map(([x,t],i)=>`<path d="M${x} ${-46-(i%2)*4}V-43" stroke="${ink}" stroke-width=".15"/><text x="${x}" y="${-47-(i%2)*4}" text-anchor="middle">${t}</text>`).join('')}</g>
<g transform="translate(0 6)" font-size="2.4" fill="${ink}"><path d="M0 0H${tick[tick.length-1]}" stroke="${ink}" stroke-width=".25"/>${tick.map(v=>`<path d="M${v} -1V1" stroke="${ink}" stroke-width=".25"/><text x="${v}" y="4" text-anchor="middle">${v} m</text>`).join('')}</g>
<text x="${L/2}" y="14.5" font-size="2.4" fill="${ink}" text-anchor="middle" opacity=".8">左舷　艦艏朝左　水平與垂直同比例（公尺）</text></svg>`}
module.exports={svg,P,box}
