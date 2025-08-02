import hero1 from '../assets/hero-image-1.avif';
import hero2 from '../assets/hero-image 3.avif';
import Button from './Button';
import { useState } from 'react';

export default function Hero({isMobileViewOn}){
    let heroCars = [
        {
            carName: 'Made in America',
            carImage: hero1,
            carCaption: 'Free Red, White or Blue Paint'

        },
        {
            carName: 'Model 3',
            carImage: hero2,
            carCaption: 'From $299/mo for a Limited Time'

        },

    ]

    let [currentHeroIndex, setCurrentHeroIndex] = useState(0)

    let style = {
        backgroundImage: `url(${heroCars[currentHeroIndex].carImage})`,
        zIndex: isMobileViewOn ? -1 : 0    
    }

    function changeHero(){
        if (currentHeroIndex == 0)
        {setCurrentHeroIndex(1)}

        else 
        setCurrentHeroIndex(0)

    }

    
    return(
        <>
        <div className="hero" style={style}>
            <div className="heroCaption">
                <h1>{heroCars[currentHeroIndex].carName}</h1>
                <p>{heroCars[currentHeroIndex].carCaption}</p>
                <div className="btns">
                    <Button placeholder= {
                        currentHeroIndex === 0 
                        ? 'Verify Now'
                        : 'Order Model 3'
                            
                    } color = 'white'/>
                    <Button placeholder='View Inventory' color = 'black'/>

                </div>
                

            </div>
        <button className="hero-btn next" onClick={changeHero}> 
                &gt;
            
        </button>
        <button className='hero-btn prev' onClick={changeHero}>
             &lt;
        </button>
    
            
            
        </div>
        </>
    )
}




 