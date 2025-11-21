const sendBtn = document.getElementById("sendBtn");
const textInput = document.getElementById("textInput");
const chatContainer = document.getElementById("chatContainer");
const apiInput = document.getElementById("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");

sendBtn.addEventListener("click", sendMessage);

async function sendMessage() {
    const userMessage = textInput.value.trim();
    const apiKey = apiInput.value.trim();

    if (!userMessage) return;
    if (!apiKey) {
        alert("❗ Enter your OpenAI API key in settings.");
        return;
    }

    addMessage("user", userMessage);
    textInput.value = "";

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + apiKey
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: "You are Gyanox.AI, a helpful AI assistant." },
                    { role: "user", content: userMessage }
                ]
            })
        });

        const data = await response.json();
        const botReply = data.choices[0].message.content;
        addMessage("bot", botReply);

    } catch (error) {
        addMessage("bot", "⚠️ Error: " + error.message);
    }
}

function addMessage(role, text) {
    const msg = document.createElement("div");
    msg.className = role === "user" ? "user-message" : "bot-message";
    msg.textContent = text;
    chatContainer.appendChild(msg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}