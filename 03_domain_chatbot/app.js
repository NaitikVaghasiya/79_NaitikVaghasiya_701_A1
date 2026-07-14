const readline = require('readline');
const Chatbot = require('./chatbot');

const bot = new Chatbot();
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("EduBot University Admissions Chatbot");
console.log("Ask about courses, fees, deadlines or type 'exit' to quit.\n");

function ask() {
    rl.question('You: ', (input) => {
        const cleaned = input.trim().toLowerCase();
        const response = bot.getResponse(input);
        console.log('Bot: ' + response);

        if (cleaned === 'exit' || cleaned === 'bye' || cleaned === 'quit') {
            rl.close();
            return;
        }
        ask();
    });
}

ask();

rl.on('close', () => {
    console.log("Goodbye!");
    process.exit(0);
});
