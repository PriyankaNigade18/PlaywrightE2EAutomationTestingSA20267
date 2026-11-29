/*
Switch Case
===============
- To validate multiple conditions we can use switch case
- Performance wise switch case is better than ladderif and nested if

Syntax
===========

switch (key) {
    case value:
        
        break;

    default:
        break;
}

break Statement
====================
- break will take control outside the switch block and loop

*/
console.log("Program started......");


//traffic lights

let color="yellow".toLowerCase();

switch (color) {
    case "red":
        console.log("STOP");
        break;
    case "green":
        console.log("GO");
        break;
    case "yellow":
        console.log("READY");
        break;

    default:
       console.log("Color Error!");
       
}
console.log("Program Ends.....");

console.log("----------------");

//Browser validation with switch case
let browserName="chrome".toLowerCase();

switch (browserName) {
    case "chromium":case "chrome":case "edge":
           console.log(`Test case executing on valid browser:${browserName}`);
        break;
    case "webkit":
        console.log("Test case executing on valid browser: Webkit");
        break;
    case "firefox":
        console.log("Test case executing on valid browser: Firefox");
        break;

    default:
        console.log("Invalid browser..!");
        break;
}
