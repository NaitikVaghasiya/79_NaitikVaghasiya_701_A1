function factorial(n) {
    if (n < 0) throw new Error("Negative numbers not allowed.");
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) {
        res *= i;
    }
    return res;
}

function fibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    const seq = [0, 1];
    while (seq.length < terms) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

module.exports = {
    factorial,
    fibonacci,
    isPrime
};
