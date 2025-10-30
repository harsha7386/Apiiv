// Shared storage utility that works across ports
const STORAGE_KEY = 'apiiv_inquiries';

export const saveInquiry = async (inquiry) => {
  try {
    const inquiries = getInquiries();
    const newInquiry = {
      ...inquiry,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      status: 'new'
    };
    
    inquiries.push(newInquiry);
    
    // Save to both localStorage and sessionStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
    
    // Broadcast to other tabs/ports
    window.dispatchEvent(new CustomEvent('inquiryAdded', { detail: newInquiry }));
    
    console.log('Inquiry saved:', newInquiry.name);
    return newInquiry;
  } catch (error) {
    console.error('Error saving inquiry:', error);
    throw error;
  }
};

export const getInquiries = () => {
  try {
    let data = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading inquiries:', error);
    return [];
  }
};