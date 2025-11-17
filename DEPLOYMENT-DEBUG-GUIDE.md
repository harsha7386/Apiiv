# 🔧 Deployment Data Flow Debug Guide

## 🎯 **Issue: Data Not Syncing Between Deployed Components**

### **Current Problem:**
- Main website deployed ✅
- Admin dashboard deployed ✅  
- Backend deployed on EC2 ✅
- RDS database created ✅
- **BUT**: Form submissions not appearing in admin dashboard

---

## 🔍 **Debug Steps:**

### **Step 1: Check Backend API URLs**

**Main Website** - Update API URL:
```javascript
// src/components/ContactForm.js
const API_URL = 'http://YOUR-EC2-PUBLIC-IP:8080/api';
// OR
const API_URL = 'https://your-load-balancer-url/api';
```

**Admin Dashboard** - Update API URL:
```javascript
// admin-dashboard/src/App.js
const API_URL = 'http://YOUR-EC2-PUBLIC-IP:8080/api';
// OR  
const API_URL = 'https://your-load-balancer-url/api';
```

### **Step 2: Check Backend Database Connection**

**SSH into EC2 and check:**
```bash
# SSH into your EC2 instance
ssh -i your-key.pem ec2-user@your-ec2-ip

# Check if backend is running
ps aux | grep java

# Check backend logs
tail -f /path/to/your/app.log

# Test database connection
mysql -h your-rds-endpoint -u admin -p
```

### **Step 3: Verify RDS Configuration**

**Check application-prod.properties on EC2:**
```properties
spring.datasource.url=jdbc:mysql://YOUR-RDS-ENDPOINT:3306/apiiv_db
spring.datasource.username=admin
spring.datasource.password=YourRDSPassword
```

### **Step 4: Test API Endpoints**

**Test backend health:**
```bash
curl http://YOUR-EC2-IP:8080/api/health
```

**Test get inquiries:**
```bash
curl http://YOUR-EC2-IP:8080/api/inquiries
```

**Test create inquiry:**
```bash
curl -X POST http://YOUR-EC2-IP:8080/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","type":"hire","message":"test"}'
```

---

## 🔧 **Common Fixes:**

### **Fix 1: Update Frontend API URLs**

**For Main Website (Netlify/Vercel):**
1. Update API URL in ContactForm.js
2. Rebuild: `npm run build`
3. Redeploy to hosting platform

**For Admin Dashboard:**
1. Update API URL in App.js
2. Rebuild: `npm run build`  
3. Redeploy to hosting platform

### **Fix 2: Configure CORS on Backend**

**Update application-prod.properties:**
```properties
spring.web.cors.allowed-origins=https://your-main-site.netlify.app,https://your-admin-site.vercel.app
```

### **Fix 3: Check Security Groups**

**EC2 Security Group should allow:**
- Port 8080: From 0.0.0.0/0 (or your frontend IPs)
- Port 22: Your IP only (SSH)

**RDS Security Group should allow:**
- Port 3306: From EC2 Security Group only

### **Fix 4: Restart Backend Service**

```bash
# SSH into EC2
sudo systemctl restart your-backend-service
# OR
pkill java
nohup java -jar your-app.jar --spring.profiles.active=prod &
```

---

## 🧪 **Testing Data Flow:**

### **Complete Test:**
1. **Submit form** on main website
2. **Check backend logs** on EC2
3. **Check database** directly:
   ```sql
   SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 5;
   ```
4. **Check admin dashboard** for new data

### **Debug Commands:**

**Check if data reaches backend:**
```bash
# On EC2, monitor logs
tail -f /var/log/your-app.log | grep "inquiry"
```

**Check if data reaches database:**
```bash
# Connect to RDS
mysql -h your-rds-endpoint -u admin -p apiiv_db
SELECT COUNT(*) FROM inquiries;
SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 3;
```

---

## 🔗 **Quick Fix Checklist:**

- [ ] Frontend API URLs point to EC2/Load Balancer
- [ ] Backend connects to RDS (not local MySQL)
- [ ] CORS configured for frontend domains
- [ ] Security Groups allow required ports
- [ ] Backend service is running on EC2
- [ ] Database table exists in RDS
- [ ] Frontend rebuilt and redeployed after URL changes

---

## 🚀 **Expected URLs:**

```
Main Website Form → http://EC2-IP:8080/api/inquiries → RDS MySQL
Admin Dashboard ← http://EC2-IP:8080/api/inquiries ← RDS MySQL
```

**Once fixed, data will flow: Website → Backend → Database → Admin Dashboard**