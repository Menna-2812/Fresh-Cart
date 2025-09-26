"use client";
import getAllBrands from '@/apis/allBrands'
import getSingleBrand from '@/apis/singleBrand'
import { Brand } from '@/types/brand.type'
import React, { useEffect, useState } from 'react'
import BrandCard from '@/app/_Components/BrandCard/BrandCard'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card"

const BrandsClient = () => {
  const [brands, setBrands] = useState<Brand[]>([])
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const allBrands: Brand[] = await getAllBrands()
      setBrands(allBrands)
    }
    fetchData()
  }, [])

  const handleBrandClick = async (brand: Brand) => {
    setLoading(true)
    try {
      const singleBrand = await getSingleBrand(brand._id)
      setSelectedBrand(singleBrand)
    } catch (error) {
      console.error("Error fetching brand details:", error)
    } finally {
      setLoading(false)
    }
  }

  const closeModal = () => {
    setSelectedBrand(null)
  }

  return (
    <section className="px-5 md:px-0 my-10 w-full md:w-[80%] mx-auto">
      <h2 className="text-center text-4xl mb-5 text-green-600 font-semibold">
        All Brands
      </h2>
      <div className="flex flex-wrap">
        {brands.map((brand: Brand, idx: number) => (
          <BrandCard
            key={idx}
            brand={brand}
            onClick={() => handleBrandClick(brand)}
          />
        ))}
      </div>

      {selectedBrand && (
        <div className="fixed inset-0 z-50 flex items-center justify-center h-screen">
          <div
            className="absolute inset-0 bg-gray-950/50"
            onClick={closeModal}
          ></div>
          <Card className="bg-white relative z-10 w-full md:w-[80%] lg:w-[35%] p-7">
            <CardHeader>
              <i
                onClick={closeModal}
                className="fa-solid fa-xmark text-gray-500 hover:text-black text-2xl absolute right-[25px] cursor-pointer"
              ></i>
            </CardHeader>
            <CardContent className="flex items-center justify-between my-6">
              {loading ? (
                <p className="text-center text-gray-600">Loading...</p>
              ) : (
                <>
                  <div>
                    <h2 className="text-2xl font-semibold text-green-600">
                      {selectedBrand.name}
                    </h2>
                    <p className="text-gray-600 mt-1">{selectedBrand.slug}</p>
                  </div>
                  <Image
                    src={selectedBrand.image}
                    alt={selectedBrand.name}
                    width={120}
                    height={80}
                    className="object-contain"
                  />
                </>
              )}
            </CardContent>
            <CardFooter className="flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Close
              </button>
            </CardFooter>
          </Card>
        </div>
      )}
    </section>
  )
}

export default BrandsClient
