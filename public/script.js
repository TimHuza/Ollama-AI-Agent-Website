document.addEventListener("DOMContentLoaded", function () {
    const input = document.querySelector("input"); // text input
    const button = document.querySelector(".send-btn"); // send button
    const chatContainer = document.getElementById("chatContainer"); // chat area

    console.log("Script loaded!");

    // Add a message to the chat container
    function addMessage(text, sender) {
        const msg = document.createElement("div");
        msg.classList.add("message", sender); // 'user' or 'ai'
        msg.innerText = text;
        chatContainer.appendChild(msg);
        chatContainer.scrollTop = chatContainer.scrollHeight; // auto scroll to bottom
    }

    // Send button click
    button.addEventListener("click", sendMessage);

    // Press Enter to send
    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") sendMessage();
    });

    // Main function to send message to backend
    async function sendMessage() {
        const message = input.value.trim();
        if (!message) return;

        addMessage(message, "user"); // show user message
        input.value = "";

        try {
            const response = await fetch("/ask", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: message })
            });

            console.log("Response status:", response.status);

            const data = await response.json();
            console.log("AI reply:", data);

            addMessage(data.reply, "ai"); // show AI reply

        } catch (error) {
            console.error("ERROR:", error);
            addMessage("Error: Could not reach AI.", "ai");
        }
    }

});
