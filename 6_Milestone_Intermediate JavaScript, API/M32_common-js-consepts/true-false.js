/**
 * Truthy:
 * 1. True
 * 2. Any Number (+ve, -ve) will be truthy other THAN 0;
 * 3. Any String is Truthy other THAN empty string
 * 4. '0' 'false'
 * 5. {} (empty object)
 * 6. [] (empty array)
 * 
 * Falsy:
 * 1. false
 * 2. 0
 * 3. '' (empty String)
 * 4. undefined
 * 5. null
 */

let x = [];
if (x) {
    console.log('value of x is truthy');
}
else {
    console.log('value of x is flasy');
}

//optional
//check falsy
const y = '';
if (!y) {
    console.log('value is falsy');
}

//check truthy
const z = 34;
if(!!z){
    console.log('value is truthy');
}