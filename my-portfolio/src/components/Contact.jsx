import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ message: '', type: '' });

  const { name, email, message } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setStatus({ message: '', type: '' });
    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const res = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' }); // Clear form
        setStatus({ message: 'Your message has been sent successfully!', type: 'success' });
        // Automatically clear status message after 6 seconds
        setTimeout(() => {
          setStatus({ message: '', type: '' });
        }, 6000);
      } else {
        const errMsg = data.msg || 'Something went wrong.';
        alert(`Error: ${errMsg}`);
        setStatus({ message: `Error: ${errMsg}`, type: 'error' });
      }
    } catch (err) {
      console.error(err);
      alert('Server error. Please try again later.');
      setStatus({ message: 'Server error. Please try again later.', type: 'error' });
    }
  };

  return (
    <>
      <h2 className="section-title">Let's Connect</h2>
      <div className="row">
        <div className="col-md-5 mb-4">
          <div className="custom-card h-100 d-flex flex-column justify-content-center text-center p-4">
            <h4 className="gradient-text mb-3">Get In Touch</h4>
            <p className="text-muted mb-4">I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.</p>
            
            <div className="contact-info-list text-start ps-3 mb-4">
              <div className="d-flex align-items-center mb-3">
                <div className="contact-mini-icon me-3">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <div>
                  <small className="text-muted d-block">Email</small>
                  <a href="mailto:harshasree2809@gmail.com" className="contact-link">harshasree2809@gmail.com</a>
                </div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <div className="contact-mini-icon me-3">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <div>
                  <small className="text-muted d-block">Phone</small>
                  <a href="tel:+919346226395" className="contact-link">+91 9346226395</a>
                </div>
              </div>

              <div className="d-flex align-items-center mb-3">
                <div className="contact-mini-icon me-3">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div>
                  <small className="text-muted d-block">Location</small>
                  <span className="text-light">Hyderabad, Telangana, India</span>
                </div>
              </div>
            </div>

            <div className="d-flex gap-3 justify-content-center mt-2">
              <a href="https://github.com/harshasree2809/" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                <i className="bi bi-github"></i>
              </a>
              <a href="https://www.linkedin.com/in/harshu28/" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-7">
          <div className="custom-card">
            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <input type="text" className="form-control custom-input" placeholder="Your Name" name="name" value={name} onChange={onChange} required />
              </div>
              <div className="mb-3">
                <input type="email" className="form-control custom-input" placeholder="Your Email" name="email" value={email} onChange={onChange} required />
              </div>
              <div className="mb-3">
                <textarea className="form-control custom-input" rows="5" placeholder="Your Message" name="message" value={message} onChange={onChange} required></textarea>
              </div>
              <button type="submit" className="btn btn-lg project-btn-primary w-100">
                <i className="bi bi-send-fill me-2"></i> Send Message
              </button>
            </form>
            {status.message && (
              <div className={`mt-3 p-3 rounded text-center contact-status-msg ${status.type === 'success' ? 'status-success' : 'status-error'}`}>
                <i className={`bi bi-${status.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'} me-2`}></i>
                {status.message}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;