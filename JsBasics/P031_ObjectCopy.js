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

//Copy object

//Array
let arr1=[10,20,30];
let arr2=[...arr1];
console.log(arr1);
console.log(arr2);

//Object

let student1={
    id:101,
    fname:'Yash'
}
console.log(student1);


let student2={...student1};
console.log(student2);
//add
student2.address="Pune";

//modify
student2.fname="Jay";

//delete
delete student2.address;

console.log(student2);

//for let object we can modify reference
student2={productId:1111};

console.log(student2);


