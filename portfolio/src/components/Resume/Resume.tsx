import React from "react";
import "./Resume.css";
import TextComponent from "../Home/components/TextComponent";
import Star from './assets/Star.svg';
import EducationIcon from './assets/EducationIcon.svg';


const Resume: React.FC = () => {
  return (
    <section className="resume" id="resume">
      {/* Left Side: Contact + Skills + Languages */}
      <div className="resume-left">
        {/* Contact */}
        <div className="about-contact">
          <div className="about-contact-text">CONTACT</div>
          <div className="about-contact-text">+91 9150122473</div>
          <div className="about-contact-text">marikalaabi@gmail.com</div>
        </div>

        {/* Technical Skills */}
        <div className="skills">
          <div className="section-title">Technical Skills</div>
          <div className="skills-columns">
            <div className="software-skills">
              <div>Software Skills</div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="techText">Figma</div>
                <div className="techText">Sketch</div>
                <div className="techText">MS Office</div>
              </div>
            </div>
            <div className="coding-skills">
              <div>Coding Skills</div>
              <p>Basic knowledge of:</p>
              <div>
                <div>JAVA</div>
                <div>HTML</div>
                <div>CSS</div>
              </div>
              <div className="skill-tags">
                <span>#UI / UX Design</span>
                <span>#Creativity</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Right Side: Education + Experience */}
      <div className="resume-right">
        <div className="education">
           <img src={EducationIcon} alt="Education Icon" className="icon" />
          <TextComponent
            text="Education"
            fontSize="4rem"
            variant="shadow"
            fillColor="#f9a23c"
            shadowColor="rgba(0,0,0,0.2)"
            shadowOffset="10px 6px"
          />
          <div className="timeline">
            <div className="timeline-item">
                      <img src={Star} alt="Star Icon" className="icon" />
              <div className="eduDiv">
                <div className="year">2018 - 2020</div>
                <div style={{ paddingLeft: '1rem' }}>
                  <div className="degree">HSC</div>
                  <div className="school">
                    Tilak Vidhyalaya Higher Secondary School <br />
                    Maths Biology
                  </div>
                </div>
              </div>
            </div>
            <div className="timeline-item" style={{ paddingLeft: "0.4rem" }}>
                      <img src={Star} alt="Star Icon" className="icon" />
              <div className="eduDiv">
                <div className="year">2020 - 2024</div>
                <div style={{ paddingLeft: '1rem' }}>
                  <div className="degree">B.E</div>
                  <div className="school">
                    Peri Institute of Technology - Anna University <br />
                    Computer Science and Engineering
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="resume-watermark">
          {[...Array(2)].map((_, i) => (
            <TextComponent
                key={i}
                text="RESUME"
                fontSize="10rem"
                variant="stroke"
                strokeColor="orange"
                strokeWidth={2}
                fillColor="transparent"
                shadowColor="rgba(0,0,0,0.3)"
                shadowOffset="10px 6px"
              />
          ))}
        </div>

        {/* Experience */}
        <div className="experience">
          <h2 className="section-title-exp">Experience</h2>
          <p>
            <span className="year">Sep 2024 - Jul 2025</span> &nbsp; AR Caller &
            Medical Billing Executive
          </p>
          <div className="skill-tags">
            <span>#Client - handling</span>
            <span>#Communication</span>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Resume;
