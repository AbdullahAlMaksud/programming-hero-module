const numbers = [4, 5, 2, 8, 10];

//map ==> ম্যাপ ফাংশনটা মূলত অ্যারের মধ্যে একটা লুপ চালায়। এসময় ম্যাপ ফাংশনের মধ্যে দেওয়া ফাংশনটি কাজ করে। অ্যারের প্রতিটি উপাদান শেষ না হওয়া পর্যন্ত লুপ চালাতে থাকে, এবং ফাংশন দিয়ে পরিবর্তিত উপাদানগুলো সে নিজের মধ্যে একটি অ্যারে বানিয়ে সেখানে রাখে। লুপ শেষ হলে নতুন অ্যারেটি সরাসরি রিটার্ন করে দেয়।

function doubleIt(num){
    // console.log('num now', num);
    return num*2;
}

const double2 = (n) => n*2;

const result = numbers.map(doubleIt);
// console.log(result);
const output = numbers.map(double2);
// console.log(output);
const output2 = numbers.map(n=>n*2);
console.log(output2);

// Method: 1
// const doubled = [];
// for (num of numbers){
//     const double = num * 2;
//     doubled.push(double);
// }
// console.log(doubled);