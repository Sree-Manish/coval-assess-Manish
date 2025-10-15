
// Find first non repeated character in the given string

function first_non_repeat(str){
    let map = {};
    for(const c of str){
        if(c !== ' '){
            if(map[c]) map[c] += 1;
            else map[c] = 1;
        }
    }
    
    for(const c of str){
        if(c !== ' ' && map[c]===1) return c
    }

    return null
}

console.log(first_non_repeat("Necessary functionality"))