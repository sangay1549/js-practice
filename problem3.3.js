// Start with const cities = ["Gelephu", "Thimphu", "Paro"].
//  Do all four, printing cities after each:
// (a) add "Punakha" at the end · (b) remove "Thimphu" · 
// (c) find the index of "Paro" · (d) check if "Bumthang" is in the list.

const cities = ["Gelephu", "Thimphu", "Paro"];
cities.push("Punakha");
console.log(cities);
cities.splice(cities.indexOf("Thimphu"), 1);
console.log(cities);
const paroIndex = cities.indexOf("Paro");
console.log(paroIndex);
const isBumthangInList = cities.includes("Bumthang");
console.log(isBumthangInList);
