// Create an object trainee with keys name, age, 
// city, vertical. Then: (1) update vertical to "Dev", (2) add a new email property,
//  (3) delete age. Print the final object.

const trainee= {
  name:"sangay",
  age:25,
  city: "Zhemgang",
  vertical:"QA"
}
trainee.vertical='Dev'
trainee.email="schoden877@gmail.com"
delete trainee.age;
console.log(trainee);
