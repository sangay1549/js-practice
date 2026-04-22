// Bill splitter
// You're out for dinner with friends. Write splitBill(total, people, tipPercent) that returns the amount each person should pay, including the tip. The tip is a percentage of the bill.
// 1-6-bill-splitter.js
// // Examples
// splitBill(1000, 4, 10); // 275 (1000 + 10% = 1100, ÷4)
// splitBill(500, 2, 10); // 275
// splitBill(1200, 3, 15); // 460
// splitBill(600, 5, 0); // 120 (no tip)

const splitbill=(total,person,tippercent)=>{
  const tipAmount= total*(tippercent /100)
  const totalwithtip = total+tipAmount;
  return totalwithtip/person;
  
}
console.log(splitbill(1000,7,2))
console.log(splitbill(3500,3,5))
console.log(splitbill(10000,10,2))
