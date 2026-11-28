/*
Simple If help to validate true condition
Syntax
============
if(condition)
{
true block
}
*/

//Current year validation

//positive scenario: when condition is true
let actYear=2026;

if(actYear === 2026)
{
console.log("Current year is matched!: "+actYear);

}

console.log("-----------------");
//negative :if condition fails

if(actYear === 2027)
{
    console.log("Year matched!");
    
}

console.log("-----------------");
/*
Use cases: BaseUrl validation
==================================
- test for protocol : url must contains https
- url equality
- url should not be null


String Validation
======================
1. For string equality use ===
2. For partial match use includes()

*/

//url equality
let actUrl="https://www.facebook.com";
let expUrl="https://www.facebook.com";

//when condition true
if(actUrl === expUrl)
{
    console.log("Urls are equal!");
    
}

expUrl="https://www.google.com";

if(actUrl === expUrl)//condition fail then it will never exeute that true block
{
    console.log("Urls are equal!");
}

console.log("done");

console.log("------------------");

//url must have https protocol

if(actUrl.includes("https"))
{
    console.log("Url is valid!");
    
}

console.log("--------------------");

//url must have either http or https protocol

if(actUrl.includes("https") || actUrl.includes("http"))
{
    console.log("Url is valid!");
}


