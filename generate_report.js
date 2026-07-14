const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const PDFDocument = require('pdfkit');
const { Document, Packer, Paragraph, TextRun, ImageRun, PageBreak, AlignmentType } = require('docx');

const WORKSPACE_DIR = __dirname;
const SCREENSHOTS_DIR = path.join(WORKSPACE_DIR, 'temp_screenshots');

// Ensure screenshots directory exists
if (!fs.existsSync(SCREENSHOTS_DIR)) {
    fs.mkdirSync(SCREENSHOTS_DIR);
}

// Student details
const STUDENT_INFO = {
    name: "Naitik Vaghasiya",
    rollNo: "79",
    division: "A1",
    subject: "702 NODE JS ASSIGNMENT 1",
    academicYear: "2026-27"
};

// Helper function to sleep
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to execute a CLI command and capture output
function runCommand(command, cwd) {
    return new Promise((resolve, reject) => {
        console.log(`Running CLI command: "${command}" in ${path.relative(WORKSPACE_DIR, cwd)}...`);
        exec(command, { cwd }, (error, stdout, stderr) => {
            if (error) {
                console.warn(`Warning on command execution:`, error.message);
                resolve(stdout + '\n' + stderr); // resolve anyway to show output
            } else {
                resolve(stdout || stderr);
            }
        });
    });
}

// Helper to run interactive chatbot command with simulation
function runInteractiveChatbot() {
    return new Promise((resolve) => {
        const appPath = path.join(WORKSPACE_DIR, '03_domain_chatbot', 'app.js');
        console.log(`Running interactive chatbot simulation on: ${appPath}...`);
        
        const child = spawn('node', [appPath], {
            cwd: path.join(WORKSPACE_DIR, '03_domain_chatbot')
        });

        let output = '';

        child.stdout.on('data', (data) => {
            output += data.toString();
        });

        child.stderr.on('data', (data) => {
            output += data.toString();
        });

        // Simulate interactive conversation
        setTimeout(() => { child.stdin.write('hello\n'); }, 300);
        setTimeout(() => { child.stdin.write('what courses do you have?\n'); }, 600);
        setTimeout(() => { child.stdin.write('what is the cost of b.sc it?\n'); }, 900);
        setTimeout(() => { child.stdin.write('bye\n'); }, 1200);

        child.on('close', () => {
            resolve(output);
        });
    });
}

// Helper to run interactive Task 10 with simulation
function runInteractiveTask10() {
    return new Promise((resolve) => {
        const appPath = path.join(WORKSPACE_DIR, '10_global_objects_args', 'globals_args.js');
        console.log(`Running interactive Task 10 simulation on: ${appPath}...`);
        
        const child = spawn('node', [appPath, 'Hello', 'Node', 'Programmer', 'Naitik', '79'], {
            cwd: path.join(WORKSPACE_DIR, '10_global_objects_args')
        });

        let output = '';

        child.stdout.on('data', (data) => {
            output += data.toString();
        });

        child.stderr.on('data', (data) => {
            output += data.toString();
        });

        setTimeout(() => { child.stdin.write('MyGlobalValue\n'); }, 300);
        setTimeout(() => { child.stdin.write('Hello Node\n'); }, 600);

        child.on('close', () => {
            resolve(output);
        });
    });
}

// Helper to run interactive Task 11 with simulation
function runInteractiveTask11() {
    return new Promise((resolve) => {
        const appPath = path.join(WORKSPACE_DIR, '11_npm_package', 'app.js');
        console.log(`Running interactive Task 11 simulation on: ${appPath}...`);
        
        const child = spawn('node', [appPath], {
            cwd: path.join(WORKSPACE_DIR, '11_npm_package')
        });

        let output = '';

        child.stdout.on('data', (data) => {
            output += data.toString();
        });

        child.stderr.on('data', (data) => {
            output += data.toString();
        });

        setTimeout(() => { child.stdin.write('5\n'); }, 300);
        setTimeout(() => { child.stdin.write('7\n'); }, 600);
        setTimeout(() => { child.stdin.write('13\n'); }, 900);

        child.on('close', () => {
            resolve(output);
        });
    });
}

// Helper to run interactive Task 12 with simulation
function runInteractiveTask12() {
    return new Promise((resolve) => {
        const appPath = path.join(WORKSPACE_DIR, '12_chained_promises', 'chained_promises.js');
        console.log(`Running interactive Task 12 simulation on: ${appPath}...`);
        
        const child = spawn('node', [appPath], {
            cwd: path.join(WORKSPACE_DIR, '12_chained_promises')
        });

        let output = '';

        child.stdout.on('data', (data) => {
            output += data.toString();
        });

        child.stderr.on('data', (data) => {
            output += data.toString();
        });

        setTimeout(() => { child.stdin.write('STU79\n'); }, 300);
        setTimeout(() => { child.stdin.write('Naitik Vaghasiya\n'); }, 600);
        setTimeout(() => { child.stdin.write('85\n'); }, 900);
        setTimeout(() => { child.stdin.write('90\n'); }, 1200);

        child.on('close', () => {
            resolve(output);
        });
    });
}


// Helper to convert CLI output into a beautiful terminal screenshot using Puppeteer
async function captureTerminalScreenshot(taskName, outputText, fileName, subFolder = '') {
    console.log(`Capturing terminal screenshot for ${taskName}...`);
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    await page.setViewport({ width: 780, height: 460 });

    const folderPrefix = subFolder ? `${subFolder}` : '';
    const displayCommand = taskName.startsWith('npm') ? taskName : `node ${taskName}`;

    const cleanOutput = outputText
        .replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '')
        .trim();

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                background-color: #181818;
                color: #cccccc;
                font-family: 'Consolas', 'Courier New', monospace;
                padding: 12px;
                margin: 0;
                height: 100vh;
                box-sizing: border-box;
                font-size: 14px;
                line-height: 1.4;
                display: flex;
                flex-direction: column;
                overflow: hidden;
            }
            .terminal {
                display: flex;
                flex-direction: column;
                height: 100%;
            }
            .header-bar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-bottom: 1px solid #2b2b2b;
                padding-bottom: 8px;
                margin-bottom: 12px;
                color: #858585;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.5px;
            }
            .tabs-left {
                display: flex;
                gap: 20px;
            }
            .tab {
                cursor: pointer;
                padding-bottom: 6px;
                text-transform: uppercase;
            }
            .tab.active {
                color: #e0e0e0;
                border-bottom: 1px solid #e0e0e0;
            }
            .tabs-right {
                display: flex;
                align-items: center;
                gap: 15px;
                color: #cccccc;
            }
            .shell-select {
                background-color: #2d2d2d;
                border: 1px solid #3c3c3c;
                color: #cccccc;
                padding: 2px 6px;
                border-radius: 3px;
                font-size: 11px;
            }
            .content {
                white-space: pre-wrap;
                flex: 1;
                overflow: hidden;
            }
            .prompt {
                color: #ffffff;
            }
            .cursor {
                display: inline-block;
                width: 8px;
                height: 15px;
                background-color: #aeafad;
                vertical-align: middle;
            }
        </style>
    </head>
    <body>
        <div class="terminal">
            <div class="header-bar">
                <div class="tabs-left">
                    <span class="tab">PROBLEMS</span>
                    <span class="tab">OUTPUT</span>
                    <span class="tab">DEBUG CONSOLE</span>
                    <span class="tab active">TERMINAL</span>
                    <span class="tab">PORTS</span>
                </div>
                <div class="tabs-right">
                    <span class="shell-select">cmd ▾</span>
                </div>
            </div>
            <div class="content">Microsoft Windows [Version 10.0.22631.6199]
(c) Microsoft Corporation. All rights reserved.

D:\\BSC IT\\SEM 7\\702  NODE JS\\ASSIGNMENT 1\\79_NaitikVaghasiya_701_A1${folderPrefix ? '\\' + folderPrefix : ''}&gt; <span class="prompt">${displayCommand}</span>
${cleanOutput}

D:\\BSC IT\\SEM 7\\702  NODE JS\\ASSIGNMENT 1\\79_NaitikVaghasiya_701_A1${folderPrefix ? '\\' + folderPrefix : ''}&gt; <span class="cursor"></span></div>
        </div>
    </body>
    </html>
    `;

    await page.setContent(htmlContent);
    const savePath = path.join(SCREENSHOTS_DIR, fileName);
    await page.screenshot({ path: savePath, type: 'png' });
    await browser.close();
    console.log(`Saved terminal screenshot to: ${savePath}`);
}

async function captureWebScreenshot(url, fileName, triggerInteraction = null) {
    console.log(`Capturing web page screenshot for ${url}...`);
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1000, height: 650 });
    
    try {
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 10000 });
        
        if (triggerInteraction) {
            await triggerInteraction(page);
        }
        
        const savePath = path.join(SCREENSHOTS_DIR, fileName);
        await page.screenshot({ path: savePath, type: 'png' });
        console.log(`Saved web screenshot to: ${savePath}`);
    } catch (e) {
        console.error(`Failed to capture screenshot for ${url}:`, e.message);
    } finally {
        await browser.close();
    }
}

// MAIN RUNNER
async function generateAll() {
    console.log('----------------------------------------------------');
    console.log('🎯  STARTING AUTOMATED REPORT GENERATION PROCESS...');
    console.log('----------------------------------------------------\n');

    // Run Task 4 zip script first, so Task 5 has the zip source file
    console.log('>>> [1/2] RUNNING CLI PROJECTS AND CAPTURING OUTPUTS...');
    
    // Task 4: Zip Folder
    const t4Output = await runCommand('node zip.js', path.join(WORKSPACE_DIR, '04_zip_folder'));
    await captureTerminalScreenshot('zip.js', t4Output, 'task_4_cli.png', '04_zip_folder');

    // Task 5: Unzip Folder
    const t5Output = await runCommand('node unzip.js', path.join(WORKSPACE_DIR, '05_unzip_folder'));
    await captureTerminalScreenshot('unzip.js', t5Output, 'task_5_cli.png', '05_unzip_folder');

    // Task 3: Chatbot CLI (Simulated interactive inputs)
    const t3Output = await runInteractiveChatbot();
    await captureTerminalScreenshot('app.js', t3Output, 'task_3_cli.png', '03_domain_chatbot');

    // Task 6: Promisify Unlink
    const t6Output = await runCommand('node promisify_unlink.js', path.join(WORKSPACE_DIR, '06_promisify_unlink'));
    await captureTerminalScreenshot('promisify_unlink.js', t6Output, 'task_6_cli.png', '06_promisify_unlink');

    // Task 8: Package Scripts (Run the mock scripts to show they work)
    const t8TestOutput = await runCommand('npm.cmd test', path.join(WORKSPACE_DIR, '08_package_scripts'));
    await captureTerminalScreenshot('npm test', t8TestOutput, 'task_8_test_cli.png', '08_package_scripts');

    const t8LintOutput = await runCommand('npm.cmd run lint', path.join(WORKSPACE_DIR, '08_package_scripts'));
    await captureTerminalScreenshot('npm run lint', t8LintOutput, 'task_8_lint_cli.png', '08_package_scripts');

    const t8CleanOutput = await runCommand('npm.cmd run clean', path.join(WORKSPACE_DIR, '08_package_scripts'));
    await captureTerminalScreenshot('npm run clean', t8CleanOutput, 'task_8_clean_cli.png', '08_package_scripts');

    // Task 9: FS Functions Demo
    const t9Output = await runCommand('node fs_demo.js', path.join(WORKSPACE_DIR, '09_fs_functions'));
    await captureTerminalScreenshot('fs_demo.js', t9Output, 'task_9_cli.png', '09_fs_functions');

    // Task 10: Global Objects Demo (Pass argument "Naitik" and "Vaghasiya" to print)
    const t10Output = await runInteractiveTask10();
    await captureTerminalScreenshot('globals_args.js Hello Node Programmer Naitik 79', t10Output, 'task_10_cli.png', '10_global_objects_args');

    // Task 11: NPM Custom Package Client Demo
    const t11Output = await runInteractiveTask11();
    await captureTerminalScreenshot('app.js', t11Output, 'task_11_cli.png', '11_npm_package');

    // Task 12: Chained Promises Demo
    const t12Output = await runInteractiveTask12();
    await captureTerminalScreenshot('chained_promises.js', t12Output, 'task_12_cli.png', '12_chained_promises');

    console.log('\n>>> [2/2] STARTING WEB SERVERS AND CAPTURING PAGE SCREENSHOTS...');

    // 1. Task 1 Server: AJAX Hello
    console.log('Launching Task 1 Express Server...');
    const t1Server = spawn('node', ['server.js'], { cwd: path.join(WORKSPACE_DIR, '01_gethello_ajax') });
    t1Server.stdout.on('data', (d) => console.log(`  [T1 Server]: ${d.toString().trim()}`));
    await sleep(2000); // Wait 2s for server startup
    
    // Visit Task 1 page, click button, and take screenshot after AJAX updates
    await captureWebScreenshot('http://localhost:3001', 'task_1_web.png', async (page) => {
        console.log('Clicking the "Fetch Greeting" button on Task 1 UI...');
        await page.click('#btn');
        await sleep(1000); // Wait for fetch call & CSS micro-animations
    });
    t1Server.kill();
    console.log('Task 1 Server closed.');

    // 2. Task 2 Server: Static Resource HTTP Server
    console.log('\nLaunching Task 2 HTTP Static Server...');
    const t2Server = spawn('node', ['server.js'], { cwd: path.join(WORKSPACE_DIR, '02_static_web_server') });
    t2Server.stdout.on('data', (d) => console.log(`  [T2 Server]: ${d.toString().trim()}`));
    await sleep(2000);

    // Visit Task 2 page and screenshot
    await captureWebScreenshot('http://localhost:3002', 'task_2_web.png');
    t2Server.kill();
    console.log('Task 2 Server closed.');

    // 3. Task 7 Server: Google Page Fetcher
    console.log('\nLaunching Task 7 Google Fetch Server...');
    const t7Server = spawn('node', ['server.js'], { cwd: path.join(WORKSPACE_DIR, '07_fetch_google') });
    t7Server.stdout.on('data', (d) => console.log(`  [T7 Server]: ${d.toString().trim()}`));
    await sleep(2000);

    // Visit Task 7 endpoint /google which responds with Google's HTML
    await captureWebScreenshot('http://localhost:3007/google', 'task_7_web.png');
    t7Server.kill();
    console.log('Task 7 Server closed.');

    // COMPILE THE REPORTS
    await buildPdfReport();
    await buildDocxReport();

    // Clean up temporary screenshots
    console.log('\nCleaning up temporary screenshots...');
    fs.readdirSync(SCREENSHOTS_DIR).forEach(file => {
        fs.unlinkSync(path.join(SCREENSHOTS_DIR, file));
    });
    fs.rmdirSync(SCREENSHOTS_DIR);

    console.log('\n🎉 ALL DONE! PDF REPORT CREATED SUCCESSFULLY!');
    console.log(`Report Location: ${path.join(WORKSPACE_DIR, '79_NaitikVaghasiya_A1.pdf')}\n`);
}

// Function to construct a beautiful PDF document using pdfkit
function buildPdfReport() {
    return new Promise((resolve, reject) => {
        console.log('\nCompiling PDF report using PDFKit...');
        const doc = new PDFDocument({ margin: 40 });
        const pdfPath = path.join(WORKSPACE_DIR, '79_NaitikVaghasiya_A1.pdf');
        const writeStream = fs.createWriteStream(pdfPath);
        
        doc.pipe(writeStream);

        // 1. COVER PAGE
        doc.rect(0, 0, doc.page.width, doc.page.height).fill('#0f172a');
        
        doc.fillColor('#38bdf8').fontSize(20).font('Helvetica-Bold')
           .text("VEER NARMAD SOUTH GUJARAT UNIVERSITY", 40, 150, { align: 'center' });
        doc.fillColor('#94a3b8').fontSize(14).font('Helvetica')
           .text("DEPARTMENT OF ICT", 40, 185, { align: 'center' });
        
        doc.rect(100, 230, doc.page.width - 200, 4).fill('#6366f1');
        
        doc.fillColor('#ffffff').fontSize(26).font('Helvetica-Bold')
           .text("Node.js Practical Assignment 1", 40, 270, { align: 'center' });

        // Student Card Box
        doc.rect(80, 390, doc.page.width - 160, 180).fill('#1e293b');
        doc.rect(80, 390, doc.page.width - 160, 180).stroke('#475569');

        doc.fillColor('#38bdf8').fontSize(14).font('Helvetica-Bold').text("STUDENT DETAILS", 110, 415);
        doc.fillColor('#ffffff').fontSize(12).font('Helvetica')
           .text(`Name            :   ${STUDENT_INFO.name}`, 110, 445)
           .text(`Roll Number :   ${STUDENT_INFO.rollNo}`, 110, 470)
           .text(`Division        :   ${STUDENT_INFO.division}`, 110, 495)
           .text(`Subject         :   ${STUDENT_INFO.subject}`, 110, 520);
        
        doc.fillColor('#64748b').fontSize(10)
           .text(`Academic Year: ${STUDENT_INFO.academicYear}`, 40, doc.page.height - 60, { align: 'center' });

        // Helper to add sections without descriptions or requirements
        const addSection = (pageNum, titleText, screenshotFile) => {
            doc.addPage();
            doc.fillColor('#0f172a').fontSize(11).font('Helvetica-Bold')
               .text(titleText, 40, 50, { width: doc.page.width - 80, lineGap: 3 });
            doc.rect(40, 110, doc.page.width - 80, 2).fill('#6366f1');
            
            const imageY = 135;
            const imagePath = path.join(SCREENSHOTS_DIR, screenshotFile);
            
            if (fs.existsSync(imagePath)) {
                doc.image(imagePath, 40, imageY, { width: doc.page.width - 80, height: 400 });
            } else {
                doc.fillColor('#ef4444').fontSize(12).text("[Screenshot Unavailable]", 40, imageY);
            }

            // Footer
            doc.fillColor('#94a3b8').fontSize(9).font('Helvetica')
               .text(`Solution by ${STUDENT_INFO.name} (Roll No: ${STUDENT_INFO.rollNo})`, 40, doc.page.height - 40, { align: 'center' });
        };

        // 2. SOLUTIONS SECTIONS
        addSection(
            1, 
            "1. Develop nodejs application with following requirements:\n- Develop a route \"/gethello\" with GET method. It displays \"Hello NodeJS!!\" as response.\n- Make an HTML page and display.\n- Call \"/gethello\" route from HTML page using AJAX call. (Any frontend AJAX call API can be used.)",
            "task_1_web.png"
        );

        addSection(
            2, 
            "2. Develop a web server which serves static resources.", 
            "task_2_web.png"
        );

        addSection(
            3, 
            "3. Develop a module for domain specific chatbot and use it in a command line application.", 
            "task_3_cli.png"
        );

        addSection(
            4, 
            "4. Write a program to create a compressed zip file for a folder.", 
            "task_4_cli.png"
        );

        addSection(
            5, 
            "5. Write a program to extract a zip file.", 
            "task_5_cli.png"
        );

        addSection(
            6, 
            "6. Write a program to promisify fs.unlink function and call it.", 
            "task_6_cli.png"
        );

        addSection(
            7, 
            "7. Develop a node web server with a route /google which can fetch data of google page using fetch() using async-await model and show as a response.", 
            "task_7_web.png"
        );

        // Problem 8: Custom single-page layout for the 3 package scripts screenshots
        doc.addPage();
        doc.fillColor('#0f172a').fontSize(11).font('Helvetica-Bold')
           .text("8. Set a server script, a test script and 3 user defined scripts in package.json file in your nodejs application.", 40, 50, { width: doc.page.width - 80 });
        doc.rect(40, 80, doc.page.width - 80, 2).fill('#6366f1');

        if (fs.existsSync(path.join(SCREENSHOTS_DIR, 'task_8_test_cli.png'))) {
            doc.image(path.join(SCREENSHOTS_DIR, 'task_8_test_cli.png'), 40, 95, { width: doc.page.width - 80, height: 180 });
        }
        if (fs.existsSync(path.join(SCREENSHOTS_DIR, 'task_8_lint_cli.png'))) {
            doc.image(path.join(SCREENSHOTS_DIR, 'task_8_lint_cli.png'), 40, 285, { width: doc.page.width - 80, height: 180 });
        }
        if (fs.existsSync(path.join(SCREENSHOTS_DIR, 'task_8_clean_cli.png'))) {
            doc.image(path.join(SCREENSHOTS_DIR, 'task_8_clean_cli.png'), 40, 475, { width: doc.page.width - 80, height: 180 });
        }
        doc.fillColor('#94a3b8').fontSize(9).font('Helvetica')
           .text(`Solution by ${STUDENT_INFO.name} (Roll No: ${STUDENT_INFO.rollNo})`, 40, doc.page.height - 40, { align: 'center' });

        addSection(
            9, 
            "9. A program which calls useful functions in fs module.", 
            "task_9_cli.png"
        );

        addSection(
            10, 
            "10. A program which uses global objects in nodejs. Also read command line arguments and print it.", 
            "task_10_cli.png"
        );

        addSection(
            11, 
            "11. Develop a useful package and publish it on npmjs.com. Write a program to use it.", 
            "task_11_cli.png"
        );

        addSection(
            12, 
            "12. Write a node program having at least 3 dependent tasks and call using chained promises.", 
            "task_12_cli.png"
        );

        doc.end();

        writeStream.on('finish', () => {
            resolve();
        });
        writeStream.on('error', (err) => {
            reject(err);
        });
    });
}

async function buildDocxReport() {
    console.log('\nCompiling DOCX report using docx...');
    const docChildren = [];

    // 1. Cover Page
    docChildren.push(
        new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 1200 },
            children: [
                new TextRun({
                    text: "VEER NARMAD SOUTH GUJARAT UNIVERSITY\n",
                    bold: true,
                    size: 32,
                    font: "Calibri",
                    color: "1d4ed8"
                }),
                new TextRun({
                    text: "DEPARTMENT OF ICT\n\n\n\n\n",
                    size: 24,
                    font: "Calibri",
                    color: "475569"
                }),
                new TextRun({
                    text: "Node.js Practical Assignment 1\n\n\n\n\n\n",
                    bold: true,
                    size: 48,
                    font: "Calibri",
                    color: "000000"
                })
            ]
        })
    );

    // Student Details
    docChildren.push(
        new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 1000 },
            children: [
                new TextRun({ text: "STUDENT DETAILS\n", bold: true, size: 28, font: "Calibri", color: "1d4ed8" }),
                new TextRun({ text: `Name: ${STUDENT_INFO.name}\n`, size: 24, font: "Calibri" }),
                new TextRun({ text: `Roll Number: ${STUDENT_INFO.rollNo}\n`, size: 24, font: "Calibri" }),
                new TextRun({ text: `Division: ${STUDENT_INFO.division}\n`, size: 24, font: "Calibri" }),
                new TextRun({ text: `Subject: ${STUDENT_INFO.subject}\n`, size: 24, font: "Calibri" }),
                new TextRun({ text: `Academic Year: ${STUDENT_INFO.academicYear}`, size: 24, font: "Calibri" })
            ]
        })
    );

    docChildren.push(new Paragraph({ children: [new PageBreak()] }));

    // Helper to add sections in docx
    const addDocxSection = (pageNum, titleText, screenshotFile) => {
        docChildren.push(
            new Paragraph({
                spacing: { before: 400, after: 200 },
                children: [
                    new TextRun({
                        text: titleText,
                        bold: true,
                        size: 24,
                        font: "Calibri"
                    })
                ]
            })
        );

        const imagePath = path.join(SCREENSHOTS_DIR, screenshotFile);
        if (fs.existsSync(imagePath)) {
            docChildren.push(
                new Paragraph({
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 400 },
                    children: [
                        new ImageRun({
                            data: fs.readFileSync(imagePath),
                            transformation: {
                                width: 550,
                                height: 320
                            }
                        })
                    ]
                })
            );
        } else {
            docChildren.push(
                new Paragraph({
                    children: [new TextRun({ text: "[Screenshot Unavailable]", color: "ff0000" })]
                })
            );
        }

        // Add page break for all pages except the last one (Problem 12)
        if (pageNum < 12) {
            docChildren.push(new Paragraph({ children: [new PageBreak()] }));
        }
    };

    // Problem 1 to 7
    addDocxSection(1, "1. Develop nodejs application with following requirements:\n- Develop a route \"/gethello\" with GET method. It displays \"Hello NodeJS!!\" as response.\n- Make an HTML page and display.\n- Call \"/gethello\" route from HTML page using AJAX call. (Any frontend AJAX call API can be used.)", "task_1_web.png");
    addDocxSection(2, "2. Develop a web server which serves static resources.", "task_2_web.png");
    addDocxSection(3, "3. Develop a module for domain specific chatbot and use it in a command line application.", "task_3_cli.png");
    addDocxSection(4, "4. Write a program to create a compressed zip file for a folder.", "task_4_cli.png");
    addDocxSection(5, "5. Write a program to extract a zip file.", "task_5_cli.png");
    addDocxSection(6, "6. Write a program to promisify fs.unlink function and call it.", "task_6_cli.png");
    addDocxSection(7, "7. Develop a node web server with a route /google which can fetch data of google page using fetch() using async-await model and show as a response.", "task_7_web.png");

    // Problem 8 (Custom 3-screenshot page)
    docChildren.push(
        new Paragraph({
            spacing: { before: 400, after: 200 },
            children: [
                new TextRun({
                    text: "8. Set a server script, a test script and 3 user defined scripts in package.json file in your nodejs application.",
                    bold: true,
                    size: 24,
                    font: "Calibri"
                })
            ]
        })
    );

    const img8Test = path.join(SCREENSHOTS_DIR, "task_8_test_cli.png");
    const img8Lint = path.join(SCREENSHOTS_DIR, "task_8_lint_cli.png");
    const img8Clean = path.join(SCREENSHOTS_DIR, "task_8_clean_cli.png");

    if (fs.existsSync(img8Test)) {
        docChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ data: fs.readFileSync(img8Test), transformation: { width: 550, height: 160 } })] }));
    }
    if (fs.existsSync(img8Lint)) {
        docChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ data: fs.readFileSync(img8Lint), transformation: { width: 550, height: 160 } })] }));
    }
    if (fs.existsSync(img8Clean)) {
        docChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ data: fs.readFileSync(img8Clean), transformation: { width: 550, height: 160 } })] }));
    }

    docChildren.push(new Paragraph({ children: [new PageBreak()] }));

    // Problem 9 to 12
    addDocxSection(9, "9. A program which calls useful functions in fs module.", "task_9_cli.png");
    addDocxSection(10, "10. A program which uses global objects in nodejs. Also read command line arguments and print it.", "task_10_cli.png");
    addDocxSection(11, "11. Develop a useful package and publish it on npmjs.com. Write a program to use it.", "task_11_cli.png");
    addDocxSection(12, "12. Write a node program having at least 3 dependent tasks and call using chained promises.", "task_12_cli.png");

    const doc = new Document({
        sections: [
            {
                properties: {},
                children: docChildren
            }
        ]
    });

    const buffer = await Packer.toBuffer(doc);
    const docxPath = path.join(WORKSPACE_DIR, '79_NaitikVaghasiya_A1.docx');
    fs.writeFileSync(docxPath, buffer);
    console.log(`Saved DOCX report to: ${docxPath}`);
}

generateAll().catch(console.error);
