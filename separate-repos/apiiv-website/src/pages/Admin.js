import React, { useState, useEffect } from 'react';

const Admin = () => {
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

 
  const ADMIN_PASSWORD = 'admin123'; 

  useEffect(() => {
    if (isAuthenticated) {
      loadInquiries();
    }
  }, [isAuthenticated]);

  const loadInquiries = () => {
    const stored = JSON.parse(localStorage.getItem('inquiries') || '[]');
    console.log('Loading inquiries from localStorage:', stored);
    setInquiries(stored.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  const updateInquiryStatus = (id, status) => {
    const updated = inquiries.map(inquiry => 
      inquiry.id === id ? { ...inquiry, status } : inquiry
    );
    setInquiries(updated);
    localStorage.setItem('inquiries', JSON.stringify(updated));
  };

  const deleteInquiry = (id) => {
    if (window.confirm('Are you sure you want to delete this inquiry?')) {
      const filtered = inquiries.filter(inquiry => inquiry.id !== id);
      setInquiries(filtered);
      localStorage.setItem('inquiries', JSON.stringify(filtered));
    }
  };

  const filteredInquiries = inquiries.filter(inquiry => {
    if (filter === 'all') return true;
    return inquiry.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return '#e74c3c';
      case 'in-progress': return '#f39c12';
      case 'completed': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="container">
          <div className="login-form">
            <h2>Admin Login</h2>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">Login</button>
            </form>
            <p className="login-hint">Default password: admin123</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <div>
            <button 
              onClick={loadInquiries} 
              className="btn btn-primary"
              style={{ marginRight: '10px' }}
            >
              Refresh
            </button>
            <button 
              onClick={() => {
                const testInquiry = {
                  id: Date.now(),
                  name: 'Test User',
                  email: 'test@example.com',
                  phone: '1234567890',
                  company: 'Test Company',
                  message: 'This is a test inquiry',
                  type: 'hire',
                  timestamp: new Date().toISOString(),
                  status: 'new'
                };
                const existing = JSON.parse(localStorage.getItem('inquiries') || '[]');
                existing.push(testInquiry);
                localStorage.setItem('inquiries', JSON.stringify(existing));
                loadInquiries();
              }} 
              className="btn btn-info"
              style={{ marginRight: '10px' }}
            >
              Add Test Data
            </button>
            <button 
              onClick={() => setIsAuthenticated(false)} 
              className="btn btn-secondary"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>{inquiries.length}</h3>
            <p>Total Inquiries</p>
          </div>
          <div className="stat-card">
            <h3>{inquiries.filter(i => i.status === 'new').length}</h3>
            <p>New</p>
          </div>
          <div className="stat-card">
            <h3>{inquiries.filter(i => i.status === 'in-progress').length}</h3>
            <p>In Progress</p>
          </div>
          <div className="stat-card">
            <h3>{inquiries.filter(i => i.status === 'completed').length}</h3>
            <p>Completed</p>
          </div>
        </div>

        <div className="filters">
          <button 
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'new' ? 'active' : ''}
            onClick={() => setFilter('new')}
          >
            New
          </button>
          <button 
            className={filter === 'in-progress' ? 'active' : ''}
            onClick={() => setFilter('in-progress')}
          >
            In Progress
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <div className="inquiries-list">
          {filteredInquiries.length === 0 ? (
            <div className="no-inquiries">
              <p>No inquiries found.</p>
            </div>
          ) : (
            filteredInquiries.map(inquiry => (
              <div key={inquiry.id} className="inquiry-card">
                <div className="inquiry-header">
                  <div className="inquiry-info">
                    <h3>{inquiry.name}</h3>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(inquiry.status) }}
                    >
                      {inquiry.status}
                    </span>
                  </div>
                  <div className="inquiry-date">
                    {new Date(inquiry.timestamp).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="inquiry-details">
                  <p><strong>Email:</strong> {inquiry.email}</p>
                  <p><strong>Phone:</strong> {inquiry.phone || 'Not provided'}</p>
                  <p><strong>Company:</strong> {inquiry.company || 'Not provided'}</p>
                  <p><strong>Type:</strong> {inquiry.type === 'hire' ? 'Hire Talent' : 'Find Job'}</p>
                  {inquiry.message && (
                    <p><strong>Message:</strong> {inquiry.message}</p>
                  )}
                </div>
                
                <div className="inquiry-actions">
                  <select 
                    value={inquiry.status}
                    onChange={(e) => updateInquiryStatus(inquiry.id, e.target.value)}
                  >
                    <option value="new">New</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  
                  <button 
                    onClick={() => deleteInquiry(inquiry.id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;