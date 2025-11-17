import React, { useState, useEffect } from 'react';
import './index.css';

const App = () => {
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  const ADMIN_PASSWORD = 'apiiv2024admin';

  useEffect(() => {
    // Auto-login for easier access
    setIsAuthenticated(true);
    
    // Removed test data - only show real data from backend
    
    loadInquiries();
    const interval = setInterval(loadInquiries, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const loadInquiries = async () => {
    try {
      // Load from Java backend
      console.log('🔄 Admin dashboard trying to fetch from backend...');
      const response = await fetch('http://3.27.254.33:8080/api/inquiries');
      console.log('📡 Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Admin loading from backend:', data.length, 'inquiries');
        console.log('📊 Backend data:', data);
        setInquiries(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        return;
      } else {
        console.log('❌ Backend response not OK:', response.status, response.statusText);
      }
    } catch (error) {
      console.log('❌ Backend fetch error:', error.message);
      console.log('🔍 Full error:', error);
    }
    
    // No fallback - admin dashboard should only show backend data
    console.log('❌ Backend not available - showing empty list');
    setInquiries([]);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  const updateInquiryStatus = async (id, status) => {
    try {
      const response = await fetch(`http://3.27.254.33:8080/api/inquiries/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status })
      });
      
      if (response.ok) {
        console.log('✅ Status updated in database');
        // Reload data from backend
        loadInquiries();
      } else {
        console.error('❌ Failed to update status');
        alert('Failed to update status');
      }
    } catch (error) {
      console.error('❌ Error updating status:', error);
      alert('Backend not available. Cannot update status.');
    }
  };

  const deleteInquiry = async (id) => {
    if (window.confirm('Delete this inquiry?')) {
      try {
        const response = await fetch(`http://3.27.254.33:8080/api/inquiries/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          console.log('✅ Inquiry deleted from database');
          // Reload data from backend
          loadInquiries();
        } else {
          console.error('❌ Failed to delete inquiry');
          alert('Failed to delete inquiry');
        }
      } catch (error) {
        console.error('❌ Error deleting inquiry:', error);
        alert('Backend not available. Cannot delete inquiry.');
      }
    }
  };

  const filteredInquiries = inquiries.filter(inquiry => {
    if (filter === 'all') return true;
    return inquiry.status === filter;
  });

  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <i className="fas fa-shield-alt"></i>
            <h2>APIIV Admin Access</h2>
            <p>Office Personnel Only</p>
          </div>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <i className="fas fa-lock"></i>
              <input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn">
              <i className="fas fa-sign-in-alt"></i>
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1><i className="fas fa-chart-line"></i> APIIV Admin Dashboard</h1>
            <p>Manage customer inquiries and leads</p>
          </div>
          <button onClick={() => setIsAuthenticated(false)} className="logout-btn">
            <i className="fas fa-sign-out-alt"></i>
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="stat-info">
              <h3>{inquiries.length}</h3>
              <p>Total Inquiries</p>
            </div>
          </div>
          <div className="stat-card new">
            <div className="stat-icon">
              <i className="fas fa-bell"></i>
            </div>
            <div className="stat-info">
              <h3>{inquiries.filter(i => i.status === 'new').length}</h3>
              <p>New</p>
            </div>
          </div>
          <div className="stat-card progress">
            <div className="stat-icon">
              <i className="fas fa-clock"></i>
            </div>
            <div className="stat-info">
              <h3>{inquiries.filter(i => i.status === 'in-progress').length}</h3>
              <p>In Progress</p>
            </div>
          </div>
          <div className="stat-card completed">
            <div className="stat-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <div className="stat-info">
              <h3>{inquiries.filter(i => i.status === 'completed').length}</h3>
              <p>Completed</p>
            </div>
          </div>
        </div>

        <div className="filters-section">
          <div className="filter-buttons">
            {['all', 'new', 'in-progress', 'completed'].map(status => (
              <button 
                key={status}
                className={filter === status ? 'active' : ''}
                onClick={() => setFilter(status)}
              >
                {status === 'all' ? 'All Inquiries' : status.replace('-', ' ').toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="inquiries-section">
          {filteredInquiries.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-inbox"></i>
              <h3>No inquiries found</h3>
              <p>No inquiries match your current filter.</p>
            </div>
          ) : (
            <div className="inquiries-grid">
              {filteredInquiries.map(inquiry => (
                <div key={inquiry.id} className="inquiry-card">
                  <div className="inquiry-header">
                    <div className="inquiry-meta">
                      <h3>{inquiry.name}</h3>
                      <span className={`status-badge ${inquiry.status}`}>
                        {inquiry.status.replace('-', ' ')}
                      </span>
                    </div>
                    <div className="inquiry-date">
                      <i className="fas fa-calendar"></i>
                      {new Date(inquiry.createdAt || inquiry.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className="inquiry-body">
                    <div className="inquiry-details">
                      <div className="detail-item">
                        <i className="fas fa-envelope"></i>
                        <span>{inquiry.email}</span>
                      </div>
                      {inquiry.phone && (
                        <div className="detail-item">
                          <i className="fas fa-phone"></i>
                          <span>{inquiry.phone}</span>
                        </div>
                      )}
                      {inquiry.company && (
                        <div className="detail-item">
                          <i className="fas fa-building"></i>
                          <span>{inquiry.company}</span>
                        </div>
                      )}
                      <div className="detail-item">
                        <i className="fas fa-tag"></i>
                        <span>{inquiry.type === 'hire' ? 'Hire Talent' : 'Find Job'}</span>
                      </div>
                      <div className="detail-item">
                        <i className="fas fa-clock"></i>
                        <span>Updated: {new Date(inquiry.updatedAt || inquiry.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                    
                    {inquiry.message && (
                      <div className="inquiry-message">
                        <i className="fas fa-comment"></i>
                        <p>{inquiry.message}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="inquiry-actions">
                    <select 
                      value={inquiry.status}
                      onChange={(e) => updateInquiryStatus(inquiry.id, e.target.value)}
                      className="status-select"
                    >
                      <option value="new">New</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    
                    <button 
                      onClick={() => deleteInquiry(inquiry.id)}
                      className="delete-btn"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;