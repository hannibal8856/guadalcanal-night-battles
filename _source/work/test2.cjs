let fs=require('fs'),h=fs.readFileSync('outputs/第二次瓜島夜戰逐艦推演.html','utf8')
let els={},document={querySelector:s=>els[s]??={checked:true,setAttribute(){}},querySelectorAll:()=>[]}
eval(h.split('<script>')[1].split('</script>')[0]+`;for(let n of [0,1,2]){side(n);for(let m=0;m<=140;m++){go(m);if(/NaN|undefined/.test(sea.innerHTML))throw Error(m);if(n&&names.some((name,j)=>(n===1?j>=6:j<6)&&sea.innerHTML.includes(">"+name+"<")))throw Error("leak");if(n===0)names.forEach((name,j)=>{let [x,y]=pos(j,m);if(((x-410)/61)**2+((y-185)/56)**2<1)console.log(name,m)})}};console.log(stamp(105),stamp(140));`)
