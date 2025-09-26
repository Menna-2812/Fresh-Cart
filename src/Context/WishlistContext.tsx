"use client";

import { removeWishlistItemAction } from "@/WishListAction/RemoveFromWishlist";
import { AddToWishlistAction } from "@/WishListAction/AddToWishList";
import { getUserWishlistAction } from "@/WishListAction/GetUserWishlist";
import { createContext, useEffect, useState, ReactNode } from "react";
import { Wishlist, WishlistResponse } from "@/types/wishlist.type";

interface WishlistContextType {
  isLoading: boolean;
  products: Wishlist[];
  AddProductToWishlist: (id: string) => Promise<WishlistResponse | undefined>;
  removeWishlistItem: (id: string) => Promise<WishlistResponse | undefined>;
}

export const wishlistContext = createContext<WishlistContextType | null>(null);

const WishlistContextProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Wishlist[]>([]);

  async function AddProductToWishlist(id: string) {
    try {
      const data: WishlistResponse = await AddToWishlistAction(id);
      await getUserWishlist();
      return data;
    } catch (error) {
      console.log(error);
    }
  }

  async function getUserWishlist() {
    setIsLoading(true);
    try {
      const data: WishlistResponse = await getUserWishlistAction();
      setProducts(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function removeWishlistItem(id: string) {
    try {
      const data: WishlistResponse = await removeWishlistItemAction(id);
      if (data.status === "success") {
        const wishlist: WishlistResponse = await getUserWishlistAction();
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
    <wishlistContext.Provider
      value={{ AddProductToWishlist, isLoading, products, removeWishlistItem }}
    >
      {children}
    </wishlistContext.Provider>
  );
};

export default WishlistContextProvider;
