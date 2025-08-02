import { NavLink } from "react-router-dom"

export default function Footer(){

    let links = [
        'Tesla © 2025', 'Privacy & Legal','Contact','News', 'Get Updates','Locations','Learn'
    ]
    return(
        <>
        <div className="footer container">
            <p>1 Model S and Model X included only when purchased through inventory and must be model year 2025. Frost Blue Metallic excluded. New vehicles and U.S. only. Subject to availability. The cost of the color upgrade will be removed from the final price prior to delivery.</p>
            <p>2 Model X All-Wheel Drive starts at $91,630. Price includes Destination and Order Fees but exclude taxes and other fees. Subject to change. Vehicle shown has upgrades that will increase the price.</p>
            <p>3 Model S All-Wheel Drive starts at $86,630. Price includes Destination and Order Fees but exclude taxes and other fees. Subject to change. Vehicle shown has upgrades that will increase the price</p>

            <div className="footer-links">
               {
                links.map((link)=>(<a key={link}>{link}</a>))
               }
        
            </div>
        </div>

        </>
    )
}