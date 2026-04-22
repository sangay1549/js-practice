//swaping number method 1:
function swapArithmetic(a, b) {
    console.log(`Before: a = ${a}, b = ${b}`);

    a = a + b; // a becomes the sum
    b = a - b; // b becomes the original a
    a = a - b; // a becomes the original b

    console.log(`After:  a = ${a}, b = ${b}`);
}

swapArithmetic(5, 10);


//swaping number method 2:

// let a = b;
// let b = t;

// console.log("Before:", [a, b]); 

// [a, b] = [b, a];


// console.log("After: ", [a, b]);



// let a = "X";   //Example of swapping strings:
// let b = "Y";
// console.log("Before:", [a, b]); 

// [a, b] = [b, a];

// console.log("After:", [a, b]);