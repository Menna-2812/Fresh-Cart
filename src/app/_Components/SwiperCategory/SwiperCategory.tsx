"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Image from 'next/image';
import { Category } from './../../../types/product.type';
import { Navigation } from "swiper/modules";

const SwiperCategory = ({ categories }: { categories: Category[] }) => {
  return (
    <div>
      <Swiper spaceBetween={0} slidesPerView={5} loop={true}
        navigation={true} modules={[Navigation]}
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
        className="
              [&_.swiper-button-next]:!text-gray-400 
              [&_.swiper-button-prev]:!text-gray-400 
                [&_.swiper-button-next::after]:!text-[24px] 
                [&_.swiper-button-prev::after]:!text-[24px] 
                [&_.swiper-button-next::after]:!font-bold 
                [&_.swiper-button-prev::after]:!font-bold">
        {categories.map((category: Category, idx: number) =>
          <SwiperSlide key={idx}>
            <Image width={500} height={500} src={category.image} alt="" className='h-[200px] object-cover w-full' />
            <p className="my-3 text-center">{category.name}</p>
          </SwiperSlide>)}

      </Swiper>
    </div>
  )
}

export default SwiperCategory
