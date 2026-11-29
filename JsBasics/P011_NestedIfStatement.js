/*
Nested If
===============
- It will validate multiple condition
- When conditions are dependent there use nested if

*/
/*
Scenari1: If student score is greater than or equal to 40 then only student pass 
the exam and we can check grade otherwise grade no need to check

40 to 65 ---->B
66 to 85----->A
86 to 100---->A++
*/

let score=68;

if(score>=40)
{
    console.log("You clear the Exam! Pass");

    if(score>=40 && score<=65)
    {
        console.log(" B Grade ");
        
    }else if(score>=66 && score<=85)
    {
        console.log(" A Grade ");
        
    }else if(score>=86 && score<=100)
    {
        console.log(" A++ Grade ");

    }
    
}else{
    console.log("You are Fail!");
    
}

console.log("----------------");
/*
marks greater than and equal to 90 --->A
marks greater than and eqaul to 95--->A++
otherwise B grade
*/

let marks=98;

if(marks>=90)
{
    if(marks>=95)
    {
        console.log("A++");
        
    }else{
        console.log("A");
        
    }
}else{
    console.log("B");
    
}







