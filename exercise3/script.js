function getNOD(first, second) {
    while (first != 0 && second != 0) {
        if (first > second) {
            first = first%second;
        } else {
            second = second%first;
        }
    }
    return (second+first);
}

console.log (getNOD(3,6))
console.log (getNOD(0,2))
console.log (getNOD(5,5))
console.log (getNOD(1,3))
console.log (getNOD(0,0))