import { getUserOrder } from '@/apis/getUserOrders'
import { CartItem, Order, Orders } from '@/types/orders.type'
import React from 'react'
import Image from "next/image"

export const metadata = {
    title: "All Orders",
};

const AllOrders = async () => {
    const data: Orders = await getUserOrder()
    if (data.length === 0) {
        return (
            <div className="flex justify-center items-center h-screen">
                <h2 className="text-red-600 text-3xl font-bold">No Data to Display</h2>
            </div>
        );
    }
    return (
        <div className='md:w-[80%] mx-auto w-full my-10 px-5 md:px-0'>
            <div className='p-5 allOrders'>
                {data.map(function (order: Order, idx: number) {
                    return <div key={idx} className='p-5 bg-slate-100 mb-5'>
                        <div className='flex border-b-[1px] border-green-700/35 pb-5'>
                            {order.cartItems.map(function (item: CartItem, idx: number) {
                                return <div key={idx} className='w-1/5 mr-2'>
                                    <Image src={item.product.imageCover} alt="" width={200} height={200} className='w-full' />
                                    <h2 className='line-clamp-1'>{item.product.title}</h2>
                                </div>
                            })}
                        </div>
                        <div className='mt-5'>
                            <h2 className='mb-1'>payment Method Type : {order.paymentMethodType}</h2>
                            <h2>Total Order Price : {order.totalOrderPrice} EGP</h2>
                        </div>
                    </div>
                })}
            </div>
        </div>
    )
}

export default AllOrders
