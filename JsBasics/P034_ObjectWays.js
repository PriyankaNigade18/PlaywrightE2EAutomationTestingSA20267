/*
In Js we have 4 ways to declare object
==============================
1. Object literal: Key:value
2. Class level Object (ES6)

3. Constructor function(ES6)
4. Prototype based object(older)

*/

console.log("-------Object literal-----");
let user={
    id:11,
    fname:"Sagar",
    subject:"Testing"
}

console.log(user);

console.log("-------class level object-----");

class Product
{
    pid;
    pname;

    constructor(id,name)
    {
        this.pid=id;
        this.pname=name;
    }

    getProductData()
    {
        console.log(this.pid);
        console.log(this.pname);
        
        
    }
}

//Object
const p1=new Product(11,"Laptop");
p1.getProductData();

console.log("=======Constructor function=========");
/*
-constructor function is used to create object
-this if function where name of function must be capital latter
ES6
-Note: This constructor function may be converted to a class declaration.
*/

function TrainerData(name)
{
    this.name=name;
    this.show=function()
        {
            console.log("Trainer name is: "+this.name);
            
        }

}

//object
let t1=new TrainerData("Priyanka");
t1.show();

console.log("======Prototype Object=========");
/*
Object.create()
Based on defined prototype we can create object
Creates an object that has the specified prototype or that has null prototype.
*/

let u2=Object.create(user);
console.log(u2.fname);




