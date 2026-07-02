//  Write a Program to check whether a string is a palindrome string

let input = "madam";

let newArr= "";

for(let i=input.length-1; i>=0; i--){
    newArr+=input[i];
}

if(input === newArr){
    console.log("The string is a palindrome");
} else {
    console.log("The string is not a palindrome");
}