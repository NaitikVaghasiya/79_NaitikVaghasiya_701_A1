const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const targetDir = path.join(__dirname, 'sample_folder');
const outputZip = path.join(__dirname, 'compressed_archive.zip');

if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir);
}

fs.writeFileSync(path.join(targetDir, 'document.txt'), 'Hello world! This is a test file for zipping.');
fs.writeFileSync(path.join(targetDir, 'config.json'), JSON.stringify({ version: "1.0.0" }));

try {
    const zip = new AdmZip();
    zip.addLocalFolder(targetDir);
    zip.writeZip(outputZip);
    console.log('Zip file created successfully at ' + outputZip);
} catch (error) {
    console.error('Error:', error);
}
