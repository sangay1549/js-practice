// You're at the shop comparing two pack sizes. Write cheaperPerUnit(priceA, qtyA, priceB, qtyB) that returns "A", "B", or "same".
// 1-7-unit-price.js
// // Examples
// cheaperPerUnit(100, 2, 120, 3); // "B" (50 vs 40)
// cheaperPerUnit(60, 3, 100, 4); // "A" (20 vs 25)
// cheaperPerUnit(50, 1, 100, 2); // "same"

const cheaperPerUnit=(priceA,qtyA,priceB,qtyB) => {
  const unitpriceA = priceA / qtyA;
  const unitpriceB = priceB / qtyB;
  
  if (unitpriceA> unitpriceB){
        return "A"
  }
  else if (unitpriceA<unitpriceB){
    return "B"
  }
  else{
    return "same"
  }
}
  
console.log(cheaperPerUnit(1500,6,720,2))
console.log(cheaperPerUnit(2000,2,540,1))
console.log(cheaperPerUnit(100,1,700,2))
  