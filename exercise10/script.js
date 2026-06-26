function getMaxZeroCount(raw) {
    let max = 0;
    let current = 0;

    for (let char of raw) {

        if (char === '0') {
            current++;
        } else {
            if (current > max) {
                max = current;
            }
            current = 0;
        }
    }

    if (current > max) {
        max = current;
    }

    return max;
}

console.log(getMaxZeroCount("1010010001"))
console.log(getMaxZeroCount("100100100"))
console.log(getMaxZeroCount("11111"))