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
//while loop

//Print hello statement 5 times

let i=1;
while(i<=5)
{
    console.log("Hello");
    i++;
    
}

//calculate sum of digits num=123 1+2+3=6 here we can use while loop as digits are not fixed

let num=1036,rem=0,sum=0;
//floor(): Returns the greatest integer less than or equal to its numeric argument.
while(num>0)
{
    rem=num%10;
    num=Math.floor(num/10);
    sum=sum+rem;
}

console.log("Sum of digits are: "+sum);

console.log("----------------------");
//Reverse number

let num1=9835689,rm=0,rev=0;
console.log("Original number is: "+num1);
while(num1>0)
{
    rm=num1%10;
    num1=Math.floor(num1/10);
    rev=rev*10+rm;
}
console.log("Reverse number is: "+rev);


/*
homework
1. write a code to check given number is palindrom
2. write a code to check 153 is an armstrong number
 sum=sum+rem*rem*rem;
 
*/














