const arr = [1, 2, 3, 4, 5, 6, 7, 8, 10];

let largestNum = arr[0];

for (let i = 1; i < arr.length; i++) {

    if (arr[i] > largestNum) {

        largestNum = arr[i];
    }
}
console.log(largestNum);

