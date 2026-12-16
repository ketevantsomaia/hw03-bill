
// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);

const leftover = bill % friends;

const share = (bill - leftover) / friends;

const isEven = friends % 2 === 0;

const canPay = wallet >= share && bill > 0;

const isZero = bill === 0;

const invalidNumber = Number("ten");

console.log("Total bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Friends count is even:", isEven);
console.log("Can pay:", canPay);
console.log("Bill is zero:", isZero);
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" is not a valid number.
