//Multiplication table
// Write printTable(n) that prints the n× table from 1 to 10 using console.log.

const printTable=(n)=>{
  for ( let i=1; i<=10 ;i++)
  {
   console.log(`${n} x ${i} = ${n*i}`);
  }
}
printTable(2)
printTable(4)
printTable(8)
