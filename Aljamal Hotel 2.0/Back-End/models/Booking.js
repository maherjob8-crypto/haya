// Mock Booking model - stores data in memory
class Booking {
  static data = [];
  
  static create(bookingData) {
    const booking = {
      _id: Date.now().toString(),
      ...bookingData,
      createdAt: new Date()
    };
    this.data.push(booking);
    return booking;
  }
  
  static find() {
    return this.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
}

module.exports = Booking;
