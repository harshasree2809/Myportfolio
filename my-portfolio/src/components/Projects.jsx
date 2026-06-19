import React from 'react';

const projectsList = [
  {
    title: "HarSri Editions - MERN Stack Reading Platform",
    description: "Developed a full-stack digital reading platform featuring a daily reading calendar, mood-based book discovery, and an admin dashboard. Implemented user authentication, Cloudinary file storage, and a robust PDF reader functionality.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Cloudinary", "PDF.js"],
    icon: "bi-book-half",
    links: {
      demo: "https://harsrieditions.example.com", // Placeholder live demo
      github: "https://github.com/harshasree2809/HarSri-Editions"
    }
  },
  {
    title: "ChatFriend - Real Time Messaging Application",
    description: "Built a real-time messaging platform supporting secure one-to-one and group conversations. Created scalable backend REST APIs for user authentication, conversation management, and designed optimized database schemas for efficient message retrieval.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "JSON Web Tokens"],
    icon: "bi-chat-fill",
    links: {
      demo: "#",
      github: "https://github.com/harshasree2809/ChatFriend"
    }
  },
  {
    title: "HireMeow - Job Portal Application",
    description: "Created a robust job portal application featuring structured systems for job posting, advanced job searching, and candidate management. Designed modular backend services to enable efficient data flow and optimized indexing.",
    tags: ["Java", "Spring Boot", "MongoDB", "REST APIs", "Maven"],
    icon: "bi-briefcase-fill",
    links: {
      demo: "#",
      github: "https://github.com/harshasree2809/HireMeow"
    }
  }
];

function Projects() {
  return (
    <>
      <h2 className="section-title">Featured Projects</h2>
      <div className="row g-4">
        {projectsList.map((project, index) => (
          <div className="col-lg-4 col-md-6" key={index}>
            <div className="custom-card project-card h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="project-icon-header mb-3">
                  <div className="project-icon-glow">
                    <i className={`bi ${project.icon} fs-3`}></i>
                  </div>
                </div>
                <h4 className="project-title mb-3">{project.title}</h4>
                <p className="project-description text-muted mb-4">{project.description}</p>
              </div>
              <div>
                <div className="project-tags mb-4">
                  {project.tags.map(tag => (
                    <span className="skill-tag project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links d-flex gap-2">
                  {project.title.includes("HarSri Editions") && (
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-light flex-grow-1">
                      <i className="bi bi-box-arrow-up-right me-1"></i> Live Demo
                    </a>
                  )}
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-sm project-btn-primary flex-grow-1">
                    <i className="bi bi-github me-1"></i> Source Code
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Projects;