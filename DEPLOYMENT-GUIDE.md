# APIIV Deployment Guide

## 🚀 **For Production Deployment**

### **Option 1: Deploy with Backend (Recommended)**

1. **Deploy Backend Server:**
   - Deploy `server.js` to any hosting service (Heroku, Railway, Render)
   - Update `your-backend-url.com` in both projects with your actual backend URL

2. **Deploy Main Website:**
   - Build: `npm run build`
   - Deploy `build/` folder to Netlify/Vercel/GitHub Pages

3. **Deploy Admin Dashboard:**
   - Build: `cd admin-dashboard && npm run build`
   - Deploy `build/` folder to separate subdomain (admin.yoursite.com)

### **Option 2: Simple Deployment (No Backend)**

1. **Use External Service:**
   - Replace API calls with services like:
   - **Formspree** (forms to email)
   - **Netlify Forms** (built-in form handling)
   - **Google Sheets API** (save to spreadsheet)

### **Option 3: Firebase (Free & Easy)**

1. **Setup Firebase:**
   ```bash
   npm install firebase
   ```

2. **Replace API calls with Firebase:**
   - Firestore for data storage
   - Real-time updates between main site and admin

## 🔧 **Current Setup:**

- **Main Website:** Sends data to backend API
- **Admin Dashboard:** Reads data from backend API
- **Fallback:** Uses localStorage if backend unavailable
- **Development:** Uses local server on port 3002

## 📝 **To Deploy Now:**

1. **Choose a backend service** (Heroku/Railway/Render)
2. **Deploy server.js** to that service
3. **Update API URLs** in both projects
4. **Build and deploy** both React apps

## 🌐 **Recommended Hosting:**

- **Backend:** Railway.app (free)
- **Main Website:** Netlify (free)
- **Admin Dashboard:** Vercel (free)

This setup will work perfectly when deployed separately!