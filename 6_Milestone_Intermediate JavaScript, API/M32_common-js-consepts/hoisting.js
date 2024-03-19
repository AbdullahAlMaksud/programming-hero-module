print5();
console.log(print10);
print10();

for (let i = 0; i< 5; i++) {
    console.log(i);
}
// console.log('Outside', i)

function print5(){
    console.log(5);
}
var print10 = function(){
    console.log('Inside print10', 10)
}

//হোয়েস্ট করা মানে প্রোগ্রামের সবার ওপরে তুলে ধরা।

