/*
1.break
-----------------
-break statement applicable for switch and loop
-break will exit from loop and switch body
A 'break' statement can only be used within an enclosing iteration or switch statement.

2.continue
-----------------
- continue statement will skip certain part of code and continue all iteratio
- continue statement is applicable for loop
A 'continue' statement can only be used within an enclosing iteration statement.

3.return : with Function


*/

for(let i=1;i<=10;i++)
{
if(i>=5)
{
    break;
    
}else
{
    console.log(i);//1 2 3 4
    
}
}

console.log("--------------");

for(let i=1;i<=10;i++)
{
    if(i>5)
    {
        break;
    }else
    {
        console.log(i);//1 2 3 4 5
        
    }
}

console.log("-----------------");

for(let r=1;r<=4;r++)
{
    for(let c=1;c<=4;c++)
    {
        break;
    }
    console.log("Hi...");//will 4 time
    
}

console.log("Hello.....");//will 1 time

console.log("-----------------");

for(let i=1;i<=10;i++)
{
    if(i===7)
    {
        continue;//skip certain part of code
    }else
    {
        console.log(i);
        
    }
}










