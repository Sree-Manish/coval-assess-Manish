
//  numbers from 1 tp 10 with a delay of 1 sec each 

let i = 1;
const stop_watch = setInterval(()=>{
    if(i === 11) clearInterval(stop_watch);
    console.log(i);
    i++;
}, 1000);