import getAllProducts from '@/apis/allProducts'
import { Product } from '@/types/product.type'
import React from 'react'
import ProductsClient from '../_Components/ProductsClient/ProductsClient'

export const metadata = {
  title: "All Products",
};

const Products = async () => {
  const data: Product[] = await getAllProducts()
  return <ProductsClient products={data} showTitle={true} />
}

export default Products
