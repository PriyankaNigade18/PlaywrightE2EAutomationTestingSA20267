/*

Destructuring
==================
- It is clean way to extract elements from array/object and store it into Variable in same line

Object destructuring is required in Playwright

- It is ES6 feature
- It is used to unpack the array elements into variable based on there position to make code more readable
and maintain short code



*/

//Array destructuring

let product=["Monitor","Keyboard","Mouse","Printer","Harddrive"];
//              0          1         2        3        4


let [p1]=product;
console.log(p1);//Monitor

let [p11,p12]=product
console.log(p11);//Monitor
console.log(p12);//Keyboard

let [a1,a2,a3,a4,a5]=product;
console.log(a1,a2,a3,a4,a5);
console.log(a3);


let [...prod]=product;
console.log(prod);
console.log(prod[3]);

//last element do destructuring
let [ele]=product.slice(-1);
console.log(ele);

console.log(product);

//retrive keyboard and mouse and store it into variable
let [t1,t2]=product.slice(1,3);
console.log(t1);
console.log(t2);


//Object Desrtucturing: variable name and object key name should be same

let user={
    id:1010,
    fname:"Jay",
    location:'Us'
}

console.log(user);

let {fname}=user;
console.log(fname);//Jay


let customer={
    fname:"Jay",
    lname:"Nigade",
    address:"Pune",
    postalcode:411047,
    age:12,
    gender:'M',
    school:"Lexicon",
    contact:7689789
}


function placeOrder({fname,lname,address,postalcode,contact})
{
console.log("Orader placed for user: "+fname+"location is: "+address);

}

//call
placeOrder(customer);