# 🌐 Using Your GoDaddy Domain with AWS

## 🔗 **Domain Integration Options**

### **Option 1: Keep DNS at GoDaddy (Easier)**
- Keep domain registration at GoDaddy
- Update DNS records to point to AWS services
- No domain transfer needed

### **Option 2: Transfer DNS to AWS Route 53 (Recommended)**
- Keep domain at GoDaddy
- Transfer DNS management to AWS Route 53
- Better integration with AWS services

---

## 🚀 **Option 1: GoDaddy DNS Setup (Quick)**

### **What You Need from AWS:**
1. **CloudFront Distribution URLs** (after creating distributions)
2. **Application Load Balancer DNS name**

### **GoDaddy DNS Records:**
Login to GoDaddy → Domain Management → DNS Management

```
Type    Name        Value                                    TTL
A       @           [CloudFront Distribution IP]            600
A       www         [CloudFront Distribution IP]            600
CNAME   admin       [CloudFront Distribution URL]           600
CNAME   api         [Application Load Balancer URL]         600
```

### **Example with your domain:**
```
A       @           52.84.123.456                          600
A       www         52.84.123.456                          600
CNAME   admin       d1234567890.cloudfront.net             600
CNAME   api         apiiv-alb-123456789.us-east-1.elb.amazonaws.com  600
```

---

## 🎯 **Option 2: AWS Route 53 (Recommended)**

### **Step 1: Create Route 53 Hosted Zone**
```bash
# AWS CLI
aws route53 create-hosted-zone \
    --name yourdomain.com \
    --caller-reference $(date +%s)
```

### **Step 2: Get Name Servers**
AWS will provide 4 name servers like:
```
ns-123.awsdns-12.com
ns-456.awsdns-45.net
ns-789.awsdns-78.org
ns-012.awsdns-01.co.uk
```

### **Step 3: Update GoDaddy Name Servers**
1. **Login to GoDaddy**
2. **Domain Settings → Name Servers**
3. **Change to Custom**
4. **Add all 4 AWS name servers**

### **Step 4: Create DNS Records in Route 53**
```bash
# Main website
aws route53 change-resource-record-sets \
    --hosted-zone-id Z123456789 \
    --change-batch '{
        "Changes": [{
            "Action": "CREATE",
            "ResourceRecordSet": {
                "Name": "yourdomain.com",
                "Type": "A",
                "AliasTarget": {
                    "DNSName": "d1234567890.cloudfront.net",
                    "EvaluateTargetHealth": false,
                    "HostedZoneId": "Z2FDTNDATAQYW2"
                }
            }
        }]
    }'
```

---

## 🔧 **Update Your Code**

### **Replace Domain References:**
```javascript
// src/components/ContactForm.js
const API_URL = 'https://api.yourdomain.com/api';

// admin-dashboard/src/App.js  
const API_URL = 'https://api.yourdomain.com/api';
```

### **Update CORS Configuration:**
```properties
# java-backend/src/main/resources/application-prod.properties
spring.web.cors.allowed-origins=https://yourdomain.com,https://www.yourdomain.com,https://admin.yourdomain.com
```

---

## 🔒 **SSL Certificate Setup**

### **AWS Certificate Manager (ACM):**
1. **Request Certificate**
2. **Domain Names:**
   ```
   yourdomain.com
   www.yourdomain.com
   admin.yourdomain.com
   api.yourdomain.com
   ```
3. **Validation Method:** DNS validation
4. **Add CNAME records** to GoDaddy or Route 53

---

## 🌍 **Final Domain Structure**

### **Your URLs will be:**
- **Main Website**: https://yourdomain.com or https://www.yourdomain.com
- **Admin Dashboard**: https://admin.yourdomain.com
- **Backend API**: https://api.yourdomain.com

### **AWS Services:**
- **yourdomain.com** → CloudFront → S3 (Main Website)
- **admin.yourdomain.com** → CloudFront → S3 (Admin Dashboard)
- **api.yourdomain.com** → Application Load Balancer → EC2 (Backend)

---

## ⚡ **Quick Setup Steps**

### **If using GoDaddy DNS:**
1. **Deploy AWS services** (S3, CloudFront, ALB)
2. **Get AWS service URLs**
3. **Update GoDaddy DNS records**
4. **Request SSL certificate**
5. **Update your code with new domain**

### **If using Route 53:**
1. **Create Route 53 hosted zone**
2. **Update GoDaddy name servers**
3. **Deploy AWS services**
4. **Create Route 53 records**
5. **Request SSL certificate**

---

## 💡 **Recommendations**

### **For Production:**
- **Use Route 53** for better AWS integration
- **Enable CloudFront caching** for faster loading
- **Set up monitoring** with CloudWatch
- **Configure automated backups**

### **Domain Benefits:**
- ✅ **Professional appearance**
- ✅ **Better SEO ranking**
- ✅ **SSL certificate included**
- ✅ **Email forwarding possible**
- ✅ **Subdomain flexibility**

---

## 🔄 **Migration Timeline**

1. **Day 1**: Deploy AWS services
2. **Day 2**: Update DNS records
3. **Day 3**: SSL certificate validation
4. **Day 4**: Test and go live

**Total time: 3-4 days (including DNS propagation)**

Your existing GoDaddy domain will work perfectly with AWS!