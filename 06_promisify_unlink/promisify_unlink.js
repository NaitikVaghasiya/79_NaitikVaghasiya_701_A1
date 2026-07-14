const fs = require('fs');
const path = require('path');

function customUnlinkPromise(filePath) {
    return new Promise((resolve, reject) => {
        fs.unlink(filePath, (error) => {
            if (error) {
                reject(error);
            } else {
                resolve();
            }
        });
    });
}

async function runDemo() {
    const tempFile1 = path.join(__dirname, 'temp_file_then.txt');
    const tempFile2 = path.join(__dirname, 'temp_file_await.txt');

    fs.writeFileSync(tempFile1, 'Temporary content 1');
    console.log('Created: ' + tempFile1);

    customUnlinkPromise(tempFile1)
        .then(() => {
            console.log('Deleted tempFile1 successfully using promises');
            return runAsyncAwaitMethod(tempFile2);
        })
        .catch((error) => {
            console.error('Error:', error.message);
        });
}

async function runAsyncAwaitMethod(filePath) {
    fs.writeFileSync(filePath, 'Temporary content 2');
    console.log('Created: ' + filePath);
    try {
        await customUnlinkPromise(filePath);
        console.log('Deleted tempFile2 successfully using async-await');
    } catch (error) {
        console.error('Error:', error.message);
    }
}

runDemo();
