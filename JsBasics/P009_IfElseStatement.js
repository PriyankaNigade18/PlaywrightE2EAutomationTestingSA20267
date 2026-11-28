/*
If-else validated true/false condition
*/

/*Validate API response code

Response code is 3 digit number
100-199 : informational
200-299 : successful
300-399 : Redirectional
400-499 : client error
500-599 : Server error

scenario: test for status code should be 201 for post call

*/

//scenario: test for status code should be 201 for post call

let statusCode=201;

if(statusCode === 201)
{
    console.log("Valid status code for post call");
    
}else
{
   console.log("InValid status code for post call");
}

console.log("-----------------------");

//Range validation 200-299

let responseCode=280;

if(responseCode>=200 && responseCode<=299)
{
 console.log("This is successful response!");
    
}else{
    console.log("status code not matched!");
    
}

console.log("-----------------");
//test for even/odd number
//test for given number is positive or negative







