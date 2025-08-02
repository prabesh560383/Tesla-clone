import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import card1 from '../assets/card-1.avif';
import card2 from '../assets/card-2.avif';
import card3 from '../assets/card-3.avif';
import card4 from '../assets/card-4.avif';
import Card from './Card';

import { Navigation, Pagination } from 'swiper/modules';

export default function Carousel() {
  const cardDetails = [
    {
      name: 'Model 3',
      caption: 'Lease From $349/mo',
      label: 'Sports Sedan',
      img: card2
    },
     {
      name: 'Model X',
      caption: 'From $89,990',
      label: 'Luxury SUV',
      img: card3
    },
     {
      name: 'Model S',
      caption: 'From $84,990',
      label: 'Luxury Sedan',
      img: card4
    },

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
                topLabel={car.label}
                carName={car.name}
                carCaption={car.caption}
                className='underline'
                 />
                
              
            </SwiperSlide>

          ))
        } 

         
        


      </Swiper>
     
    </div>
  );
}