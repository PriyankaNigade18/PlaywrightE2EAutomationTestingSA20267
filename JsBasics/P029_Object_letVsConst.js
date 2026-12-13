

//const keyword in Object will make reference immutable


//let : mutable      const= immutable data
let id=100;
id=101;
id=201;
console.log(id);//201

const orgName="BeizzTech";
//orgName="BeizzITTech";//TypeError: Assignment to constant variable.

console.log("----------Object-------------");


let user1={
    id:1010,
    fname:"Seema"
}

console.log(user1);
//read
console.log(user1.fname);


//add
user1.address="Us";
console.log(user1);

//modify
user1.fname="Seema kat";
console.log(user1);

//delete
delete user1.address;
console.log(user1);


console.log(user1);
user1={profile:"SDET"};
console.log(user1);


console.log("---------");
//CRUD allowed but const keyword in Object will make reference immutable
const user2={
    id:2020,
    fname:"Ravi"
}
console.log(user2);

//read()
console.log(user2.fname);

//add new property
user2.address="UK";
console.log(user2);

//modify 
user2.fname="Ravi Kiran";
console.log(user2);

//delete
delete user2.fname;
console.log(user2);

//refernce is immutable for const
//user2={profile:"QA",salary:709808098};//TypeError: Assignment to constant variable.











