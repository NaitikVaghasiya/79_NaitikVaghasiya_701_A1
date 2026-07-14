const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('Dirname: ' + __dirname);
console.log('Filename: ' + __filename);

console.log('PID: ' + process.pid);
console.log('Platform: ' + process.platform);

console.log('Arguments passed (' + process.argv.length + '):');
process.argv.forEach((val, index) => {
    console.log(index + ': ' + val);
});

rl.question('Enter a custom value for global object: ', (globalInput) => {
    global.customVal = globalInput;
    console.log('Global Value: ' + global.customVal);

    rl.question('Enter a string to convert to Buffer (hex): ', (bufInput) => {
        const buf = Buffer.from(bufInput, 'utf8');
        console.log('Buffer hex: ' + buf.toString('hex'));

        rl.close();

        setTimeout(() => {
            console.log('Timeout executed.');
        }, 500);
    });
});

