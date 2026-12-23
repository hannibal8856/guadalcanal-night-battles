const h=require('fs').readFileSync('outputs/鐵底灣夜戰.html','utf8')
const a=[...h.matchAll(/<article>(.*?)<\/article>/gs)]
for(let [j,m] of a.entries()){
let s=m[1].split('</svg>')[0]
if((j%3===1&&/比叡|霧島|夕立|日旗艦/.test(s))||(j%3===2&&/舊金山|庫欣|海倫娜|美前衛/.test(s)))throw Error(j)
}
const el=n=>Array.from({length:n},()=>({classList:{toggle(k,v){this[k]=v}}}))
let sets={section:el(15),article:el(45),'nav:first-of-type button':el(15),'nav:nth-of-type(2) button':el(5)}
let document={body:el(1)[0],querySelectorAll:s=>sets[s]}
eval(h.split('<script>')[1].split('</script>')[0]+';for(let n=0;n<15;n++){go(n);if(!sets.section[n].classList.show)throw Error(n);for(let k=1;k<4;k++){mode(k);if(!sets.article[n*3+k-1].classList.focus)throw Error(k)}}')
console.log(a.length,'views OK')
