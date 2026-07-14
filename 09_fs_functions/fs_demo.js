const fs = require('fs');
const path = require('path');

const demoDir = path.join(__dirname, 'demo_workspace');
const demoFile = path.join(demoDir, 'notes.txt');
const renamedFile = path.join(demoDir, 'final_notes.txt');

try {
    if (!fs.existsSync(demoDir)) {
        fs.mkdirSync(demoDir);
        console.log('Directory created.');
    }

    fs.writeFileSync(demoFile, 'Initial line of text.\n', 'utf8');
    console.log('File notes.txt written.');

    const content = fs.readFileSync(demoFile, 'utf8');
    console.log('File Content: ' + content.trim());

    fs.appendFileSync(demoFile, 'Appended line of text.\n', 'utf8');
    console.log('Data appended.');

    const stats = fs.statSync(demoFile);
    console.log('File size: ' + stats.size + ' bytes');

    const files = fs.readdirSync(demoDir);
    console.log('Files: ' + files.join(', '));

    fs.renameSync(demoFile, renamedFile);
    console.log('File renamed.');

    fs.unlinkSync(renamedFile);
    console.log('File deleted.');

    fs.rmdirSync(demoDir);
    console.log('Directory deleted.');
    console.log('All fs operations complete.');
} catch (error) {
    console.error('Error:', error);
}
