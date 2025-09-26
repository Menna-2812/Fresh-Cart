import React from 'react'
import getAllProducts from '@/apis/allProducts';
import MainSlider from './_Components/MainSlider/MainSlider';
import CategorySlider from './_Components/CategorySlider/CategorySlider';
import { Product } from '@/types/product.type';
import ProductsClient from './_Components/ProductsClient/ProductsClient';
export const metadata = {
  title: "Home",
};
async function Home() {

  const data:Product[] = await getAllProducts()
  return (

    <section className='px-5 md:px-0 my-10 w-full md:w-[80%] mx-auto'>
      <MainSlider />
      <CategorySlider />
      <div className='flex flex-wrap'>
        <ProductsClient products={data} showTitle={false} />
      </div>
    </section>
  );
}
export default Home




// cache: no store every time refetch the api  "ssr"
// cache : force-cache always no change in the data  "ssg"
// next:{revalidate: time } data still static for some time then change "isg"


