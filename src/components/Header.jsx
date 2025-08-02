import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import teslaLogo from '../assets/logo.png';
import { useState, useEffect } from 'react';
import { faGlobe, faUser, faCircleQuestion, faGreaterThan } from '@fortawesome/free-solid-svg-icons'
export default function Header({isMobileViewOn, viewChanger}){

    

   
    return (
        <>
        <header>
            <nav>
                <div className="logo">
        
                    <img src={teslaLogo} alt="Tesla Logo" />
                </div>

                <div className={isMobileViewOn ? 'desktop-menu show': 'desktop-menu'}> 
                   <a href="#">Shop</a>
                    <a href="#">Shop</a>
                    <a href="#">Vehicles</a>
                    <a href="#">Energy</a>
                    <a href="#">Charging</a>
                    <a href="#">Discover</a>
                    {isMobileViewOn ? <a href="#">Support</a>: ''}
                    <div className='language'>
                            <FontAwesomeIcon icon={faGlobe} size='lg'/>
                            <div className="details">
                                <h2>Australia</h2>
                                <p>English</p>
                            </div>
                    </div>      
                </div>


                <div className= 'nav-icons'>
                    <FontAwesomeIcon icon={faCircleQuestion} size='lg' />
                    <FontAwesomeIcon icon={faGlobe} size='lg'/>
                    <FontAwesomeIcon icon={faUser} size='lg'/>
                </div>
                    {
                        isMobileViewOn
                            ? <h4 className='x' onClick={viewChanger}> x </h4>
                            : <h4 className='hamburger' onClick={viewChanger}>Menu</h4>
                    }
            </nav>
        </header>
        </>
    )
}