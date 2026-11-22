/*

Type Casting
============
- One type of data we can convert into other type
- data must be compatible for type conversion

1.Implicit Casting/Type Coercion
===================================
-Js Engine will take care of this conversion
- It is automatic conversion
- It is also called Type Coercion


2.Explicit Casting
======================
- It is manual conversion
- In Js we use constructor
    Number()
    Boolean()
    String()


    Boolean Conversion
    ========================
    truthy values Vs falsy value


*/

console.log("-----string conversion-----");

/*
When an expression combine with string,number,boolean values with
+ operator  then number and boolean values will automatically 
convert into string tupe and string concatinate these values

+ operator

number/boolean----->string
*/


let a="Hello"+100+true;//here 100 and true coerced into string type
console.log(a);//Hello100true
console.log(typeof a);//string

let b=100+200+"Hello";//Here 100 and 200 will add 300+Hello here 300 will coerced into string
console.log(b);//300Hello
console.log(typeof b);//string

let c=100+true+"Bye";//here 100 and true=101+"Bye"-->here 101 coerced into string
console.log(c);//101Bye
console.log(typeof c);//string

let d=200+25+"hi"+100;
console.log(d);//225hi100
console.log(typeof(d));//string

let e="200"+10;//here 10 coerced into string
console.log(e);//20010
console.log(typeof e);//string






let x="100";
let num=Number(x);
console.log(typeof num);





