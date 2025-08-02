import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import card6 from '../assets/card-6.avif';
import card7 from '../assets/card-7.avif';
import card8 from '../assets/card-8.avif';
import card9 from '../assets/card-9.avif';
import Card from './Card';

import { Navigation, Pagination } from 'swiper/modules';

export default function Carousel2() {
  const cardDetails = [
    {
      name: 'Solar Panels',
      caption: 'Use Solar Energy to Power Your Home and Charge Your Tesla',
      img: card6
    },
     {
      name: 'Powerwall',
      caption: 'Keep Your Lights On During Outages',
      img: card7
    },
     {
      name: 'Solar Roof',
      caption: 'Generate Clean Energy With Your Roof',
      img: card8
    },
     {
      name: 'Megapack',
      caption: 'Massive Batteries for Massive Energy Support',
      img: card9
    }

  ]

  return (
    <div className="carousel-wrapper container">
      <Swiper
        modules={[Navigation, Pagination]}
        loop={true}
        spaceBetween={25}
        slidesPerView={1}
       
        pagination={{ clickable: true }}
        breakpoints={{
          700:{
            slidesPerView:1
          },
          900: {
            slidesPerView: 1.2,
          },
          1200: {
            slidesPerView: 1.5,
          },
          1500:{
            slidesPerView: 2.3
          }
        }}
      >
        

        { 
          cardDetails.map((car, i)=>(
            <SwiperSlide key={i}>
              <Card 
                image = {car.img}
                carName={car.name}
                carCaption={car.caption}
                btnCaption2='Learn More'
                 />
                
              
            </SwiperSlide>

          ))
        } 

         
        


      </Swiper>
     
    </div>
  );
}