import React, { useState, useEffect } from "react";
import "./Projects.css";
import TextComponent from "../Home/components/TextComponent";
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

// ✅ Hook for responsive check
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return isMobile;
};

const Projects: React.FC = () => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const isMobile = useIsMobile(); // ✅ check mobile or desktop
  const handlePreviewClick = (image: string) => setPreviewImage(image);
  const handleClosePreview = () => setPreviewImage(null);

  return (
    <section className="projects" id="projects">
      <div style={{ display: "flex" }}>
        {/* Language */}
        <div className="language">
          {isMobile ? (
            <>
              <p>LANGUAGE</p>
              <div>
                <p>English</p>
                <p>Fluent</p>
              </div>
              <div>
                <p>Tamil</p>
                <p>Fluent</p>
              </div>
            </>
          ) : (
            <>
              <TextComponent
                text="LANGUAGE"
                fontSize="3rem"
                variant="shadow"
                fillColor="black"
                shadowColor="rgba(0,0,0,0.19)"
                shadowOffset="3px 4px"
              />
              <div>
                <TextComponent
                  text="English"
                  fontSize="1.5rem"
                  variant="shadow"
                  fillColor="black"
                  shadowColor="rgba(0,0,0,0.19)"
                  shadowOffset="3px 4px"
                />
                <div style={{ textAlign: "left" }}>
                  <TextComponent
                    text="Fluent"
                    fontSize="1rem"
                    variant="shadow"
                    fillColor="black"
                    shadowColor="rgba(0,0,0,0.19)"
                    shadowOffset="3px 4px"
                  />
                </div>
              </div>
              <div>
                <TextComponent
                  text="Tamil"
                  fontSize="1.5rem"
                  variant="shadow"
                  fillColor="black"
                  shadowColor="rgba(0,0,0,0.19)"
                  shadowOffset="3px 4px"
                />
                <div style={{ textAlign: "left" }}>
                  <TextComponent
                    text="Fluent"
                    fontSize="1rem"
                    variant="shadow"
                    fillColor="black"
                    shadowColor="rgba(0,0,0,0.19)"
                    shadowOffset="3px 4px"
                  />
                </div>
              </div>
            </>
          )}
        </div>
<div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <img
    src={HobbyIcon}
    alt="Hobby Icon"
    className="hobbyIcon"
    style={{
      width: isMobile ? "310px" : "550px",  // ✅ Smaller on mobile
      height: "auto",
    }}
  />
</div>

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
