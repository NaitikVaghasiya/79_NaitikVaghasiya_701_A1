const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const zipSourcePath = path.join(__dirname, '../04_zip_folder/compressed_archive.zip');
const outputExtractDir = path.join(__dirname, 'extracted_output');

function ensureSourceZipExists() {
    if (fs.existsSync(zipSourcePath)) {
        return zipSourcePath;
    }
    const backupZipPath = path.join(__dirname, 'sample_backup.zip');
    const tempDir = path.join(__dirname, 'temp_zip_src');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);
    fs.writeFileSync(path.join(tempDir, 'extracted_note.txt'), 'Sample backup text');
    const zip = new AdmZip();
    zip.addLocalFolder(tempDir);
    zip.writeZip(backupZipPath);
    fs.unlinkSync(path.join(tempDir, 'extracted_note.txt'));
    fs.rmdirSync(tempDir);
    return backupZipPath;
}

try {
    const zipPath = ensureSourceZipExists();
    const zip = new AdmZip(zipPath);
    zip.extractAllTo(outputExtractDir, true);
    console.log('Zip file extracted successfully to ' + outputExtractDir);
    const files = fs.readdirSync(outputExtractDir);
    console.log('Extracted files: ' + files.join(', '));
} catch (error) {
    console.error('Error:', error);
}
