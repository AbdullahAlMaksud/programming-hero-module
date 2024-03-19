const user = {id:1, name: 'Gorib Amir', job:'actor'}
// JavaScript Object Notation (JSON)
const stringified = JSON.stringify(user)
// console.log(user);
// console.log(stringified);

/*
{"id":1,"name":"Gorib Amir","job":"actor"}
PS C:\Module_(Project)\M33_explore-api\js>  
*/

const shop = {
    owner: 'Alia',
    address: {
        street: 'Kochukhet',
        city: 'Dhaka',
        country: 'Bangladesh'
    },
    products: ['lapton', 'mic', 'monitor', 'keyboard'],
    revenue: 45000,
    isOpen: true,
    inNew: false
};
console.log(shop);
const shopJeson = JSON.stringify(shop);
console.log(shopJeson);

const shopObject = JSON.parse(shopJeson);
console.log(shopObject);