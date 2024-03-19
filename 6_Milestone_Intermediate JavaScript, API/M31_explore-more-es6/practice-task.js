//task-1: console log the secondary school location of Shophia
let data = {
  Sophia: {
    id: 33,
    study: [
      {
        primary: [
          { school_name: "ABC primary school" },
          { location: "Peters Burg" },
        ],
      },
      {
        secondary: [
          { school_name: "ABC secondary school" },
          { location: "St Lorence" },
        ],
      },
    ],
  },
};
//SOLUTION
console.log("Task-1 Output: ", data.Sophia.study[1].secondary[1].location);

//Task 2: console log Output- Petersburg, Herry
let student = {
  2222: {
    name: "Jack",
    section: "C",
    class: "IX",
    address: {
      "building no": 12,
      street: "St. Jonson",
      city: "Petersburg",
      country: "UK",
    },
  },
  3333: {
    name: "Herry",
    section: "D",
    class: "X",
    address: {
      "building no": 12,
      street: "St. Jonson",
      city: "Petersburg",
      country: "UK",
    },
  },
};

console.log("Task-2 First Output: ", student["2222"].address.city);
console.log("Task-2 First Output: ", student[3333].name);

//Task-3: Output: habluder adda, Output: Beginner
let data2 = {
  data: [
    {
      bookId: 1,
      bookDetails: {
        name: "habluder adda",
        category: "XYZ",
        price: "20$",
      },
      bookCategory: "Basic",
    },

    {
      bookId: 2,
      bookDetails: {
        name: "gobluder adda",
        category: "ABC",
        price: "40$",
      },
      bookCategory: "Beginner",
    },
  ],
};

const [u, v] = data2.data;
const b = data2.data[0].bookCategory;

//Output: habluder adda
const { bookId, bookDetails, bookCategory } = u;
console.log("Task-3 First Output is:", bookDetails.name);

//Output: Beginer
const {
  bookId: secondBookId,
  bookDetails: secondBookDetails,
  bookCategory: secondBookCatagory,
} = v;
console.log("Task-3 Second Output is:", secondBookCatagory);

///////////////////////////////////////////////////

const oddArray = [1, 3, 5, 7, 9];
//Solution by for method
const newOddArray = [];
for (let num of oddArray) {
  const number = num + 1;
  newOddArray.push(number);
}
console.log(newOddArray);
//Solution By map method
console.log(oddArray.map((item) => item + 1));


const randomArray = [33, 50, 79, 78, 90, 101, 30];
console.log(randomArray.filter(item=>item%10===0));
console.log(randomArray.find(item=>item%10===0));


const instructor = [
  {name: 'Nodi', age:28, position:'Senior'},
  {name: 'Akil', age:26, position:'Junior'},
  {name: 'Shobuj', age:30, position:'Senior'}
]
const a = instructor.filter(item=>item.position === 'Senior');
console.log(a[0].name, a[1].name);