import React from 'react'
import './NameContainer.css'
import AboutMeIcon from '../../Home/assets/AboutMeIcon.svg';
const NameContainer = () => {
  return (
    <div className='nameDiv'>
            <img src={AboutMeIcon} alt="About Me Icon" className="icon" width={50} height={80} />
            <div style={{display: 'flex', alignItems: 'end', justifyContent: 'end',fontSize: '35px', fontWeight: 'bold', marginLeft: '10px'}}>
      Marikala    
            </div>
    </div>
    
  )
}

export default NameContainer