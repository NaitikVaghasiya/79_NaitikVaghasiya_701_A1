const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function getStudentInput() {
    return new Promise((resolve) => {
        rl.question('Enter Student ID: ', (id) => {
            rl.question('Enter Student Name: ', (name) => {
                rl.question('Enter NodeJS Marks: ', (nodejsInput) => {
                    rl.question('Enter Python Marks: ', (pythonInput) => {
                        const nodejs = parseInt(nodejsInput, 10) || 0;
                        const python = parseInt(pythonInput, 10) || 0;
                        resolve({ id, name, nodejs, python });
                    });
                });
            });
        });
    });
}

function fetchStudentData(studentDetails) {
    return new Promise((resolve, reject) => {
        console.log('Task 1: Fetching student data...');
        setTimeout(() => {
            if (!studentDetails.id) {
                reject(new Error("No ID provided"));
            } else {
                resolve(studentDetails);
            }
        }, 200);
    });
}

function calculateAverage(student) {
    return new Promise((resolve) => {
        console.log('Task 2: Calculating average...');
        setTimeout(() => {
            const avg = (student.nodejs + student.python) / 2;
            resolve({ ...student, average: avg });
        }, 200);
    });
}

function saveReport(student) {
    return new Promise((resolve, reject) => {
        console.log('Task 3: Saving report...');
        const filePath = path.join(__dirname, 'report.txt');
        const data = `Student: ${student.name}\nAverage: ${student.average}`;
        fs.writeFile(filePath, data, 'utf8', (err) => {
            if (err) {
                reject(err);
            } else {
                resolve(filePath);
            }
        });
    });
}

getStudentInput()
    .then((details) => {
        rl.close();
        return fetchStudentData(details);
    })
    .then((student) => calculateAverage(student))
    .then((studentWithAvg) => saveReport(studentWithAvg))
    .then((file) => {
        console.log('Report saved successfully at: ' + file);
        const report = fs.readFileSync(file, 'utf8');
        console.log('Report Content:\n' + report);
    })
    .catch((err) => {
        console.error('Error occurred:', err.message);
    });

