let str= "Dileep Kushwaha Satna";

let count = 1;

for(let i =str.length - 1; i>=0; i--){

    if(str[i] === " "){
        count++;   
    }
}

console.log(count)