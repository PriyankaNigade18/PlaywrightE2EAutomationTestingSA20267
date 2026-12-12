

/*
indexOf(searchElement,fromIndex?)
====================================
Returns the index of the first occurrence of a value in an array,
 or -1 if it is not present.
*/
let months=['Jan','Feb','Mar','Apr','May','Mar','Apr','Jun','Jul','Mar'];
//index      0      1    2      3     4    5      6     7     8     9

console.log(months);//['Jan','Feb','Mar','Apr','May','Mar','Apr','Jun','Jul','Mar'];

//first occurrence
let index1=months.indexOf('Mar');
console.log("first occurrence: "+index1);//2
let res=months.indexOf('Aug');
console.log(res);//-1

//second occurrence of Mar
let index2=months.indexOf('Mar',3);
console.log("second occurrence index: "+index2);//5

index2=months.indexOf('Mar',index1+1);//second occurrence index: 5

console.log("second occurrence index: "+index2);//second occurrence index: 5

//third occurence(last element)
console.log(months.indexOf('Mar',index2+1));//9

//get the last index number
//lastIndexOf():Returns the index of the last occurrence of a specified value in an array, or -1 if it is not present.
console.log(months.lastIndexOf('Mar'));//9



//single logic through which we can find all indexes

let result=[];
let count=0;
for(let i=0;i<months.length;i++)
{
    if(months[i]==='Mar')
    {
        result.push(i);
        count++;
    }
}

console.log("Total Occurance are : "+count);
console.log("All indexes for Mar are: "+result);



