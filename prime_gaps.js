// Name: Umar Mohammed

const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question('Enter a positive number (<= 1000): '), 10);

while (isNaN(n) || n <= 0 || n > 1000) {
    n = parseInt(readlineSync.question('Please enter a positive number (<= 1000): '), 10);
}

let primes = [];

for (let num = 2; num <= n; num++) {
    let isPrime = true;

    for (let divisor = 2; divisor * divisor <= num; divisor++) {
        if (num % divisor === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        primes.push(num);
    }
}

console.log('Primes up to ' + n + ': [' + primes.join(', ') + ']');

if (primes.length < 2) {
    console.log('The largest gap is 0, between 0 and 0');
    console.log('The average gap is 0.00');
} else {
    let largestGap = primes[1] - primes[0];
    let gapStart = primes[0];
    let gapEnd = primes[1];
    let totalGap = 0;

    for (let i = 0; i < primes.length - 1; i++) {
        let gap = primes[i + 1] - primes[i];
        totalGap += gap;

        if (gap > largestGap) {
            largestGap = gap;
            gapStart = primes[i];
            gapEnd = primes[i + 1];
        }
    }

    let averageGap = totalGap / (primes.length - 1);

    console.log('The largest gap is ' + largestGap + ', between ' + gapStart + ' and ' + gapEnd);
    console.log('The average gap is ' + averageGap.toFixed(2));
}