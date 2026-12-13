
/*
String
=============
-Collection of Characters
- String is primitive data type and Immutable Object in Js


Syntax:
============
let fname="Jay";
fname=['J','a','y']
index:  0   1   2
*/
let fname="Jay";
for(let i=0;i<fname.length;i++)
{
    console.log(fname[i]);
    
}

console.log("-----");
for(let i of fname)
{
    console.log(i);
    
}
console.log("---------------");

//Immutable 
let s1="Hello";
let s2="Hello";

console.log(s1 === s2);//true

//s1[0]='h';//TypeError: Cannot assign to read only property '0' of string 'Hello'

s1=s1+"All";

console.log(s1 === s2);//false

console.log("------------");

//length Property:Returns the length of a String object.
let ss1="Hello All";
console.log("Total characters are: "+ss1.length);//9

//Methods
//conversion: toUpperCase() toLowerCase()
//Converts all the alphabetic characters in a string to uppercase.
console.log(ss1.toUpperCase());
//Converts all the alphabetic characters in a string to lowercase.
console.log(ss1.toLowerCase());

//Equality test ===
let ss2="Facebook";
let ss3="Facebook";

console.log(ss2 === ss3);//true
let ss4="facebook";
console.log(ss2 === ss4);//false

//partial match: includes():search for substing
let ss5="Playwright is webui automation framework";
console.log("Search for framework?: "+ss5.includes("framework"));//true
console.log("Search for WebUI?: "+ss5.includes("WebUI"));//false

//startsWith(): look for prefix value match
console.log("Is string startswith Playwright?: "+ss5.startsWith("Playwright"));//true
console.log("Is string startswith Play?: "+ss5.startsWith("Play"));//true
console.log("Is string startswith p?: "+ss5.startsWith("p"));//false
console.log("Is string startswith wright?: "+ss5.startsWith("wright"));//false

//endsWith(): look for suffix value
console.log("Is string endswith framework?: "+ss5.endsWith("framework"));//true
console.log("Is string endswith work?: "+ss5.endsWith("work"));//true
console.log("Is string endswith frame?: "+ss5.endsWith("frame"));//false
console.log("Is string endswith K?: "+ss5.endsWith("K"));//false

//trim(): To ignore white space before and after string 
//Removes the leading and trailing white space and line terminator characters from a string.
let ss6="      welcome all      ";
console.log(ss6);
console.log(ss6.trim());

//charAt(index):Returns the character at the specified index.

let ss7="Automation Testing";
//index 0 to 17

console.log(ss7.length);//18
console.log("character at index 0: "+ss7.charAt(0));//A
console.log("Character at index 17: "+ss7.charAt(17));//g
//for wrong index string returns blank space
console.log("charcater at index 20: "+ss7.charAt(20));

//indexOf('charcater/string')
//Returns the position of the first occurrence of a substring, or -1 if it is not present.
console.log("index of character o?: "+ss7.indexOf('o'));//3
console.log("index of character x?: "+ss7.indexOf('x'));//-1

//lastIndexOf()
console.log("Last index for character t?: "+ss7.lastIndexOf('t'));//14

//get multiple index for character t
let count=0;
for(let i=0;i<ss7.length;i++)
{
    if(ss7.charAt(i)==='t' || ss7.charAt(i)==='T')
    {
        console.log(i);//2 6 11 14
        count++;
        
    }

}

console.log("Total count: "+count);//4


//concat()
let ss8="Hello";
let ss9="All";
console.log(ss8+" "+ss9);
console.log(ss8.concat(" "+ss9));

console.log(ss8.concat(" "+[ss9+" lets learn "+ss7]));//Hello All lets learn Automation Testing

//replace():Replaces text in a string, using a regular expression or search string.
let toolInfo="Playwright is WebUi testing and API testing with mobile web app testing automation testing framework"
console.log(toolInfo);
console.log(toolInfo.replace('testing',"******"));
//Replace all instances of a substring in a string, using a regular expression or search string.
console.log(toolInfo.replaceAll('testing',"script"));


//substring():Returns the substring at the specified location(index=0) within a String object.
console.log(toolInfo);
console.log(toolInfo.substring(10));//start position is 10
console.log(toolInfo.length);//100
console.log(toolInfo.substring(20,90));//start position is 20 and end position is 90

//split('pattern'):array[]:Split a string into substrings using the specified separator and return them as an array.

let skills="Selenium,Cypress,Playwright,Appium,Postman,KarateFramewor,RobotFramwork";
console.log(skills);

let toolSet=skills.split(",");
console.log(toolSet);

console.log(toolSet[2]);//Playwright
console.log(skills.split(",")[2]);//Playwright


/*
Validate bill
bill should be less than 10000
*/

let bill="Your total amount is 5000";
let data=bill.split(" ")[4];
console.log(typeof data);//string
//string to number
let amount=Number(data);
console.log(typeof amount);//number

if(amount<10000)
{
    console.log("Valid amount!");
    
}

//reverse any string?

let courseName="Javascript With Playwright";
console.log(courseName);

let result="";
for(let i=courseName.length-1;i>=0;i--)
{
    result=result+courseName.charAt(i);
}

console.log("Reverse string: "+result);


//find total words from string

let ss10="Hello all Lets start with next chapter that is Object";
console.log(ss10.split(" ").length);//10

//number of characters
console.log(ss10.length);//53




























