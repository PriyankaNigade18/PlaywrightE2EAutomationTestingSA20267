/*
Function
=============
- Group of statements which perform some functionality that is called function

Javascript support two types function
====================================
1. Function declaration
2. Function Expression
        2.1. Anonymous function: function declare without name
        2.2. Arrow function :shorthand function

        Parameter passing
        return keyword
        Call back function(Array method: map,filter,reduce,forEach)


*/


console.log("---Function declaration-----");

function test1()
{
    console.log("This is declaration function is calling...");
    
}
//call
test1()//This is declaration function is calling...
console.log(typeof test1);//function
console.log("Function name:"+test1.name);//Function name:test1

console.log("---function declaration with parameters-----");
//To make your code as dynamic code parameter passing is required
function add(num1,num2)//2 parameter num1 and num2 both are local
{
console.log("Addition is: "+(num1+num2));//Addition is: 300

}

//call
add(100,200);//argument means real 
add(30,78);
add(90,66);


console.log("---function declaration & parameters with return keyword-----");
/*
return keyword
===================
- from any function if you want to return some result/data then use return keyword
- return statement is always last line of function
- value of return it returns to calling function

- return value either we can store into variable or we can print it
*/

function test2()
{
    return "Hello All";

}

//call
test2();//no output

let result=test2();
console.log(result);//Hello All
//OR
console.log(test2());//Hello All

//Real time usecase
function getPageTitle()
{
    return "PageTitle";
}

console.log("current page title is: "+getPageTitle());

/*
In Pw every test case executes on Chromium,Webkit,firefox

*/

//javascript documentation
/**
 * 
 * @param {string} browserName 
 */
function launchBrowser(browserName)
{
    switch (browserName.toLowerCase()) {
        case "chromium":
            console.log('Test case is executing on Chrommium');
            //return true;
            break;
    
        case "webkit":
            console.log('Test case is executing on Webkit');
            //return true;
            break;


        case "firefox":
            console.log('Test case is executing on Firefox');
           // return true;
            break;

        default:
            console.log("Wrong Browser!Test case will execute on Default browser Chrome");
           // return false;
            break;
    }

}
//call

launchBrowser("webkit");//Test case is executing on Webkit
launchBrowser("WEBKIT");//Test case is executing on Webkit

//launchBrowser(1234);

launchBrowser("chromium");










