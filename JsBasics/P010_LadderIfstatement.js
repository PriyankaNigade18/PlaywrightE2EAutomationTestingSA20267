
/*
Ladder if /if-else-if statement
==============================
To validate mutiple conditions we use ladder if

*/
//find largest number / equal number amoung three

let num1=1000,num2=1000,num3=1000;

if(num1>num2 && num1>num3)
{
    console.log(`${num1} is greater than ${num2} and ${num3}`);
    
}else if(num2>num1 && num2>num3)
{
    console.log(`${num2} is greater than ${num1} and ${num3}`);
    
}else if(num1===num2 && num2===num3)
{
    console.log("All Numbers are equal!");
    
}else{
    console.log(`${num3} is greater than ${num1} and ${num2}`);
    
}

console.log("------------------------");

/*
Scenario: Test for Browser validate
Test case is executing in 3 browsers chromium/webkit/firefox

To convert given string into uppercase/lowercase
-----------------------------------------------
toUpperCase()
toLowerCase()
*/

let browserName="Webkit".toLowerCase();

if(browserName === "chromium")
{
    console.log("Test case is executing on Chromium");
    
}else if(browserName === "webkit")
{
    console.log("Test case is executing on WebKit");
    
}else if(browserName === "firefox")
{
    console.log("Test case is executing on Firefox");
    
}else{
    console.log("Browser is not supported!");
    
}


