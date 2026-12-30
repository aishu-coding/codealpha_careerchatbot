
let faqs = [];

const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");

// Load FAQ data
async function loadFAQs() {
    try {
        const response = await fetch("./faqs.json");

        if (!response.ok) {
            throw new Error("Could not load FAQ data");
        }

        faqs = await response.json();

        console.log("Career FAQs loaded successfully!");

    } catch (error) {
        console.error("FAQ loading error:", error);

        addMessage(
            "Sorry, I couldn't load my career knowledge database. Please refresh the page.",
            "bot"
        );
    }
}

// Remove common words before matching
function preprocess(text) {
    const stopWords = [
        "what", "is", "are", "the", "a", "an",
        "how", "can", "i", "to", "be", "become",
        "do", "does", "for", "of", "and", "in",
        "on", "with", "my", "me", "about"
    ];

    return text.toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
        .split(/\s+/)
        .filter(word =>
            word.length > 1 && !stopWords.includes(word)
        );
}

// Find the most relevant FAQ
function getResponse(userQuestion) {

    if (faqs.length === 0) {
        return "Please wait while I load my career knowledge. Try again in a moment!";
    }

    const userWords = preprocess(userQuestion);

    if (userWords.length === 0) {
        return "Could you please ask a more specific career-related question?";
    }

    let bestMatch = null;
    let highestScore = 0;

    faqs.forEach(faq => {

        const faqWords = preprocess(faq.question);

        let matchedWords = 0;

        userWords.forEach(word => {
            if (faqWords.includes(word)) {
                matchedWords++;
            }
        });

        const score = matchedWords / userWords.length;

        if (score > highestScore) {
            highestScore = score;
            bestMatch = faq;
        }
    });

    if (bestMatch && highestScore >= 0.3) {
        return bestMatch.answer;
    }

    return "I'm not sure about that yet! Try asking me about career options, artificial intelligence, software development, data science, skills or higher studies.";
}

// Display messages
function addMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.classList.add(
        sender === "user" ? "user-message" : "bot-message"
    );

    messageElement.textContent = message;

    chatBox.appendChild(messageElement);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send user message
function sendMessage() {

    const question = userInput.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user");

    userInput.value = "";

    const answer = getResponse(question);

    setTimeout(() => {
        addMessage(answer, "bot");
    }, 400);
}

// Button click
sendButton.addEventListener("click", sendMessage);

// Enter key
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});

// Start loading FAQ data
loadFAQs();

// Handle suggested question buttons
function askQuestion(question) {
    userInput.value = question;
    sendMessage();
}
