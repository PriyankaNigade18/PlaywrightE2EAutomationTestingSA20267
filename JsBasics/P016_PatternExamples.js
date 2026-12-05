/*
//For Pattern In Js : first collect row wise result and then print it
* * * *
* * * *
* * * * 
* * * * 


*/


for(let i=1;i<=4;i++)//row
{
    let row="";
    for(let j=1;j<=4;j++)//column
    {
       row=row+"* ";
        
    }

console.log(row);

}

console.log("------------------------");
/*

* 
* * 
* * * 
* * * * *

*/


for(let r=1;r<=4;r++)
{
    let row="";

    for(let c=1;c<=r;c++)
    {
        row=row+"* ";
    }
    console.log(row);
    
}

console.log("-----------------");
/*

1 
2 2 
3 3 3 
4 4 4 4

*/

for(let i=1;i<=4;i++)
{
    let row="";
    for(let j=1;j<=i;j++)
    {

        row=row+i+" ";
    }
    console.log(row);
    
}


console.log("-----------------");
/*
1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 

*/

for(let i=1;i<=5;i++)
{
    let row="";
    for(let j=1;j<=i;j++)
    {
        row=row+j+" ";
    }
    console.log(row);
    
}

console.log("-----------------");

let k=1;
for(let r=1;r<=4;r++)
{
    let row="";
    for(let c=1;c<=r;c++)
    {
        row=row+k+" ";
        k++;
    }
    console.log(row);
    
}

console.log("------------------");
/*

****
***
**
*
 
*/

for(let i=4;i>=1;i--)
{
    let row="";
    for(let j=1;j<=i;j++)
    {
        row=row+"* ";
    }
    console.log(row);
    
}

















