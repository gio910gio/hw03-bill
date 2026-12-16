// bill.js - split the bill between friends: turns the bill text into a number,
// works out each friend's whole share and the leftover, and runs yes/no checks

const billText = "87"; // the bill arrives as text, like from a form
const friends = 4;
const wallet = 25;

// Text -> number
const bill = Number(billText);

// Leftover with %, then each friend's whole share
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log(`Bill: ${bill} GEL, friends: ${friends}`);
console.log(`Each friend pays: ${share} GEL`);
console.log(`Leftover: ${leftover} GEL`);

// Yes/no checks (only ===)
const isEvenGroup = friends % 2 === 0;
console.log(`Even number of friends: ${isEvenGroup}`);

const noLeftover = leftover === 0;
console.log(`Split with no leftover: ${noLeftover}`);

// Two conditions joined with &&
const canPay = wallet >= share && bill > 0;
console.log(`Wallet (${wallet} GEL) covers the share: ${canPay}`);

// Same bill with 3 friends - the leftover changes
const friendsSmall = 3;
const leftoverSmall = bill % friendsSmall;
const shareSmall = (bill - leftoverSmall) / friendsSmall;
console.log(`With ${friendsSmall} friends: each pays ${shareSmall} GEL, leftover ${leftoverSmall} GEL`);
console.log(`Even number of friends: ${friendsSmall % 2 === 0}`);

// Number("ten") prints NaN ("Not a Number"): "ten" is a word, not digits,
// so JavaScript cannot turn it into a number
console.log(`Number("ten"): ${Number("ten")}`);
