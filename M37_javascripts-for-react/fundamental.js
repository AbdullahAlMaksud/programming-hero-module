// 1. How to declare a Variable using let and const
const fatherName = 'Sayed'
let season = 'rainy';
season = 'winter';

//2. Condition
// 6 basic conditions: >,<,===,!==,<=,>=
//multiple condition: &&, ||

if (fatherName === 'sayed' || season === 'rainy') {

}
else if (fatherName === 'Sayed') {

}
else{

}

//3. Array
//index
//length, push,
const numbers = [23,234,54,31,77, 23, 11, 2];
numbers[0] = 56;

//4. loop
for(let i=0; i<=numbers.length; i++){
    const number  = numbers[i];
    console.log(number);
}

//5. function
function multiply (num1, num2){
    const result = num1 * num2;
    return result;
}

// 6. Object
// Three way to access property by name
const student = {
    name: 'Sakib Khan',
    age: 32,
    movies: ['king khan', 'Dhakar Mastan']
}

const myVariable = 'age'
console.log(student.name) // direct by property
console.log(student['age']); //access via property name string
console.log(student[myVariable]); //access via property name in a variable;

