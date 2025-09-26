"use client"
import React from 'react'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Image from 'next/image';
import { Category } from '@/types/product.type';
type CategoryCardProps = {
  category: Category;
  onClick?: () => void;
};
const CategoryCard = ({ category, onClick }: CategoryCardProps) => {
  return (
    <div className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 p-3'>
      <div className="inner">
        <Card onClick={onClick} className='hover:shadow-[1px_1px_10px_#4fa74f] mb-4 transition-shadow'>

          <CardHeader>
            <Image width={500} height={700} src={category.image} alt="" className='w-full h-[200px]' />
          </CardHeader>
          <CardContent className='mt-4'>
            <p className='text-green-700 mb-1 text-lg text-center font-semibold'>{category.name}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
 


export default CategoryCard
