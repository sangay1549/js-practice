const isLeapYear = (year) => {
  if (year % 400 ===0) {
    return "True";
  }
  else if (year % 100===0){
    return "false";
  }
  else if (year % 4===0){
    return "True";
  }
  else {
    return "false";
  }
}
console.log(isLeapYear(2000));
console.log(isLeapYear(2009));
console.log(isLeapYear(1907));
console.log(isLeapYear(2010));