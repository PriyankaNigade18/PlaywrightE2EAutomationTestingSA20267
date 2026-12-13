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



In Js we have 4 ways to declare object
==============================
1. Object literal: Key:value
2. Class level Object (ES6)

3. Constructor function(ES6)
4. Prototype based object

*/

console.log("------Object literal------");

let user={};
console.log(user);//{}
console.log(typeof user);//object

let student={
    //data
    id:1010,
    fname:'Sarang',
    projects:['selenium','Playwright','Cypress'],

    //method/function
    read:function()
    {
        console.log("This is read() function...");
        
    }
    
}

console.log(student);
console.log(typeof student);//object

//Operations: CRUD-->create/add, read, upadate ,delete

/*
To read any value
=================
1. dot notation syntax
------------------------
ObjectName.keyname

2.square bracket notation syntax
---------------------------------
objectName['key'];//string key

*/

//dot notation

console.log(student.id);//1010
console.log(student.fname);//Sarang
console.log(student.projects);//[ 'selenium', 'Playwright', 'Cypress' ]

//method
student.read();//This is read() function...

//square barcket notation['Kay']
console.log(student['fname']);
console.log(student['id']);
console.log(student['projects']);

//method call
student['read']();

//wanted to read Playwright project
console.log(student.projects[1]);//Playwright

console.log("------------------");

console.log(student);
//How to add new properties to object
student.subject="Testing";
console.log(student);

//Modify/update property of object
student.subject="Automation Testing";
student.projects[2]="TOSCA";
console.log(student);

//delete the property
delete student.fname;

//delete first project
delete student.projects.shift()

console.log(student);













