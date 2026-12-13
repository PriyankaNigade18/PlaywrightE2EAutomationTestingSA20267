
/*
Iterate object use for...in loop
Object Interface-->has method support
======================================
Iterates over keys/values --->key:value
*/

let product={
    pid:101,
    pname:"iphone",
    price:890809890,
    model:"m16"
}

console.log(product);

console.log("-----Iteration with for...in loop-----");
//for...in : iterates over keys of index
for(let i in product)
{
    console.log(i);
    
}
console.log("-----------");

//by defauly all keys are string type
//print values of object
for(let i in product)
{
    console.log(product[i]);
    
}
console.log("-----------");
//key : value
for(let i in product)
{
    console.log("at key : "+i+" value is: "+product[i]);
    
}

console.log("-----------------");
//Object interface and its methods

console.log(product);

//keys()
let allKeys=Object.keys(product);
console.log(allKeys);


//values()
let allValues=Object.values(product);
console.log(allValues);


//entries():key:value
let allEntries=Object.entries(product);
console.log(allEntries);

