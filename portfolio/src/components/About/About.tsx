import React from "react";
import "./About.css";
import TextComponent from "../Home/components/TextComponent";
import png from '../Home/assets/ContactImage.svg'
import SearchIcon from '/home/sharan/Downloads/port-folio/portfolio/src/components/Resume/assets/SearchIcons.svg'
const About: React.FC = () => {
  return (
    <div style={{ scrollMarginTop: "6rem" }} id="about">
    <section className="about">
      {/* Left Section: Image + Contact */}
      <div className="about-left">
        <div className="about-image-wrapper">
          <img
            src={png} 
            alt="Marikala"
            className="about-image"
          />
        </div>
      </div>

      {/* Right Section: Text */}
      <div className="about-right">
        <div className="greetingText">
          <TextComponent
          text="HELLO,"
          fontSize="5rem"
          variant="shadow"
          fillColor="black"
          shadowColor="rgba(0,0,0,0.25)"
          shadowOffset="6px 4px"
        />
        </div>
        
        <div className="nameText">
          <TextComponent
          text="I'M MARIKALA!"
          fontSize="4rem"
          variant="shadow"
          fillColor="black"
          shadowColor="rgba(0,0,0,0.25)"
          shadowOffset="6px 4px"
        />
        </div>
        

        <p className="about-description">
          I’m a self-taught designer with a background in Computer Science and
          Engineering (B.E), combining technical knowledge with creative design
          skills.
        </p>

        <a
          href="https://www.linkedin.com/in/marikala-m-117a8b239?utm_source=shared-utm_campaign=share_via-utm_content=profile-utm_medium=andriod_app"
          target="_blank"
          rel="noopener noreferrer"
          className="about-link"
        >
          <img src={SearchIcon} alt="Education Icon" className="icon" />
          LinkedIn Profile
        </a>
      </div>
    </section>
    
    </div>
  );
};

export default About;
