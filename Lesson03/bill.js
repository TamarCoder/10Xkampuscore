// Friends are splitting the restaurant bill

const  billText = "127";
const bill = Number(billText);

console.log(billText, typeof billText);
console.log(bill, typeof bill);

const friends = 4;
const  remainder =  bill % friends;
const share = (bill - remainder) / friends;

console.log("თითო იხდის:", share);
console.log("რჩება:", remainder);

const  isEven = friends % 2 === 0;

console.log("მეგობრები ლუწია:", isEven);

const wallet = 200;
const canPay = wallet  >=  bill  && bill > 0;

console.log("შეგვიძლია გადახდა:", canPay);

console.log(Number("ten"));

