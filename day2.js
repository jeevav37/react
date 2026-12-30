/*
.map(), .filter(), .reduce(), .find(), .some()

const orders = [
  { id: 101, customer: "Arjun", amount: 1500, status: "DELIVERED", items: 3 },
  { id: 102, customer: "Priya", amount: 450, status: "CANCELLED", items: 1 },
  { id: 103, customer: "Karthik", amount: 3200, status: "DELIVERED", items: 5 },
  { id: 104, customer: "Meera", amount: 800, status: "PENDING", items: 2 }
];

1. .filter() + .map() (Dashboard Summary):
Get an array of strings for only "DELIVERED" orders formatted as "Arjun: ₹1500" (using parameter destructuring + template literals).
2. .filter() (React Delete Pattern):
Return a new array removing the order with id === 102 (without mutating orders).
3. .map() + Spread ... (React Update Row Pattern):
Return a new array where order id === 104 has its status updated to "DELIVERED", while all other orders stay untouched.
4. .find() & .some() (Lookups & Validation):
	• Find the order object belonging to "Karthik".
	• Check (true/false) whether any order has an amount > 3000.
5. .reduce() (Total Revenue of Delivered Orders):
Calculate the total amount of all "DELIVERED" orders (expected answer: 4700).

*/

const orders = [
  { id: 101, customer: "Arjun", amount: 1500, status: "DELIVERED", items: 3 },
  { id: 102, customer: "Priya", amount: 450, status: "CANCELLED", items: 1 },
  { id: 103, customer: "Karthik", amount: 3200, status: "DELIVERED", items: 5 },
  { id: 104, customer: "Meera", amount: 800, status: "PENDING", items: 2 }
];


console.log(orders.filter(({status}) => status === "DELIVERED")
.map(({customer, amount}) =>  `${customer} : ${amount}`));

console.log(orders.filter(({id}) => id!==102));

console.log(orders.map(order => 
order.id == 104 ? {...order, status:"DELIVERED"} : order));

console.log(orders.find(({customer}) => customer ==="Karthik"));
console.log(orders.some(({amount}) => amount >= 3500));


console.log( orders.filter(({status}) => status === "DELIVERED")
.reduce((sum , order) => sum + order.amount, 0));
