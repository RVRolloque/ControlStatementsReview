const showResult = (text) => {
    document.body.innerHTML += `<br>${text}`;
};

//School Event Entry Check
const answer = prompt("Are you wearing your school ID? (yes/no)");
if (answer && answer.toLowerCase() === "yes") {
    showResult("Welcome to the event!");
}

//Jeepney Fare Discount
const student = prompt("Are you a student? (yes/no)");
const senior = prompt("Are you a senior citizen? (yes/no)");

if ((student && student.toLowerCase() === "yes") || 
    (senior && senior.toLowerCase() === "yes")) {
    showResult("You get a discounted fare.");
} else {
    showResult("You will pay the regular fare.");
}

//Quiz Grade Evaluator
const scoreInput = prompt("Enter your quiz score (0-100):");
const score = Number(scoreInput);

if (scoreInput === null || scoreInput === "" || isNaN(score) || score < 0 || score > 100) {
    showResult("Invalid score");
} else if (score >= 90) {
    showResult("Excellent!");
} else if (score >= 75) {
    showResult("Good job!");
} else if (score >= 60) {
    showResult("You passed!");
} else {
    showResult("You need to review.");
}

//Data Promo Selector
const promo = prompt("Choose a data promo:\nA → 1GB for 1 day\nB → 5GB for 7 days\nC → 10GB for 30 days");
let choice = promo ? promo.toUpperCase() : "";

switch (choice) {
    case "A": showResult("1GB for 1 day"); break;
    case "B": showResult("5GB for 7 days"); break;
    case "C": showResult("10GB for 30 days"); break;
    default: showResult("Invalid choice");
}

//Vowel Counter in Your Name
const fullName = prompt("Enter your full name:");
let vowelCount = 0;

if (fullName) {
    const nameLower = fullName.toLowerCase();
    for (let i = 0; i < nameLower.length; i++) {
        const ch = nameLower[i];
        if ("aeiou".includes(ch)) { // Shorter way to check vowels!
            vowelCount++;
        }
    }
}
showResult(`Your name contains ${vowelCount} vowels.`);

// Username Validator
const username = prompt("Enter a username:");
let hasSpace = false;

if (username) {
    for (let i = 0; i < username.length; i++) {
        if (username[i] === " ") {
            hasSpace = true;
            break;
        }
    }
    
    if (username.length < 6) {
        showResult("Username must be at least 6 characters.");
    } else if (hasSpace) {
        showResult("Username must not contain spaces.");
    } else {
        showResult("Valid username.");
    }
}

//Secure Login System
const correctPassword = "Grade9JS";
let attempts = 0;
let loggedIn = false;

while (attempts < 3) {
    const pwd = prompt(`Enter password (Attempt ${attempts + 1} of 3):`);
    if (pwd === correctPassword) {
        showResult("Login successful.");
        loggedIn = true;
        break;
    } else {
        attempts++;
        if (attempts < 3) alert("Incorrect password. Try again.");
    }
}

if (!loggedIn) {
    showResult("Account locked.");
}