# 🚀 Complete Deployment Guide

This guide covers multiple deployment strategies for your Emergent fullstack application.

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] MongoDB database setup (local or Atlas)
- [ ] Frontend builds successfully (`yarn build`)
- [ ] Backend runs without errors
- [ ] All dependencies installed
- [ ] Git repository initialized (if deploying from Git)

---

## 🖥️ Local Development (Windows)

### Quick Start Script

Create `start-dev.ps1` in the project root:

```powershell
# Start both frontend and backend in separate terminals

Write-Host "Starting Emergent Development Environment..." -ForegroundColor Green

# Start Backend in new terminal
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; .\venv\Scripts\Activate.ps1; uvicorn server:app --reload --host 0.0.0.0 --port 8000"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend in new terminal
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; yarn start"

Write-Host "Development servers starting..." -ForegroundColor Cyan
Write-Host "Backend: http://localhost:8000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
Write-Host "API Docs: http://localhost:8000/docs" -ForegroundColor Yellow
```

Run with: `.\start-dev.ps1`

---

## 🐳 Docker Deployment (Recommended for Full Control)

### Step 1: Install Docker
Download and install [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop)

### Step 2: Build and Run
```powershell
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Access Your Application
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs
- MongoDB: localhost:27017

### Docker Commands Reference
```powershell
# Rebuild containers
docker-compose up -d --build

# View running containers
docker ps

# Stop all containers
docker-compose down

# Remove volumes (WARNING: deletes database data)
docker-compose down -v

# View backend logs
docker logs emergent-backend

# View frontend logs
docker logs emergent-frontend

# Access backend shell
docker exec -it emergent-backend bash

# Access MongoDB shell
docker exec -it emergent-mongodb mongosh
```

---

## ☁️ Cloud Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend)

#### **Deploy Backend to Render**

1. **Create Account**: Go to [render.com](https://render.com) and sign up

2. **Create New Web Service**:
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `emergent-backend`
     - **Region**: Choose closest to your users
     - **Branch**: `main`
     - **Root Directory**: `backend`
     - **Environment**: `Python 3`
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`

3. **Add Environment Variables**:
   ```
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/
   DB_NAME=emergent_db
   CORS_ORIGINS=https://your-frontend.vercel.app
   ```

4. **Deploy**: Click "Create Web Service"

5. **Note Your Backend URL**: e.g., `https://emergent-backend.onrender.com`

#### **Deploy Frontend to Vercel**

1. **Create Account**: Go to [vercel.com](https://vercel.com) and sign up

2. **Import Project**:
   - Click "Add New" → "Project"
   - Import your Git repository
   - Vercel auto-detects Create React App

3. **Configure Build Settings**:
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `yarn build`
   - **Output Directory**: `build`

4. **Add Environment Variables**:
   ```
   REACT_APP_API_URL=https://emergent-backend.onrender.com/api
   REACT_APP_ENABLE_VISUAL_EDITS=true
   ```

5. **Deploy**: Click "Deploy"

6. **Update CORS**: Go back to Render and update `CORS_ORIGINS` with your Vercel URL

---

### Option 2: Netlify (Frontend) + Railway (Backend)

#### **Deploy Backend to Railway**

1. **Create Account**: Go to [railway.app](https://railway.app) and sign up

2. **Create New Project**:
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Railway auto-detects Python

3. **Configure Service**:
   - Click on the service
   - Go to "Settings"
   - **Root Directory**: `backend`
   - **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`

4. **Add Environment Variables**:
   ```
   MONGO_URL=your_mongodb_url
   DB_NAME=emergent_db
   CORS_ORIGINS=https://your-site.netlify.app
   ```

5. **Generate Domain**: Go to "Settings" → "Generate Domain"

#### **Deploy Frontend to Netlify**

1. **Create Account**: Go to [netlify.com](https://netlify.com) and sign up

2. **Import Project**:
   - Click "Add new site" → "Import an existing project"
   - Connect to Git provider
   - Select your repository

3. **Configure Build Settings**:
   - **Base directory**: `frontend`
   - **Build command**: `yarn build`
   - **Publish directory**: `frontend/build`

4. **Add Environment Variables**:
   ```
   REACT_APP_API_URL=https://your-backend.railway.app/api
   REACT_APP_ENABLE_VISUAL_EDITS=true
   ```

5. **Deploy**: Click "Deploy site"

---

### Option 3: DigitalOcean App Platform (Full Stack)

1. **Create Account**: [digitalocean.com](https://www.digitalocean.com/)

2. **Create New App**:
   - Go to "Apps" → "Create App"
   - Connect GitHub repository

3. **Add Backend Component**:
   - **Type**: Web Service
   - **Name**: `backend`
   - **Source Directory**: `backend`
   - **Run Command**: `uvicorn server:app --host 0.0.0.0 --port 8080`
   - **HTTP Port**: 8080

4. **Add Frontend Component**:
   - **Type**: Static Site
   - **Name**: `frontend`
   - **Source Directory**: `frontend`
   - **Build Command**: `yarn build`
   - **Output Directory**: `build`

5. **Add MongoDB Database**:
   - Add "Database" component
   - Select MongoDB
   - Note connection string

6. **Configure Environment Variables** (for both components):
   - Backend:
     ```
     MONGO_URL=${db.DATABASE_URL}
     DB_NAME=emergent_db
     CORS_ORIGINS=${frontend.PUBLIC_URL}
     ```
   - Frontend:
     ```
     REACT_APP_API_URL=${backend.PUBLIC_URL}/api
     REACT_APP_ENABLE_VISUAL_EDITS=true
     ```

---

### Option 4: AWS (EC2 + S3 + CloudFront)

#### **Backend on EC2**

1. **Launch EC2 Instance**:
   - AMI: Ubuntu 22.04
   - Instance Type: t2.micro (free tier)
   - Security Group: Allow ports 22, 80, 8000

2. **SSH into Instance**:
   ```bash
   ssh -i your-key.pem ubuntu@your-ec2-ip
   ```

3. **Install Dependencies**:
   ```bash
   sudo apt update
   sudo apt install python3-pip python3-venv nginx -y
   ```

4. **Clone and Setup**:
   ```bash
   git clone your-repo-url
   cd your-repo/backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   ```

5. **Configure Nginx**:
   ```bash
   sudo nano /etc/nginx/sites-available/emergent
   ```

   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location /api {
           proxy_pass http://localhost:8000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

6. **Start Service**:
   ```bash
   uvicorn server:app --host 0.0.0.0 --port 8000
   ```

#### **Frontend on S3 + CloudFront**

1. **Build Frontend**:
   ```powershell
   cd frontend
   yarn build
   ```

2. **Create S3 Bucket**:
   - Go to AWS S3
   - Create bucket with unique name
   - Enable static website hosting

3. **Upload Build**:
   ```powershell
   aws s3 sync build/ s3://your-bucket-name/
   ```

4. **Setup CloudFront**:
   - Create distribution
   - Origin: S3 bucket
   - Default root object: `index.html`
   - Error pages: 403 & 404 → `/index.html` (for React Router)

---

## 🗄️ Database Setup

### Option A: MongoDB Atlas (Recommended for Production)

1. **Create Account**: [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. **Create Cluster**:
   - Choose free tier (M0)
   - Select region closest to your backend

3. **Create Database User**:
   - Go to "Database Access"
   - Add new user with password
   - Grant "Read and write to any database"

4. **Whitelist IP**:
   - Go to "Network Access"
   - Add IP address: `0.0.0.0/0` (allow all - for development)
   - For production: Add specific IPs

5. **Get Connection String**:
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your actual password

6. **Update Backend .env**:
   ```
   MONGO_URL=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Option B: Local MongoDB (Development Only)

1. **Install MongoDB**:
   - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Install and start service

2. **Use in .env**:
   ```
   MONGO_URL=mongodb://localhost:27017
   ```

---

## 🔒 Security Best Practices

### Environment Variables
- Never commit `.env` files
- Use `.env.example` as template
- Rotate secrets regularly

### CORS Configuration
```python
# backend/server.py
CORS_ORIGINS = os.environ.get("CORS_ORIGINS", "*").split(",")
```

Update for production:
```
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### MongoDB
- Use strong passwords
- Enable authentication
- Restrict network access
- Use MongoDB Atlas for production

---

## 📊 Monitoring & Logs

### Vercel
- Dashboard shows deployments and logs
- View function logs in real-time

### Render
- Logs tab shows all output
- Metrics show CPU/Memory usage

### Docker
```powershell
# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Resource usage
docker stats
```

---

## 🐛 Common Issues

### Issue: CORS Errors
**Solution**: Update `CORS_ORIGINS` in backend to include your frontend URL

### Issue: MongoDB Connection Failed
**Solution**: 
- Check connection string
- Verify IP whitelist
- Ensure network allows outbound connections

### Issue: Build Fails
**Solution**:
- Clear node_modules: `Remove-Item -Recurse -Force node_modules`
- Reinstall: `yarn install`
- Check Node version: `node -v` (should be 16+)

### Issue: Port Already in Use
**Solution**:
```powershell
# Find process
netstat -ano | findstr :8000
# Kill process
taskkill /PID <PID> /F
```

---

## 📈 Performance Optimization

### Frontend
- Enable gzip compression (nginx.conf)
- Lazy load components
- Optimize images
- Use CDN for static assets

### Backend
- Enable response compression
- Add database indexes
- Use connection pooling
- Cache frequent queries

---

## 🔄 CI/CD Setup

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Render
        run: curl ${{ secrets.RENDER_DEPLOY_HOOK }}

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: cd frontend && yarn install && yarn build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 📞 Support

- **Documentation**: See README.md
- **Issues**: Create GitHub issue
- **Emergent Platform**: https://app.emergent.sh/

---

**Happy Deploying! 🎉**
