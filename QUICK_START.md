# 🚀 Quick Start Guide

Get your Emergent application up and running in minutes!

## 🎯 Choose Your Path

### 🆕 First Time Setup (5-10 minutes)

1. **Run Setup Script**
   ```powershell
   cd c:\Users\LucyS\UI
   .\setup.ps1
   ```

2. **Configure Environment**
   - Edit `backend\.env` with your MongoDB connection
   - Default frontend config should work as-is

3. **Start Development**
   ```powershell
   .\start-dev.ps1
   ```

4. **Open Browser**
   - Frontend: http://localhost:3000
   - API Docs: http://localhost:8000/docs

---

### 🔄 Already Set Up? (30 seconds)

Just run:
```powershell
.\start-dev.ps1
```

---

## 🗄️ Database Options

### Option A: MongoDB Atlas (Recommended - Free)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Add to `backend\.env`:
   ```
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/
   ```

### Option B: Local MongoDB
1. Install MongoDB Community
2. Start MongoDB service
3. Use in `backend\.env`:
   ```
   MONGO_URL=mongodb://localhost:27017
   ```

---

## ✅ Quick Health Check

After starting, verify everything works:

- ✅ Backend: Visit http://localhost:8000/docs - Should see API documentation
- ✅ Frontend: Visit http://localhost:3000 - Should see landing page
- ✅ MongoDB: Check backend terminal - Should see "Connected to MongoDB"
- ✅ No Errors: Check both terminal windows for errors

---

## 🐛 Common Issues

### "Port already in use"
```powershell
# Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### "Module not found"
```powershell
# Reinstall dependencies
cd frontend
yarn install
```

### "MongoDB connection failed"
- Check your `MONGO_URL` in `backend\.env`
- Verify MongoDB is running
- Check firewall settings

---

## 📚 Next Steps

- 📖 Read [README.md](README.md) for overview
- 🚀 Read [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for production deployment
- ✅ Check [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) before deploying

---

## 🆘 Need Help?

1. Check the [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) troubleshooting section
2. Review error messages in terminal
3. Verify all prerequisites are installed
4. Ensure environment variables are correct

---

**Made with ❤️ using Emergent**
