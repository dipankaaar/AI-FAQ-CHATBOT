// Simulated FAQ Data based on typical templates
// You can easily replace these with the actual Project Topic data!
const faqData = [
    {
        keywords: ["pricing", "cost", "price", "fee", "pay"],
        answer: "Our starter plan is $10/month and the pro plan is $25/month."
    },
    {
        keywords: ["refund", "cancel", "money back"],
        answer: "Yes, you can cancel at any time. Refunds are processed within 5-7 business days."
    },
    {
        keywords: ["contact", "support", "help", "email"],
        answer: "You can reach our support team at support@example.com."
    },
    {
        keywords: ["hours", "open", "time"],
        answer: "Our remote support is available 24/7."
    },
    {
        keywords: ["features", "what can you do", "abilities"],
        answer: "I can answer frequently asked questions about our services, pricing, and support."
    },
    {
        keywords: ["hello", "hi", "hey", "greetings"],
        answer: "Hello! How can I help you today?"
    }
];

const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

function addMessage(text, isUser) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const contentP = document.createElement('p');
    contentP.textContent = text;
    msgDiv.appendChild(contentP);
    
    chatMessages.appendChild(msgDiv);
    scrollToBottom();
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.id = 'typingIndicator';
    
    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('span');
        typingDiv.appendChild(dot);
    }
    
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

function removeTypingIndicator() {
    const typingDiv = document.getElementById('typingIndicator');
    if (typingDiv) {
        typingDiv.remove();
    }
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getFaqAnswer(question) {
    const lowerQuestion = question.toLowerCase();
    
    // Simple matching logic
    for (const item of faqData) {
        for (const keyword of item.keywords) {
            // Use word boundary to avoid partial matches
            const regex = new RegExp(`\\b${escapeRegex(keyword)}\\b`, 'i');
            if (regex.test(lowerQuestion) || lowerQuestion.includes(keyword)) {
                return item.answer;
            }
        }
    }
    
    // Fallback response strictly enforcing the rule:
    return "Sorry, I couldn't find that information. Please contact support.";
}

function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    // 1. Add user message
    addMessage(text, true);
    userInput.value = '';

    // 2. Show bot thinking
    showTypingIndicator();

    // 3. Process answer with a simulated delay
    setTimeout(() => {
        removeTypingIndicator();
        const response = getFaqAnswer(text);
        addMessage(response, false);
    }, 1000 + Math.random() * 500); // 1-1.5s delay for realism
}

// Event Listeners
sendBtn.addEventListener('click', handleSend);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSend();
    }
});

// Focus input on load
window.addEventListener('DOMContentLoaded', () => {
    userInput.focus();
});
