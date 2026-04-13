const readline = require("readline-sync");

function getLetterGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

let currentAverage = Number(readline.question("Please enter your current average: "));
while (isNaN(currentAverage) || currentAverage < 0 || currentAverage > 100) {
    console.log("Invalid input. Current average must be between 0 and 100.");
    currentAverage = Number(readline.question("Please enter your current average: "));
}

const currentLetterGrade = getLetterGrade(currentAverage);

let howManyScores = Number(readline.question("How many exam scores do you want to enter? "));
while (isNaN(howManyScores) || howManyScores <= 0) {
    console.log("Invalid input. Enter a number greater than 0.");
    howManyScores = Number(readline.question("How many exam scores do you want to enter? "));
}

console.log("\n========== GRADE FORECAST REPORT ==========");

for (let i = 0; i < howManyScores; i++) {
    let finalExamScore = Number(readline.question(`Please enter the exam score #${i + 1}: `));
    while (isNaN(finalExamScore) || finalExamScore < 0 || finalExamScore > 100) {
        console.log("Invalid input. Final exam score must be between 0 and 100.");
        finalExamScore = Number(readline.question(`Please enter the exam score #${i + 1}: `));
    }

    const finalCourseAverage = (currentAverage * 0.75) + (finalExamScore * 0.25);
    const finalLetterGrade = getLetterGrade(finalCourseAverage);

    let result = "";
    if (finalCourseAverage > currentAverage) {
        result = "Improved";
    } else if (finalCourseAverage < currentAverage) {
        result = "Declined";
    } else {
        result = "Stayed the same";
    }

    console.log(`\nFinal Exam Score: ${finalExamScore}`);
    console.log(`Final Course Average: ${finalCourseAverage.toFixed(2)}`);
    console.log(`Letter Grade: ${finalLetterGrade}`);
    console.log(`Result: ${result}`);
}