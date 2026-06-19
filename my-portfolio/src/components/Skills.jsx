import React from 'react';

const skillsData = {
  "Programming Languages": {
    icon: "bi-code-slash",
    list: ["Java", "Python", "R-Language", "JavaScript"]
  },
  "Web Development": {
    icon: "bi-globe",
    list: ["HTML", "CSS", "JavaScript", "Bootstrap", "React JS", "Node.js", "Express.js"]
  },
  "Database Management": {
    icon: "bi-database-fill",
    list: ["MySQL", "MongoDB", "Cloudinary"]
  },
  "Data Analysis & Visualization": {
    icon: "bi-bar-chart-fill",
    list: ["Power BI", "Data Visualization techniques", "Data Analysis"]
  },
  "Soft Skills": {
    icon: "bi-person-workspace",
    list: ["Leadership", "Writing", "Public Speaking", "Time Management"]
  }
};

function Skills() {
  return (
    <>
      <h2 className="section-title">Skills &amp; Expertise</h2>
      <div className="row g-4 justify-content-center">
        {Object.entries(skillsData).map(([category, { icon, list }]) => (
          <div className="col-md-6 col-lg-4" key={category}>
            <div className="custom-card skill-card h-100">
              <div className="d-flex align-items-center mb-3">
                <div className="skill-icon-wrapper me-3">
                  <i className={`bi ${icon} fs-4`}></i>
                </div>
                <h5 className="mb-0 skill-category-title">{category}</h5>
              </div>
              <div className="skill-tags-container">
                {list.map(skill => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Skills;