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

    truthy
    ============
    - Any true value in boolean context is called truthy value
    -Examples:
    any nonzero number,any non empty string

    falsy
    =============
    - Any false value in context is called falsy value
    - In Js total 5 values are falsy
    Examples:
    0,empty string "",NaN,undefined,null


*/

console.log("-----string conversion-----");

/*
When an expression combine with string,number,boolean values with
+ operator,then number and boolean values will automatically 
convert into string type and string concatinate these values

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

console.log("----Explicit conversion for String type-----");

let s1=true;
console.log(s1);//true
console.log(typeof s1);//boolean
//boolean -->string: use String()
let booleanToString=String(s1);
console.log(booleanToString);//"true"-->true
console.log(typeof booleanToString);//string

console.log("------------");

//number to string
let s2=100;
console.log(s2);//100
console.log(typeof s2);//number
let numberToString=String(s2);
console.log(numberToString);//"100"-->100
console.log(typeof numberToString);//string

console.log("------Number Conversion-------");
/*
Implicit
================
string type/boolean type data will convert into number
------------------------------------------------------
When an expression combines with string,number,boolean values with
Arithemetic operators(-,*,/,%) but not + ,then string(if it is compatible) and boolean values will automatically 
convert into number type

*/
let a1="hello"-50;//here hello is not compatible so conversion not possible
console.log(a1);//NaN


let a2="hello"+50;//string coercion
console.log(a2);//hello50
console.log(typeof a2);

//string --->number
let a3="80"-10;//here "80" coerced into number 80-10=70
console.log(a3);//70
console.log(typeof a3);

//boolean --->number

let a4=false*100;//here false will coerced into number 0*100=0
console.log(a4);//0
console.log(typeof a4);


let a5=true+true-false*100;//here boolean data will coerced into number and Bodmas apply so 0*100=0, true+true-false*100=1+1-0=2
console.log(a5);//2
console.log(typeof a5);

//Bodmas rule
let a6=100-"50"/true;//here "50" will coerced into 50/true will convert 50/1=50 then 100-50=50
console.log(a6);//50
console.log(typeof a6);//number

console.log("----Explicit conversion for Number type-----");
console.log("-------Explicit string conversion into Number----");

//Number(): number constructor
//"100"===>100
let x="100";
console.log(x);//100
console.log(typeof x);//string
//string-->number
let num=Number(x);
console.log(num);//100
console.log(typeof num);//number

console.log("---------");
//-ve
let y="admin123";
console.log(y);
console.log(typeof y);//string
//string to number:Number()
let num2=Number(y);
console.log(num2);//NaN not a number
console.log(typeof num2);//number
console.log(Number(null));//0
console.log(Number(NaN));//NaN
console.log(typeof NaN);//number

console.log("-----");
//string to number 
let z="Hello";
let data=Number(z);
console.log(data);//NaN

console.log("---Explicit boolean conversion into Number----");

let b1=true;
console.log(b1);//true
console.log(typeof b1);//boolean
//boolean into Number
let booleanToNum=Number(b1);
console.log(booleanToNum);//1
console.log(typeof booleanToNum);//number

let b2="false";
console.log(b2);//false
console.log(typeof b2);//string
let res=Number(b2);
console.log(res);//NaN
console.log(typeof res);//number

/*
Scenario: validate bill statment with amount
amount should be less than 10000 or equal to 10000

*/

let bill="Your total amount is 5000";

//get the amount only
let fetchData=bill.split(" ")[4];
console.log(fetchData);//5000
console.log(typeof fetchData);//string

//convert data into number
let amount=Number(fetchData);
console.log(amount);//5000
console.log(typeof amount);//number


if(amount<=10000)
{
    console.log("Test Pass!Amount is valid");
    
}else{
    console.log("Test fail...Amount is invalid");
    
}



// let arr=["your","total","amount","is","5000"];
// //index   0       1        2        3     4

// console.log(arr[4]);//5000

console.log("-------Explicit Boolean Conversion-----");
/*
Boolean Conversion
    ========================
    truthy values Vs falsy value

    truthy
    ============
    - Any true value in boolean context is called truthy value
    -Examples:
    any nonzero number,any non empty string

    falsy
    =============
    - Any false value in context is called falsy value
    - In Js total 5 values are falsy
    Examples:
    0,empty string "",NaN,undefined,null

*/

console.log(Boolean("Priyanka"));//non empty string : truthy :true
console.log(Boolean(100));//non zero number: truthy 
console.log(Boolean(78.56));//truthy
console.log(Boolean(-56));//truthy
console.log(Boolean('Y'));//truthy
console.log(Boolean("@"));//truthy
console.log("-----------------");

//falsy
//empty string should not include any character
console.log(Boolean(""));//empty string: falsy:false
console.log(Boolean(0));//falsy
console.log(Boolean(undefined));//falsy
console.log(Boolean(null));//falsy
console.log(Boolean(NaN));//falsy
console.log(Boolean(false));//falsy


//white space is consider as single character
console.log(Boolean(" "));//truthy



console.log(Boolean(false));//false

console.log(Boolean("false"));//true
console.log(Boolean("1234"));//true
























