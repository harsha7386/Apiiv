# APIIV Global Solutions Website

A modern, responsive React website for APIIV Global Solutions - a staffing and recruitment company.

## 🚀 **Quick Start (Automatic)**

### **Option 1: One-Click Start**
Double-click `auto-start.bat` - Installs dependencies and runs both projects automatically!

### **Option 2: NPM Commands**
```bash
npm run install-all  # Install all dependencies
npm run dev          # Run both projects simultaneously
```

## 📁 **Project Structure**

- **Main Website** (`/`) - Public website (Port 3000)
- **Admin Dashboard** (`/admin-dashboard/`) - Office only (Port 3001)

## 🔗 **Access URLs**

- **Main Website:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3001
- **Admin Password:** `apiiv2024admin`

## 📋 **Manual Setup (If Needed)**

```bash
# Install main website
npm install

# Install admin dashboard
cd admin-dashboard
npm install
cd ..

# Start both projects
npm run dev
```

## ✨ **Features**

- **Responsive Design**: Works on all devices
- **Contact Form**: Email integration with EmailJS
- **Admin Dashboard**: Separate secure admin panel
- **Modern UI**: Advanced animations and effects
- **Email Integration**: Automatic email notifications

## 🛠 **Available Scripts**

- `npm run dev` - Run both projects
- `npm run install-all` - Install all dependencies
- `npm run build-all` - Build both projects
- `npm start` - Run main website only
- `npm run build` - Build main website only

## 🔐 **Admin Dashboard**

- **Secure Access**: Password protected
- **Real-time Updates**: Auto-refresh every 5 seconds
- **Inquiry Management**: View, filter, update inquiries
- **Statistics Dashboard**: Visual overview
- **Office Use Only**: No public access

## 📧 **Email Configuration**

Update EmailJS credentials in `src/components/ContactForm.js`:
- Replace `YOUR_SERVICE_ID`
- Replace `YOUR_TEMPLATE_ID`
- Replace `YOUR_PUBLIC_KEY`

## 🌐 **Contact Information**

- **Email:** infosolutions@apiiv.in
- **Website:** apiivsolutions@apiiv.com

## 📄 **License**

This project is created for APIIV Global Solutions Private Limited.