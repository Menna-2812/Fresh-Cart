import React from 'react'
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import Image from 'next/image';
import { Brand } from '@/types/brand.type';
type BrandCardProps = {
  brand: Brand;
  onClick?: () => void;
};
const BrandCard = ({ brand, onClick }: BrandCardProps) => {
  return (
    <div className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-3'>
      <div className="inner">
        <Card onClick={onClick} className='hover:shadow-[1px_1px_10px_#4fa74f] mb-4'>

          <CardHeader>
            <Image width={500} height={700} src={brand.image} alt="" className='w-full h-[200px]' />
          </CardHeader>
          <CardContent className='mt-4'>
            <p className='mb-1 text-lg text-center font-semibold'>{brand.name}</p>
          </CardContent>

        </Card>
      </div>
    </div>
  )
}

export default BrandCard