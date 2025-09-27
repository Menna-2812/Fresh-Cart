"use client";

import { createContext, useEffect, useState, ReactNode } from "react";
import { Wishlist } from "@/types/wishlist.type";
import { AddToWishlistAction } from "@/WishListAction/AddToWishList";
import { getUserWishlistAction } from "@/WishListAction/GetUserWishlist";
import { removeWishlistItemAction } from "@/WishListAction/RemoveFromWishlist";
import { WishlistContext } from "@/types/WishlistContext.type";

export const wishlistContext = createContext<WishlistContext | null>(null);

const WishlistContextProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Wishlist[]>([]);

  async function AddProductToWishlist(id: string) {
    try {
      const data = await AddToWishlistAction(id);
      await getUserWishlist();
      return data;
    } 
    catch (error) {
       console.log("AddProductToWishlist Error ",error);
    }
  }

  async function getUserWishlist() {
    setIsLoading(true);
    try {
      const data = await getUserWishlistAction();
      setProducts(data.data);
      setIsLoading(false);

    } 
    catch(error){
      console.log("getUserWishlist Error",error)
    }
  }

  async function removeWishlistItem(id: string) {
    try {
      const data = await removeWishlistItemAction(id);
      if (data.status === "success") {
        const wishlist = await getUserWishlistAction();
        setProducts(wishlist.data);
      }
      return data;
    } 
    catch (error) {
     console.log("removeWishlistItem Error ",error);
    }
  }

  useEffect(() => {
    getUserWishlist();
  }, []);

  return (
    <wishlistContext.Provider value={{ isLoading, products, AddProductToWishlist, removeWishlistItem }}>
      {children}
    </wishlistContext.Provider>
  );
};

export default WishlistContextProvider;
