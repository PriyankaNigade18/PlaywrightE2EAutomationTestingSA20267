
/*
String
=============
-Collection of Characters
- String is primitive data type and Immutable Object in Js


Syntax:
============
let fname="Jay";
fname=['J','a','y']
index:  0   1   2
*/
let fname="Jay";
for(let i=0;i<fname.length;i++)
{
    console.log(fname[i]);
    
}

console.log("-----");
for(let i of fname)
{
    console.log(i);
    
}
console.log("---------------");

//Immutable 
let s1="Hello";
let s2="Hello";

console.log(s1 === s2);//true

//s1[0]='h';//TypeError: Cannot assign to read only property '0' of string 'Hello'

s1=s1+"All";

console.log(s1 === s2);//false

//Methods
