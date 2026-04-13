const readline = require("readline-sync");

const employees = [];
const numberOfEmployees = 3;

for (let i = 0; i < numberOfEmployees; i++) {
    console.log(`\nEmployee #${i + 1}`);

    const name = readline.question("Enter employee name: ");

    let hourlyWage = Number(readline.question("Enter hourly wage: "));
    while (isNaN(hourlyWage) || hourlyWage <= 0) {
        console.log("Invalid input. Wage must be a positive number.");
        hourlyWage = Number(readline.question("Enter hourly wage: "));
    }

    let hoursWorked = Number(readline.question("Enter hours worked: "));
    while (isNaN(hoursWorked) || hoursWorked < 0 || hoursWorked > 80) {
        console.log("Invalid input. Hours must be between 0 and 80.");
        hoursWorked = Number(readline.question("Enter hours worked: "));
    }

    let regularHours = 0;
    let overtimeHours = 0;

    if (hoursWorked <= 40) {
        regularHours = hoursWorked;
        overtimeHours = 0;
    } else {
        regularHours = 40;
        overtimeHours = hoursWorked - 40;
    }

    const regularPay = regularHours * hourlyWage;
    const overtimePay = overtimeHours * hourlyWage * 1.5;
    const totalPay = regularPay + overtimePay;

    employees.push({
        name: name,
        hoursWorked: hoursWorked,
        regularPay: regularPay,
        overtimePay: overtimePay,
        totalPay: totalPay
    });
}

let highestPaidEmployee = employees[0];

for (let i = 1; i < employees.length; i++) {
    if (employees[i].totalPay > highestPaidEmployee.totalPay) {
        highestPaidEmployee = employees[i];
    }
}

console.log("\n========== PAYROLL REPORT ==========");

for (let i = 0; i < employees.length; i++) {
    console.log(`\nName: ${employees[i].name}`);
    console.log(`Total Hours: ${employees[i].hoursWorked}`);
    console.log(`Regular Pay: $${employees[i].regularPay.toFixed(2)}`);
    console.log(`Overtime Pay: $${employees[i].overtimePay.toFixed(2)}`);
    console.log(`Total Pay: $${employees[i].totalPay.toFixed(2)}`);
}

console.log("\n***** HIGHEST-PAID EMPLOYEE *****");
console.log(`Name: ${highestPaidEmployee.name}`);
console.log(`Total Pay: $${highestPaidEmployee.totalPay.toFixed(2)}`);