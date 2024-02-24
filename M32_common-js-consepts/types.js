
//strongly typed Language
// int a = 5;
// string b = 'alim halim khalim'
// bool c = True;
// object student = {name: 'maksud', id: 55}
// int [] numbers = [12,34, 43]
//string [] friends = ['abul', 'babul'];

//JavaScript is a dynamic type Language
// primitive
const a = 5;
const b = 'Samsu ekhon kopay na';
const d = true;
//non-primitive
const ages = [45, 65, 48];
const student = { id: 23, class: 7 }
// console.log(typeof a, typeof b, typeof d, typeof ages, typeof student);

let x = 5;
let y = x;
console.log(x, y);
y = 7;
console.log(x, y);

const p = { job: 'web developer' };
let q = p;
// q = {job: 'Backend'};
q.job = 'front-end Developer';
console.log(p, q);