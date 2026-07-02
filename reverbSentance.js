// input 

let str = "my name dileep"

// output = "dileep name my"

let updateStr = str.split(" ");
let reverseStr = "";
console.log(updateStr);



for (let i = updateStr.length - 1; i >= 0; i--) {

    reverseStr += updateStr[i]

    if (i !== 0) {
        reverseStr += " ";
    }
}

console.log(reverseStr);