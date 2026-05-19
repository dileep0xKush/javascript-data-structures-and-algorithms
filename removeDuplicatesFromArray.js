const arr = [1,2,2,3,3,4,4,5,6,7,8,9]

// const newArr = [...new Set(arr)];

// console.log(newArr);



// second approch


const newArr = [];

// arr.forEach(element => {
//     if(!newArr.includes(element)){
//         newArr.push(element)
//     }
// });

// console.log(newArr);


// for loop

for(let i=0; i<arr.length; i++){    

    if(!newArr.includes(i)){
        newArr.push(i)
    }
}

console.log(newArr);