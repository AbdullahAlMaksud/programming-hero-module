const products = [
    { id: 1, name: 'lenovo', price: 65000 },
    { id: 2, name: 'dell', price: 45000 },
    { id: 3, name: 'hp', price: 40000 },
    { id: 4, name: 'mac', price: 165000 },
]

// similar
// has some properties, method
class Products{
    country = 'Bangladesh';
    constructor(name){
        this.name = name;

    }
    speak(talk){
        console.log(`talking about ${talk}`)
    }
}

const lenovo = new Products('lenevo laptop')
// console.log(lenovo);
// lenovo.speak('Ki kow');

class Teacher{
    constructor(name, subject){
        this.name = name;
        this.subject = subject;
    }
    lecture(){
        console.log('Sir is teaching Math')
    }
}

const tapon = new Teacher ('Tapon Sir', 'Physics');
console.log(tapon);

const rashid = new Teacher ('Rashid Sir', 'Physics');
console.log(rashid);