const express = require("express"); // lets you create a web server
const cors = require("cors"); // allows frontend to talk to backend
const bodyParser = require("body-parser"); // lets server read JSON data sent from frontend

const app = express();
app.use(cors()); // allows requests from browser
app.use(bodyParser.json()); // allows reading JSON from frontend
app.use(express.static("public")); // serves files from a folder called public

app.post("/ask", async (req, res) => {
    const userPrompt = req.body.prompt;

    try {
        const response = await fetch("http://localhost:11434/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "llama3.2:1b",
                prompt: userPrompt,
                stream: false
            })
        });

        const data = await response.json();
        res.json({ reply: data.response });

    } catch (error) {
        // If something breaks -> send error instead of crashing.
        console.error(error);
        res.status(500).json({ error: "Ollama not responding" });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});