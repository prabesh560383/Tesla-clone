import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css';

export default function Map(){
    return(

        <div className="map container" >

       
        <MapContainer  center={[-33.8688, 151.2093]} zoom={13}>
      <TileLayer
  url="https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}{r}.png"
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
/>

      <Marker position={[-33.8688, 151.2093]}>
        <Popup>
          Sydney
        </Popup>
      </Marker>
    </MapContainer>
     </div>
    )
}