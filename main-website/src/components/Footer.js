import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>APIIV Global Solutions</h3>
            <p>Your Trusted Staffing & Recruitment Partner</p>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p><i className="fas fa-envelope"></i> infosolutions@apiiv.in</p>
            <p><i className="fas fa-globe"></i> apiivsolutions@apiiv.com</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 APIIV Global Solutions Private Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;