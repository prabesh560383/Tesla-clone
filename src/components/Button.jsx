export default function Button({placeholder = 'Order Now', color = 'black'}){

    // let style = {
    //     backgroundColor: color == 'white' ? 'rgb(62, 106, 225)' : 'rgb(238, 238, 238)',     
    //     color: color,
    // }
     function getBackgroundColor(x){
        if (x === 'white') return 'rgb(62, 106, 225)';
        if (x === 'black') return 'rgb(238, 238, 238)';
        if (x === 'black-w') return 'white';
    }

    let style = {
        backgroundColor: getBackgroundColor(color),
        color:color
    }

   
    return(
        <button style={style} className= 'btn'> {placeholder}</button>
    )
}



