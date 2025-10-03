import React from 'react';
import './ProjectPreview.css';

interface ProjectPreviewProps {
  image: string;
  onClose: () => void;
}

const ProjectPreview: React.FC<ProjectPreviewProps> = ({ image, onClose }) => {
  return (
    <div className="project-preview-overlay" onClick={onClose}>
      <div className="project-preview-content">
        <img src={image} alt="Project Preview" />
      </div>
    </div>
  );
};

export default ProjectPreview;