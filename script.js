function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();

    if (message === "") {
        return;
    }

    let chatBox = document.getElementById("chat-box");

    // Display user message
    chatBox.innerHTML += `
        <div class="user-message">${message}</div>
    `;

    input.value = "";

    // Get response from Flask chatbot
    fetch("/get?msg=" + encodeURIComponent(message))
        .then(response => response.json())
        .then(data => {
            chatBox.innerHTML += `
                <div class="bot-message">${data.response}</div>
            `;

            chatBox.scrollTop = chatBox.scrollHeight;
        })
        .catch(error => {
            chatBox.innerHTML += `
                <div class="bot-message">
                    Sorry, something went wrong. Please try again.
                </div>
            `;
        });

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send message when Enter key is pressed
document.getElementById("user-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});