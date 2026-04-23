import React from 'react'
import './NameContainer.css'
import AboutMeIcon from '../../Home/assets/AboutMeIcon.svg';
const NameContainer = () => {
  return (
    <div className='nameDiv'>
            <img src={AboutMeIcon} alt="About Me Icon" className="nameIcon" />
            <div className="nameText">Marikala</div>
    </div>
    
  )
}

export default NameContainer
