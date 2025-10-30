# APIIV Admin Dashboard

**Office Personnel Only** - Separate admin dashboard for managing customer inquiries.

## Setup Instructions

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Dashboard:**
   ```bash
   npm start
   ```
   Dashboard will open at `http://localhost:3000`

3. **Login Credentials:**
   - Password: `apiiv2024admin`

## Features

- **Secure Login** - Office personnel only access
- **Real-time Updates** - Auto-refreshes every 5 seconds
- **Modern UI** - Advanced dashboard with animations
- **Inquiry Management** - View, filter, and update inquiries
- **Status Tracking** - New, In Progress, Completed
- **Statistics Dashboard** - Visual overview of all inquiries

## Usage

1. Enter admin password to access dashboard
2. View inquiry statistics in the top cards
3. Filter inquiries by status using filter buttons
4. Update inquiry status using dropdown in each card
5. Delete inquiries using the delete button

## Security

- Password protected access
- No admin links visible on main website
- Separate application for office use only

## Data Storage

- Uses localStorage to sync with main website
- Inquiries are shared between main site and admin dashboard
- Auto-refresh ensures latest data is always displayed