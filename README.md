# Swasthya - AI-Powered Mock Interview WebApp

Swasthya is a full-stack web application designed to help users prepare for job interviews through AI-driven mock interviews. Leveraging the power of Google Gemini AI, the application generates relevant interview questions, speaks them aloud, and evaluates user responses to provide a comprehensive performance report.

## 🌟 Features

- **AI-Generated Questions:** Dynamically generates interview questions tailored to specific roles using Google Gemini AI.
- **Text-to-Speech Integration:** The AI verbally asks questions using browser-based Speech Synthesis for a realistic interview experience.
- **Performance Analytics:** Generates detailed performance reports and visualized analytics using Recharts.
- **User Authentication:** Secure signup and login flows using JWT.
- **Modern UI/UX:** A beautiful, responsive interface featuring glassmorphism design, built with React, Tailwind CSS, and Framer Motion.
- **File Uploads:** Supports resume or document uploads via Multer.

## 🛠️ Tech Stack

### Frontend
- **Framework:** [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Charting:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Routing:** React Router v7

### Backend
- **Runtime:** [Node.js](https://nodejs.org/)
- **Framework:** [Express.js](https://expressjs.com/)
- **Database:** [MongoDB](https://www.mongodb.com/) (using Mongoose and MongoDB Memory Server for isolated testing/dev)
- **AI Engine:** Google Gemini AI (`@google/genai`)
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **Middleware:** CORS, Express JSON, Multer (for file uploads)

## 📁 Project Structure

```
.
├── backend/                # Node.js Express backend application
│   ├── models/             # Mongoose schemas (e.g., Interview.js)
│   ├── middleware/         # Express middlewares (e.g., uploadMiddleware.js)
│   ├── server.js           # Main application entry point
│   └── package.json        # Backend dependencies
│
└── frontend/               # Vite React frontend application
    ├── src/
    │   ├── pages/          # React views (Dashboard, Signup, etc.)
    │   ├── components/     # Reusable UI components
    │   ├── App.css         # Global styles
    │   └── main.jsx        # React entry point
    └── package.json        # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A Google Gemini API Key. Get one from [Google AI Studio](https://aistudio.google.com/).

### Installation

1. **Clone the repository (if applicable):**
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. **Setup the Backend:**
   ```bash
   cd backend
   npm install
   ```

3. **Setup the Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

### Environment Variables

You need to set up environment variables for the backend to function correctly. Create a `.env` file in the `backend/` directory and add the necessary variables:

```env
PORT=5000
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_google_gemini_api_key
```

### Running the Application

You will need two terminal windows to run the frontend and backend simultaneously.

**Terminal 1 (Backend):**
```bash
cd backend
node server.js
```
*The backend server will typically start on `http://localhost:5000`.*

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```
*The Vite development server will start, providing a local URL (e.g., `http://localhost:5173`) to view the app in your browser.*

## 📝 License

This project is licensed under the ISC License.
