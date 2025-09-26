import React from 'react'
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import Link from 'next/link';
import Image from 'next/image';
import { Product } from './../../../types/product.type';
import AddToCartBtn from '../AddToCartBtn/AddToCartBtn';
import AddToWishlistBtn from '../AddToWishlistBtn/AddToWishlistBtn';

const HomeCard = ({ product }: { product: Product }) => {
  return (
    <div className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 p-3'>
      <div className="inner">
        <Card>
          <Link href={`/productDetails/${product.id}`}>
            <CardHeader>
              <Image width={500} height={700} src={product.imageCover} alt="" />
            </CardHeader>
            <CardContent>
              <p className='text-green-500 mb-1'>{product.category.name}</p>
              <p className='line-clamp-1'>{product.title}</p>
            </CardContent>
            <CardFooter>
              <div className="w-full flex justify-between items-center">
                <p>{product.price} EGP</p>
                <p>
                  <i className="fa-solid fa-star text-yellow-400 pr-2"></i>
                  {product.ratingsAverage}
                </p>
              </div>
            </CardFooter>
          </Link>
          <div className='mx-auto w-[90%] flex items-center'>
            <div className='w-2/3 mx-auto text-center'>
              <AddToCartBtn id={product.id} />
            </div>
            <div className='w-1/3 text-center'>
              <AddToWishlistBtn id={product.id} />
            </div>
          </div>

        </Card>
      </div>
    </div>
  )
}

export default HomeCard
