# Ollama AI Web Interface

A minimal web interface for interacting with a local Ollama AI model (e.g., LLaMA 3). This project allows you to type questions in a chat interface and receive responses from your local AI model.

---

## Features

- Lightweight HTML/CSS frontend
- Node.js backend using Express
- Connects to your local Ollama model (no external API required)
- Chat interface with user and AI messages displayed as bubbles
- Supports sending messages via **Enter key** or **Send button**
- Scrollable chat area while keeping input fixed at the bottom

---

## Prerequisites

- **Node.js** (version 18 or higher recommended): https://nodejs.org/en/download
- **NPM** (comes with Node.js)
- **Ollama installed locally**: https://ollama.com  
- A local Ollama model installed (e.g., `llama3.2:1b`): https://ollama.com/models

---

## Project Structure

```
Ollama-AI-Website/
│   node_modules/        # Node.js modules
│
├── public/
│   ├── index.html       # Frontend HTML
│   ├── styles.css       # CSS styling
│   └── script.js        # Frontend JS
│
├── .gitignore           # Git ignore file
├── server.js            # Node.js backend
├── package-lock.json    # NPM lock file
├── package.json         # NPM project file
└── README.md            # Documentation
```

---

## Setup Instructions

1. **Clone the repository** (or download project files)

```bash
git clone <repository-url>
cd <repository-url-name>
```

2. **Install dependencies**

```bash
npm install
```

3. **Ensure Ollama is running locally**

Start your model (example: llama3.2:1b):

```bash
ollama run llama3.2:1b
```

> Leave it running in the terminal.

4. **Start the backend server**

```bash
node server.js
```

You should see:

```
Server running at http://localhost:3000
```

5. **Open the web interface**

Open your browser and navigate to:

```
http://localhost:3000
```

6. **Start chatting!**

Type in the input box, press **Enter** or click **Send**, and the AI will reply.

---

## Notes / Tips

- The chat is fully local; your messages do not leave your machine.  
- Performance depends on your hardware (GPU, CPU, RAM).  
- Large models may take longer to respond.  
- You can customize the model in `server.js` by changing the `model` field.

---

## Troubleshooting

- **Page not showing messages / Send button does nothing**  
  - Make sure `script.js` is correctly linked in `index.html`:

    ```html
    <script src="script.js"></script>
    ```

  - Make sure you open the page via `http://localhost:3000` and **not** by opening the file directly.

- **Ollama not responding**  
  - Make sure the Ollama model is running locally and reachable at `http://localhost:11434/api/generate`.  

- **Chat scrolls incorrectly / input bar not fixed**  
  - Ensure your CSS uses `flex` layout with `flex-direction: column` and `flex-grow` for chat container.