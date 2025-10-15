
//  Remove duplicates from arrays 

function rem_dupl(arr){
    let set1 = new Set(arr);
    return [ ...set1 ];
}

let inp_arr = [1, 2, 3, 2, 5, 6, 1]
console.log(rem_dupl(inp_arr))