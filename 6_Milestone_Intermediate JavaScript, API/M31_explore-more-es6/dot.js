const person = {
    name: 'Kodom Ali',
    job: 'Badam Khai',
    3: 'third',
    'add-dress': 'KochuKhet'
}

const prop = 'job';
console.log(person.job);
console.log(person['job']);
console.log(person[prop]);

console.log(person['3']);

console.log(person["add-dress"])