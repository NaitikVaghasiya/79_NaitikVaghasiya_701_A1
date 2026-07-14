# vaghasiya-math-utils

A lightweight and efficient Node.js utility package for performing common mathematical calculations including factorials, generating fibonacci sequences, and checking prime numbers.

## Installation

You can install this package locally or from the npm registry:

```bash
npm install vaghasiya-math-utils
```

## Usage

```javascript
const mathUtils = require('vaghasiya-math-utils');

// 1. Factorial
console.log(mathUtils.factorial(5)); // Output: 120

// 2. Fibonacci Sequence
console.log(mathUtils.fibonacci(8)); // Output: [0, 1, 1, 2, 3, 5, 8, 13]

// 3. Prime Check
console.log(mathUtils.isPrime(17)); // Output: true
console.log(mathUtils.isPrime(4));  // Output: false
```

## How to Publish to npmjs.com

To publish this package to the official npm registry, follow these steps:

1. **Create an account** on [npmjs.com](https://www.npmjs.com) if you don't already have one.
2. **Open your terminal** in this package's directory: `/11_npm_package/vaghasiya-math-utils/`
3. **Log in to your npm account**:
   ```bash
   npm login
   ```
   *Follow the prompts to enter your username, password, email, and one-time password (OTP).*
4. **Publish the package**:
   ```bash
   npm publish --access public
   ```
   *Note: If the name `vaghasiya-math-utils` is already taken, you can scope it (e.g., `@your-username/vaghasiya-math-utils`) or change the name in `package.json` before running publish.*
