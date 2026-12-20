// Calculating a student's exam score

let score = 100;
let grade;
let message;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

switch (grade) {
    case "A":
        message = "Excellent!";
        break;
    case "B":
        message = "Very good!";
        break;
    case "C":
        message = "Good!";
        break;
    case "D":
        message = "Satisfactory.";
        break;
    case "E":
        message = "You passed, but just barely.";
        break;
    default:
        message = "Try again.";
}

console.log(`Your score is: ${score}, You received: ${grade}, Result: ${result}, ${message}`);