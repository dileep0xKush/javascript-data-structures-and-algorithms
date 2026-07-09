let  arr1=[1,2,3,4,5,6];

let  arr2=[1,2,3,4,5,6];

let arr3 = [...arr1,...arr2];

console.log(arr3);

let arr4= [];

for(let i=0; i<arr3.length; i++){

    if(!arr4.includes(arr3[i])){
        arr4.push(arr3[i])
    }
}

console.log(arr4);