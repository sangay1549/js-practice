// Write isPalindrome(str) that returns true if the string reads 
// the same forwards and backwards. Make it case-insensitive.

const Palindrome=(str)=>{
  for (let i=0; i= str.length -1;i--){
const LowerStr=str.toLowerCase()
const cleanStr=str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
const reversedStr=cleanStr.split('').reverse().join('');
return cleanStr===reversedStr;

  }
}
console.log(Palindrome("Madam"))
console.log(Palindrome("Residental"))
console.log(Palindrome("racer"))

  