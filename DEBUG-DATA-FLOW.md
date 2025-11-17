# 🔧 Debug Data Flow Issue

## 🎯 **Problem:** Admin dashboard only shows test data, not real user submissions

## 🔍 **Debug Steps:**

### **Step 1: Test Backend API Directly**
Open browser and visit:
```
http://3.27.254.33:8080/api/health
http://3.27.254.33:8080/api/inquiries
```

**Expected Results:**
- Health endpoint should return: `{"status":"OK","message":"APIIV Backend is running!"}`
- Inquiries endpoint should return: JSON array of inquiries from database

### **Step 2: Check Backend Logs on EC2**
SSH into your EC2 instance:
```bash
ssh -i your-key.pem ec2-user@3.27.254.33

# Check if backend is running
ps aux | grep java

# Check backend logs
tail -f /path/to/your/app.log
# OR
journalctl -u your-backend-service -f
```

### **Step 3: Test Form Submission**
1. **Submit form** on your deployed main website
2. **Check EC2 logs** immediately after submission
3. **Look for** log entries like:
   ```
   ✅ New inquiry saved: [Name] ([Email])
   ```

### **Step 4: Check Database Directly**
Connect to RDS MySQL:
```bash
mysql -h database-1.cl8246woakuv.ap-southeast-2.rds.amazonaws.com -u admin -p apiiv_db

# Check if data exists
SELECT COUNT(*) FROM inquiries;
SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 5;
```

### **Step 5: Check Admin Dashboard Console**
1. **Open deployed admin dashboard**
2. **Open browser console** (F12)
3. **Look for errors** or API call logs
4. **Check if** it's calling the correct API URL

---

## 🚀 **Quick Fixes:**

### **Fix 1: Update Backend CORS**
Your backend needs to allow your deployed frontend URLs:

```properties
# In application.properties on EC2
spring.web.cors.allowed-origins=https://your-main-site-url,https://your-admin-dashboard-url
```

### **Fix 2: Remove Test Data from Admin Dashboard**
The admin dashboard is creating test data. Remove this:

```javascript
// In admin-dashboard/src/App.js - REMOVE this section:
const testData = [
  {
    id: Date.now(),
    name: "Test User",
    // ... rest of test data
  }
];
```

### **Fix 3: Ensure Backend is Running**
On EC2:
```bash
# Check if running
curl http://localhost:8080/api/health

# If not running, start it
nohup java -jar your-app.jar --spring.profiles.active=prod &
```

---

## 🧪 **Test Complete Flow:**

1. **Submit form** on main website
2. **Check backend logs** for "New inquiry saved"
3. **Check database** for new record
4. **Check admin dashboard** for new data
5. **Check browser console** for API errors

---

## 📋 **Common Issues:**

- ❌ **Backend not running** on EC2
- ❌ **CORS blocking** frontend requests
- ❌ **Admin dashboard** still using test data
- ❌ **Wrong API URLs** in deployed frontend
- ❌ **Database connection** issues

**What's your deployed main website URL and admin dashboard URL? I'll help you update the CORS settings.**