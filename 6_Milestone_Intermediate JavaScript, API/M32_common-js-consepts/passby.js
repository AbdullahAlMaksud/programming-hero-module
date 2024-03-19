//Primitive Types are pass by Value
let num1=5;
let num2 =7;
function multiply (a, b){
    a = 27;
    const result = a*b;
    return result;
}
console.log(num1);
// const output = multiply(num1, num2);
multiply(num1, num2);
console.log(num1);


//Non-Primitive Type ==> Object and Array are pass by refarence
let student1 = {name: 'Jalil', partner: 'Borsha'}
let student2 = {name: 'Riaj', partner: 'Anika'}
function makeMovie (couple1, couple2){
    couple1.name = 'Ononto'
    couple2.partner = 'Mim'
}
console.log(student1, student2);
makeMovie(student1, student2);
console.log(student1, student2);