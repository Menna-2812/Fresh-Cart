"use client"
import { removeWishlistItemAction } from "@/WishListAction/RemoveFromWishlist";
import { Wishlist } from "@/types/wishlist.type";
import { AddToWishlistAction } from "@/WishListAction/AddToWishList";
import { getUserWishlistAction } from "@/WishListAction/GetUserWishlist";
import { createContext, useEffect, useState } from "react";
export const wishlistContext = createContext({})
const WishlistContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLoading, setIsLoading] = useState(false)
    const [products, setProducts] = useState([])
    async function AddProductToWishlist(id: string) {
        try {
            const data = await AddToWishlistAction(id)
            getUserWishlist()
            console.log(data)
            return data
        }
        catch (error) {
            console.log(error)
        }
    }
    async function getUserWishlist() {
        setIsLoading(true)
        try {
            const data: Wishlist = await getUserWishlistAction();
            setProducts(data.data)
            setIsLoading(false)
        }
        catch (error) {
            console.log(error)
        }
    }
    async function removeWishlistItem(id: string){
       try {
        const data = await removeWishlistItemAction(id);

        if (data.status === "success") {
            // re-fetch wishlist
            const wishlist = await getUserWishlistAction();
            setProducts(wishlist.data);
        }

        return data;
    }
    catch(error){
        console.log(error);
    }
    }
    useEffect(function () {
        getUserWishlist()
    }, [])
    return (
        <wishlistContext.Provider value={{
            AddProductToWishlist, isLoading, products, removeWishlistItem
        }}>
            {children}
        </wishlistContext.Provider>
    )
}
export default WishlistContextProvider