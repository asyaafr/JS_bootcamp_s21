function sma(arrayOfNumbers, period) {
    const result = [];

    for (let i = 0; i < arrayOfNumbers.length; i++) {

        let sum = 0;

        for (let j = i; j >= 0 && j > i - period; j--) {
            sum += arrayOfNumbers[j];
        }

        result.push(Number((sum / period).toFixed(3)));
    }

    return result;
}

console.log (sma([1,2,3], 3))
console.log (sma([1,2,3], 1))
console.log (sma([1,2,3], 2))