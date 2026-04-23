import React, { useState } from "react";
import "./Projects.css";
import ProjectPreview from "./ProjectPreview";
import HobbyIcon from "./assets/HobbyIcon.svg";
import project1 from "./assets/Desktop - 2.svg";
import project2 from "./assets/image 1.svg";
import project3 from "./assets/image 2.svg";
import project4 from "./assets/image 3.svg";
import project5 from "./assets/image 4.svg";
import project6 from "./assets/image 6.svg";

const projects = [
  { id: 1, title: "Donut Animation", image: project1 },
  { id: 2, title: "Meesho UI Design", image: project2 },
  { id: 3, title: "Fabi Product Design", image: project3 },
  { id: 4, title: "Project 4", image: project4 },
  { id: 5, title: "Project 5", image: project5 },
  { id: 6, title: "Project 6", image: project6 },
];

const Projects: React.FC = () => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const handlePreviewClick = (image: string) => setPreviewImage(image);
  const handleClosePreview = () => setPreviewImage(null);

  return (
    <section className="projects" id="projects">
      <div className="projects-top">
        <div className="projects-language">
          <div className="projects-language-title">LANGUAGE</div>
          <div className="projects-language-grid">
            <div className="projects-language-row">
              <div className="projects-language-name">English</div>
              <div className="projects-language-level">Fluent</div>
            </div>
            <div className="projects-language-row">
              <div className="projects-language-name">Tamil</div>
              <div className="projects-language-level">Fluent</div>
            </div>
          </div>
        </div>

        <img src={HobbyIcon} alt="Hobby Icon" className="hobbyIcon" />
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => handlePreviewClick(project.image)}
          >
            <img src={project.image} alt={project.title} />
            <button>{project.title}</button>
          </div>
        ))}
      </div>

      {previewImage && (
        <ProjectPreview image={previewImage} onClose={handleClosePreview} />
      )}
    </section>
  );
};

export default Projects;
