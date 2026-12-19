


let id=[10,20,30,40,50];
console.log(id);//[ 10, 20, 30, 40, 50 ]
console.log(id.length);//5


//push():Appends new elements to the end of an array, and returns the new length of the array.
let newLength=id.push(60);
console.log(newLength);//6
console.log(id);//[ 10, 20, 30, 40, 50, 60 ]

id.push(100,200,300);
console.log(id);

console.log("-----------------");

let color=["Red","Blue","Yellow"];
console.log(color);//[ 'Red', 'Blue', 'Yellow' ]
console.log(typeof color);//object
console.log(color.length);//3

//insertion: push() unshift()
//1.push()
//Appends new elements to the end of an array, and returns the new length of the array.
let totalColors=color.push("Orange");//totalcolors=array lenght
console.log(color);//[ 'Red', 'Blue', 'Yellow', 'Orange' ]
console.log(totalColors);//4

color.push("Pink","Black");
console.log(color);//[ 'Red', 'Blue', 'Yellow', 'Orange', 'Pink', 'Black' ]
console.log(color.length);//6


//unshift():Inserts new elements at the start of an array, and returns the new length of the array.
let colorsCount=color.unshift("White");
console.log(color);
console.log(colorsCount);//7

//To remove the elements pop() and shift()
//pop():Removes the last element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.
let deletedColor1=color.pop();
console.log(color);//[ 'White', 'Red', 'Blue', 'Yellow', 'Orange', 'Pink' ]
console.log(deletedColor1);//Black

//empty array
let numbers=[];
let deletedNum=numbers.pop();
console.log(deletedNum);//undefined
console.log(numbers);//[]


//shift():Removes the first element from an array and returns it. If the array is empty, undefined is returned and the array is not modified.
let deletedColor2=color.shift();
console.log(deletedColor2);//White
console.log(color);//[ 'Red', 'Blue', 'Yellow', 'Orange', 'Pink' ]
console.log(color.length);

console.log("----------------");

//join():Adds all the elements of an array into a string, separated by the specified separator string.

let words=["Hello","All","Welcome","to","learn","Javascript","Array"];
console.log(words);
let sentence=words.join(" ");
console.log(sentence);

let sid=[101,102,103,104,105];
//101-102-103-104-105
console.log(sid);

let updatedSid=sid.join("-");
console.log(updatedSid);

console.log(typeof updatedSid);//string

//reverse():Reverses the elements in an array in place. This method mutates the array and returns a reference to the same array.
console.log(sid);//[ 101, 102, 103, 104, 105 ]
console.log(sid.reverse());

console.log(color);
console.log(color.reverse());

console.log("-----------");

//concat():Combines two or more arrays. This method returns a new array without modifying any existing arrays.
let arr1=[10,20,30,40];

let arr2=["Pune","Mumbai","Delhi"];
let arr3=['@',"#",'$'];
console.log(arr1);
console.log(arr2);
let result=arr1.concat(arr2);//two
console.log(result);
console.log(arr1);
console.log(arr2);
let res=arr1.concat(arr2,arr3);//three
console.log(res);

let res2=arr3.concat(arr1,arr2);
console.log(res2);

//copy Array--->(spread operator ...)
/*
Spread Operator
================
- Using spread operator(...) we cans copy elements to array
- With spread operator we can add multiple parameters to function and then it is called Rest Parameter

Scenarios
================
1.For copy one array into other array we use spread operator
2.For Array desructring and object Desructuring we use spread operator
3.To Copy object we use spread... operator


*/

//copy:one array contents we can copy into other array
let first=[1,2,3,4,5];
console.log(first);//[1, 2,  3,  4, 5]

//copy first array into second ...
let second=[...first];//[1, 2,  3,  4, 5]
console.log(second);

let third=[10,20,30,...first];
console.log(third);//[  10, 20, 30, 1, 2,  3,  4, 5]


let forth=[100,200,...first,300,400,500];
console.log(forth);


























