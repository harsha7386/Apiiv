# 🔧 Fix 404 Error - Backend Not Accessible

## 🎯 **Error:** Failed to load resource: the server responded with a status of 404

## 🔍 **This means:** Your EC2 backend is either:
1. **Not running** on EC2
2. **Running on wrong port**
3. **Security group blocking** port 8080
4. **Wrong API endpoint** being called

---

## 🚀 **Quick Fixes:**

### **Step 1: Check if Backend is Running**
SSH into your EC2:
```bash
ssh -i your-key.pem ec2-user@3.27.254.33

# Check if Java process is running
ps aux | grep java

# Check if port 8080 is listening
netstat -tlnp | grep 8080

# If not running, start it
cd /path/to/your/backend
nohup java -jar apiiv-backend-1.0.0.jar --spring.profiles.active=prod > app.log 2>&1 &
```

### **Step 2: Test Backend Locally on EC2**
```bash
# On EC2, test locally
curl http://localhost:8080/api/health
curl http://localhost:8080/api/inquiries
```

### **Step 3: Check Security Groups**
In AWS Console → EC2 → Security Groups:

**Inbound Rules should include:**
```
Type: Custom TCP
Port: 8080
Source: 0.0.0.0/0 (or your specific IPs)
```

### **Step 4: Test from Browser**
Open browser and try:
```
http://3.27.254.33:8080/api/health
http://3.27.254.33:8080/api/inquiries
```

**Expected Result:**
- Health: `{"status":"OK","message":"APIIV Backend is running!"}`
- Inquiries: `[...]` (JSON array)

---

## 🔧 **If Backend is Not Running:**

### **Start Backend on EC2:**
```bash
# SSH into EC2
ssh -i your-key.pem ec2-user@3.27.254.33

# Navigate to backend directory
cd /home/ec2-user/apiiv-backend

# Start backend
nohup java -jar target/apiiv-backend-1.0.0.jar --spring.profiles.active=prod > app.log 2>&1 &

# Check if started
tail -f app.log
```

### **Create Systemd Service (Better):**
```bash
# Create service file
sudo nano /etc/systemd/system/apiiv-backend.service

# Add this content:
[Unit]
Description=APIIV Backend Service
After=network.target

[Service]
Type=simple
User=ec2-user
WorkingDirectory=/home/ec2-user/apiiv-backend
ExecStart=/usr/bin/java -jar target/apiiv-backend-1.0.0.jar --spring.profiles.active=prod
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target

# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable apiiv-backend
sudo systemctl start apiiv-backend
sudo systemctl status apiiv-backend
```

---

## 🔍 **Debug Commands:**

### **Check Backend Status:**
```bash
# Check if process is running
ps aux | grep java

# Check port 8080
sudo netstat -tlnp | grep 8080

# Check logs
tail -f app.log
```

### **Test API Endpoints:**
```bash
# Health check
curl -v http://localhost:8080/api/health

# Get inquiries
curl -v http://localhost:8080/api/inquiries

# Test from outside EC2
curl -v http://3.27.254.33:8080/api/health
```

---

## 📋 **Common Solutions:**

1. **Backend not running** → Start Java application
2. **Port 8080 blocked** → Update Security Group
3. **Wrong endpoint** → Check API URLs in frontend
4. **Database connection issue** → Check RDS connectivity

**Run these commands on your EC2 and let me know the results!**