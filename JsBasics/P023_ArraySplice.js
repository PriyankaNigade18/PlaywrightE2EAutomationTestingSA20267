
/*
splice
============
-Removes elements from an array and, if necessary,
 inserts new elements in their place, returning the deleted elements.

 Syntax:
 =============
 array.splice(startindex,deletecount?,insertElements?)
*/

let fruits=['Mango','Orange','Banana','Grapes','Kiwi','Apple'];
//index       0      1         2         3        4      5

console.log(fruits);
console.log(fruits.length);

//delete Banana from list

// let deletedFruits1=fruits.splice(2);
// console.log(deletedFruits1);//[ 'Banana', 'Grapes', 'Kiwi', 'Apple' ]
// console.log(fruits);//[ 'Mango', 'Orange' ]

let deletedF1=fruits.splice(2,1);
console.log(deletedF1);//[ 'Banana' ]
console.log(fruits);//[ 'Mango', 'Orange', 'Grapes', 'Kiwi', 'Apple' ]
//                      0         1         2          3       4


//delete kiwi and Apple
let deletedF2=fruits.splice(3,2);
console.log(deletedF2);//[ 'Kiwi', 'Apple' ]
console.log(fruits);//[ 'Mango', 'Orange', 'Grapes' ]

//insert three fruits at position 1:splice
let deletedF3=fruits.splice(1,0,'Banana','Kiwi','Apple');
console.log(deletedF3);//[]
console.log(fruits);//[ 'Mango', 'Banana', 'Kiwi', 'Apple', 'Orange', 'Grapes' ]

//delete kiwi and insert Papaya
let deletedF4=fruits.splice(2,1,'Papaya');
console.log(deletedF4);//[ 'Kiwi' ]
console.log(fruits);//[ 'Mango', 'Banana', 'Papaya', 'Apple', 'Orange', 'Grapes' ]

//for any negative number,undefined
let deletedF5=fruits.splice(2,-3,'GreenApple');
console.log(deletedF5);//[]
console.log(fruits);//[ 'Mango', 'Banana','GreenApple' ,'Papaya', 'Apple', 'Orange', 'Grapes' ]







