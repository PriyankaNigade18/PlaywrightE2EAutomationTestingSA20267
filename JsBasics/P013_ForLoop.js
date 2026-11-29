/*
Loop
=============
For number of iterations we use loop

1.for loop
==================
- When number of iterations are fixed
Scenarios:
    - calendar/date picker  days are fixed 30,31, feb 28/29
    - dropdown,list,menu with fixed number of options


2. While loop
======================
- while loop is called entry controlled loop
- When number of ietrations are not fixed
Scenarios: - Dynamic list where number of options are not fixed
        - any action where number of steps are not fixed
        - Pegination webtable scenario, where number of pages are not fixed

3. do-while loop
====================
- do while loop is exit controlled loop
- if you are expecting one time iteration then use do wihile

senario: one time iteration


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

//print hello statement 5 time
console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");
console.log("Hello");

console.log("-------------------");
//with loop

for(let i=1;i<=5;i++)
{
    console.log("Hello");
    
}

console.log("-------------");
// print 1 to 10 numbers

for(let i=1;i<=10;i++)
{
    console.log(i);
    
}

console.log("-------------");
//print 10 to 1 numbers
for(let i=10;i>=1;i--)
{
    console.log(i);
    
}
console.log("-------------");
//Interview question
//By default for loop condition is true
// for(;;)
// {
//     console.log("Hi");
    
// }
//loop will execute infinite time

//1. sum of natural number logic 1+2+3+4+...+100=5050

let sum=0;
for(let i=1;i<=100;i++)
{
    sum=sum+i;
}
console.log("Sum of 100 natural numbers: "+sum);

console.log("-----------------");

//2. factorial number logic: 5!=5*4*3*2*1=120

let fact=1;
for(let i=5;i>=1;i--)
{
fact=fact*i;
}

console.log("Factorial of 5 is: "+fact);

console.log("-----------------");
//for loop with condition
//print only even numbers upto 25

for(let i=1;i<=25;i++)
{
    if(i%2===0)
    {
        console.log("even number: "+i);
        
    }
}


















