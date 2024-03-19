/**
 * 8 ways to get Undefine;
 * 1. variable tha is not initialized will give undefined;
 * 2. function with no return
 * 3. parameter that is not passed will be undefined
 * 4. if return has nothing on the right side will return undefined.
 * 5. property tat doesn't exists on an object will give you undefined
 * 6. accessing array elements outside of the index range.
 * 7. delete an element inside an array
 * 8. set a value directly to undefined.
 */

let first;
console.log(first);

function second (a,b){
    const total = a+b;
}
const result = second();
console.log(result);

function third(a,b,c,d){
    const total =a+b+c+d;
    console.log(a,b,c,d);
}
third(2,5);

function noNegative(a,b){
    if(a<0||b<0){
        return
    }
    return a+b;
}
const total = noNegative(2,-5);
console.log(total);

const fifth = {id: 2, name:'ponchom', age: 40}
console.log(fifth.address);

const sixth = [4, 89, 98, 44, 32]
console.log(sixth[1], sixth[5], sixth[200]);


const seventh = [4, 89, 98, 44, 32]
//you should not do it. instead splice
delete seventh[1];
console.log(seventh);

const eighth = undefined;
console.log(eighth);


const ninth = null;
const data = {results: [], updated: null}
console.log(typeof undefined);
console.log(typeof null);