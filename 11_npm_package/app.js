const readline = require('readline');
const math = require('./vaghasiya-math-utils');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter a number to calculate its factorial: ', (factInput) => {
    const n = parseInt(factInput, 10);
    try {
        console.log(`Factorial of ${n}: ` + math.factorial(n));
    } catch (err) {
        console.log('Error calculating factorial: ' + err.message);
    }

    rl.question('Enter number of terms for Fibonacci sequence: ', (fibInput) => {
        const terms = parseInt(fibInput, 10);
        try {
            console.log(`Fibonacci (${terms} terms): ` + math.fibonacci(terms).join(', '));
        } catch (err) {
            console.log('Error generating Fibonacci: ' + err.message);
        }

        rl.question('Enter a number to check if it is prime: ', (primeInput) => {
            const num = parseInt(primeInput, 10);
            try {
                console.log(`Is ${num} prime? ` + math.isPrime(num));
            } catch (err) {
                console.log('Error checking prime: ' + err.message);
            }

            rl.close();
        });
    });
});

