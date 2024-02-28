//var : no reason to use var anymore
//let : allowed to reassign
//const  : do not allow it to reassign

const money = 25;
// money = 50;
const rich = money + 20;
console.log(rich);

let count = 0;
count = count + 10;
console.log(count);

const numbers = [23,4,23,12,56];
// numbers = [4,5,7,7];
numbers[1] = 55;
numbers.push(8,9,65);
console.log(numbers);


// object
const student = {
    name: 'moyna pakhi',
    class: 12
}
// student = {name:'Kokil konthi'};
student.name = 'Moyur Konthi'; 
console.log(student);


//loop
let sum = 0;
for(let i = 0; i<10; i++){
    const num = i;
    sum = sum+num;
}
console.log(sum);