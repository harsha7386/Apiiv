# APIIV Projects Setup Guide

## Two Separate Projects:

### 1. **Main Website** (Public)
- **Location:** `Apiiv/` (root folder)
- **URL:** `http://localhost:3000`
- **Purpose:** Public website for customers

### 2. **Admin Dashboard** (Office Only)
- **Location:** `Apiiv/admin-dashboard/`
- **URL:** `http://localhost:3001` (different port)
- **Purpose:** Internal dashboard for office staff

## Quick Start:

### **Option 1: Use Batch Files (Windows)**
1. **Main Website:** Double-click `start-main-website.bat`
2. **Admin Dashboard:** Double-click `start-admin-dashboard.bat`

### **Option 2: Manual Commands**

**Terminal 1 - Main Website:**
```bash
cd Apiiv
npm install
npm start
```

**Terminal 2 - Admin Dashboard:**
```bash
cd Apiiv/admin-dashboard
npm install
npm start
```

## Important Notes:

- **Run both projects simultaneously** in separate terminals
- **Main website** runs on port 3000
- **Admin dashboard** runs on port 3001 (automatically assigned)
- **Admin password:** `apiiv2024admin`
- **Data syncs** between both projects via localStorage

## First Time Setup:

1. Install dependencies for both projects:
   ```bash
   # Main website
   cd Apiiv
   npm install
   
   # Admin dashboard
   cd admin-dashboard
   npm install
   ```

2. Start both projects in separate terminals or use batch files

## Access:

- **Public Website:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3001