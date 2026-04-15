// Name: Umar Mohammed

const readlineSync = require('readline-sync');

let input = readlineSync.question('Please enter a string: ');
let text = input.toLowerCase();
let frequencies = {};
let firstRepeatedLetter = '';

for (let i = 0; i < text.length; i++) {
    let char = text[i];

    if (char >= 'a' && char <= 'z') {
        if (frequencies[char] === undefined) {
            frequencies[char] = 1;
        } else {
            frequencies[char] += 1;

            if (firstRepeatedLetter === '') {
                firstRepeatedLetter = char;
            }
        }
    }
}

console.log('Letter frequencies:');

for (let i = 0; i < text.length; i++) {
    let char = text[i];

    if (char >= 'a' && char <= 'z' && frequencies[char] !== 0) {
        console.log(char + ': ' + frequencies[char]);
        frequencies[char] = 0;
    }
}

if (firstRepeatedLetter === '') {
    console.log('First repeated letter: none');
} else {
    console.log('First repeated letter: ' + firstRepeatedLetter);
}