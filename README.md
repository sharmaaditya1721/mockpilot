# MockPilot — AI Interview Copilot

An AI-powered mock interview platform built for students and job seekers to practice realistic interviews with voice interaction, role-specific question generation, and detailed rubric-based evaluation — wrapped in a modern deep navy & violet glassmorphism interface.

## 🚀 Live Demo

Try MockPilot here: **[https://mockpilot.mockpilot.workers.dev](https://mockpilot.mockpilot.workers.dev)**

Hosted on Cloudflare Workers — no setup required.

![MockPilot Home](docs/screenshots/home-hero.png)

---

## Screenshots

### Role Catalog
Search and filter across 15+ technical and non-technical career tracks.

![Role Catalog](docs/screenshots/role-catalog.png)

### Difficulty Selector
Pick **Beginner**, **Intermediate**, or **Advanced** depth tailored to your target role.

![Difficulty Selector](docs/screenshots/difficulty-modal.png)

### Interview Setup
Customize question count, format (Technical, Behavioral, or Mixed), and session duration with a live summary card.

![Interview Setup](docs/screenshots/interview-setup.png)

### Live Interview Studio
Voice-enabled AI interviewer with animated speaking indicator, replay controls, live countdown timer, progress tracking, and speech-to-text answer input.

![Live Interview Studio](docs/screenshots/interview-studio.png)

### Instant AI Answer Evaluation
Scored across 6 dimensions — technical accuracy, relevance, clarity, depth, communication, and completeness — with strengths, areas to improve, personalized coaching, and an example strong answer.

![AI Answer Evaluation](docs/screenshots/answer-evaluation.png)

### Responsive Mobile Experience
<img src="docs/screenshots/mobile-view.png" alt="MockPilot Mobile View" width="320" />

---

## Key Features

- **15+ Technical & Non-Technical Roles** — From Software Engineer, Full Stack, Data Science, ML, DevOps, and Cybersecurity to UI/UX Design, Product Management, Business Analyst, and HR.
- **Role- & Difficulty-Aware Question Generation** — Generates fresh, unique questions matched to your selected role, difficulty, and interview format.
- **Voice AI Interviewer** — Speaks each question aloud using the browser Web Speech Synthesis API with replay/stop controls and an animated audio orb.
- **Voice & Text Responses** — Answer naturally using microphone speech recognition or type directly in the workspace.
- **6-Metric Rubric Evaluation** — Actionable strengths, improvement tips, personalized coaching suggestions, and strong example answers for every response.
- **Session Summary & Local History** — Final aggregated score breakdown and momentum stats stored locally in your browser with zero sign-up friction.
- **Modern Glassmorphism UI** — Cohesive deep navy & violet frosted-glass theme across desktop and mobile.

---

## Architecture

```mermaid
flowchart LR
    U[Candidate] --> FE["React + Vite Frontend\n(Tailwind CSS & Web Speech API)"]
    FE -->|"POST /api/interview/generate"| BE["Express API Server\n(Node.js, Port 3001)"]
    FE -->|"POST /api/interview/evaluate"| BE
    BE --> LLM["Groq Chat Completions API\n(openai/gpt-oss-20b)"]
    LLM --> BE --> FE
```

---

## Supported Roles

| Technical | Non-Technical |
| --- | --- |
| Software Engineer | UI/UX Designer |
| Frontend Developer | Graphic Designer |
| Backend Developer | Product Manager |
| Full Stack Developer | Business Analyst |
| Data Analyst | HR |
| Data Scientist | |
| Machine Learning Engineer | |
| DevOps Engineer | |
| QA Engineer | |
| Cybersecurity Analyst | |

---

## Tech Stack

- **Frontend (`Hackathon/`):** React 18, Vite 5, Tailwind CSS 3, Framer Motion, Lucide React, Browser Web Speech APIs
- **Backend (`Hackathon/server/`):** Node.js, Express 4, CORS, dotenv, Groq Chat Completions API

---

## Project Structure

```text
mockpilot/
├── docs/
│   └── screenshots/          # Frontend UI screenshots used in this README
├── Hackathon/
│   ├── src/
│   │   ├── components/       # Glassmorphic UI components & modals
│   │   ├── data/             # Role catalog & fallback definitions
│   │   ├── hooks/            # Speech recognition & synthesis hooks
│   │   ├── pages/            # Home, Setup, Interview, Results, History
│   │   ├── services/         # Backend API client & final summary logic
│   │   ├── utils/            # Local storage & helper utilities
│   │   ├── App.jsx           # Application state & screen orchestration
│   │   └── index.css         # Deep navy / violet glassmorphism design system
│   ├── server/
│   │   ├── routes/           # /api/interview/generate & /api/interview/evaluate
│   │   ├── services/         # Groq LLM integration & JSON validation
│   │   ├── index.js          # Express server entry point (default port 3001)
│   │   └── .env.example
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/sharmaaditya1721/mockpilot.git
cd mockpilot/Hackathon
```

### 2. Install dependencies

```bash
npm install
npm --prefix server install
```

### 3. Configure environment variables

Create `Hackathon/.env`:

```env
VITE_API_URL=http://localhost:3001
```

Create `Hackathon/server/.env`:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=3001
```

> Get a Groq API key at [console.groq.com/keys](https://console.groq.com/keys). Never commit `.env` files to version control.

### 4. Start the app

**Terminal 1 — Backend API:**
```bash
cd mockpilot/Hackathon
npm run server
```

**Terminal 2 — Frontend Dev Server:**
```bash
cd mockpilot/Hackathon
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## API Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Returns `{ "status": "ok" }` |
| `POST` | `/api/interview/generate` | Generates unique interview questions for `{ role, difficulty, interviewType, questionCount }` |
| `POST` | `/api/interview/evaluate` | Evaluates `{ role, difficulty, question, answer }` and returns scores, strengths, improvements, suggestion, and an ideal answer |

---

## Production Build

```bash
cd mockpilot/Hackathon
npm run build
npm run preview
```

---

## Author

**Aditya Sharma** ([@sharmaaditya1721](https://github.com/sharmaaditya1721))
