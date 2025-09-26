"use client";
import React from "react";
import banar1 from "./../../../../public/assets/screens/slider/grocery-banner.png";
import banar2 from "./../../../../public/assets/screens/slider/grocery-banner-2.jpeg";
import sliderImg1 from "./../../../../public/assets/screens/slider/slider-image-1.jpeg";
import sliderImg2 from "./../../../../public/assets/screens/slider/slider-image-2.jpeg";
import sliderImg3 from "./../../../../public/assets/screens/slider/slider-image-3.jpeg";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const MainSlider = () => {
    return (
        <div className="mb-10 flex">
            <div className="w-2/3 relative">
                <Swiper spaceBetween={0} slidesPerView={1} loop={true} navigation={true} modules={[Navigation]}
                className="
              [&_.swiper-button-next]:!text-gray-400 
              [&_.swiper-button-prev]:!text-gray-400 
                [&_.swiper-button-next::after]:!text-[24px] 
                [&_.swiper-button-prev::after]:!text-[24px] 
                [&_.swiper-button-next::after]:!font-bold 
                [&_.swiper-button-prev::after]:!font-bold">
                    <SwiperSlide>
                        <Image src={sliderImg1} alt="" className="h-[400px] w-full object-cover" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <Image src={sliderImg2} alt="" className="h-[400px] w-full object-cover" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <Image src={sliderImg3} alt="" className="h-[400px] w-full object-cover" />
                    </SwiperSlide>
                </Swiper>
            </div>
            <div className="w-1/3 flex flex-col">
                <Image src={banar1} alt="" className="h-[200px] w-full object-cover" />
                <Image src={banar2} alt="" className="h-[200px] w-full object-cover" />
            </div>
        </div>
    );
};

export default MainSlider;
