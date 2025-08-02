import Button from "./Button"
import charge1 from '../assets/charge1.svg'
import charge2 from '../assets/charge2.svg'


export default function ChargeDiv(){
        return(
            <>
            <div className="charge container">
                <div className="charge-caption">
                    <h1>Find Your Charge</h1>
                    <p>View the network of Tesla Superchargers and Destination Chargers available near you.</p>
                    <Button placeholder="View Network" />
                    <Button placeholder="Learn More" />

                </div>

                <div className="charge-stats">
                    <div className="superchargers-container">
                        <div className="top">
                            <h1>32,195</h1>
                            <img src={charge1}  className="svg"/>
                        </div>
                        
                        <p>Superchargers</p>
                    </div>

                    <div className="destination-container">
                        <div className="top">
                            <h1>10,430</h1> <img src={charge2}  className="svg"/>
                        </div>
                        
                        <p>Destination Chargers</p>

                    </div>

                </div>
            </div>
            
            
            </>
        )





}