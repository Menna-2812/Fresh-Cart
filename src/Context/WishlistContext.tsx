"use client";

import { createContext, useEffect, useState, ReactNode } from "react";
import { WishlistContext } from "@/types/WishlistContext.type";
import { Wishlist } from "@/types/wishlist.type";
import { AddToWishlistAction } from "@/WishListAction/AddToWishList";
import { getUserWishlistAction } from "@/WishListAction/GetUserWishlist";
import { removeWishlistItemAction } from "@/WishListAction/RemoveFromWishlist";

// Set proper type
export const wishlistContext = createContext<WishlistContext | null>(null);

const WishlistContextProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Wishlist[]>([]);

  async function AddProductToWishlist(id: string) {
    try {
      const data = await AddToWishlistAction(id);
      await getUserWishlist();
      return data;
    } catch (error) {
      console.log(error);
    }
  }

  async function getUserWishlist() {
    setIsLoading(true);
    try {
      const data = await getUserWishlistAction();
      setProducts(data.data);
    } finally {
      setIsLoading(false);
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
    } catch (error) {
      console.log(error);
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
