const Booking = require('../models/Booking');
const EventBooking = require('../models/EventBooking');
const Contact = require('../models/Contact');

exports.viewAllBookings = (req, res) => {
  try {
    const bookings = Booking.find();
    
    let html = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <title>لوحة التحكم - حجوزات الغرف</title>
      <style>
        body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; direction: rtl; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        h1 { color: #2a8292; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; border: 1px solid #ddd; text-align: right; }
        th { background-color: #2a8292; color: white; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .status-pending { color: #ff9800; font-weight: bold; }
        .status-confirmed { color: #4caf50; font-weight: bold; }
        .status-cancelled { color: #f44336; font-weight: bold; }
        .nav { text-align: center; margin-top: 20px; }
        .nav a { padding: 10px 20px; margin: 0 5px; background: #2a8292; color: white; text-decoration: none; border-radius: 5px; }
        .nav a:hover { background: #1f6272; }
        .empty { text-align: center; color: #999; padding: 40px; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>لوحة التحكم - حجوزات الغرف</h1>
        <div class="nav">
          <a href="/admin/bookings">حجوزات الغرف</a>
          <a href="/admin/event-bookings">حجوزات المناسبات</a>
          <a href="/admin/contacts">رسائل التواصل</a>
        </div>
    `;

    if (bookings.length === 0) {
      html += '<div class="empty">لا توجد حجوزات حتى الآن</div>';
    } else {
      html += `
        <table>
          <thead>
            <tr>
              <th>الاسم</th>
              <th>البريد الإلكتروني</th>
              <th>الهاتف</th>
              <th>فئة الغرفة</th>
              <th>تاريخ الوصول</th>
              <th>تاريخ المغادرة</th>
              <th>عدد الضيوف</th>
              <th>السعر</th>
              <th>الحالة</th>
              <th>التاريخ</th>
            </tr>
          </thead>
          <tbody>
      `;
      
      bookings.forEach(booking => {
        const status = `status-${booking.status}`;
        const checkIn = new Date(booking.checkInDate).toLocaleDateString('ar-SA');
        const checkOut = new Date(booking.checkOutDate).toLocaleDateString('ar-SA');
        const createdAt = new Date(booking.createdAt).toLocaleDateString('ar-SA');
        
        html += `
          <tr>
            <td>${booking.fullName}</td>
            <td>${booking.email}</td>
            <td>${booking.phone}</td>
            <td>${booking.roomCategory}</td>
            <td>${checkIn}</td>
            <td>${checkOut}</td>
            <td>${booking.numberOfGuests}</td>
            <td>${booking.totalPrice ? booking.totalPrice.toLocaleString() : '-'}</td>
            <td class="${status}">${booking.status}</td>
            <td>${createdAt}</td>
          </tr>
        `;
      });

      html += `
          </tbody>
        </table>
      `;
    }

    html += `
      </div>
    </body>
    </html>
    `;

    res.send(html);
  } catch (error) {
    next(error);
  }
};

exports.viewAllEventBookings = (req, res) => {
  try {
    const bookings = EventBooking.find();
    
    let html = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <title>لوحة التحكم - حجوزات المناسبات</title>
      <style>
        body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; direction: rtl; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        h1 { color: #2a8292; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; border: 1px solid #ddd; text-align: right; }
        th { background-color: #2a8292; color: white; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .status-pending { color: #ff9800; font-weight: bold; }
        .status-confirmed { color: #4caf50; font-weight: bold; }
        .status-cancelled { color: #f44336; font-weight: bold; }
        .nav { text-align: center; margin-top: 20px; }
        .nav a { padding: 10px 20px; margin: 0 5px; background: #2a8292; color: white; text-decoration: none; border-radius: 5px; }
        .nav a:hover { background: #1f6272; }
        .empty { text-align: center; color: #999; padding: 40px; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>لوحة التحكم - حجوزات المناسبات</h1>
        <div class="nav">
          <a href="/admin/bookings">حجوزات الغرف</a>
          <a href="/admin/event-bookings">حجوزات المناسبات</a>
          <a href="/admin/contacts">رسائل التواصل</a>
        </div>
    `;

    if (bookings.length === 0) {
      html += '<div class="empty">لا توجد حجوزات مناسبات حتى الآن</div>';
    } else {
      html += `
        <table>
          <thead>
            <tr>
              <th>الاسم</th>
              <th>البريد الإلكتروني</th>
              <th>الهاتف</th>
              <th>اسم القاعة</th>
              <th>تاريخ المناسبة</th>
              <th>نوع المناسبة</th>
              <th>عدد الضيوف</th>
              <th>السعر</th>
              <th>الحالة</th>
              <th>التاريخ</th>
            </tr>
          </thead>
          <tbody>
      `;
      
      bookings.forEach(booking => {
        const status = `status-${booking.status}`;
        const eventDate = new Date(booking.eventDate).toLocaleDateString('ar-SA');
        const createdAt = new Date(booking.createdAt).toLocaleDateString('ar-SA');
        
        html += `
          <tr>
            <td>${booking.fullName}</td>
            <td>${booking.email}</td>
            <td>${booking.phone}</td>
            <td>${booking.hallName}</td>
            <td>${eventDate}</td>
            <td>${booking.eventType}</td>
            <td>${booking.numberOfGuests}</td>
            <td>${booking.totalPrice ? booking.totalPrice.toLocaleString() : '-'}</td>
            <td class="${status}">${booking.status}</td>
            <td>${createdAt}</td>
          </tr>
        `;
      });

      html += `
          </tbody>
        </table>
      `;
    }

    html += `
      </div>
    </body>
    </html>
    `;

    res.send(html);
  } catch (error) {
    next(error);
  }
};

exports.viewAllContacts = (req, res) => {
  try {
    const contacts = Contact.find();
    
    let html = `
    <!DOCTYPE html>
    <html dir="rtl" lang="ar">
    <head>
      <meta charset="UTF-8">
      <title>لوحة التحكم - رسائل التواصل</title>
      <style>
        body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; direction: rtl; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        h1 { color: #2a8292; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; border: 1px solid #ddd; text-align: right; }
        th { background-color: #2a8292; color: white; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .status-new { color: #ff9800; font-weight: bold; }
        .status-read { color: #4caf50; font-weight: bold; }
        .status-replied { color: #2196f3; font-weight: bold; }
        .nav { text-align: center; margin-top: 20px; }
        .nav a { padding: 10px 20px; margin: 0 5px; background: #2a8292; color: white; text-decoration: none; border-radius: 5px; }
        .nav a:hover { background: #1f6272; }
        .empty { text-align: center; color: #999; padding: 40px; }
        .message { max-width: 300px; white-space: pre-wrap; word-wrap: break-word; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>لوحة التحكم - رسائل التواصل</h1>
        <div class="nav">
          <a href="/admin/bookings">حجوزات الغرف</a>
          <a href="/admin/event-bookings">حجوزات المناسبات</a>
          <a href="/admin/contacts">رسائل التواصل</a>
        </div>
    `;

    if (contacts.length === 0) {
      html += '<div class="empty">لا توجد رسائل حتى الآن</div>';
    } else {
      html += `
        <table>
          <thead>
            <tr>
              <th>الاسم</th>
              <th>البريد الإلكتروني</th>
              <th>الهاتف</th>
              <th>الموضوع</th>
              <th>الرسالة</th>
              <th>الحالة</th>
              <th>التاريخ</th>
            </tr>
          </thead>
          <tbody>
      `;
      
      contacts.forEach(contact => {
        const status = `status-${contact.status}`;
        const createdAt = new Date(contact.createdAt).toLocaleDateString('ar-SA');
        
        html += `
          <tr>
            <td>${contact.fullName}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>${contact.subject || '-'}</td>
            <td class="message">${contact.message}</td>
            <td class="${status}">${contact.status}</td>
            <td>${createdAt}</td>
          </tr>
        `;
      });

      html += `
          </tbody>
        </table>
      `;
    }

    html += `
      </div>
    </body>
    </html>
    `;

    res.send(html);
  } catch (error) {
    next(error);
  }
};
