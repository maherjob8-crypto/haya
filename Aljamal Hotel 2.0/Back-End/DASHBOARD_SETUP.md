# Dashboard Setup Guide

## How to Use the Admin Dashboard

### 1. **Start the Server**
```powershell
cd "c:\Users\assaf\OneDrive\Documents\Aljamal Hotel 2.0\Back-End"
npm install
npm start
```

### 2. **Open Dashboard in Browser**
Once server is running, visit:
- **Main Dashboard:** `http://localhost:5000`
- **Bookings:** `http://localhost:5000/admin/bookings`
- **Events:** `http://localhost:5000/admin/event-bookings`
- **Contact Messages:** `http://localhost:5000/admin/contacts`

### 3. **How It Works**

When users fill out forms on your frontend, the data gets:
1. Sent to the backend API
2. Stored in MongoDB database
3. Displayed in the admin dashboard as a table

### 4. **Console Output**
The server also logs all submissions to the terminal:

```
✅ Server running on http://localhost:5000

📊 Dashboard: http://localhost:5000
📋 Bookings: http://localhost:5000/admin/bookings
🎉 Events: http://localhost:5000/admin/event-bookings
💬 Contact: http://localhost:5000/admin/contacts
```

### 5. **Data Tables Show:**

**Room Bookings Table:**
- Name, Email, Phone
- Room Category, Check-in/Check-out dates
- Number of guests, Price
- Status (pending/confirmed/cancelled)
- Date submitted

**Event Bookings Table:**
- Name, Email, Phone
- Event hall name, Event date
- Event type, Number of guests
- Price, Status
- Date submitted

**Contact Messages Table:**
- Name, Email, Phone
- Subject, Message
- Status (new/read/replied)
- Date submitted

### 6. **No External Apps Needed!**
Everything displays in your browser - no Postman or other tools required.

---

## Quick Setup Checklist
- [ ] MongoDB installed and running
- [ ] Navigate to Back-End folder
- [ ] Run `npm install`
- [ ] Run `npm start`
- [ ] Open `http://localhost:5000` in browser
- [ ] Done! 🎉
