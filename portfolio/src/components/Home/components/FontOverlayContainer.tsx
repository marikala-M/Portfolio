import React from 'react';
import './FontOverlayContainer.css';
import TextComponent from './TextComponent';
import icon from '../assets/white-Photoroom 1.png'
const FontOverlayContainer = () => {
  return (
    <div className="container">

      {/* Contact card */}
      <div className="overlayTextContainer">
        <div className="overlayText">
          <div className="numberDiv">+91 9150122473</div>
          <div>marikalaabi@gmail.com</div>
        </div>
      </div>

      <div className="HomeImageText">
        <div className="white-text-container">
            <TextComponent
              text="PORTFOLIO"
              fontSize="clamp(4rem, 10vw, 10rem)"
              mobileFontSize="clamp(3.2rem, 13vw, 4.5rem)"
              variant="shadow"
              fillColor="white"
              shadowColor="rgba(0,0,0,0.3)"
              shadowOffset="19px 6px"
            />
        </div>
        <img src={icon} alt="center" className="centerImage" />

        {/* Repeated orange outline text */}
        <div className="orange-text-container">
            {[...Array(3)].map((_, i) => (
              <TextComponent
                key={i}
                text="PORTFOLIO"
                fontSize="clamp(4rem, 10vw, 10rem)"
                mobileFontSize="clamp(3.2rem, 13vw, 4.5rem)"
                variant="stroke"
                strokeColor="orange"
                strokeWidth={2}
                fillColor="transparent"
                shadowColor="rgba(0,0,0,0.3)"
                shadowOffset="19px 6px"
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default FontOverlayContainer;
