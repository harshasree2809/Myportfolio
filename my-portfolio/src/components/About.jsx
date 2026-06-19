import React from 'react';
import profilePlaceholder from '../assets/profile-placeholder.jpeg'; 
//import profilePlaceholder from '../assets/21.jpg'

function About() {
  return (
    <>
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Harsha Sree Munagapati</h1>
          <p className="hero-subtitle">Full Stack Developer &amp; Computer Science Engineer</p>
          <p className="hero-description">Passionate about building scalable software solutions and learning modern technologies</p>
          <div className="mt-4">
            <a href="#projects" className="btn btn-outline-light btn-lg me-3 hero-btn">View My Work</a>
            <a href="#contact" className="btn btn-lg hero-btn-primary">Get In Touch</a>
          </div>
        </div>
      </div>

      <div className="container my-5 py-5">
        <h2 className="section-title">About Me</h2>
        <div className="row align-items-center">
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <div className="profile-img-container">
              <img src={profilePlaceholder} alt="Harsha Sree Munagapati" className="img-fluid rounded-circle profile-img" />
            </div>
          </div>
          <div className="col-md-8">
            <div className="custom-card p-4">
              <h3 className="mb-3 gradient-text">Profile Summary</h3>
              <p className="lead-text">
                I am a Computer Science Engineering student skilled in Full Stack Development with hands-on experience building web applications using React.js, Node.js, Spring Boot and MongoDB.
              </p>
              <p className="lead-text">
                Experienced in developing REST APIs, database-driven applications and responsive user interfaces. I am deeply interested in creating scalable software solutions and learning modern technologies.
              </p>
              <hr className="divider" />
              <h5>Contact Information</h5>
              <div className="row mt-3 contact-grid">
                <div className="col-sm-6 mb-2">
                  <p className="mb-1"><i className="bi bi-envelope-fill me-2 text-primary-purple"></i> <strong>Email</strong></p>
                  <a href="mailto:harshasree2809@gmail.com" className="contact-link">harshasree2809@gmail.com</a>
                </div>
                <div className="col-sm-6 mb-2">
                  <p className="mb-1"><i className="bi bi-telephone-fill me-2 text-primary-purple"></i> <strong>Phone</strong></p>
                  <a href="tel:+919346226395" className="contact-link">+91 9346226395</a>
                </div>
                <div className="col-sm-6 mb-2">
                  <p className="mb-1"><i className="bi bi-geo-alt-fill me-2 text-primary-purple"></i> <strong>Location</strong></p>
                  <span className="contact-link">Hyderabad, Telangana, India</span>
                </div>
              </div>
            </div>
            <div className="mt-4 d-flex gap-4 justify-content-center justify-content-md-start ps-3">
              <a href="https://github.com/harshasree2809/" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                <i className="bi bi-github fs-3"></i>
              </a>
              <a href="https://www.linkedin.com/in/harshu28/" target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                <i className="bi bi-linkedin fs-3"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
