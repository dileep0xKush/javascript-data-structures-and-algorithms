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


// tow nd way 

// tow pointer approach

function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }

  return true;
}

console.log(isPalindrome("madam")); // true