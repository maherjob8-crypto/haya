require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Booking = require('./models/Booking');
const EventBooking = require('./models/EventBooking');
const Contact = require('./models/Contact');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/api/bookings', (req, res) => {
  try {
    const booking = Booking.create(req.body);
    console.log(' New Booking:', booking);
    res.status(201).json({ message: 'Booking created successfully', booking });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/events/bookings', (req, res) => {
  try {
    const booking = EventBooking.create(req.body);
    console.log(' New Event Booking:', booking);
    res.status(201).json({ message: 'Event booking created successfully', booking });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/contact', (req, res) => {
  try {
    const contact = Contact.create(req.body);
    console.log(' New Contact Message:', contact);
    res.status(201).json({ message: 'Contact message sent successfully', contact });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

const adminRoutes = require('./routes/admin');
app.use('/admin', adminRoutes);

app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running', timestamp: new Date() });
});

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <title>فندق الجمال - لوحة التحكم</title>
      <style>
        body { font-family: Arial, sans-serif; background: linear-gradient(-45deg, #3ab3c8, #3b8d8b, #1b7e8f, #1a6665); min-height: 100vh; display: flex; align-items: center; justify-content: center; margin: 0; }
        .container { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); text-align: center; }
        h1 { color: #2a8292; margin-bottom: 30px; }
        .links { display: flex; flex-direction: column; gap: 15px; }
        a { display: inline-block; padding: 12px 30px; background: #2a8292; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; transition: background 0.3s; }
        a:hover { background: #1f6272; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>لوحة التحكم - فندق الجمال</h1>
        <p style="color: #666; margin-bottom: 30px;">اختر ما تريد عرضه:</p>
        <div class="links">
          <a href="/admin/bookings">عرض حجوزات الغرف</a>
          <a href="/admin/event-bookings">عرض حجوزات المناسبات</a>
          <a href="/admin/contacts">عرض رسائل التواصل</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n Server running on http://localhost:${PORT}`);
  console.log(`\n Dashboard: http://localhost:${PORT}`);
  console.log(` Bookings: http://localhost:${PORT}/admin/bookings`);
  console.log(` Events: http://localhost:${PORT}/admin/event-bookings`);
  console.log(` Contact: http://localhost:${PORT}/admin/contacts\n`);
});
