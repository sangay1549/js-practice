// Greeting by time of day
// Write greet(name, hour) that returns a greeting based on the hour (0–23).
// Before 12 → morning. 12–17 → afternoon. 18 and later → evening.

const greet=(name,hour)=>{
  if(hour<12){
    return `Goodmorning ${name}`;
  }
  else if (hour>18){
    return `Goodafternoon ${name}`;
  }
  else{
    return `Goodevening ${name}`;
  }
  
  
}
console.log(greet('sangay',6))
console.log(greet('sonam',20))
console.log(greet('karma',17))
