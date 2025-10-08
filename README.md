# Resume Builder - Full Stack Application

A simple resume builder application built with React (frontend) and Node.js/Express (backend) using JSON file storage instead of MongoDB.

## 🚀 Features

- Create professional resumes with personal information
- Upload profile photos
- Add work history and experience
- Real-time form validation
- PDF/Print functionality
- JSON-based data storage (no database required)
- Fully offline capable

## 🛠️ Tech Stack

**Frontend:**
- React.js
- React Router DOM
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- Multer (file uploads)
- CORS
- File System (JSON storage)

## 📁 Project Structure
```
resume-builder/
├── client/ # React frontend
│ ├── public/
│ ├── src/
│ │ ├── components/
│ │ │ ├── Home.js
│ │ │ ├── Resume.js
│ │ │ ├── Loading.js
│ │ │ └── ErrorPage.js
│ │ ├── App.js
│ │ ├── App.css
│ │ └── index.js
│ └── package.json
│
└── server/ # Node.js backend
├── data/
│ └── resumes.json # JSON storage
├── uploads/ # Profile images
├── server.js
├── .env
└── package.json
```


## ⚙️ Installation & Setup

### Prerequisites

Make sure you have Node.js and npm installed:

```
node -v
npm -v
```


If not installed, download from: https://nodejs.org/

### Step 1: Clone or Download the Project

Or wherever you want to create the project


### Step 2: Backend Setup

Create server folder
```
mkdir resume_build
cd resume_build
mkdir server
cd server
```

Initialize Node.js project
```
npm init -y
```

Install backend dependencies
```
npm install --save-dev nodemon
```


### Step 3: Create Backend Files

# ============================================
# 🏗️ Project Setup Commands
# ============================================

# Create necessary folders
mkdir data
mkdir uploads

# Create server.js file
# (Then open server.js and paste your backend code)
type nul > server.js   # (Windows)
# or
touch server.js        # (Mac/Linux)

# Create .env file
echo PORT=5000 > .env

// ============================================
// ⚙️ Step 4: Update package.json Scripts
// ============================================

{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}

# ============================================
# 🖥️ Step 5: Frontend Setup
# ============================================

# Go back to project root
cd ..

# Create React app
npx create-react-app client

# Navigate to client folder
cd client

# Install frontend dependencies
npm install react-router-dom axios

# ============================================
# 🧩 Step 6: Create Frontend Components
# ============================================

cd src
mkdir components

# Windows
type nul > components\Home.js
type nul > components\Resume.js
type nul > components\Loading.js
type nul > components\ErrorPage.js

# Mac/Linux
touch components/Home.js components/Resume.js components/Loading.js components/ErrorPage.js

# ============================================
# 🎯 Running the Application
# ============================================

# Terminal 1 - Start Backend Server
cd server
npm run dev
# Expected:
# ✅ Server running on port 5000
# 📁 Using JSON file storage
# 🌐 API available at http://localhost:5000

# Terminal 2 - Start Frontend Server
cd client
npm start
# Expected:
# Compiled successfully!
# Local: http://localhost:3000

# ============================================
# 🌐 Access the Application
# ============================================

# Open your browser:
http://localhost:3000

# ============================================
# 📝 API Endpoints (Port 5000)
# ============================================

# Get API status
curl http://localhost:5000

# Get all resumes
curl http://localhost:5000/resumes

# Create new resume
# (multipart/form-data)
POST /resume/create

# Get single resume
GET /resume/:id

# Delete resume
DELETE /resume/:id

# ============================================
# 🌐 Share with Friends (Same WiFi)
# ============================================

# Find your computer's IP address

# Windows:
ipconfig

# Mac/Linux:
ifconfig | grep inet

# Example IPv4: 192.168.1.100

# Update in Home.js:
axios.post('http://192.168.1.100:5000/resume/create', formData)

# Share this link with friends:
http://192.168.1.100:3000

# ============================================
# 🌍 Share via Internet (Localtunnel)
# ============================================

npm install -g localtunnel

# Terminal 3 - Backend
lt --port 5000

# Terminal 4 - Frontend
lt --port 3000

# ============================================
# 🔧 Troubleshooting
# ============================================

# Backend port busy
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>

# Frontend won't compile
npm cache clean --force
rm -rf node_modules
rm package-lock.json
npm install
rm -rf node_modules/.cache
npm start

# Enable CORS in server.js
app.use(cors());


# ============================================
# 📦 Build for Production
# ============================================

cd client
npm run build

# Install serve globally
npm install -g serve

# Serve production build
serve -s build -l 3000

# ============================================
# 🗂️ Data Storage
# ============================================

# Resumes stored in:
server/data/resumes.json

# Images stored in:
server/uploads/

# Backup data
cp server/data/resumes.json server/data/resumes-backup.json
cp -r server/data server/data-backup
cp -r server/uploads server/uploads-backup

# ============================================
# 🔐 Environment Variables
# ============================================

# server/.env
PORT=5000

# ============================================
# 📋 Common Commands Cheatsheet
# ============================================

# Start backend (dev)
cd server && npm run dev

# Start frontend (dev)
cd client && npm start

# Install dependencies
npm install

# Clear npm cache
npm cache clean --force

# Check versions
node -v
npm -v

# Kill process on port
netstat -ano | findstr :<PORT>       # Windows
taskkill /PID <PID> /F               # Windows
lsof -i :<PORT>                      # Mac/Linux
kill -9 <PID>                        # Mac/Linux

# ============================================
# 🚦 Quick Start (Recap)
# ============================================

# Terminal 1 - Backend
cd server
npm install
npm run dev

# Terminal 2 - Frontend
cd client
npm install
npm start

# Open in browser
http://localhost:3000

# ============================================
# 📄 License
# ============================================
MIT License — Free to use and modify

# 👨‍💻 Author
Rohan — Resume Builder Project

# 🆘 Support
- Check troubleshooting section
- Verify dependencies
- Ensure both servers running
- Check console (F12)
