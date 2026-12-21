/*
• Arrow functions (=>) & implicit object returns ({})
• Object & Array destructuring ({} vs. ``, renaming :, defaults =)
• Immutable updates & DTO stripping with Spread/Rest (...)
• Template literals with backticks (`...`)
*/

const sayHi = () => console.log("Hi");
sayHi();


const double = x => x * 2;
console.log(double(6));


const add = (a, b) => a + b;
console.log(add(6,4));

const add1 = (a, b) => { 
 const s = a * b;
 return s; };

console.log(add1(6,5));

const user = { id: 42, username: "arjun_dev", email: "arjun@example.com", isAdmin: false };
const {username:loggedInUser,loggedemail="genweric@com"} = user;

console.log(loggedInUser,loggedemail);


const status = "PAGE_LOADED";
const payment = { id: "TXN_99", status: "SUCCESS", amount: 2500 };
const {status :paymentStatus , currency= "INR"} = payment;
console.log(paymentStatus, payment.amount, currency )



//1. Given const colors = ["Red", "Green", "Blue"];, unpack only "Red" into a variable called primary.
colors = ["Red", "Green", "Blue"];
const [primary,secondary] =colors;
console.log(secondary);


const environments = ["dev", "qa", "staging", "prod"];
const [localEnv,,,liveEnv] = environments;
console.log(liveEnv);


/*Try predicting or writing these two tiny snippets:
1. Given const task = { id: 1, title: "Learn Spread", done: false };, write one line using ... to create completedTask with done: true.
2. Given const apiData = { secretKey: "xyz", host: "localhost", port: 8080 };, use rest (...) destructuring to create safeConfig without secretKey.
*/
const task = { id: 1, title: "Learn Spread", done: false };
const updatedTask = {...task, done:true};
console.log(updatedTask);

apiData = { secretKey: "xyz", host: "localhost", port: 8080 };
const {secretKey, ...safeConfig} = apiData;
console.log(safeConfig);



const rawUser = {
  id: 7,
  name: "Arjun",
  password: "hash_xyz",
  role: "DEV",
  city: "Chennai"
};

/*

Combine all 4 topics you learned tonight (Arrow functions + Destructuring + Spread/Rest + Template literals) in one mini-function:

Task: Write an arrow function promoteUser(user) that:
1. Strips password using rest (...) destructuring.
2. Returns a new object (using ({}) and spread ...) with role updated to "TECH_LEAD" and a new field badge set via a template literal to "Arjun - TECH_LEAD (Chennai)".

*/


const promoteUser = (user) => {
   const {password, ...userPasswordReoved} = user ;
   const liveUser = {...userPasswordReoved, role : "TECH_LEAD"};
   return {...liveUser, badge: `${liveUser.name} - ${liveUser.role} (${liveUser.city})`  } ;
};

console.log(promoteUser(rawUser));

