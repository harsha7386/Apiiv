# APIIV Java Backend Deployment Guide

## 🗄️ **Database Setup (MySQL)**

### **Option 1: Local MySQL**
1. **Install MySQL**: Download from https://dev.mysql.com/downloads/mysql/
2. **Create Database**:
   ```sql
   CREATE DATABASE apiiv_db;
   CREATE USER 'apiiv_user'@'localhost' IDENTIFIED BY 'apiiv_password';
   GRANT ALL PRIVILEGES ON apiiv_db.* TO 'apiiv_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

### **Option 2: Free Cloud MySQL (Recommended)**
1. **PlanetScale** (Free): https://planetscale.com/
2. **Railway** (Free): https://railway.app/
3. **Aiven** (Free): https://aiven.io/mysql

## 🚀 **Backend Deployment**

### **Option 1: Railway (Free & Easy)**
1. **Create account**: https://railway.app/
2. **Connect GitHub**: Push code to GitHub
3. **Deploy**: 
   - New Project → Deploy from GitHub
   - Select your repository
   - Add environment variables:
     ```
     SPRING_DATASOURCE_URL=jdbc:mysql://your-db-host:3306/apiiv_db
     SPRING_DATASOURCE_USERNAME=your-username
     SPRING_DATASOURCE_PASSWORD=your-password
     ```
4. **Get URL**: https://your-app.railway.app

### **Option 2: Heroku**
1. **Install Heroku CLI**
2. **Deploy**:
   ```bash
   cd java-backend
   heroku create apiiv-backend
   heroku addons:create cleardb:ignite
   git push heroku main
   ```

### **Option 3: Render (Free)**
1. **Create account**: https://render.com/
2. **New Web Service** → Connect GitHub
3. **Build Command**: `mvn clean package`
4. **Start Command**: `java -jar target/apiiv-backend-1.0.0.jar`

## 🔧 **Local Development Setup**

### **Prerequisites**
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### **Steps**
1. **Clone & Setup**:
   ```bash
   cd java-backend
   mvn clean install
   ```

2. **Configure Database**:
   - Update `application.properties`
   - Set MySQL connection details

3. **Run**:
   ```bash
   mvn spring-boot:run
   ```

4. **Test**:
   - Health Check: http://localhost:8080/api/health
   - API Base: http://localhost:8080/api/inquiries

## 🌐 **Frontend Integration**

### **Update API URLs**
Replace in both React projects:

**ContactForm.js**:
```javascript
const API_URL = 'https://your-backend-url.railway.app/api';
// or for local: 'http://localhost:8080/api'
```

**Admin Dashboard**:
```javascript
const API_URL = 'https://your-backend-url.railway.app/api';
```

## 📊 **Database Schema**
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

## 🔗 **API Endpoints**
- `GET /api/health` - Health check
- `GET /api/inquiries` - Get all inquiries
- `POST /api/inquiries` - Create inquiry
- `PUT /api/inquiries/{id}` - Update inquiry
- `DELETE /api/inquiries/{id}` - Delete inquiry
- `GET /api/inquiries/stats` - Get statistics

## 💰 **Cost Breakdown**
- **Database**: Free (PlanetScale/Railway)
- **Backend**: Free (Railway/Render)
- **Frontend**: Free (Netlify/Vercel)
- **Total**: $0/month for small usage

## 🚀 **Quick Deploy Commands**
```bash
# 1. Setup database (PlanetScale/Railway)
# 2. Deploy backend
cd java-backend
git init
git add .
git commit -m "Initial commit"
git push origin main

# 3. Update frontend API URLs
# 4. Deploy frontend to Netlify/Vercel
```