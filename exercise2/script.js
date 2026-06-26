function getNumbersIdBySum (arrayOfNumbers, sum) {
    for (let i = 0; i < arrayOfNumbers.length; i++) {
        for (let j = i + 1; j < arrayOfNumbers.length; j++) {

            if  (arrayOfNumbers[i] + arrayOfNumbers[j] == sum) {
                return[i,j];
            }
        }
    }
   return null;
}

console.log (getNumbersIdBySum([1,2,3,4,5], 6))
console.log (getNumbersIdBySum([1,0,5], 2))
console.log (getNumbersIdBySum([1,0], 1))
console.log (getNumbersIdBySum([1,2,3,4,5], 0))