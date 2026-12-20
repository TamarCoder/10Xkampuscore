// profile.js - my profile card: keeps facts about me in variables and prints them as a card

// const: facts that do not change
const firstName = "Tamar";
const homeCity = "Tbilisi";

// let: facts that can change
let age = 32;
let sessionsDone = 1;
let isStudent = true;

// later in the code, a let variable gets a new value
sessionsDone = sessionsDone + 1;

// profile card with template literals and ${}
console.log(`Hi, I am ${firstName}.`);
console.log(`I live in ${homeCity} and I am ${age} years old.`);
console.log(`Sessions done: ${sessionsDone}, student: ${isStudent}`);

// typeof for three variables
console.log(`typeof firstName: ${typeof firstName}`);
console.log(`typeof age: ${typeof age}`);
console.log(`typeof isStudent: ${typeof isStudent}`);