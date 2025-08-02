import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Carousel from './components/Carousel'
import Button from './components/Button'
import Card from './components/Card'
import x from './assets/offer-1.png'
import y from './assets/offer-2.png'
import TestCard from './components/TestCard'
import videoLink from './assets/video.webm'
import Card5 from './assets/card-5.avif'
import ChargeDiv from './components/ChargeDiv'
import Carousel2 from './components/Carousel2'
import Footer from './components/Footer'
import Map from './components/Map'


import './App.css'

function App() {
  let [mobileView, setMobileView] = useState(false)

  const toggleMobileView = ()=>setMobileView(prev=>!prev)

   useEffect(() => {
          const handleResize = () => {
              if (window.innerWidth > 900 && mobileView) {
                  setMobileView(false);
              }
             
          };
  
          window.addEventListener('resize', handleResize);
  
          // Cleanup on unmount
          return () => window.removeEventListener('resize', handleResize);
      }, [mobileView]);

      console.log('app rendered')
 
  return (
    <>
     <Header isMobileViewOn={mobileView} viewChanger = {toggleMobileView}/>
     <Hero isMobileViewOn = {mobileView}/>
     <Carousel/>
     <section className='offers container'>
      <div className="offer">

        <div className="left">
          <h1>American Heroes</h1>
          <p>$1,000 off for military, first responders, teachers and students.</p>
          <Button color = 'black-w' placeholder='Verify Now'/>
        </div>

        <div className="right">
          <img src={x} alt="" srcset="" />
        </div>

      </div>

      <div className="offer">
        <div className="left">
          <h1>New Feature: In-Car AI</h1>
          <p>Grok is now available.</p>
          <Button color = 'black-w'  placeholder='Learn More'/>
        </div>
        <div className="right">
          <img src={y} alt="" srcset="" />
        </div>
      </div>
     </section>

     <section className='features container'>
      <Card 
        videoSrc= {videoLink} 
        isVideo = {true}
        carName='Full Self-Driving (Supervised)'
        btnCaption1='Demo Driver'
        btnCaption2='Learn More'
        />
      <Card 
        image={Card5} 
        carName={`World's First Autonomous Car Delivery`} 
        btnCaption1='Watch Now'/>
      
     </section>
    <Map />
     <ChargeDiv />
     <Carousel2 />
    <Footer />

    
    
       
    </>
  )
}

export default App
