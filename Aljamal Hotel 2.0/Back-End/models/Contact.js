// Mock Contact model
class Contact {
  static data = [];
  
  static create(contactData) {
    const contact = {
      _id: Date.now().toString(),
      ...contactData,
      status: 'new',
      createdAt: new Date()
    };
    this.data.push(contact);
    return contact;
  }
  
  static find() {
    return this.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
}

module.exports = Contact;
