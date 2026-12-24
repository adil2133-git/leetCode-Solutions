/**
 * @param {string} s
 * @return {character}
 */
var repeatedCharacter = function(s) {
    let arr = s.split("")
    let freq = {}
    for(let i=0;i<arr.length;i++){
        const char = arr[i]
        
        if(freq[char]){
            return char
        }else{
            freq[char] = 1
        }
    }
};