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

//dowhile loop

//print hello 5 times

let i=1;
do{
console.log("Hello");
i++;

}while(i<=5);

console.log("-----------------");

//one time execution
let j=1;
do{
    console.log("Welcome");
j++;
}while(j>5);//fail
