function alphabetMap (rawString, mapCount) {
    
    const map = {
        a: "def",
        b: "efc",
        c: "abe",
        d: "cba",
        e: "fba",
        f: "dcb"
    }

    let result = rawString;

    for (let i = 0; i < mapCount; i++) {

        let newString = "";

        for (let char of result) {
            newString += map[char];
        }

        result = newString;
    }

    return result;

}

console.log (alphabetMap("abcdef", 1))
console.log (alphabetMap("aa", 2))
console.log (alphabetMap("bad", 1))