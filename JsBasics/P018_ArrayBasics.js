/*
Array
===============
- Array is dynamic data structure which store collection data similar type of data/element
- Array is data structure where with single variable we can store multiple data at continue memory
- Array is 0 index based
- Array is Dynamic Object in Js it comes under nonprimitive data type

-In Array we have at(negative index)
arrayName.at(-ve index)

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
2. for...of loop(Array/string)
2. for...in loop(Object)


*/

console.log("-----------Array literal---------");

let arr=[];
console.log(arr);//[]
console.log(typeof arr);//object

//studentId array
let sid=[101,102,103,104,105];
//index  0    1   2   3   4

//length property
console.log("Total length of array is: "+sid.length);//5

//how to read single entry/element from array: arrayName[index]
console.log(sid[3]);//104
console.log(sid[0]);//101

//for wrong index number
console.log(sid[9]);//undefined
console.log(sid[-1]);//undefined

console.log(sid);//[ 101, 102, 103, 104, 105 ]

console.log("------------------");

let locationArray=['Pune','Mumbai','Delhi'];
console.log("Total locations are: "+locationArray.length);//3
console.log(locationArray);//[ 'Pune', 'Mumbai', 'Delhi' ]
//single location
console.log(locationArray[1]);//Mumbai


console.log("------------------");
//mixed type of data

let employeeData=["Sarang",'M',"Pune",28,798789808,67.889,true];

console.log(employeeData);
console.log("Total values are: "+employeeData.length);//7
console.log("Location of Employee: "+employeeData[2]);

console.log("-------Array constructor-----");
/*
Constructor
================
- It is special method used to initialize Object
- In Js class level object we can create using new keyword
- while creating object using new keyword we called one constructor

Array Constructor
==============
Syntax:
==============
keyword arrayName=new Array(val1,val2,...valn);

Note:
=======
For Array constructor if we pass single number it will be consider as length of array
let marks=new Array(5);//length will be 5
let marks=new Array(10);//length will be 10
*/

let data=new Array(10,20,30,40,50);//...items: spread operator/rest parameter
console.log(data);//[ 10, 20, 30, 40, 50 ]
console.log("Total numbers are: "+data.length);//5
console.log(data[4]);//50
console.log(data[10]);//undefined

console.log("--------------");
let marks=new Array(5);//(arrayLength?: number | undefined) 
console.log(marks);//[ <5 empty items> ]
console.log(marks.length);//5

console.log(marks[0]);//undefined
//fill with marks
marks[0]=100;
marks[1]=78;
marks[2]=90;
marks[3]=90;
marks[4]=57;
//add some more marks
marks[5]=77;
marks[10]=66;

console.log(marks);//[ 100, 78, 90, 90, 57, 77, <4 empty items>, 66 ]


let id=new Array(1);
id[0]=101;
console.log(id);//[ 101 ]

console.log("--------Array.of()-------");
//ES6

let productId=Array.of(111,222,333,444,555);
console.log(productId.length);//5
console.log(productId);
console.log(productId[3]);//444
console.log(productId[9]);//undefined

































