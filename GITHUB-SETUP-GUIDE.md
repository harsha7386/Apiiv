# 📂 GitHub Repository Setup Guide

## 🎯 **4 Separate Repositories:**

1. **apiiv-database** - Database scripts and setup
2. **apiiv-backend** - Java Spring Boot API
3. **apiiv-website** - Main React website
4. **apiiv-admin** - Admin dashboard React app

---

## 🗄️ **Repository 1: Database (apiiv-database)**

### **Create Repository:**
```bash
# Create new directory
mkdir apiiv-database
cd apiiv-database

# Initialize git
git init
git branch -M main
```

### **Files to include:**
- `database-setup.sql`
- `create-database.sql`
- `test-connection.sql`
- `README.md`

### **Push to GitHub:**
```bash
git add .
git commit -m "Initial database setup"
git remote add origin https://github.com/yourusername/apiiv-database.git
git push -u origin main
```

---

## 🚀 **Repository 2: Backend (apiiv-backend)**

### **Prepare Backend:**
```bash
# Copy backend files
cp -r java-backend/* apiiv-backend/
cd apiiv-backend

# Initialize git
git init
git branch -M main
```

### **Files to include:**
- `src/` (all Java source code)
- `pom.xml`
- `application.properties`
- `application-prod.properties`
- `README.md`
- `.gitignore`

### **Push to GitHub:**
```bash
git add .
git commit -m "Initial backend setup"
git remote add origin https://github.com/yourusername/apiiv-backend.git
git push -u origin main
```

---

## 🌐 **Repository 3: Main Website (apiiv-website)**

### **Prepare Website:**
```bash
# Create new directory for main website
mkdir apiiv-website
cd apiiv-website

# Copy main website files (exclude admin-dashboard and java-backend)
```

### **Files to include:**
- `src/` (React source code)
- `public/`
- `package.json`
- `README.md`
- `.gitignore`

### **Exclude:**
- `admin-dashboard/`
- `java-backend/`
- `node_modules/`

### **Push to GitHub:**
```bash
git init
git branch -M main
git add .
git commit -m "Initial website setup"
git remote add origin https://github.com/yourusername/apiiv-website.git
git push -u origin main
```

---

## 👨💼 **Repository 4: Admin Dashboard (apiiv-admin)**

### **Prepare Admin:**
```bash
# Copy admin dashboard files
cp -r admin-dashboard/* apiiv-admin/
cd apiiv-admin

# Initialize git
git init
git branch -M main
```

### **Files to include:**
- `src/` (React admin source code)
- `public/`
- `package.json`
- `README.md`
- `.gitignore`

### **Push to GitHub:**
```bash
git add .
git commit -m "Initial admin dashboard setup"
git remote add origin https://github.com/yourusername/apiiv-admin.git
git push -u origin main
```

---

## 📋 **Quick Setup Commands:**

### **1. Database Repository:**
```bash
mkdir apiiv-database && cd apiiv-database
git init && git branch -M main
# Copy database files
git add . && git commit -m "Database setup"
git remote add origin https://github.com/yourusername/apiiv-database.git
git push -u origin main
```

### **2. Backend Repository:**
```bash
mkdir apiiv-backend && cd apiiv-backend
cp -r ../java-backend/* .
git init && git branch -M main
git add . && git commit -m "Backend setup"
git remote add origin https://github.com/yourusername/apiiv-backend.git
git push -u origin main
```

### **3. Website Repository:**
```bash
mkdir apiiv-website && cd apiiv-website
# Copy main website files (src, public, package.json)
git init && git branch -M main
git add . && git commit -m "Website setup"
git remote add origin https://github.com/yourusername/apiiv-website.git
git push -u origin main
```

### **4. Admin Repository:**
```bash
mkdir apiiv-admin && cd apiiv-admin
cp -r ../admin-dashboard/* .
git init && git branch -M main
git add . && git commit -m "Admin setup"
git remote add origin https://github.com/yourusername/apiiv-admin.git
git push -u origin main
```

---

## 🔗 **Deployment Mapping:**

| Repository | Deploy To | URL |
|------------|-----------|-----|
| apiiv-database | PlanetScale | Database only |
| apiiv-backend | Railway | https://apiiv-backend.railway.app |
| apiiv-website | Netlify | https://apiiv-website.netlify.app |
| apiiv-admin | Vercel | https://apiiv-admin.vercel.app |

---

## ✅ **Benefits of Separate Repos:**

- ✅ **Independent deployments**
- ✅ **Better organization**
- ✅ **Separate access control**
- ✅ **Individual CI/CD pipelines**
- ✅ **Easier maintenance**

**After creating all 4 repositories, you can deploy each component independently!**