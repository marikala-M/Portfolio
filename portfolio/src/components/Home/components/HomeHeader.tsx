import React from 'react';
import './HomeHeader.css';
import AboutMeIcon from '../assets/AboutMeIcon.svg';
import ResumeIcon from '../assets/ResumeIcon.svg';
import ProjectsIcon from '../assets/ProjectsIcon.svg';

const HomeHeader = () => {
  return (
    <div className='homeTitle'>
      <a href="#about" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className='aboutMeTitle'>
          About Me
          <img src={AboutMeIcon} alt="About Me Icon" className="icon" />
        </div>
      </a>
      <a href="#resume" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className='resumeTitle'>
          Resume
          <img src={ResumeIcon} alt="Resume Icon" className="icon" />
        </div>
      </a>
      <a href="#projects" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className='projectsTitle'>
          Projects
          <img src={ProjectsIcon} alt="Projects Icon" className="icon" />
        </div>
      </a>
    </div>
  );
};

export default HomeHeader;
