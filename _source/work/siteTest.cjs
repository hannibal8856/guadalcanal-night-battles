const fs=require('fs')
for(let [file,max] of [['鐵底灣',70],['第二次瓜島夜戰',140]]){
let h=fs.readFileSync('work/site/guadalcanal/night'+(max===70?1:2)+'.html','utf8')
let els={},document={getElementById:s=>els[s]??={},querySelector:s=>els[s]??={checked:true,setAttribute(){},classList:{toggle(){}}},querySelectorAll:()=>[]}
eval(h.split('<script>')[1].split('</script>')[0]+`;for(let n of [0,1,2]){side(n);for(let m=0;m<=${max};m++){go(m);let z=$('#ranges').innerHTML;if(/NaN|undefined/.test(z+sea.innerHTML))throw Error(m);for(let [i,[q,j]] of sightData.entries()){if(z.includes('jumpSight('+i+')')!==(m>=q&&(!n||j<0||n===(j<(night===1?13:6)?1:2))))throw Error([n,m,i])}}}side(0);sightData.forEach(([m,j,a,v],i)=>{jumpSight(i);if(t!==m||v&&!$('#ranges').innerHTML.includes((v<0?-v/1000:v*.0009144).toFixed(2)))throw Error(i)});console.log(night,sightData.length,'ok')`)
}

