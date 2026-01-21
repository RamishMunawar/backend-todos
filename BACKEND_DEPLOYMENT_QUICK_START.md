# ⚡ Backend Deployment - Quick Start (اردو)

## 🎯 5 منٹ میں Deploy کریں

### 1️⃣ MongoDB Atlas (2 منٹ)
1. https://mongodb.com/cloud/atlas → Free account
2. Create cluster (M0 Free)
3. Database Access → Add user (password save کریں)
4. Network Access → Allow from anywhere (`0.0.0.0/0`)
5. Connect → Copy connection string
6. Format: `mongodb+srv://username:password@cluster.mongodb.net/cardapp?retryWrites=true&w=majority`

### 2️⃣ Railway Deployment (3 منٹ)
1. https://railway.app → GitHub login
2. New Project → Deploy from GitHub
3. Repository select کریں
4. **Root Directory**: `backend-todo` set کریں
5. Variables add کریں:

```env
MONGODB_URI=<your-connection-string-from-step-1>
JWT_SECRET=<random-32-char-string>
FRONTEND_URL=<will-update-later>
NODE_ENV=production
PORT=3000
```

6. Deploy → URL copy کریں: `https://xxx.railway.app`

### 3️⃣ Test کریں
Browser میں کھولیں: `https://xxx.railway.app/api/health`

Response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

**Done! 🎉**

---

## 📋 Environment Variables Checklist

### Railway Variables:
- ✅ `MONGODB_URI` (MongoDB Atlas connection string)
- ✅ `JWT_SECRET` (32+ characters, random)
- ✅ `FRONTEND_URL` (بعد میں update کریں)
- ✅ `NODE_ENV=production`
- ✅ `PORT=3000` (Railway auto-set کرتا ہے)

---

## 🔗 URLs Save کریں

- Backend: `https://xxx.railway.app`
- MongoDB: Atlas dashboard

---

## ✅ Next Steps

1. Frontend deploy کریں (Vercel)
2. Frontend URL backend میں update کریں
3. Test کریں کہ سب کام کر رہا ہے

**All Free! 🚀**
