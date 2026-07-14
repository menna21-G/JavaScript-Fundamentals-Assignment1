function strStr(haystack, needle) {

    for (let i = 0; i <= haystack.length - needle.length; i++) {

        let part = haystack.slice(i, i + needle.length);


        if (part === needle) {
            return i;
        }
    }


    return -1;
}


console.log(strStr("hello", "ll")); 

console.log(strStr("aaaaa", "bba"));

console.log(strStr("sadbutsad", "sad"));