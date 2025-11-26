# 🚀 Deployment Checklist

Use this checklist to ensure your application is ready for deployment.

## ✅ Pre-Deployment Checklist

### Environment Setup
- [ ] Node.js v16+ installed
- [ ] Python 3.8+ installed
- [ ] Yarn package manager installed
- [ ] MongoDB accessible (local or Atlas)
- [ ] Git repository initialized (if deploying from Git)

### Backend Configuration
- [ ] Python virtual environment created (`backend/venv`)
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] `backend/.env` file created and configured
- [ ] MongoDB connection string added to `.env`
- [ ] CORS origins configured for your frontend domain
- [ ] Backend runs successfully: `uvicorn server:app --reload`
- [ ] API docs accessible at `http://localhost:8000/docs`

### Frontend Configuration
- [ ] Node modules installed (`yarn install`)
- [ ] `frontend/.env` file created and configured
- [ ] API URL points to correct backend
- [ ] Frontend builds successfully: `yarn build`
- [ ] Frontend runs successfully: `yarn start`
- [ ] All components render without errors

### Testing
- [ ] Homepage loads correctly
- [ ] All landing page sections display properly
- [ ] API endpoints respond correctly
- [ ] MongoDB connection works
- [ ] No console errors in browser
- [ ] No server errors in terminal

### Security
- [ ] `.env` files are in `.gitignore`
- [ ] No sensitive data committed to Git
- [ ] Strong MongoDB password set
- [ ] CORS properly configured (not using `*` in production)
- [ ] Environment variables use production values

### Documentation
- [ ] README.md reviewed and updated
- [ ] DEPLOYMENT_GUIDE.md reviewed
- [ ] Environment variable examples provided
- [ ] API endpoints documented

---

## 🌐 Deployment Platform Checklists

### Vercel + Render Deployment

#### Render (Backend)
- [ ] Account created at render.com
- [ ] Repository connected
- [ ] Web Service created
- [ ] Root directory set to `backend`
- [ ] Build command: `pip install -r requirements.txt`
- [ ] Start command: `uvicorn server:app --host 0.0.0.0 --port $PORT`
- [ ] Environment variables added:
  - [ ] `MONGO_URL`
  - [ ] `DB_NAME`
  - [ ] `CORS_ORIGINS` (with Vercel URL)
- [ ] Service deployed successfully
- [ ] API accessible at provided URL
- [ ] `/docs` endpoint works

#### Vercel (Frontend)
- [ ] Account created at vercel.com
- [ ] Project imported from Git
- [ ] Root directory set to `frontend`
- [ ] Build command: `yarn build`
- [ ] Output directory: `build`
- [ ] Environment variables added:
  - [ ] `REACT_APP_API_URL` (Render backend URL)
  - [ ] `REACT_APP_ENABLE_VISUAL_EDITS`
- [ ] Site deployed successfully
- [ ] All pages load correctly
- [ ] API calls work from frontend

#### Post-Deployment
- [ ] Update Render CORS_ORIGINS with Vercel URL
- [ ] Test all features on production URLs
- [ ] Custom domain configured (optional)
- [ ] SSL certificate active (https)

---

### Docker Deployment

- [ ] Docker Desktop installed
- [ ] `docker-compose.yml` reviewed
- [ ] Environment variables configured
- [ ] Images build successfully: `docker-compose build`
- [ ] Containers start: `docker-compose up -d`
- [ ] All services running: `docker ps`
- [ ] Frontend accessible at `http://localhost:3000`
- [ ] Backend accessible at `http://localhost:8000`
- [ ] MongoDB running and accessible
- [ ] Volumes configured for data persistence
- [ ] Container logs show no errors

---

### Netlify + Railway Deployment

#### Railway (Backend)
- [ ] Account created at railway.app
- [ ] Project created from GitHub
- [ ] Root directory set to `backend`
- [ ] Start command configured
- [ ] Environment variables added
- [ ] Domain generated
- [ ] Deployment successful

#### Netlify (Frontend)
- [ ] Account created at netlify.com
- [ ] Site created from Git
- [ ] Build settings configured
- [ ] Environment variables added
- [ ] Deployment successful
- [ ] Custom domain configured (optional)

---

### DigitalOcean App Platform

- [ ] Account created
- [ ] App created from repository
- [ ] Backend component configured
- [ ] Frontend component configured
- [ ] MongoDB database added
- [ ] Environment variables linked
- [ ] All components deployed
- [ ] App accessible via provided URL

---

## 📊 Database Checklist

### MongoDB Atlas (Recommended)
- [ ] Account created at mongodb.com/cloud/atlas
- [ ] Cluster created (Free tier M0)
- [ ] Database user created with password
- [ ] IP whitelist configured (0.0.0.0/0 for development)
- [ ] Connection string obtained
- [ ] Connection string added to backend `.env`
- [ ] Test connection successful

### Local MongoDB (Development Only)
- [ ] MongoDB installed locally
- [ ] MongoDB service running
- [ ] Connection string: `mongodb://localhost:27017`
- [ ] Database accessible

---

## 🔒 Security Checklist

- [ ] All `.env` files in `.gitignore`
- [ ] No API keys in source code
- [ ] Strong passwords used
- [ ] CORS restricted to specific domains (production)
- [ ] HTTPS enabled (production)
- [ ] MongoDB network access restricted (production)
- [ ] Environment variables stored securely in platform
- [ ] No sensitive data in Git history

---

## 🧪 Testing Checklist

### Local Testing
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Homepage renders correctly
- [ ] All sections display properly
- [ ] API calls succeed
- [ ] Database operations work
- [ ] Browser console shows no errors
- [ ] Network tab shows successful requests

### Production Testing
- [ ] Site accessible via production URL
- [ ] All pages load correctly
- [ ] API endpoints respond
- [ ] Database operations work
- [ ] Mobile responsive design works
- [ ] Performance is acceptable
- [ ] No mixed content warnings (HTTPS)
- [ ] SEO tags present

---

## 📈 Performance Checklist

- [ ] Frontend build optimized
- [ ] Images optimized
- [ ] Lazy loading implemented where needed
- [ ] Gzip compression enabled
- [ ] CDN configured (optional)
- [ ] Database indexes created
- [ ] API response times acceptable
- [ ] Bundle size reasonable

---

## 🔄 Post-Deployment Checklist

- [ ] Monitor application logs
- [ ] Set up error tracking (optional: Sentry, LogRocket)
- [ ] Set up uptime monitoring (optional)
- [ ] Configure automated backups
- [ ] Document deployment process
- [ ] Share URLs with team/stakeholders
- [ ] Test all critical user flows
- [ ] Monitor performance metrics
- [ ] Plan for scaling if needed

---

## 🐛 Troubleshooting Quick Reference

### Issue: CORS errors
**Fix**: Update `CORS_ORIGINS` in backend to include frontend URL

### Issue: MongoDB connection failed
**Fix**: Verify connection string, check IP whitelist, ensure MongoDB is running

### Issue: Build fails
**Fix**: Clear caches, reinstall dependencies

### Issue: API not responding
**Fix**: Check backend logs, verify environment variables, ensure service is running

### Issue: Frontend not loading
**Fix**: Check build output, verify environment variables, check browser console

---

## 📞 Support Resources

- **Project Documentation**: See README.md and DEPLOYMENT_GUIDE.md
- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Docs**: https://react.dev/
- **MongoDB Docs**: https://docs.mongodb.com/
- **Emergent Platform**: https://app.emergent.sh/

---

**Last Updated**: {{ date }}

**Deployment Status**: ⚪ Not Started | 🟡 In Progress | 🟢 Complete

---

## Notes
Add any deployment-specific notes or credentials location here:

```
Backend URL: _________________
Frontend URL: _________________
MongoDB URI: _________________
Admin Email: _________________
```
