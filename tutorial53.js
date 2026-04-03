console.log("this is tutorial 53");

let name0 = "Harry"
let name1 = "Rakesh"
let name2 = "komal"
let name3 = "Dheeraj"
// console.log(name0 +" is a good boy");
// console.log(name1 +" is a good boy");
// console.log(name2 +" is a good boy");
// console.log(name3 +" is a good boy");

// ab funtion ka use karke banate h
function greet(name) {
    console.log(name + " is a good boy");
}

function sum(a, b, c) {
    let d = a + b + c;
    return d;
    // return ke bad kuchh bhi likha h vo exicute ya print nhi hogi
    // this line never execute because after return
    console.log("i am rakesh prajapat");
}
greet(name0);
greet(name1);
greet(name2);
greet(name3);
let s = sum(2, 3, 4);
console.log("the sum is " + s);