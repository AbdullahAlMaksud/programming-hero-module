function greeting(greetingHandler, name){
    greetingHandler(name);
}

// const name = 'Halim Mama';
const numbers = [45, 54, 54];
const laptop = {price: 45000, brand: 'lenovo', memory: '8gb'};
// greeting(laptop)

function greetingHandler(name){
    console.log('Good Morning', name);
}

function greetEvening(name){
    console.log('Good Evening', name);
}

function greetNight(name){
    console.log('Good Night', name);
}

greeting(greetingHandler, 'Maksud');
greeting(greetingHandler, 'Abdullah');
greeting(greetingHandler, 'Tom Hanks');
greeting(greetEvening, 'Tom Hanks');
greeting(greetNight, 'Maksud Abdullah');
greeting(greetNight, 'Maksud');

function submitHandler(){
    console.log('submit button clicked');
}
document.getElementById('btn-submit').addEventListener('click', submitHandler);