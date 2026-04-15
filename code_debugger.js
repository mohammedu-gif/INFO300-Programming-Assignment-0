// Name: Umar Mohammed

const readlineSync = require('readline-sync');

// Fixed: used parseInt so the input values are treated as numbers instead of strings.
let start = parseInt(readlineSync.question('Please enter a start number: '), 10);
// Fixed: used parseInt so the input values are treated as numbers instead of strings.
let end = parseInt(readlineSync.question('Please enter an end number: '), 10);

let count = 0;
for (let i = start; i <= end; i++) {
    // Fixed: used % to test whether a number is even; division does not check evenness.
    if (i % 2 === 0) {
        // Fixed: changed =+ to += so the count increases correctly instead of being reset to positive 1.
        count += 1;
    }
}

console.log('Even numbers between ' + start + ' and ' + end + ': ' + count);