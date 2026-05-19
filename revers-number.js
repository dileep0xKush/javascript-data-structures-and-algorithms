let  number=123456;

let oldString = number.toString();

let newString ='';

for(let i=oldString.length-1; i>=0; i--){

    newString+=oldString[i]
}

console.log(parseInt(newString))