
//  Check if two strings are anagrams

function lower_sort(str){
    const low_str = str.replace(' ', '').toLowerCase();
    return low_str.split('').sort().join('');
}

function check_anag(str1, str2){
    return lower_sort(str1)===lower_sort(str2);
}


const str1="act", str2="cat";
console.log(check_anag(str1, str2));