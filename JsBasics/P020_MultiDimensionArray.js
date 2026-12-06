/*
Types of Array
================
1.Single dimensional 1D array
2.Mult dimensional 2D array
*/



console.log("--------------1D array---------");
let product=['Mobile','laptop','Display','Keyboard'];
console.log(product);//[ 'Mobile', 'laptop', 'Display', 'Keyboard' ]
console.log(product.length);//4

console.log("--------------2D array---------");


let userCredentials=[
                ["Admin","admin123"],
                ["Smita","smita123"],
                ["Amit","amit123"],
                ["Sneha",'sneha123']];


console.log(userCredentials);
console.log("Total Rows are: "+userCredentials.length);//4
//row-->column--->value
console.log("Total columns are: "+userCredentials[0].length);//2


//How to read single entry: //userCredentials[rowindex][columnindex]
console.log(userCredentials[2][0]);//Amit
console.log(userCredentials[1][1]);//smita123

console.log(userCredentials[3]);//[ 'Sneha', 'sneha123' ]

//existing row with wrong column index
console.log(userCredentials[2][9]);//undefined

//for wrong row index get the column data
//console.log(userCredentials[8][6]);//TypeError: Cannot read properties of undefined (reading '6')


console.log("----Iteration-----");

for(let row=0;row<userCredentials.length;row++)
{
    let rowData="";
    for(let cell=0;cell<userCredentials[row].length;cell++)
    {
        //console.log(userCredentials[row][cell]);
        
        rowData=rowData+userCredentials[row][cell]+"   ";
    }
    console.log(rowData);
    
}

console.log("-------------------");
//collection of Objects

//js object
let person={
    id:101,
    fname:"Jay",
    address:"Mumbai"
}
console.log(person);

//for...in loop for object (Keys)
for(let i in person)
{
console.log(i);//keys

}

console.log("----------");
for(let i in person)
{
    //console.log(`At key: ${i} value is: ${person[i]} `);
    console.log(person[i]);
   
    
    
}




let studentData=[
    { id: 101, fname: 'Jay' },
    { id: 102, fname: 'Kiran' },
    { id: 103, fname: 'Abhiram' },
    { id: 104, fname: 'Sunitha' },
    { id: 105, fname: 'Pallavi' }
]

console.log(studentData);

//print 3rd row where index=2
console.log(studentData[2]);//{ id: 103, fname: 'Abhiram' }

console.log("-----for...of loop-----");

for(let obj of studentData)
{
    console.log(obj);
    
}

console.log("-------------");

//get only ids
for(let student of studentData)
{
console.log(student.id);
//console.log(student['id']);


}


//interview question

//sum of array element
let num=[10,20,30,40,50];
let sum=0;
for(let i of num)
{
    sum=sum+i;
}

console.log("sum of array elements: "+sum);

console.log("-------------");
//find all even numbers from give array and store it into result array 
let data=[1,2,3,4,5,6,7,8,9,10];

for(let i of data)
{
    if(i%2===0)
    {
        console.log("Even number is: "+i);
        
    }
}

console.log("-------------------");

let result=[];
let index=0;
for(let i of data)
{
    if(i%2===0)
    {
        result[index]=i;
        index++;
    }
}

console.log("Even numbers: "+result);

console.log("Even numbers: ",result);

//Array Methods

console.log("--------------------");

let res=[];

for(let i of data)
{
    if(i%2===0)
    {
        res.push(i);
    }
}

console.log("Even numbers: ",res);












