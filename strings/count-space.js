let str= "Dileep Kushwaha Satna";

let count = 0;

for(let i =str.length - 1; i>=0; i--){

    if(str[i] === " "){
        count++;   
    }
}

console.log(count)