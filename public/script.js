async function sendPrompt() {

    const promptInput =
        document.getElementById("prompt");

    const prompt =
        promptInput.value;

    if (!prompt) {
        return;
    }

    const chatBox =
        document.getElementById("chat-box");

    chatBox.innerHTML += `
        <div class="user-message">
            <strong>You:</strong> ${prompt}
        </div>
    `;

    promptInput.value = "";

    try {

        const response = await fetch("/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                prompt: prompt
            })

        });

        const data = await response.json();

        chatBox.innerHTML += `
            <div class="bot-message">
                <strong>AI:</strong>
                ${data.answer}
            </div>
        `;

        chatBox.scrollTop =
            chatBox.scrollHeight;

    } catch (error) {

        chatBox.innerHTML += `
            <div class="bot-message">
                Error connecting to server
            </div>
        `;
    }
}