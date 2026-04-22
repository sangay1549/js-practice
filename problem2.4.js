// Write reverseString(str). Use a loop — do not use .reverse() 
// or .split().reverse().join().


const reverseString=(str)=>{
  let reversed = ""
  for(let i= str.length -1; i>0;i--){
    reversed += str[i];
    
  }
  return reversed;
}
console.log(reverseString('Sangay'))
console.log(reverseString('Thailand'))
console.log(reverseString('Developmental'))
