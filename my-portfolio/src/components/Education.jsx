import React from 'react';

function Education() {
  return (
    <>
      <h2 className="section-title mt-5">Education Journey</h2>
      <div className="timeline">
        <div className="timeline-container timeline-left">
          <div className="timeline-content education-card">
            <span className="date">2021 – Present</span>
            <h4 className="institution-title gradient-text-purple">Bachelor of Technology</h4>
            <h5 className="major-title">Computer Science Engineering</h5>
            <p className="school-name mb-1">Malla Reddy University, Hyderabad</p>
            <p className="mb-0 grade-badge"><strong>CGPA:</strong> 8.73 / 10</p>
          </div>
        </div>

        <div className="timeline-container timeline-right">
          <div className="timeline-content education-card">
            <span className="date">2019 – 2021</span>
            <h4 className="institution-title gradient-text-blue">Intermediate (Senior Secondary)</h4>
            <h5 className="major-title">MPC (Mathematics, Physics, Chemistry)</h5>
            <p className="school-name mb-1">Sri Gayatri Junior College, Telangana</p>
            <p className="mb-0 grade-badge"><strong>Percentage:</strong> 93.4%</p>
          </div>
        </div>

        <div className="timeline-container timeline-left">
          <div className="timeline-content education-card">
            <span className="date">2018 – 2019</span>
            <h4 className="institution-title gradient-text-purple">Secondary Education</h4>
            <h5 className="major-title">General Curriculum</h5>
            <p className="school-name mb-1">Sri Vaishnavi School, Telangana</p>
            <p className="mb-0 grade-badge"><strong>Percentage:</strong> 100%</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;