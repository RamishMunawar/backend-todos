# 🚀 Backend Deployment Guide - اردو/English

یہ guide آپ کو backend کو GitHub سے deploy کرنے میں مدد کرے گی۔

## 📋 Prerequisites (پہلے یہ چاہیے)

1. ✅ GitHub account (code push کرنے کے لیے)
2. ✅ MongoDB Atlas account (database کے لیے - FREE)
3. ✅ Railway.app یا Render.com account (backend hosting - FREE)

---

## 🗄️ Step 1: MongoDB Atlas Setup

### 1.1 Account بنائیں
1. https://www.mongodb.com/cloud/atlas/register پر جائیں
2. Free account بنائیں
3. Email verify کریں

### 1.2 Cluster بنائیں
1. Dashboard پر **"Create"** button click کریں
2. **Free tier (M0)** select کریں
3. Region select کریں (آپ کے ملک کے قریب)
4. Cluster name: `todo-cluster` (یا کچھ بھی)
5. **"Create Cluster"** click کریں (2-3 منٹ لگ سکتے ہیں)

### 1.3 Database User بنائیں
1. Left sidebar میں **"Database Access"** click کریں
2. **"Add New Database User"** click کریں
3. Authentication Method: **"Password"**
4. Username: `todoapp` (یا کچھ بھی)
5. Password: Strong password بنائیں (**save کر لیں!**)
6. Database User Privileges: **"Atlas admin"** select کریں
7. **"Add User"** click کریں

### 1.4 Network Access Setup کریں
1. Left sidebar میں **"Network Access"** click کریں
2. **"Add IP Address"** click کریں
3. **"Allow Access from Anywhere"** select کریں (`0.0.0.0/0`)
4. **"Confirm"** click کریں

### 1.5 Connection String حاصل کریں
1. **"Database"** tab پر جائیں
2. **"Connect"** button click کریں
3. **"Connect your application"** select کریں
4. Driver: **"Node.js"** اور version select کریں
5. Connection string copy کریں:
   ```
   mongodb+srv://todoapp:<password>@todo-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. `<password>` کو اپنے password سے replace کریں
7. Database name add کریں: `/cardapp` add کریں
8. Final connection string:
   ```
   mongodb+srv://todoapp:YOUR_PASSWORD@todo-cluster.xxxxx.mongodb.net/cardapp?retryWrites=true&w=majority
   ```
9. **اس string کو save کر لیں، بعد میں use ہوگا!**

---

## 🚂 Step 2: Railway.app Deployment (Recommended)

### 2.1 Railway Account Setup
1. https://railway.app/ پر جائیں
2. **"Login"** click کریں
3. **GitHub** سے login کریں (recommended)

### 2.2 Project بنائیں
1. Dashboard پر **"New Project"** click کریں
2. **"Deploy from GitHub repo"** select کریں
3. اپنا repository select کریں (یا پہلے GitHub پر push کریں)

### 2.3 Backend Deploy کریں
1. Repository select کرنے کے بعد:
   - **Root Directory**: `backend-todo` set کریں
   - Railway automatically detect کرے گا کہ یہ Node.js project ہے
2. **"Deploy"** click کریں

### 2.4 Environment Variables Add کریں
1. Project میں **"Variables"** tab click کریں
2. یہ variables add کریں:

```env
PORT=3000
NODE_ENV=production
MONGODB_URI=mongodb+srv://todoapp:YOUR_PASSWORD@todo-cluster.xxxxx.mongodb.net/cardapp?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_random_string_here_make_it_long_and_random_minimum_32_characters
JWT_EXPIRE=30d
FRONTEND_URL=https://your-frontend-url.vercel.app
```

**Important:**
- `MONGODB_URI`: Step 1.5 سے copy کریں
- `JWT_SECRET`: Strong random string بنائیں (minimum 32 characters)
- `FRONTEND_URL`: ابھی frontend URL نہیں ہے، پہلے backend deploy کریں، پھر frontend deploy کر کے update کریں

### 2.5 Backend URL حاصل کریں
1. Deployment complete ہونے کے بعد
2. **"Settings"** tab میں جائیں
3. **"Generate Domain"** click کریں
4. Backend URL copy کریں: `https://your-backend.railway.app`
5. **اس URL کو save کر لیں!**

### 2.6 Test کریں
1. Browser میں جائیں: `https://your-backend.railway.app/api/health`
2. Response آنا چاہیے:
   ```json
   {
     "success": true,
     "message": "Server is running"
   }
   ```

---

## 🌐 Alternative: Render.com Deployment

اگر Railway میں issue ہو، تو Render use کریں:

### Render Setup:
1. https://render.com/ پر sign up کریں
2. **"New +"** → **"Web Service"** click کریں
3. GitHub repository connect کریں
4. Settings:
   - **Name**: `todo-backend`
   - **Root Directory**: `backend-todo`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node app.js`
   - **Plan**: Free
5. Environment Variables add کریں (same as Railway)
6. **"Create Web Service"** click کریں

---

## 📝 Step 3: GitHub پر Code Push کریں

اگر آپ نے ابھی تک code GitHub پر push نہیں کیا:

```powershell
# Project directory میں جائیں
cd "C:\Users\TGS-324\Desktop\Todo app"

# تمام files add کریں
git add .

# Commit کریں
git commit -m "Add backend deployment configuration"

# GitHub پر push کریں
git push origin main
```

---

## ✅ Step 4: Verification Checklist

Deployment کے بعد یہ چیک کریں:

- [ ] MongoDB Atlas connection successful ہے
- [ ] Backend health check endpoint کام کر رہا ہے (`/api/health`)
- [ ] Environment variables properly set ہیں
- [ ] Backend URL accessible ہے
- [ ] Logs میں کوئی error نہیں ہے

---

## 🔄 Step 5: Frontend URL Update کریں

جب frontend deploy ہو جائے:

1. Railway dashboard میں جائیں
2. Backend project میں **"Variables"** tab
3. `FRONTEND_URL` کو update کریں:
   ```env
   FRONTEND_URL=https://your-frontend-app.vercel.app
   ```
4. Backend automatically redeploy ہوگا

---

## 🐛 Troubleshooting

### Problem: Backend deploy نہیں ہو رہا
**Solution:**
- Check کریں `package.json` میں `start` script ہے: `"start": "node app.js"`
- Environment variables properly set ہیں
- MongoDB connection string correct ہے
- Railway logs check کریں

### Problem: MongoDB connection error
**Solution:**
- MongoDB Atlas میں network access check کریں (`0.0.0.0/0` allowed ہونا چاہیے)
- Connection string میں password correct ہے
- Database name correct ہے (`cardapp`)

### Problem: Port error
**Solution:**
- Railway automatically PORT set کرتا ہے
- `process.env.PORT` use کریں (already done in `app.js`)

### Problem: CORS errors
**Solution:**
- `FRONTEND_URL` environment variable correct frontend URL ہے
- Backend redeploy کریں after updating `FRONTEND_URL`

---

## 📊 Deployment Summary

### Backend:
- **Platform**: Railway.app (FREE) یا Render.com (FREE)
- **URL**: `https://your-backend.railway.app`
- **Database**: MongoDB Atlas (FREE)
- **Cost**: **$0 (FREE)** 🎉

---

## 🚀 Quick Commands Reference

### Local Testing:
```bash
cd backend-todo
npm install
npm start
```

### Production Build:
```bash
# Railway automatically builds and deploys
# Just push to GitHub and Railway will auto-deploy
```

---

## 📝 Important Notes

1. **Environment Variables**: Production میں strong secrets use کریں
2. **Database**: MongoDB Atlas free tier sufficient ہے
3. **HTTPS**: Railway automatically HTTPS provide کرتا ہے
4. **Auto-Deploy**: GitHub push پر automatically deploy ہوتا ہے
5. **Monitoring**: Railway dashboard میں logs دیکھ سکتے ہیں

---

## 🎯 Next Steps

1. ✅ Backend deploy complete
2. ⏭️ Frontend deploy کریں (Vercel/Netlify)
3. ⏭️ Frontend URL backend میں update کریں
4. ⏭️ Test کریں کہ سب کچھ کام کر رہا ہے

---

**Backend Deployment Complete! 🎉**

اگر کوئی issue ہو تو مجھے بتائیں، میں help کروں گا!
