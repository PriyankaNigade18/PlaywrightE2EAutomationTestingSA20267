/*
Array
===============
- Array is dynamic data structure which store collection data similar type of data/element
- Array is data structure where with single variable we can store multiple data at continue memory
- Array is 0 index based
- Array is Dynamic Object in Js it comes under nonprimitive data type

Different ways to create Array in Js
====================================
1. Array Literal
2. Array Constructor
3. Array.of()    added in ES6


Syntax:Array Literal
========================
Keyword arrayVariableName=[val1,val2,val3....valn];

Type of Array
===============
1. Single Dimensional Array(1D)
2. Multi Dimensional Array(2D)

Ieration Techniques
=========================
1. simple for loop

Woking with Array/ Object
==========================
1. for...of loop
------------------
- for...of loop is applicable for array iteration and string iteration
- for...of loop iterates over values

2.for...in loop
------------------
- for...in loop is applicable for object iteration
- for...in loop iterates over index/keys


*/

console.log("-------Single Dimesional array-----------");



let id=[10,20,30,40,50];
console.log(id);//[ 10, 20, 30, 40, 50 ]
console.log(typeof id);//object

console.log("----simple for loop-----");

for(let i=0;i<id.length;i++)
{
console.log(id[i]);

}


console.log("----for...of loop-----");

for(let i of id)//values will pass to i
{
    console.log(i);//10 20 30 40 50
    
}

console.log("----for...in loop-----");

for(let i in id)//here index will pass to i
{
    console.log(i);
    
}

console.log("--------------");

for(let i in id)
{
    console.log(`At position ${i} value is: ${id[i]} `);
    
}


