# 🆓 FREE Public Deployment for Testing

## 🎯 **Complete FREE Stack for Public Testing**

### **📊 Deployment Plan:**
1. **Database**: PlanetScale (FREE MySQL)
2. **Backend**: Railway (FREE Java hosting)
3. **Main Website**: Netlify (FREE React hosting)
4. **Admin Dashboard**: Vercel (FREE React hosting)

---

## 🗄️ **Step 1: Database (PlanetScale - FREE)**

### **Setup:**
1. **Sign up**: https://planetscale.com/
2. **Create database**: `apiiv-db`
3. **Create branch**: `main`
4. **Get connection string**

### **Create Tables:**
```sql
CREATE TABLE inquiries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    company VARCHAR(255),
    message TEXT,
    type VARCHAR(10) NOT NULL,
    status VARCHAR(20) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### **Get Connection Details:**
- **Host**: `aws.connect.psdb.cloud`
- **Username**: `your-username`
- **Password**: `your-password`
- **Database**: `apiiv-db`
- **SSL**: Required

---

## 🚀 **Step 2: Backend (Railway - FREE)**

### **Prepare Backend:**
1. **Update** `application-prod.properties`:
```properties
spring.datasource.url=jdbc:mysql://${DATABASE_HOST}:3306/${DATABASE_NAME}?sslMode=REQUIRED
spring.datasource.username=${DATABASE_USERNAME}
spring.datasource.password=${DATABASE_PASSWORD}
server.port=${PORT:8080}
spring.web.cors.allowed-origins=${FRONTEND_URLS:*}
```

### **Deploy to Railway:**
1. **Push to GitHub**:
   ```bash
   cd java-backend
   git init
   git add .
   git commit -m "Initial deployment"
   git branch -M main
   git remote add origin https://github.com/yourusername/apiiv-backend.git
   git push -u origin main
   ```

2. **Railway Setup**:
   - Go to https://railway.app/
   - **New Project** → **Deploy from GitHub**
   - Select your repository
   - **Add Variables**:
     ```
     DATABASE_HOST=aws.connect.psdb.cloud
     DATABASE_NAME=apiiv-db
     DATABASE_USERNAME=your-planetscale-username
     DATABASE_PASSWORD=your-planetscale-password
     FRONTEND_URLS=https://your-netlify-site.netlify.app,https://your-vercel-site.vercel.app
     ```

3. **Get Backend URL**: `https://your-app.railway.app`

---

## 🌐 **Step 3: Main Website (Netlify - FREE)**

### **Update API URL:**
```javascript
// src/components/ContactForm.js
const API_URL = 'https://your-app.railway.app/api';
```

### **Build and Deploy:**
```bash
# Update API URL first, then build
npm run build
```

### **Netlify Deployment:**
1. **Go to**: https://netlify.com/
2. **Drag & Drop** the `build/` folder
3. **Or connect GitHub** for auto-deploy
4. **Get URL**: `https://your-site.netlify.app`

---

## 👨‍💼 **Step 4: Admin Dashboard (Vercel - FREE)**

### **Update API URL:**
```javascript
// admin-dashboard/src/App.js
const API_URL = 'https://your-app.railway.app/api';
```

### **Build and Deploy:**
```bash
cd admin-dashboard
npm run build
```

### **Vercel Deployment:**
1. **Go to**: https://vercel.com/
2. **Import from GitHub** or drag & drop `build/` folder
3. **Get URL**: `https://your-admin.vercel.app`

---

## 🔗 **Your FREE Public URLs:**

- **Main Website**: `https://apiiv-website.netlify.app`
- **Admin Dashboard**: `https://apiiv-admin.vercel.app`
- **Backend API**: `https://apiiv-backend.railway.app`
- **Database**: PlanetScale (managed)

---

## 🧪 **Testing Your Deployment:**

### **Test Flow:**
1. **Visit main website** → Fill contact form → Submit
2. **Visit admin dashboard** → Login with `apiiv2024admin`
3. **Check if form data** appears in admin dashboard
4. **Test status updates** and delete functions

### **API Health Check:**
- Visit: `https://your-app.railway.app/api/health`
- Should return: `{"status":"OK","message":"APIIV Backend is running!"}`

---

## 💰 **Cost Breakdown (FREE):**

| Service | Plan | Cost | Limits |
|---------|------|------|--------|
| PlanetScale | Free | $0 | 5GB, 1B reads/month |
| Railway | Free | $0 | $5 credit/month |
| Netlify | Free | $0 | 100GB bandwidth |
| Vercel | Free | $0 | 100GB bandwidth |
| **Total** | | **$0/month** | Perfect for testing |

---

## 🔄 **Quick Deploy Commands:**

```bash
# 1. Setup PlanetScale database
# 2. Push backend to GitHub → Deploy on Railway
# 3. Update API URLs in frontend
# 4. Build main website → Deploy on Netlify
# 5. Build admin dashboard → Deploy on Vercel

# Total time: 30-45 minutes
# Total cost: $0
```

---

## ✅ **Benefits of This Setup:**

- ✅ **Completely FREE** for testing
- ✅ **Public URLs** for sharing
- ✅ **Real database** with persistence
- ✅ **Professional hosting** platforms
- ✅ **SSL certificates** included
- ✅ **Easy to migrate** to AWS later
- ✅ **No credit card** required

---

## 🚀 **After Testing Successfully:**

Once everything works perfectly:
1. **Share URLs** with stakeholders
2. **Collect feedback**
3. **Make final adjustments**
4. **Deploy to AWS** for production

**This gives you a complete, professional system with public URLs for FREE testing!**