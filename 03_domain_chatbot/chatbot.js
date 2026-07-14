class Chatbot {
    constructor() {
        this.botName = "EduBot";
        this.intents = [
            {
                name: 'greeting',
                patterns: [/hi/i, /hello/i, /hey/i],
                responses: [
                    "Hello! I am EduBot. How can I help you?",
                    "Hi there! Ask me about courses, fees, or deadlines."
                ]
            },
            {
                name: 'courses',
                patterns: [/course/i, /program/i, /degree/i],
                responses: [
                    "We offer B.Sc IT (3 Years), BCA (3 Years), and B.Tech (4 Years).",
                    "Our main courses are B.Sc IT and MCA."
                ]
            },
            {
                name: 'fees',
                patterns: [/fee/i, /cost/i, /tution/i],
                responses: [
                    "B.Sc IT is $1500/year, B.Tech is $3000/year, and MCA is $2000/year.",
                    "Fees depend on the program. B.Sc IT is $1500 per year."
                ]
            },
            {
                name: 'deadlines',
                patterns: [/deadline/i, /last date/i],
                responses: [
                    "The last date to apply is August 15, 2026.",
                    "Applications close on August 15, 2026."
                ]
            },
            {
                name: 'goodbye',
                patterns: [/bye/i, /exit/i, /quit/i],
                responses: [
                    "Goodbye! Have a nice day.",
                    "Bye! Thanks for chatting."
                ]
            }
        ];
        this.fallback = [
            "I didn't understand that. Please ask about courses, fees, or deadlines.",
            "I only know about admissions, courses, and fees."
        ];
    }

    getResponse(userInput) {
        if (!userInput || userInput.trim() === '') {
            return "Please type a question.";
        }
        const input = userInput.trim().toLowerCase();
        for (const intent of this.intents) {
            for (const pattern of intent.patterns) {
                if (pattern.test(input)) {
                    const idx = Math.floor(Math.random() * intent.responses.length);
                    return intent.responses[idx];
                }
            }
        }
        const idx = Math.floor(Math.random() * this.fallback.length);
        return this.fallback[idx];
    }
}

module.exports = Chatbot;
