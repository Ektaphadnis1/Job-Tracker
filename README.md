# TalentTrack | MERN Job Application Tracker

TalentTrack is a full-featured, elegant Job Application Tracker built on the MERN stack (MongoDB, Express, React, Node.js). It helps job seekers organize their recruitment pipeline, offering real-time analytics, filtering, search, and dynamic status updates within a premium, responsive dark-mode glassmorphic user interface.

## Core Features
- **Full CRUD Application**: Track, view, modify, and delete job applications.
- **Status Dashboard**: Real-time status cards showing counts for *Applied*, *Interview*, *Offer*, and *Rejected* pipelines, plus a positive outcome converter metric.
- **Interactive pipeline ratio bar**: Responsive CSS-based progress pipeline chart showing candidate status percentages.
- **Search & Filters**: Instantly query entries by company/role, or filter by specific application statuses.
- **Sorting Options**: Sort applications dynamically by Date Applied (Newest/Oldest), Company name alphabetically, or by Salary level.
- **Double-Confirmation Deletion**: Protects your data from accidental clicks.
- **Seamless status badges**: Modify application status directly on any card using a quick-status selector.
- **Demo Mode Fallback**: If MongoDB is offline, the app stays running and automatically spins up a high-quality in-memory mock database (pre-populated with sample entries at Stripe, Google, Canva, Netflix) so you can test all features (CRUD, filtering, dashboard chart updates) without setting up a database first.

---

## 🛠️ Installation & Running instructions

### Prerequisites
- **Node.js**: Version `18.x` or `20.x` is highly recommended. (Compatible with npm v9+).
- **MongoDB Atlas Connection String** (Optional but highly recommended for persistence).

### Quick Start (ONE Command Setup)

1. Clone or extract this project folder onto a fresh machine.
2. Open your terminal in the **root** folder (`/job-tracker` or `/jobtracker`).
3. Run the following command:
   '''bash
   npm run dev'''

What this one command does automatically:

Installs the root runner dependencies (including concurrently).
Sequential-installs backend dependencies inside /backend.
Sequential-installs frontend dependencies inside /frontend.
Runs the Express API Server on port 5002.
Runs the React + Vite Frontend on port 3000 and proxies API traffic.
Launches your default web browser to: http://localhost:3000.
[!TIP]
macOS Port 5002 Troubleshooting: If you are running on macOS and get an EADDRINUSE: address already in use :::5002 crash, open a new terminal and run:

bash
lsof -ti:5002 | xargs kill -9
Then, re-run npm run dev and it will bind and run perfectly!
🌐 Database Connection Setup (MongoDB Atlas)

To make your data persist across restarts, link a free-tier MongoDB Atlas cluster:

Sign in to your MongoDB Atlas account.
Create a new free shared cluster.
Click Connect on your Database Deployment screen.
Choose Drivers under connection methods.
Copy the provided connection string (should resemble mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/...).
Navigate to the backend/ folder.
Open the .env file (which is pre-created for you).
Replace the placeholder MONGO_URI value with your active connection string:

'''
PORT=5002
MONGO_URI=mongodb+srv://yourdbusername:yourdbpassword@clustername.xxxxx.mongodb.net/jobtracker?retryWrites=true&w=majority'''

Restart the server or terminal. The app will automatically connect and transition from Demo Mode to Online Mode seamlessly!
📁 Project Directory Structure
job-tracker/
├── backend/
│   ├── models/
│   │   └── Job.js          # Mongoose job schema and validation rules
│   ├── routes/
│   │   └── jobs.js         # REST CRUD controllers with Express routers
│   ├── server.js           # API entry server, connects DB & health check
│   ├── .env                # Server credentials (ignored from Git)
│   ├── .env.example        # Reference environment placeholders
│   └── package.json        # Backend NPM registry & nodemon scripts
├── frontend/
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js # Pipeline metrics & ratio graphics
│   │   │   ├── JobForm.js   # Application create & update inputs
│   │   │   └── JobList.js   # Cards pipeline, queries, and filters
│   │   ├── App.js           # App coordinator, modal states & demo fallbacks
│   │   ├── App.css          # Theme styles, glassmorphism, responsive grids
│   │   ├── index.js         # React root renderer
│   │   ├── index.css        # Clean global css layout reset
│   │   └── api.js           # API communication fetch services
│   ├── package.json        # Frontend React + Vite configurations
│   ├── vite.config.js      # Server port 3000 & esbuild loader proxy mappings
│   └── README.md           # Frontend-specific documentation
├── package.json            # Root orchestrator executing unified dependencies
├── README.md               # Main instructions manual
├── ANSWERS.md              # Question responses sheet
└── .gitignore              # Dependency & environment secret exclusions

🚀 Deployment

The application is designed to run locally. To deploy:

Backend: Deploy to Render, Heroku, or Railway using the backend/ folder.
Frontend: Build the frontend using npm run build inside /frontend and deploy to Vercel or Netlify.
Database: Use MongoDB Atlas (free tier works perfectly).
📝 License

This project is submitted as part of the Dev Weekends Fellowship 2026 Assessment.

👩‍💻 Author

Ekta Phadnis

🙏 Acknowledgments

Built with MERN stack
Glassmorphic UI design
Dev Weekends Fellowship assessment requirements.