# 🎨 Deployment Architecture & Flow

This document provides a visual overview of how your application is structured and how to deploy it.

---

## 📊 Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USERS                                │
│                     (Web Browsers)                           │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTPS
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  • Landing Page                                       │   │
│  │  • Components (Header, Hero, Features, etc.)         │   │
│  │  • Tailwind CSS Styling                              │   │
│  │  • React Router                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│         Port: 3000 (dev) / 80 (prod)                         │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTP/HTTPS
                     │ API Calls
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (FastAPI)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  • RESTful API Endpoints                             │   │
│  │  • /api/status (POST, GET)                          │   │
│  │  • Data Validation (Pydantic)                       │   │
│  │  • CORS Configuration                               │   │
│  │  • Async Request Handling                           │   │
│  └──────────────────────────────────────────────────────┘   │
│         Port: 8000 (dev & prod)                              │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ MongoDB Protocol
                     │ Async Queries
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATABASE (MongoDB)                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  • status_checks Collection                          │   │
│  │  • Document Storage                                  │   │
│  │  • JSON-like Structure                               │   │
│  └──────────────────────────────────────────────────────┘   │
│         Port: 27017 (local) / Atlas (cloud)                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### 1. User Visits Website
```
User Browser → Frontend (React) → Renders Landing Page
```

### 2. User Interacts with Features
```
User Action → Frontend Component → Triggers Event Handler
```

### 3. API Request (Example: Status Check)
```
Frontend (Axios)
    ↓ POST /api/status
Backend (FastAPI)
    ↓ Validate Data (Pydantic)
    ↓ Process Request
    ↓ Query Database (Motor)
MongoDB
    ↓ Save Document
    ↓ Return Result
Backend
    ↓ Send Response (JSON)
Frontend
    ↓ Update UI
User sees result
```

---

## 🚀 Deployment Flow Options

### Option A: Local Development
```
Your Computer
├── Frontend (localhost:3000)
├── Backend (localhost:8000)
└── MongoDB (localhost:27017 or Atlas)

Setup: .\setup.ps1
Start:  .\start-dev.ps1
```

### Option B: Docker (All-in-One)
```
Docker Host
├── Container: emergent-frontend (port 3000)
├── Container: emergent-backend (port 8000)
└── Container: emergent-mongodb (port 27017)

Command: docker-compose up -d
```

### Option C: Cloud Services (Recommended)
```
┌──────────────────┐
│   Vercel.com     │  ← Frontend (Static Site)
│  (Free Tier)     │     • Auto SSL
│                  │     • CDN
└────────┬─────────┘     • Auto Deploy from Git
         │
         │ API Calls via HTTPS
         ▼
┌──────────────────┐
│   Render.com     │  ← Backend (Web Service)
│  (Free Tier)     │     • Python Runtime
│                  │     • Auto Deploy
└────────┬─────────┘     • Logs & Monitoring
         │
         │ MongoDB Protocol
         ▼
┌──────────────────┐
│ MongoDB Atlas    │  ← Database (Managed)
│  (Free Tier)     │     • Cloud Hosted
│                  │     • Automatic Backups
└──────────────────┘     • Monitoring
```

### Option D: Alternative Cloud
```
Netlify (Frontend) + Railway (Backend) + MongoDB Atlas
or
DigitalOcean App Platform (Frontend + Backend) + MongoDB Atlas
```

---

## 📋 Step-by-Step Deployment Process

### Phase 1: Preparation ✅
```
1. Review code
2. Test locally
3. Create .env files
4. Choose deployment platform
5. Set up MongoDB (Atlas recommended)
```

### Phase 2: Backend Deployment 🔧
```
1. Create backend service on platform
   ├── Render / Railway / Heroku
   └── Configure Python environment

2. Set environment variables
   ├── MONGO_URL
   ├── DB_NAME
   └── CORS_ORIGINS (temporary)

3. Deploy backend
   └── Get backend URL (e.g., https://api.example.com)

4. Test API
   └── Visit https://api.example.com/docs
```

### Phase 3: Frontend Deployment 🎨
```
1. Update frontend .env
   └── REACT_APP_API_URL=https://api.example.com/api

2. Create frontend service on platform
   ├── Vercel / Netlify
   └── Configure Node.js build

3. Set environment variables
   └── REACT_APP_API_URL, etc.

4. Deploy frontend
   └── Get frontend URL (e.g., https://myapp.vercel.app)

5. Test website
   └── Visit your frontend URL
```

### Phase 4: Final Configuration 🔒
```
1. Update backend CORS
   └── CORS_ORIGINS=https://myapp.vercel.app

2. Redeploy backend
   └── To apply CORS changes

3. Test full stack
   ├── Frontend loads
   ├── API calls work
   └── Data saves to MongoDB

4. (Optional) Configure custom domain
```

---

## 🎯 Quick Command Reference

### Local Development
```powershell
# First time setup
.\setup.ps1

# Start development servers
.\start-dev.ps1

# Stop servers
# Press Ctrl+C in each terminal
```

### Docker Deployment
```powershell
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild and restart
docker-compose up -d --build
```

### Manual Start (Without Scripts)
```powershell
# Terminal 1: Backend
cd backend
.\venv\Scripts\Activate.ps1
uvicorn server:app --reload

# Terminal 2: Frontend
cd frontend
yarn start
```

---

## 🔗 URL Structure

### Development
```
Frontend:  http://localhost:3000
Backend:   http://localhost:8000
API:       http://localhost:8000/api
Docs:      http://localhost:8000/docs
MongoDB:   mongodb://localhost:27017
```

### Production (Example)
```
Frontend:  https://myapp.vercel.app
Backend:   https://myapp-api.onrender.com
API:       https://myapp-api.onrender.com/api
Docs:      https://myapp-api.onrender.com/docs
MongoDB:   mongodb+srv://cluster.mongodb.net
```

---

## 📊 Environment Variables Map

### Backend Environment (.env)
```
Development:
├── MONGO_URL=mongodb://localhost:27017
├── DB_NAME=emergent_db
└── CORS_ORIGINS=http://localhost:3000

Production:
├── MONGO_URL=mongodb+srv://user:pass@cluster.mongodb.net/
├── DB_NAME=emergent_db
└── CORS_ORIGINS=https://yourdomain.com
```

### Frontend Environment (.env)
```
Development:
├── REACT_APP_API_URL=http://localhost:8000/api
└── REACT_APP_ENABLE_VISUAL_EDITS=true

Production:
├── REACT_APP_API_URL=https://your-api-domain.com/api
└── REACT_APP_ENABLE_VISUAL_EDITS=true
```

---

## 🔍 Health Check Flow

```
1. Open browser → https://yourdomain.com
   ↓
2. Frontend loads from CDN (fast!)
   ↓
3. User clicks button → Triggers API call
   ↓
4. Frontend sends: POST https://api.yourdomain.com/api/status
   ↓
5. Backend receives → Validates data → Saves to MongoDB
   ↓
6. MongoDB returns → Success
   ↓
7. Backend sends → JSON response
   ↓
8. Frontend receives → Updates UI
   ↓
9. User sees → "Status saved successfully!"
```

---

## 🎨 Directory Structure Visual

```
c:\Users\LucyS\UI\
│
├── 📄 README.md                    ← Start here
├── 📄 QUICK_START.md              ← 5-min setup
├── 📄 DEPLOYMENT_GUIDE.md         ← Full deployment guide
├── 📄 DEPLOYMENT_CHECKLIST.md     ← Verify before deploy
├── 📄 PROJECT_SUMMARY.md          ← Overview
├── 📄 DEPLOYMENT_FLOW.md          ← This file
│
├── 🔧 setup.ps1                   ← Run first
├── 🚀 start-dev.ps1               ← Run to start
├── 🐳 docker-compose.yml          ← Docker config
├── ☁️  vercel.json                 ← Vercel config
├── ☁️  netlify.toml                ← Netlify config
├── ☁️  render.yaml                 ← Render config
│
├── 📁 backend/
│   ├── server.py                  ← FastAPI app
│   ├── requirements.txt           ← Python deps
│   ├── Dockerfile                 ← Backend container
│   ├── .env.example              ← Template
│   └── .env                       ← Your config ⚠️
│
└── 📁 frontend/
    ├── 📁 src/
    │   ├── App.js                 ← Main component
    │   ├── 📁 pages/
    │   │   └── LandingPage.jsx   ← Main page
    │   └── 📁 components/
    │       └── 📁 landing/        ← Page sections
    ├── 📁 public/
    │   └── index.html            ← Entry point
    ├── package.json              ← Node deps
    ├── Dockerfile                ← Frontend container
    ├── nginx.conf                ← Production server
    ├── .env.example             ← Template
    └── .env                      ← Your config ⚠️
```

---

## 🎯 Decision Tree: Which Deployment?

```
Start: Need to deploy?
│
├─ Just testing locally?
│  └─ YES → Use .\start-dev.ps1
│           └─ Simple & fast
│
├─ Need consistent environment?
│  └─ YES → Use Docker
│           └─ docker-compose up -d
│
├─ Want free cloud hosting?
│  └─ YES → Use Vercel + Render
│           └─ Best free tiers
│
├─ Need full control?
│  └─ YES → Use VPS (DigitalOcean/AWS)
│           └─ Most flexible
│
└─ Enterprise/Team?
   └─ YES → Consider AWS/Azure/GCP
            └─ Scalable & managed
```

---

## 📊 Cost Comparison

### Free Tier Options
```
✅ Local Development    → FREE (uses your computer)
✅ Docker (local)        → FREE (uses your computer)
✅ Vercel               → FREE (100GB bandwidth/month)
✅ Render               → FREE (limited to 750 hours/month)
✅ Netlify              → FREE (100GB bandwidth/month)
✅ Railway              → FREE ($5 credit/month)
✅ MongoDB Atlas        → FREE (512MB storage)
```

### Paid Options (Approximate)
```
💰 Vercel Pro          → $20/month
💰 Render Premium      → $7-20/month
💰 DigitalOcean        → $6-12/month
💰 AWS/GCP             → Variable (pay-as-you-go)
💰 MongoDB Atlas M10   → $0.08/hour (~$57/month)
```

---

## 🎉 Success Indicators

Your deployment is successful when:

✅ Frontend loads without errors
✅ All page sections render correctly
✅ Backend API responds (check /docs)
✅ MongoDB connection established
✅ API calls from frontend work
✅ Data saves to database
✅ CORS configured correctly
✅ HTTPS enabled (production)
✅ No console errors
✅ Performance is acceptable

---

## 🆘 Quick Troubleshooting

```
Issue: White screen
└─ Check: Browser console for errors
   └─ Check: Environment variables
      └─ Check: Build output

Issue: API not responding
└─ Check: Backend is running
   └─ Check: URL is correct
      └─ Check: CORS settings

Issue: Database errors
└─ Check: MongoDB connection string
   └─ Check: Network access (IP whitelist)
      └─ Check: Database credentials

Issue: CORS errors
└─ Check: CORS_ORIGINS includes frontend URL
   └─ Check: Protocol (http vs https)
      └─ Check: Port numbers
```

---

**For detailed instructions, see:**
- 🚀 DEPLOYMENT_GUIDE.md
- ✅ DEPLOYMENT_CHECKLIST.md
- 📖 README.md

**Made with ❤️ using Emergent**
