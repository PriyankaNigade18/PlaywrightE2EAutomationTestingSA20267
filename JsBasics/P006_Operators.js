/*
Javascript Operators
======================

1.Arithemetic Operators
=========================
+,-,*,/,%

2.Unary Operator(We can perform opertion on one operand)
========================
++(Increment) --(Decrement)


3.Relational Operator
========================
>,>=,<,<=,!=,
Equality operators
=========================
1.loose equality ==

2.strict equality ===

4.Logical Operator
====================
&&(AND) ||(OR)  !(NOT)

5.Ternary Operator / if-else
=====================
condition?true:false


*/
console.log("-----1.Arithemetic Operators------");

let num1=100,num2=20;
let result=num1+num2;
console.log(num1+num2);
console.log(result);
console.log("Addition is: "+num1+num2);//Addition is: 10020 :concatination
console.log("Addition is: "+(num1+num2));//Addition is: 120
console.log("Subtraction is: "+(num1-num2));
console.log("Multiplication is: "+(num1*num2));
console.log("Division is: "+(num1/num2));
console.log("Modulus is: "+(num1%num2));


console.log("-----Interview Questions------");
console.log(90/0);//Infinity
console.log(-90/0);//-Infinity
console.log("Hi"/0);//NaN (Not a number)
console.log(undefined+100);//NaN
console.log(0/10);//0

//to check any data in number format Number() constructor
console.log(Number(true));//1
console.log(Number(false));//0
console.log(Number(null));//0
console.log(Number(undefined));//NaN here undefined is not a number

//true in number format=1 false=0
console.log(true+10);//11
console.log(false+10);//10
//null in number format=0
console.log(null/20);//0
console.log(0/0);//NaN

console.log("-----2.Unary Operators------");
/*
Increment Operator ++
=====================
1.PreIncrement ++num1: num1=num1+1
----------------------------------
Value will increment first and then we use it 

2.PostIncrement num1++: num1=num1+1
---------------------------------------
Value will use first and then increment


Decrement Operator --
=====================
1.Predecrement --num1: num1=num1-1
----------------------------------
Value will decrement first and then we use it 

2.Postdecrement num1--: num1=num1-1
---------------------------------------
Value will use first and then decrement


*/

//preincrement
let a=100;
console.log(a);
console.log(++a);
console.log(a);


//postIncrement
let b=200;
console.log(b);
console.log(b++);
console.log(b);


let i=199;
let j=i++;//post: value use first then increment
console.log(i);//200
console.log(j);//199


let p=677;
let q=p++;//post: value use first then increment
console.log(p);//678
console.log(q);//677

let u=101;
let v=++u;//pre: value will increment first and then used
console.log(u);//102
console.log(v);//102

let r=78;
let s=++r;
console.log(r);//79
console.log(s);//79

//Decrement
let e=89;
let f=e--;
console.log(e);//88
console.log(f);//89

let c=100;
let d=c--;
console.log(c);//99
console.log(d);//100

let n=90;
let l=--n;
console.log(n);//89
console.log(l);//89


let m=10;
let t=--m + m--;
console.log(m);//8
console.log(t);//18

console.log("-----short hand operators----");

/*
+=,-=,*=,/= : y+=20   y=y+20
*/

let y=10;
console.log(y);//10
y+=20;// y=y+20
console.log(y);//30

y-=15;//y=y-15
console.log(y);//15

y*=2;//y=y*2
console.log(y);//30

y/=10;//y=y/10
console.log(y);//3

let w=80;
w/=4;//w=w/4
console.log(w);//20

let o=10;
o%=10;//o=o%10
console.log(o);//0

console.log("-------Relational Operators-------");
/*
>,>=,<,<=,!=

Equality operators
=========================
1.loose equality == (Not recommended)
--------------------------------------
In loose equality value will coerced(type of value will convert first) and then value comapared



2.strict equality === (Recommended)
-------------------------------------
As it is value compared here type coercion(type casting) is not applicable

Test Data
==============
c=99, d=100 m=8 t=18 e=88 f=89 r=79 s=79
*/

console.log("Greater than >: "+(d>f));//true
console.log("Greater than equal to >=: "+(f>=t));//true
console.log(r>=s);//true
console.log(m>=t);//false
console.log("less than <: "+(t<c));//true
console.log("less than equal to <=: "+(e<=c));//true
console.log(d<=r);//false
console.log("Not equal to !=, !=="+(d!=c));//true
console.log("Not equal to !=, !=="+(d!==c));//true
console.log(r!=s);//false
console.log(r!==s);//false

/*
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality
Equality operators
=========================
1.loose equality == (Not recommended)
--------------------------------------
In loose equality value will coerced(type of value will convert first) and then value comapared

2.strict equality === (Recommended)
-------------------------------------
As it is value compared here type coercion(type casting) is not applicable
*/

//loose equality
console.log(100==100);//true
console.log("100" == 100);//true

//edge case
console.log(null == undefined);//true
console.log(null == null);//true
console.log(null == "hello");//false

//strict equality

console.log(100===100);//true
console.log("100" === 100);//false
console.log("Google" === "Google");
console.log(null === undefined);//false


console.log("-----logical operators------");
/*

c1      c2          c1&&c2(AND)         c1||c2(OR)      !c1(NOT)
true    true            true               true             false
true    false           false               true            false
false   true            false               true            true
false   false           false               false           true

Test Data
==============
c=99, d=100 m=8 t=18 e=88 f=89 r=79 s=79

*/

console.log("-----&&-----");
console.log((r===s) && (d>c));//true
console.log((m<t) && (t>=e));//false
console.log((c>=d) && (m<r));//false
console.log((e>=f) && (r!=s));//false

console.log("-----||-----");
console.log((r===s) || (d>c));//true
console.log((m<t) || (t>=e));//true
console.log((c>=d) || (m<r));//true
console.log((e>=f) || (r!=s));//false

console.log("----!(NOT)----");

console.log(r===s);//true
console.log(!(r===s));//false


console.log("-----Ternary Operator------");
/*5.Ternary Operator / if-else
=====================
Syntax:
===========
condition?true:false
*/

//scenario: age validation

let age=10;

if(age>=18)
{
    console.log("Adult");
    
}else
{
    console.log("minor");
    
}


console.log("---------");

//condition?true:false
(age>=18)?console.log("Adult"):console.log("minor");

//headles:CICD?true:false

console.log(null+1);




























































