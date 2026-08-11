function sumOfNNaturalNumbers(n) {
    if (n < 1) {
        return 0;
    }
    let sum = 0;

    for (let i = 0; i <= n; i++) {
        sum += i;
    }

    return sum;

}
const result = sumOfNNaturalNumbers(5); // 15

console.log(`The sum of first 5 natural numbers is: ${result}`);