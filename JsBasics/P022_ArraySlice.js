
//travel left to right
//-ve  index -5 -4 -3 -2 -1
    let arr=[10,20,30,40,50];
//index       0  1  2  3  4

console.log(arr);
console.log(arr[4]);//50
console.log(arr[-4]);//undefined

//how to read data from -ve index: at()
/*
at()
---------
Returns the item located at the specified index.
The zero-based index of the desired code unit.
A negative index will count back from the last item.
*/
console.log(arr.at(4));//50
console.log(arr.at(-4));//20
console.log(arr.at(-5));//10
console.log(arr.at(-8));//undefined

/*
slice
============
Returns a copy of a section of an array. 
For both start and end, a negative index can be used to indicate an offset from the end of the array.
 For example, -2 refers to the second to last element of the array.
 Syntax
 =============
 array.slice(startindex,endindex)
 here startindex is same but endindex-1 

*/

//travel : left to right
//-ve index   -9 -8 -7 -6 -5 -4 -3 -2 -1
let elements=[10,20,30,40,50,60,70,80,90];
//index       0   1  2  3  4  5  6   7  8

console.log(elements);

//extract some elements/ portion of array: slice()
//extract elements from 2nd position to 5th position 
let slice1=elements.slice(2,6);//starts with 2nd position and upto endindex-1[6-1=5]
console.log(slice1);//30,40,50,60

//make slice of 70,80,90
console.log(elements.slice(6));//[ 70, 80, 90 ]

//negative index
console.log(elements.slice(-3));//[ 70, 80, 90 ]

//extract from 20 to 70
console.log(elements.slice(1,7));//[ 20, 30, 40, 50, 60, 70 ]

console.log(elements.slice(-8,-2));//[ 20, 30, 40, 50, 60, 70 ]

//invalid scenario:right to left travel is not possible
console.log(elements.slice(-2,-8));//[]

console.log(elements.slice(-9));//[  10, 20, 30, 40, 50,  60, 70, 80, 90]

console.log(elements.slice(2,2));//[]

console.log(elements.slice(8,-8));//[]

console.log(elements.slice(-8,8));//[  20, 30, 40, 50,  60, 70, 80]





