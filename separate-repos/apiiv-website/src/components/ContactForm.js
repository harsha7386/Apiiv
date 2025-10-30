import React, { useState } from 'react';
import emailjs from 'emailjs-com';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    type: 'hire' // 'hire' or 'job'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    console.log('=== FORM SUBMIT STARTED ===');
    console.log('Form data being submitted:', formData);
    
    try {
      // Save to localStorage for admin dashboard
      const inquiries = JSON.parse(localStorage.getItem('apiiv_inquiries') || '[]');
      const newInquiry = {
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'new'
      };
      inquiries.push(newInquiry);
      localStorage.setItem('apiiv_inquiries', JSON.stringify(inquiries));
      
      // Send to Java backend
      try {
        const response = await fetch('http://localhost:8080/api/inquiries', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });
        
        if (response.ok) {
          console.log('✅ Data sent to backend successfully');
        } else {
          console.log('❌ Backend error:', response.status);
        }
      } catch (error) {
        console.log('❌ Backend not running, data saved locally only');
      }
      
      // Debug logging
      console.log('=== FORM SUBMISSION DEBUG ===');
      console.log('Form data:', formData);
      console.log('New inquiry:', newInquiry);
      console.log('Total inquiries after save:', inquiries.length);
      console.log('localStorage data:', localStorage.getItem('apiiv_inquiries'));
      console.log('sessionStorage data:', sessionStorage.getItem('apiiv_inquiries'));
      console.log('=== END DEBUG ===');
      console.log('Data saved to localStorage:', newInquiry);
      console.log('All inquiries:', inquiries);

      // Only send email if EmailJS is properly configured
      const serviceId = 'YOUR_SERVICE_ID';
      const templateId = 'YOUR_TEMPLATE_ID';
      const publicKey = 'YOUR_PUBLIC_KEY';
      
      if (serviceId !== 'YOUR_SERVICE_ID' && templateId !== 'YOUR_TEMPLATE_ID' && publicKey !== 'YOUR_PUBLIC_KEY') {
        try {
          await emailjs.send(
            serviceId,
            templateId,
            {
              from_name: formData.name,
              from_email: formData.email,
              phone: formData.phone,
              company: formData.company,
              message: formData.message,
              inquiry_type: formData.type
            },
            publicKey
          );
        } catch (emailError) {
          console.warn('Email sending failed:', emailError);
          // Continue with success even if email fails
        }
      }

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        type: 'hire'
      });
    } catch (error) {
      console.error('=== FORM SUBMIT ERROR ===');
      console.error('Error details:', error);
      setSubmitStatus('error');
    }
    
    setIsSubmitting(false);
    console.log('=== FORM SUBMIT COMPLETED ===');
  };

  return (
    <div className="contact-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>I want to:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="type"
                value="hire"
                checked={formData.type === 'hire'}
                onChange={handleChange}
              />
              Hire Talent
            </label>
            <label>
              <input
                type="radio"
                name="type"
                value="job"
                checked={formData.type === 'job'}
                onChange={handleChange}
              />
              Find a Job
            </label>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Full Name *"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address *"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <textarea
            name="message"
            placeholder="Tell us about your requirements..."
            value={formData.message}
            onChange={handleChange}
            rows="4"
          ></textarea>
        </div>

        <button type="submit" disabled={isSubmitting} className="submit-btn">
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>

        {submitStatus === 'success' && (
          <div className="success-message">
            Thank you! Your request has been submitted successfully. Our team will contact you soon.
          </div>
        )}
        
        {submitStatus === 'error' && (
          <div className="error-message">
            Something went wrong. Please try again.
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;