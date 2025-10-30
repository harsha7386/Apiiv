// Test data for admin dashboard
const testInquiries = [
  {
    id: Date.now(),
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    company: "Tech Corp",
    message: "Looking for React developers",
    type: "hire",
    timestamp: new Date().toISOString(),
    status: "new"
  },
  {
    id: Date.now() + 1,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "9876543211",
    company: "StartupXYZ",
    message: "Need full-stack developers",
    type: "hire",
    timestamp: new Date().toISOString(),
    status: "new"
  }
];

localStorage.setItem('inquiries', JSON.stringify(testInquiries));
console.log('Test data added to localStorage');