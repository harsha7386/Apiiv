import React from 'react';
import ContactForm from '../components/ContactForm';
import StatsSection from '../components/StatsSection';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Professional team" className="hero-bg-image" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">

            <h1>APIIV Global Solutions Private Limited — Your Trusted Staffing & Recruitment Partner in India</h1>
            <h2>Connecting Top Talent with Growing Businesses. Faster. Smarter. Better.</h2>
            <p>At APIIV Global Solutions, we specialize in IT and Non-IT staffing, contract hiring, and project-based recruitment for businesses across India and beyond.</p>
            <p>We combine speed, precision, and transparency to deliver job-ready professionals who help companies scale fast and stay competitive.</p>
            <div className="cta-buttons">
              <a href="#contact" className="btn btn-primary">
                <i className="fas fa-users"></i>
                Hire Top Talent
              </a>
              <a href="#contact" className="btn btn-secondary">
                <i className="fas fa-rocket"></i>
                Join the Talent Network
              </a>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About APIIV Global Solutions</h2>
          
          <div className="about-content">
            <div className="about-text">
              <h3>Who We Are</h3>
              <p>A new-generation staffing company redefining how hiring gets done.</p>
              <p>At APIIV Global Solutions Private Limited, we believe great teams build great businesses. We're not a traditional staffing agency — we're a growth partner helping clients build scalable, future-ready teams through agile hiring and deep domain understanding.</p>
              <p>Our approach combines human insight + technology to ensure every hire is a perfect match — culturally and technically.</p>
            </div>
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Professional meeting" />
            </div>
            
            <div className="strengths">
              <h3>Our Core Strengths</h3>
              <div className="strengths-grid">
                <div className="strength-item">
                  <i className="fas fa-bolt"></i>
                  <h4>Speed with Accuracy</h4>
                  <p>Fast candidate delivery without compromising quality.</p>
                </div>
                <div className="strength-item">
                  <i className="fas fa-comments"></i>
                  <h4>Transparent Communication</h4>
                  <p>You're updated every step of the way.</p>
                </div>
                <div className="strength-item">
                  <i className="fas fa-target"></i>
                  <h4>Client-Centric Model</h4>
                  <p>Custom hiring solutions built around your goals.</p>
                </div>
                <div className="strength-item">
                  <i className="fas fa-users"></i>
                  <h4>Ready Bench of Talent</h4>
                  <p>Skilled professionals available for immediate deployment.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Comprehensive Staffing & Recruitment Solutions</h2>
          <p className="services-subtitle">Hire the right people. Build the right team. Scale the right way.</p>
          
          <div className="services-grid">
            <div className="service-item">
              <i className="fas fa-code"></i>
              <h3>IT Staffing Services</h3>
              <p>We specialize in hiring software developers, QA engineers, DevOps, data analysts, cloud experts, and AI/ML professionals for short or long-term roles.</p>
            </div>
            
            <div className="service-item">
              <i className="fas fa-briefcase"></i>
              <h3>Non-IT Staffing</h3>
              <p>From finance and HR to marketing and operations, we help you build cross-functional teams that drive performance.</p>
            </div>
            
            <div className="service-item">
              <i className="fas fa-handshake"></i>
              <h3>Contract Staffing</h3>
              <p>Flexible staffing solutions for businesses that need on-demand talent without long-term commitments.</p>
            </div>
            
            <div className="service-item">
              <i className="fas fa-user-tie"></i>
              <h3>Permanent Recruitment</h3>
              <p>Hire full-time professionals who align with your company's culture, vision, and long-term goals.</p>
            </div>
            
            <div className="service-item">
              <i className="fas fa-project-diagram"></i>
              <h3>Project-Based Hiring</h3>
              <p>Need an entire team for a new project? We'll onboard project-specific talent in record time.</p>
            </div>
            
            <div className="service-item">
              <i className="fas fa-rocket"></i>
              <h3>Bench Resources</h3>
              <p>Access a ready-to-deploy pool of pre-screened professionals to minimize downtime and boost delivery speed.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose">
        <div className="container">
          <h2>We're Built Different</h2>
          
          <div className="comparison-table">
            <div className="comparison-header">
              <div>Old-School Staffing</div>
              <div>APIIV Global Solutions</div>
            </div>
            <div className="comparison-row">
              <div>Slow, layered hiring</div>
              <div>Fast, tech-enabled process</div>
            </div>
            <div className="comparison-row">
              <div>Generic profiles</div>
              <div>Pre-vetted, skill-matched candidates</div>
            </div>
            <div className="comparison-row">
              <div>Transactional approach</div>
              <div>Long-term partnerships</div>
            </div>
            <div className="comparison-row">
              <div>Hidden fees</div>
              <div>Transparent pricing</div>
            </div>
          </div>
          
          <p className="why-choose-text">We combine the agility of a startup with the reliability of a global partner. We don't just provide manpower — we build workforce ecosystems that help businesses move faster, reduce costs, and improve delivery timelines.</p>
        </div>
      </section>

     
      <section className="job-seekers">
        <div className="container">
          <div className="job-seekers-content">
            <div className="job-seekers-text">
              <h2>Join the APIIV Talent Network</h2>
              <p className="job-seekers-subtitle">Your next big career move starts here.</p>
              
              <p>At APIIV Global Solutions, we don't just find you a job — we connect you to career opportunities that match your skills and ambitions.</p>
              
              <div className="benefits-grid">
                <div className="benefit-item">
                  <i className="fas fa-fast-forward"></i>
                  <h4>Fast-track hiring process</h4>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-key"></i>
                  <h4>Access to exclusive job openings</h4>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-user-graduate"></i>
                  <h4>Personalized guidance and career support</h4>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-gift"></i>
                  <h4>Free registration — zero placement fees</h4>
                </div>
              </div>
            </div>
            <div className="job-seekers-image">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Professional woman" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Clients Say</h2>
          
          <div className="testimonials-grid">
            <div className="testimonial-item">
              <p>"The APIIV team delivered exactly what we needed — fast, professional, and reliable."</p>
              <div className="testimonial-author">
                <strong>Hiring Manager</strong>
                <span>Tech Startup</span>
              </div>
            </div>
            
            <div className="testimonial-item">
              <p>"They helped me get placed in a top firm within a week. Smooth experience!"</p>
              <div className="testimonial-author">
                <strong>Software Engineer</strong>
                <span>Pune</span>
              </div>
            </div>
            
            <div className="testimonial-item">
              <p>"Outstanding service! They understood our requirements perfectly and delivered quality candidates."</p>
              <div className="testimonial-author">
                <strong>HR Director</strong>
                <span>Mumbai</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Let's Build Your Dream Team — Together</h2>
          
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <p>infosolutions@apiiv.in</p>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Location</h4>
                  <p>India</p>
                </div>
              </div>
              
              <div className="contact-item">
                <i className="fas fa-globe"></i>
                <div>
                  <h4>Website</h4>
                  <p>apiivsolutions@apiiv.com</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form-container">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;