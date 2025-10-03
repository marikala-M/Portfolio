import React from 'react'
import './Home.css'
import HomeHeader from './HomeHeader'
import NameContainer from './NameContainer'
import FontOverlayContainer from './FontOverlayContainer'

const Home = () => {
  return (
    <div className='homeConatiner'> 
        <div className='homeContent'>
             <div>
            <HomeHeader />
        </div>
        <div className='nameContainer'>
        <NameContainer />
        </div>
        <div className='homeImage'>
            <FontOverlayContainer />
        </div>
    
        </div>
    </div>
  )
}

export default Home