# APIIV Global Solutions Website

A modern, responsive React website with Java Spring Boot backend for APIIV Global Solutions - a staffing and recruitment company.

## 🚀 **Quick Start**

### **Option 1: One-Click Start**
Double-click `start-project.bat` - Starts Java backend and both React frontends!

### **Option 2: NPM Commands**
```bash
npm run install-all  # Install all dependencies
npm run start-all    # Run Java backend + both frontends
```

## 📁 **Project Structure**

- **Main Website** (`/`) - Public website (Port 3000)
- **Admin Dashboard** (`/admin-dashboard/`) - Office only (Port 3001)  
- **Java Backend** (`/java-backend/`) - Spring Boot API (Port 8080)

## 🔗 **Access URLs**

- **Java Backend API:** http://localhost:8080
- **Main Website:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3001
- **Admin Password:** `apiiv2024admin`

## 📋 **Manual Setup**

```bash
# Install frontend dependencies
npm run install-all

# Start Java backend
npm run backend

# Start both React frontends
npm run dev
```

## ✨ **Features**

- **Java Spring Boot Backend**: Enterprise-grade REST API
- **MySQL Database**: Persistent data storage
- **Responsive Design**: Works on all devices
- **Contact Form**: Direct backend integration
- **Admin Dashboard**: Real-time inquiry management
- **Modern UI**: Advanced animations and effects

## 🛠 **Available Scripts**

- `npm run start-all` - Run Java backend + both frontends
- `npm run backend` - Run Java backend only
- `npm run dev` - Run both React frontends only
- `npm run install-all` - Install all dependencies
- `npm run build-all` - Build both React projects

## 🔐 **Admin Dashboard**

- **Secure Access**: Password protected
- **Real-time Updates**: Auto-refresh every 5 seconds
- **Inquiry Management**: View, filter, update inquiries
- **Statistics Dashboard**: Visual overview
- **Backend Integration**: Direct API communication

## 🗄️ **Database Setup**

The Java backend uses MySQL. Update connection details in:
`java-backend/src/main/resources/application.properties`

## 🌐 **Contact Information**

- **Email:** infosolutions@apiiv.in
- **Website:** apiivsolutions@apiiv.com

## 📄 **License**

This project is created for APIIV Global Solutions Private Limited.