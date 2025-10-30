// Simple data sync between ports
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

let inquiries = [];

// Load existing data
try {
  if (fs.existsSync('inquiries.json')) {
    inquiries = JSON.parse(fs.readFileSync('inquiries.json', 'utf8'));
  }
} catch (e) {}

// Get all inquiries
app.get('/api/inquiries', (req, res) => {
  res.json(inquiries);
});

// Add new inquiry
app.post('/api/inquiries', (req, res) => {
  const newInquiry = {
    ...req.body,
    id: Date.now(),
    timestamp: new Date().toISOString(),
    status: 'new'
  };
  
  inquiries.push(newInquiry);
  
  // Save to file
  fs.writeFileSync('inquiries.json', JSON.stringify(inquiries, null, 2));
  
  console.log('New inquiry saved:', newInquiry.name);
  res.json({ success: true });
});

app.listen(3002, () => {
  console.log('Data sync server running on http://localhost:3002');
});