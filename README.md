# Emergent Fullstack Application

A modern fullstack web application built with React (frontend) and FastAPI (backend), featuring a property showcase landing page with interactive components.

## 🚀 Tech Stack

### Frontend
- **React 19** - Modern UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **FastAPI** - Modern Python web framework
- **MongoDB** - NoSQL database
- **Motor** - Async MongoDB driver
- **Uvicorn** - ASGI server

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download here](https://www.python.org/)
- **Yarn** - `npm install -g yarn`
- **MongoDB** - Local installation or MongoDB Atlas account

## 🔧 Installation & Setup

### 1. Clone and Navigate to Project
```powershell
cd c:\Users\LucyS\UI
```

### 2. Backend Setup

#### Install Python Dependencies
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

#### Configure Environment Variables
Create a `.env` file in the `backend` folder:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=emergent_db
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

**For MongoDB Atlas (cloud database):**
```env
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority
DB_NAME=emergent_db
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

### 3. Frontend Setup

#### Install Node Dependencies
```powershell
cd ..\frontend
yarn install
```

#### Configure Environment Variables
Create a `.env` file in the `frontend` folder:
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_ENABLE_VISUAL_EDITS=true
```

## 🎯 Running the Application

### Development Mode

#### Terminal 1 - Start Backend Server
```powershell
cd backend
.\venv\Scripts\Activate.ps1
uvicorn server:app --reload --host 0.0.0.0 --port 8000
```

Backend will run at: **http://localhost:8000**
API docs available at: **http://localhost:8000/docs**

#### Terminal 2 - Start Frontend Server
```powershell
cd frontend
yarn start
```

Frontend will run at: **http://localhost:3000**

The application should automatically open in your default browser!

## 📦 Building for Production

### Build Frontend
```powershell
cd frontend
yarn build
```

This creates an optimized production build in the `frontend/build` folder.

### Run Production Backend
```powershell
cd backend
.\venv\Scripts\Activate.ps1
uvicorn server:app --host 0.0.0.0 --port 8000
```

### Serve Frontend Build (Optional)
You can serve the built frontend using a static file server or integrate it with the backend.

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Render/Railway (Backend)

#### Frontend on Vercel
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Set build settings:
   - **Build Command:** `cd frontend && yarn install && yarn build`
   - **Output Directory:** `frontend/build`
   - **Install Command:** `yarn install`
5. Add environment variables in Vercel dashboard:
   - `REACT_APP_API_URL=https://your-backend-url.com/api`
   - `REACT_APP_ENABLE_VISUAL_EDITS=true`

#### Backend on Render
1. Create new Web Service on [render.com](https://render.com)
2. Connect your repository
3. Set build settings:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn server:app --host 0.0.0.0 --port $PORT`
4. Add environment variables
5. Update frontend's `REACT_APP_API_URL` to use Render URL

### Option 2: Netlify (Frontend) + Heroku (Backend)

Similar to Option 1 but using different platforms.

### Option 3: Docker Deployment (All-in-one)

See `docker-compose.yml` in the project root (to be created).

### Option 4: Traditional VPS (DigitalOcean, AWS EC2, etc.)

Deploy both frontend and backend on the same server using Nginx as reverse proxy.

## 🔍 API Endpoints

- `GET /api/` - Health check
- `POST /api/status` - Create status check
- `GET /api/status` - Get all status checks
- `GET /docs` - Interactive API documentation (Swagger UI)
- `GET /redoc` - Alternative API documentation

## 📱 Features

- **Responsive Design** - Works on all devices
- **Dark/Light Mode** - Theme switching support
- **Interactive Components** - Modern UI with animations
- **RESTful API** - Clean backend architecture
- **MongoDB Integration** - Async database operations
- **CORS Enabled** - Cross-origin resource sharing
- **Type Safety** - Pydantic models in backend

## 🐛 Troubleshooting

### Port Already in Use
```powershell
# Kill process on port 3000 (frontend)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Kill process on port 8000 (backend)
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

### MongoDB Connection Issues
- Ensure MongoDB is running locally or check Atlas connection string
- Verify firewall settings allow MongoDB connections
- Check network access settings in MongoDB Atlas

### Node Module Issues
```powershell
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item yarn.lock
yarn install
```

### Python Virtual Environment Issues
```powershell
cd backend
Remove-Item -Recurse -Force venv
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 📝 Project Structure

```
c:\Users\LucyS\UI\
├── backend/                 # FastAPI backend
│   ├── .env                # Backend environment variables
│   ├── server.py           # Main FastAPI application
│   ├── requirements.txt    # Python dependencies
│   └── venv/               # Python virtual environment
├── frontend/               # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utility functions
│   ├── .env               # Frontend environment variables
│   └── package.json       # Node dependencies
└── README.md              # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is part of Emergent.sh ecosystem.

## 🔗 Links

- [Emergent Platform](https://app.emergent.sh/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

**Made with ❤️ using Emergent**
