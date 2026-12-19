
/*
Oject Immutable: modification not allowed:
1.freeze()
------------
Prevents the modification of existing property attributes and values, and prevents the addition of new properties.

2.seal()
Prevents the modification of attributes of existing properties, and prevents the addition of new properties.

*/
const  user1={
    id:1010,
    fname:'Kiran',
    location:'UK'
}

console.log(user1);
//lets make object Immutable

Object.freeze(user1);

//read
console.log(user1.fname);
console.log(user1.location);
console.log(user1.id);

//add new property
//user1.phno=900909090;//TypeError: Cannot add property phno, object is not extensible

//modify 
//user1.id=90909;//TypeError: Cannot assign to read only property 'id' of object '#<Object>'

//delete
//delete user1.fname;//TypeError: Cannot delete property 'fname' of #<Object>

//let : reference is modified/changed/mutable
user1={phno:979898};//TypeError: Assignment to constant variable.
console.log(user1);

console.log("-------------------");

const user2={
    id:2020,
    fname:'Madhavi',
    location:'US'
}
console.log(user2);

Object.seal(user2); //modify exesting property but you can not delete and add new 

//read
console.log(user2.fname);
console.log(user2.location);
console.log(user2.id);

//add
//user2.phno=89809809;//TypeError: Cannot add property phno, object is not extensible

//modification allowed for existing properties
user2.location="India";
console.log(user2);

//delete
//delete user2.location;//TypeError: Cannot delete property 'location' of #<Object>







