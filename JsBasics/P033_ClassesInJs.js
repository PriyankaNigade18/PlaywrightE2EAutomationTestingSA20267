/*
Object
===============
- Object is any real world entity which has state and Behavior
- Object is instance of class
- Object is nonprimitive data type and In Js is dynamic object

class
===============
- Class is template/blueprint to declare object information
- Class is collections of similar type of object

In Js Object will be created for class using new keyword
Syntax:
------------
ketword referenceVariableName=new Classname();

Constructor
=============
- It is special method used to initialize object
- In Js one constructor allowed so constructor overloading is not supported
- Constructor get called at the time of object creation

this keyword
=============
this keyword refers current class object(data/method)

*/


class StudentData
{
    //public data/global
        id;
        fname;

    //constructor: Initializing data/object
    constructor(id,fname)//local
    {
        //assign local variable data to global variable
       this.id=id;
       this.fname=fname;

    }
    //Methods
    getData()
    {
        console.log("Student id is: "+this.id);
        console.log("Student name is: "+this.fname);
        
    }

}

//Object
let s1=new StudentData(111,"Renu");
s1.getData();

let s2=new StudentData(112,"kumar");
s2.getData();

let s3=new StudentData(113,"Abhi");
s3.getData();


console.log("-------------");


class EmployeeData
{
    eid;
    ename;
    esalary;
    eaddress;
    eprofile;

    constructor(id,name,salary,address,profile)
    {
        this.eid=id;
        this.ename=name;
        this.esalary=salary;
        this.eaddress=address;
        this.eprofile=profile;
    }

    //SyntaxError: A class may only have one constructor
    // constructor(address,profile)
    // {
    // this.eaddress=address;
    // this.eprofile=profile;
    // }

    getInfo()
    {
        console.log("Employee id: "+this.eid+"\nEmployee name is: "+this.ename+"\nEmployee esalary:"+this.esalary+"\nEmployee address:"+this.eaddress+"\nEmployee profile:"+this.eprofile);
        
    }
}

//object
let e1=new EmployeeData(201,"Sarang",9809898,'pune','Qa');
e1.getInfo();

let e2=new EmployeeData(301,"Amit",687897);
e2.getInfo();//for profile and address you will get undefined









