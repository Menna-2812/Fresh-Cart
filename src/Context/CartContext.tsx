"use client"
import React, { createContext, useEffect, useState } from 'react'
import { getUserCartAction } from '@/CartActions/getUserAction'
import { Cart } from '@/types/cart.type'
import { AddToCartAction } from '@/CartActions/AddToCart';
import { Product } from '@/types/cart.type'
import { removeCartItemAction } from '@/CartActions/removeCartItem';
import { updateCartAction } from '@/CartActions/updateCart';
import { clearCartAction } from '@/CartActions/clearCart';

export const cartContext = createContext({})
const CartContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [numOfCart, setNumOfCart] = useState(0)
    const [totalCartPrice, setTotalCartPrice] = useState(0)
    const [products, setProducts] = useState<Product[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [cartId, setCartId] = useState("")

    async function AddProductToCart(id: string) {
        try {
            const data = await AddToCartAction(id);
            getUserCart();
            return data;
        } catch (error) {
            if (error.message === "Login first") {
                return { status: "error", message: "Login first" };
            }
            return { status: "error", message: "Something went wrong" };
        }
    }
    async function getUserCart() {
        setIsLoading(true)
        try {
            const data: Cart = await getUserCartAction()
            setNumOfCart(data.numOfCartItems)
            setProducts(data.data.products)
            setTotalCartPrice(data.data.totalCartPrice)
            setCartId(data.cartId)
            setIsLoading(false)
        }
        catch (error) {
            console.log(error)
        }
    }
    async function removeCartItem(id: string) {
        try {
            const data: Cart = await removeCartItemAction(id)
            setNumOfCart(data.numOfCartItems)
            setProducts(data.data.products)
            setTotalCartPrice(data.data.totalCartPrice)
            return data
        }
        catch (error) {
            console.log(error)
        }
    }
    async function updateCart(id: string, count: number) {
        try {
            const data = await updateCartAction(id, count)
            setNumOfCart(data.numOfCartItems)
            setProducts(data.data.products)
            setTotalCartPrice(data.data.totalCartPrice)
            console.log("updated data", data)
            return data
        }
        catch (error) {
            console.log(error)
        }
    }
    async function clearCart() {
        try {
            const data = await clearCartAction()
            setNumOfCart(0)
            setTotalCartPrice(0)
            setProducts([])
            console.log(data)
        }
        catch (error) {
            console.log(error)
        }
    }


    function afterPayment(){
        setCartId("")
        setNumOfCart(0)
        setTotalCartPrice(0)
        setProducts([])
    }

    useEffect(function () {
        getUserCart()
    }, [])

    return (
        <cartContext.Provider value={{
            numOfCart, products, totalCartPrice, isLoading, AddProductToCart, removeCartItem, updateCart, clearCart, cartId, afterPayment
        }}>
            {children}
        </cartContext.Provider>
    )
}

export default CartContextProvider
