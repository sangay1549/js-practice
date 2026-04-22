// Count vowels
// Write countVowels(str) that returns the number of vowels (a, e, i, o, u) in the string. Case-insensitive.
// 2-3-count-vowels.js
// // Examples
// countVowels("Gelephu"); // 3 (e, e, u)
// countVowels("BHUTAN"); // 2 (U, A)
// countVowels("xyz"); // 0
// countVowels(""); // 0

const countVowels=(str)=> {
  const upperStr = str.toUpperCase();
  const vowels = 'AEIOU'
  let count = 0;
  
  for(let i=0; i< upperStr.length;i++){
    let char= upperStr[i];
    if (vowels.includes(upperStr[i])) {
      count++;
    }
  }
   return count;
}
  console.log(countVowels("Jigdrel"));
  console.log(countVowels("kuenga"));
  console.log(countVowels("lhamo"));