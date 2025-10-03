import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { Autoplay, Pagination } from "swiper/modules";

const HeaderDisplay = () => {
  const imagesData = [
    "poster8.jpg",
    "poster7.jpg",
    "poster6.jpg",
    "poster4.jpg",
    "poster5.jpg",
    "poster3.jpg",
    // "poster2.jpg",
    // "poster1.jpg",
  ];

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={10}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="my-4 md:my-10 mx-auto w-[93vw]"
    >
      {imagesData.map((img) => (
        <SwiperSlide key={img}>
          <img
            src={img}
            loading="lazy"
            className="object-cover w-full aspect-[16/9] rounded-xl"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeaderDisplay;

// import React from "react";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// const HeaderDisplay = () => {
//   const imagesData = [
//     "poster8.jpg",
//     "poster7.jpg",
//     "poster6.jpg",
//     "poster4.jpg",
//     "poster5.jpg",
//     "poster3.jpg",
//     "poster2.jpg",
//     "poster1.jpg",

//   ];

//   return (
//     <Carousel className="my-10 mx-auto w-[93vw] overflow-x-clip sm:overflow-visible">
//       <CarouselContent>
//         {imagesData.map((image) => (
//           <CarouselItem key={image}>
//             <img
//               src={image}
//               loading="lazy"
//               className="object-cover w-full aspect-[16/9] rounded-xl"
//             />
//           </CarouselItem>
//         ))}
//       </CarouselContent>
//       <CarouselPrevious />
//       <CarouselNext />
//     </Carousel>
//   );
// };

// export default HeaderDisplay;
