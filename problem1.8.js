// Write classifyBMI(weightKg, heightM) that computes Body Mass Index (weight / height²) and returns a category.
// 1-8-bmi.js
// // Categories
// // below 18.5 → "Underweight"
// // 18.5 – 24.9 → "Normal"
// // 25.0 – 29.9 → "Overweight"
// // 30.0 and up → "Obese"

// // Examples
// classifyBMI(55, 1.70); // "Normal"
// classifyBMI(95, 1.75); // "Obese"

const classifyBMI=(weightkg,heightM)=>{
   const BMI= weightkg/heightM;
   
   if (BMI<18.5){
     return "UnderWeight"
   }
   else if (BMI<24.9){
    return "Normal"
   }
   else if (BMI>29){
     return "Overweight"
   }
   else {
     return "obese"
   }
 }
console.log(classifyBMI(40,1.5))
console.log(classifyBMI(35,1.6))
console.log(classifyBMI(60,1.7))

