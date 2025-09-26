import getSingleProduct from '@/apis/singleProducts'
import React from 'react'
import Image from 'next/image'
import AddToCartBtn from '@/app/_Components/AddToCartBtn/AddToCartBtn'
import { Metadata } from "next";

type Props = {
  params: { id: string };
};

export function generateMetadata({ params }: Props): Metadata {
  return {
    title: `Product ${params.id} Details`,
  };
}

const ProductDetails = async ({ params }: { params: { id: string } }) => {
  const { id } = await params
  const data = await getSingleProduct(id)

  return (
    <div className='w-full px-5 md:w-[80%] md:px-0 mx-auto my-10 flex items-center flex-col md:flex-row'>
      <div className="w-full md:w-1/3">
        <Image width={700} height={700} src={data.imageCover} alt="" className='w-1/2 md:w-11/12 mx-auto' />
      </div>
      <div className="w-full md:w-2/3 md:m-0 md:pl-0 pl-10">
        <h2 className='text-2xl text-green-500'>{data.title}</h2>
        <p className="mt-5">{data.description}</p>
        <p className="my-3">{data.category.name}</p>
        <div className="w-full flex justify-between items-center mb-5">
          <p>{data.price} EGP</p>
          <p>
            <i className="fa-solid fa-star text-yellow-400 pr-2"></i>
            {data.ratingsAverage}
          </p>
        </div>
        <AddToCartBtn id={data.id} />

      </div>

    </div>
  )
}

export default ProductDetails
