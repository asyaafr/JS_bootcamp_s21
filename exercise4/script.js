function getSimpleNubers (touple) {

    const start = touple [0];
    const end = touple [1];
    const isPrime = []; 
    
    const result = [];

    for (let i = 0; i <= end; i++) {
        isPrime[i] = true;
    }

    isPrime[0] = false;
    isPrime[1] = false;

    for (let i = 2; i*i <= end; i++) {
        if (isPrime[i]) {
            for (let j = i*i; j <= end; j += i) {
                isPrime[j] = false;
            }
        }
    }

    for (let i = start; i <= end; i++) {
        if (isPrime[i]) {
            result.push(i);
        }
    }
    return result;
}

console.log (getSimpleNubers([2, 10]))
console.log (getSimpleNubers([2, 2]))