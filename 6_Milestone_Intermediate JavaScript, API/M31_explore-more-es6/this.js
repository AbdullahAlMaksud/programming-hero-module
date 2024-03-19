class Person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    sleep(){
        console.log(`Sleeping now ${this.name}`);
    }
    activity(){
        this.sleep();
    }
}

const kodom = new Person('Kodom Ali', 35);
console.log(kodom);
kodom.sleep();
const badam = new Person('Kacha Badam', 45);
badam.sleep();

//bejal
const lazy = kodom.sleep;
lazy();