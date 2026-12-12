
/*
includes():boolean
============
Determines whether an array includes a certain element, 
returning true or false as appropriate.
*/

let id=[10,20,30,40,50,60,70,80,50]
console.log("Search for 50?: "+id.includes(50));//true
console.log("Search for 55?: "+id.includes(55));//false

console.log(id.includes(50,5));//true
