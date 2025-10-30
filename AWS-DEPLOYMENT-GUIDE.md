# 🔒 APIIV AWS Secure Deployment Guide

## 🏗️ **AWS Architecture Overview**

```
Internet → CloudFront → S3 (Frontend)
                    ↓
Internet → ALB → EC2/ECS (Backend) → RDS MySQL
                    ↓
Admin Dashboard → S3 + CloudFront
```

---

## 💰 **AWS Cost Estimate (Monthly)**

| Service | Usage | Cost |
|---------|-------|------|
| RDS MySQL (t3.micro) | 24/7 | ~$15 |
| EC2 (t3.micro) | 24/7 | ~$8 |
| S3 + CloudFront | <1GB | ~$2 |
| Application Load Balancer | 24/7 | ~$18 |
| **Total** | | **~$43/month** |

*Free Tier: First 12 months ~$0-15/month*

---

## 🗄️ **Step 1: Database (RDS MySQL)**

### **Create RDS Instance:**
```bash
# AWS CLI commands
aws rds create-db-instance \
    --db-instance-identifier apiiv-db \
    --db-instance-class db.t3.micro \
    --engine mysql \
    --master-username admin \
    --master-user-password YourSecurePassword123! \
    --allocated-storage 20 \
    --vpc-security-group-ids sg-xxxxxxxxx \
    --db-subnet-group-name default \
    --backup-retention-period 7 \
    --storage-encrypted
```

### **Manual Setup (AWS Console):**
1. **RDS → Create Database**
2. **Engine**: MySQL 8.0
3. **Template**: Free Tier
4. **Instance**: db.t3.micro
5. **Storage**: 20GB SSD
6. **Username**: admin
7. **Password**: YourSecurePassword123!
8. **VPC**: Default
9. **Security Group**: Allow port 3306 from backend

### **Get Connection Details:**
- **Endpoint**: `apiiv-db.xxxxxxxxx.us-east-1.rds.amazonaws.com`
- **Port**: 3306
- **Database**: Create `apiiv_db` after connection

---

## 🖥️ **Step 2: Backend (EC2 + Application Load Balancer)**

### **Create EC2 Instance:**
1. **Launch Instance**:
   - **AMI**: Amazon Linux 2
   - **Type**: t3.micro
   - **Key Pair**: Create new
   - **Security Group**: Allow HTTP (80), HTTPS (443), SSH (22)

2. **Install Java & Maven**:
```bash
# SSH into EC2
sudo yum update -y
sudo yum install -y java-17-amazon-corretto maven git

# Clone your repository
git clone https://github.com/yourusername/apiiv-backend.git
cd apiiv-backend
```

3. **Configure Application**:
```properties
# application-prod.properties
spring.datasource.url=jdbc:mysql://your-rds-endpoint:3306/apiiv_db
spring.datasource.username=admin
spring.datasource.password=YourSecurePassword123!
server.port=8080
spring.profiles.active=prod
```

4. **Deploy Application**:
```bash
# Build and run
mvn clean package
nohup java -jar target/apiiv-backend-1.0.0.jar --spring.profiles.active=prod &
```

### **Create Application Load Balancer:**
1. **EC2 → Load Balancers → Create**
2. **Type**: Application Load Balancer
3. **Scheme**: Internet-facing
4. **Listeners**: HTTP (80), HTTPS (443)
5. **Target Group**: EC2 instance on port 8080
6. **SSL Certificate**: Request from ACM

---

## 🌐 **Step 3: Frontend (S3 + CloudFront)**

### **Update API URLs:**
```javascript
// src/components/ContactForm.js
const API_URL = 'https://api.apiivglobal.com/api';
// Replace with your ALB domain

// admin-dashboard/src/App.js  
const API_URL = 'https://api.apiivglobal.com/api';
```

### **Build Projects:**
```bash
# Main website
npm run build

# Admin dashboard
cd admin-dashboard
npm run build
```

### **Create S3 Buckets:**

**Main Website:**
```bash
# Create bucket
aws s3 mb s3://apiiv-website

# Upload build files
aws s3 sync build/ s3://apiiv-website --delete

# Enable static hosting
aws s3 website s3://apiiv-website --index-document index.html
```

**Admin Dashboard:**
```bash
# Create bucket
aws s3 mb s3://apiiv-admin

# Upload build files
aws s3 sync admin-dashboard/build/ s3://apiiv-admin --delete

# Enable static hosting
aws s3 website s3://apiiv-admin --index-document index.html
```

### **Create CloudFront Distributions:**

**Main Website:**
1. **CloudFront → Create Distribution**
2. **Origin**: S3 bucket (apiiv-website)
3. **Default Root Object**: index.html
4. **Custom Domain**: www.apiivglobal.com
5. **SSL Certificate**: Request from ACM

**Admin Dashboard:**
1. **CloudFront → Create Distribution**
2. **Origin**: S3 bucket (apiiv-admin)
3. **Custom Domain**: admin.apiivglobal.com
4. **SSL Certificate**: Same as main site

---

## 🔐 **Step 4: Security Configuration**

### **Security Groups:**
```bash
# RDS Security Group
- Port 3306: From Backend Security Group only

# Backend Security Group  
- Port 22: Your IP only (SSH)
- Port 8080: From ALB Security Group only

# ALB Security Group
- Port 80: 0.0.0.0/0 (HTTP)
- Port 443: 0.0.0.0/0 (HTTPS)
```

### **IAM Roles:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::apiiv-*/*"
    }
  ]
}
```

---

## 🌍 **Step 5: Domain & SSL**

### **Route 53 Setup:**
1. **Register Domain**: apiivglobal.com
2. **Create Hosted Zone**
3. **Add Records**:
   ```
   A    www.apiivglobal.com    → CloudFront Distribution
   A    admin.apiivglobal.com  → CloudFront Distribution  
   A    api.apiivglobal.com    → Application Load Balancer
   ```

### **SSL Certificates (ACM):**
1. **Request Certificate**
2. **Domain Names**: 
   - apiivglobal.com
   - www.apiivglobal.com
   - admin.apiivglobal.com
   - api.apiivglobal.com
3. **Validation**: DNS validation via Route 53

---

## 🚀 **Step 6: Deployment Automation**

### **Backend Auto-Deploy Script:**
```bash
#!/bin/bash
# deploy-backend.sh
cd /home/ec2-user/apiiv-backend
git pull origin main
mvn clean package
sudo systemctl restart apiiv-backend
```

### **Frontend Auto-Deploy:**
```bash
#!/bin/bash
# deploy-frontend.sh
npm run build
aws s3 sync build/ s3://apiiv-website --delete
aws cloudfront create-invalidation --distribution-id XXXXXX --paths "/*"
```

---

## 📊 **Step 7: Monitoring & Backup**

### **CloudWatch Alarms:**
- EC2 CPU > 80%
- RDS Connections > 80%
- ALB Response Time > 2s

### **Automated Backups:**
- **RDS**: 7-day retention
- **S3**: Versioning enabled
- **Code**: GitHub repository

---

## 🔗 **Final URLs:**

- **Main Website**: https://www.apiivglobal.com
- **Admin Dashboard**: https://admin.apiivglobal.com  
- **Backend API**: https://api.apiivglobal.com
- **Database**: RDS MySQL (private)

---

## ✅ **Security Features:**

- ✅ **SSL/TLS Encryption** (End-to-end)
- ✅ **Private Database** (No public access)
- ✅ **WAF Protection** (CloudFront)
- ✅ **DDoS Protection** (AWS Shield)
- ✅ **Encrypted Storage** (RDS encryption)
- ✅ **VPC Isolation** (Network security)
- ✅ **IAM Access Control** (Least privilege)
- ✅ **Automated Backups** (Point-in-time recovery)

---

## 🚀 **Quick Deploy Commands:**

```bash
# 1. Setup RDS database
# 2. Launch EC2 and deploy backend
# 3. Build and upload frontend to S3
# 4. Configure CloudFront distributions
# 5. Setup Route 53 and SSL certificates

# Total setup time: 2-3 hours
# Monthly cost: ~$43 (or ~$15 with free tier)
```

**Your APIIV website will be enterprise-grade secure on AWS!**