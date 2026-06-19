import React from 'react';

function Experience() {
  return (
    <>
      <h2 className="section-title">Experience &amp; Internships</h2>
      <div className="timeline experience-timeline">
        <div className="timeline-container timeline-center">
          <div className="timeline-content experience-content card-glow">
            <span className="date">Internship</span>
            <h4 className="gradient-text-blue">Infosys Springboard</h4>
            <h5 className="role-title">Virtual Intern</h5>
            <p className="project-subheading mb-3">
              <strong>Domain:</strong> Development of Predictive Transaction Intelligence for BFSI
            </p>
            <ul className="details-list">
              <li>Completed intensive virtual internship program focused on building predictive analytics tools for Banking, Financial Services, and Insurance (BFSI) transactions.</li>
              <li>Worked on multiple technical assignments involving data analysis, visualization, and algorithmic problem-solving approaches.</li>
              <li>Gained deeper insights into transaction intelligence and industry best practices.</li>
            </ul>
            <div className="mt-3">
              <a 
                href="https://example.com/infosys-springboard-certificate" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-sm btn-outline-purple mt-2 certificate-link-btn"
              >
                <i className="bi bi-file-earmark-pdf-fill me-2"></i>View Internship Certificate
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Experience;