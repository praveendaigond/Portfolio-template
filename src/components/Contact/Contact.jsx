import { useState } from 'react';
import './Contact.css';

const Contact = ({ userData }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's work together!</h3>
            <p>
              I'm always interested in hearing about new projects and opportunities. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>{userData.email || 'your.email@example.com'}</p>
                </div>
              </div>
              {userData.phone && (
                <div className="contact-item">
                  <span className="icon">📱</span>
                  <div>
                    <h4>Phone</h4>
                    <p>{userData.phone}</p>
                  </div>
                </div>
              )}
              {userData.location && (
                <div className="contact-item">
                  <span className="icon">📍</span>
                  <div>
                    <h4>Location</h4>
                    <p>{userData.location}</p>
                  </div>
                </div>
              )}
            </div>
            <div className="social-links">
              {userData.github && <a href={userData.github} target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>}
              {userData.linkedin && <a href={userData.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>}
              {userData.twitter && <a href={userData.twitter} target="_blank" rel="noopener noreferrer" className="social-link">Twitter</a>}
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;