const fs=require('fs'),D=require('./data.json')
let h=fs.readFileSync('work/game.txt','utf8').replace('=DATA','= '+JSON.stringify({rows:D.rows}))
let els={},document={querySelector:s=>els[s]??={checked:true,setAttribute(){},classList:{toggle(){}}},querySelectorAll:()=>[]}
eval(h.split('<script>')[1].split('</script>')[0]+';for(let n of [0,1,2]){side(n);for(let m=0;m<=70;m++){go(m);if(/NaN|undefined/.test(sea.innerHTML))throw Error(m);if(n&&names.some((name,j)=>(n===1?j>=13:j<13)&&sea.innerHTML.includes(">"+name+"<")))throw Error("leak")}}')
fs.writeFileSync('outputs/鐵底灣逐艦推演.html',h)
console.log('213 ok')
