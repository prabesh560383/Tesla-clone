

import Button from "./Button"
export default function Card({
    image,
    topLabel = '',
    carName,
    carCaption = '',
    btnCaption1 = 'Order Now',
    btnCaption2 = 'View Inventory',
    isVideo = false,
    videoSrc = '',
    className = ''
}){

    let style = {
        backgroundImage: `url(${image})` 
    }
    return(
        <div className="card" style={isVideo ? undefined : style}>
            {
                isVideo 
                    ? ( <video autoPlay muted loop playsInline>
                            <source src={videoSrc} />
                        </video>
                )
                    : null
            }

            <div className="card-label">
                <p>{topLabel}</p>
                </div>

                        <div className="cardCaption">
                            <h1>{carName}</h1>
                            <p className={className}>{carCaption}</p>
                            <div className="btns">
                                <Button placeholder={btnCaption1} color = 'white'/>
                                <Button placeholder={btnCaption2} color = 'black'/>
            
                            </div>
                        </div>

        </div>
    )
}