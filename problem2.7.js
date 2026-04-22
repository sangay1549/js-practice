// FizzBuzz
// Write fizzBuzz(n) that prints numbers from 1 to n, with two rules:
// • Multiples of 3 → print "Fizz".
// • Multiples of 5 → print "Buzz".
// • Multiples of both → print "FizzBuzz".

const fizzBuzz=(n)=>{
  for(let i=1;i<=n;i++){
    if(i%3===0 && i%5===0){
      console.log ("FizzBuzz");
    }
    else if(i%3===0){
      console.log ("Fizz");
    }
    else if(i%5===0){
      console.log ("Buzz");
    }
    else{
      console.log(i);
    }
  }
}
console.log(fizzBuzz(5))
