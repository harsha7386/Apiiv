# 🚀 APIIV Complete Deployment Guide

## 📊 **Recommended Deployment Stack (FREE)**

### **1. Database: PlanetScale (MySQL)**
- **Cost**: FREE (5GB storage, 1 billion reads/month)
- **Why**: Serverless MySQL, auto-scaling, no maintenance
- **Setup**: https://planetscale.com/

### **2. Backend: Railway**
- **Cost**: FREE ($5 credit monthly)
- **Why**: Easy Java deployment, auto-scaling
- **Setup**: https://railway.app/

### **3. Frontend: Netlify**
- **Cost**: FREE (100GB bandwidth/month)
- **Why**: Easy React deployment, custom domains
- **Setup**: https://netlify.com/

### **4. Admin Dashboard: Vercel**
- **Cost**: FREE (100GB bandwidth/month)
- **Why**: Separate deployment, fast CDN
- **Setup**: https://vercel.com/

---

## 🗄️ **Step 1: Deploy Database (PlanetScale)**

### **Setup:**
1. **Sign up**: https://planetscale.com/
2. **Create database**: `apiiv-db`
3. **Get connection string**: 
   ```
   mysql://username:password@host/apiiv-db?sslaccept=strict
   ```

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

---

## 🔧 **Step 2: Deploy Backend (Railway)**

### **Prepare Backend:**
1. **Update** `application.properties`:
```properties
spring.datasource.url=${DATABASE_URL}
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
server.port=${PORT:8080}
spring.web.cors.allowed-origins=${FRONTEND_URL:*}
```

2. **Create** `Procfile`:
```
web: java -jar target/apiiv-backend-1.0.0.jar
```

### **Deploy:**
1. **Push to GitHub**:
   ```bash
   cd java-backend
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Railway Setup**:
   - Connect GitHub repository
   - Add environment variables:
     ```
     DATABASE_URL=your-planetscale-url
     DB_USERNAME=your-db-username
     DB_PASSWORD=your-db-password
     FRONTEND_URL=https://your-netlify-site.netlify.app
     ```

3. **Get Backend URL**: `https://your-app.railway.app`

---

## 🌐 **Step 3: Deploy Main Website (Netlify)**

### **Update API URL:**
```javascript
// src/components/ContactForm.js
const API_URL = 'https://your-app.railway.app/api';

// Replace localhost:8080 with your Railway URL
await fetch(`${API_URL}/inquiries`, {
```

### **Deploy:**
1. **Build project**:
   ```bash
   npm run build
   ```

2. **Netlify Setup**:
   - Drag & drop `build/` folder to Netlify
   - Or connect GitHub for auto-deploy
   - Set custom domain (optional)

3. **Get Website URL**: `https://your-site.netlify.app`

---

## 👨‍💼 **Step 4: Deploy Admin Dashboard (Vercel)**

### **Update API URL:**
```javascript
// admin-dashboard/src/App.js
const API_URL = 'https://your-app.railway.app/api';

// Replace localhost:8080 with your Railway URL
const response = await fetch(`${API_URL}/inquiries`);
```

### **Deploy:**
1. **Build project**:
   ```bash
   cd admin-dashboard
   npm run build
   ```

2. **Vercel Setup**:
   - Import from GitHub
   - Auto-deploy on push
   - Custom domain: `admin.yoursite.com`

3. **Get Admin URL**: `https://your-admin.vercel.app`

---

## 🔗 **Final URLs:**

- **Main Website**: `https://apiiv.netlify.app`
- **Admin Dashboard**: `https://apiiv-admin.vercel.app`
- **Backend API**: `https://apiiv-backend.railway.app`
- **Database**: PlanetScale (managed)

---

## 💰 **Cost Breakdown:**

| Service | Plan | Cost | Usage Limits |
|---------|------|------|--------------|
| PlanetScale | Free | $0 | 5GB, 1B reads/month |
| Railway | Free | $0 | $5 credit/month |
| Netlify | Free | $0 | 100GB bandwidth |
| Vercel | Free | $0 | 100GB bandwidth |
| **Total** | | **$0/month** | Perfect for small business |

---

## 🚀 **Quick Deploy Commands:**

```bash
# 1. Setup PlanetScale database
# 2. Deploy backend to Railway
cd java-backend
git init && git add . && git commit -m "Deploy"
git push railway main

# 3. Update frontend API URLs
# 4. Deploy main site to Netlify
npm run build
# Upload build/ folder to Netlify

# 5. Deploy admin to Vercel
cd admin-dashboard
npm run build
# Connect GitHub to Vercel
```

---

## ✅ **Production Checklist:**

- [ ] Database created on PlanetScale
- [ ] Backend deployed on Railway
- [ ] Environment variables configured
- [ ] Main website deployed on Netlify
- [ ] Admin dashboard deployed on Vercel
- [ ] API URLs updated in frontend
- [ ] CORS configured for production domains
- [ ] SSL certificates enabled (automatic)
- [ ] Custom domains configured (optional)

**Your APIIV website will be live and fully functional!**