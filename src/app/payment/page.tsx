"use client"
import React, { useContext, useEffect, useRef } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cartContext } from '@/Context/CartContext';
import { cashPaymentAction } from '@/paymentActions/cashPayment';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { onlinePaymentAction } from '@/paymentActions/onlinePayment';

const Payment = () => {

    useEffect(() => {
        document.title = "Payment"
    }, [])

    const router = useRouter();
    const { cartId, afterPayment } = useContext(cartContext)!;
    console.log("Cart ID:", cartId);

    const details = useRef<HTMLInputElement>(null);
    const phone = useRef<HTMLInputElement>(null);
    const city = useRef<HTMLInputElement>(null);

    async function cashPayment() {
        const values = {
            shippingAddress: {
                details: details.current?.value || "",
                phone: phone.current?.value || "",
                city: city.current?.value || ""
            }
        }
        console.log(values)
        try {
            const data = await cashPaymentAction(cartId, values)
            toast.success(data.status, {
                position: "top-center",
                duration: 1000
            })
            router.push("/allorders")
            afterPayment()
        }
        catch (error) {
            console.log(error)
        }
    }

    async function onlinePayment() {
        const values = {
            shippingAddress: {
                details: details.current?.value || "",
                phone: phone.current?.value || "",
                city: city.current?.value || ""
            }
        }
        try {
            const data = await onlinePaymentAction(cartId, values)
            if (data.status === "success") {
                window.location.href = data.session.url
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='w-full md:w-1/2 my-10 mx-auto px-5 md:px-0 '>
            <h1 className='mb-10 text-center text-3xl font-bold'>Payment</h1>
            <div>
                <label htmlFor='details'>Details</label>
                <Input ref={details} type='text' id='details' className='mb-4 mt-2' />

                <label htmlFor='phone'>Phone</label>
                <Input ref={phone} type='tel' id='phone' className='mb-4 mt-2' />

                <label htmlFor='city'>City</label>
                <Input ref={city} type='text' id='city' className='mb-4 mt-2' />

                <Button onClick={cashPayment} className='mr-5'>Cash Payment</Button>
                <Button onClick={onlinePayment}>Online Payment</Button>
            </div>
        </div>
    )
}

export default Payment
