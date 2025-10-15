
//  Print sum of all the numbers of a given array wihtout using the flat or reduce method

function sum_array(arr){
    let sum = 0;
    for(let i=0; i<arr.length; i++){
        if(Array.isArray(arr[i])) sum+=sum_array(arr[i], sum)
        else sum += arr[i];
    }
    return sum
}

const inp_arr = [1, 2, 3, [2, 1], [1, 2], 1];

console.log(sum_array(inp_arr))
