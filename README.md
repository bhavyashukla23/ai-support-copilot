# 🤖 AI Support Copilot (RAG-based Ticket Analyzer)

An AI-powered support assistant that analyzes customer queries and generates professional responses using Retrieval-Augmented Generation (RAG) and LLMs.

---

## 🚀 Features

* 🧠 AI-generated support responses
* 🔍 Context-aware answers using RAG (Retrieval-Augmented Generation)
* ⚡ Fast backend built with Node.js & Express
* 💬 Clean React frontend (Vite)
* 🔐 Secure API integration using environment variables

---

## 🏗️ Tech Stack

### Frontend

* React (Vite)
* Axios
* Tailwind CSS (or custom CSS)

### Backend

* Node.js
* Express.js
* Axios

### AI / LLM

* Groq API (OpenAI-compatible)
* Model: `llama-3.1-8b-instant`

---

## 📂 Project Structure

```
ai-support-copilot/
│
├── client/                     # React Frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── ticketApi.js
│   │   │
│   │   ├── components/
│   │   │   ├── TicketInput.jsx
│   │   │   ├── ResponseDisplay.jsx
│   │   │   └── Loader.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
├── server/                     # Node.js Backend
│   ├── controllers/
│   │   └── ticketController.js
│   │
│   ├── routes/
│   │   └── ticketRoutes.js
│   │
│   ├── services/
│   │   ├── aiService.js
│   │   └── ragService.js
│   │
│   ├── data/
│   │   └── knowledgeBase.js
│   │
│   ├── app.js                 # Express app setup
│   ├── .env
│   ├── package.json
│   └── .gitignore
│
├── README.md
└── .gitignore

---

## 📌 Notes

* `client/` → React UI (handles user input & display)
* `server/` → Backend API + AI integration
* `services/` → External logic (AI + RAG)
* `controllers/` → Business logic
* `routes/` → API endpoints

---

```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/ai-support-copilot.git
cd ai-support-copilot
```

---

### 2️⃣ Setup Backend

```
cd server
npm install
```

Create `.env` file:

```
GROQ_API_KEY=your_api_key_here
PORT=5000
```

Start backend:

```
npm run start
```

---

### 3️⃣ Setup Frontend

```
cd client
npm install
npm run dev
```

---

## 🔌 API Endpoint

### POST `/api/ticket/analyze`

**Request Body:**

```json
{
  "query": "My payment failed but money was deducted"
}
```

**Response:**

```json
{
  "response": "AI generated support response...",
  "context": [...]
}
```

---

## 🧠 How It Works

1. User enters a support query
2. Backend retrieves relevant documents (RAG)
3. Query + context is sent to LLM (Groq API)
4. AI generates a structured support response
5. Response is returned to frontend

---

## ⚠️ Important Notes

* Do NOT expose your API keys publicly
* Always store secrets in `.env`
* Use supported models (e.g., `llama-3.1-8b-instant`)

## 📚 References

* Groq API Docs: https://console.groq.com/docs


## 👨‍💻 Author

Bhavya Shukla

---

## ⭐ If you like this project

Give it a star ⭐ on GitHub!
