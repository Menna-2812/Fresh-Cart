// Context/CartContext.tsx
"use client";
import React, { createContext, useEffect, useState } from "react";
import { getUserCartAction } from "@/CartActions/getUserAction";
import { AddToCartAction } from "@/CartActions/AddToCart";
import { removeCartItemAction } from "@/CartActions/removeCartItem";
import { updateCartAction } from "@/CartActions/updateCart";
import { clearCartAction } from "@/CartActions/clearCart";
import { Cart } from "@/types/cart.type";
import { CartContextType, CartResponse } from "@/types/cartContext.type";
import { Product } from "@/types/cart.type";

export const cartContext = createContext<CartContextType | undefined>(undefined);

const CartContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [numOfCart, setNumOfCart] = useState(0);
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [cartId, setCartId] = useState("");

  async function AddProductToCart(id: string): Promise<CartResponse | null> {
    try {
      const data = await AddToCartAction(id);
      await getUserCart();
      return data;
    } 
    catch {
      return { status: "error", message: "Something went wrong" };
    }
  }

  async function getUserCart() {
    setIsLoading(true);
    try {
      const data: Cart = await getUserCartAction();
      setNumOfCart(data.numOfCartItems);
      setProducts(data.data.products);
      setTotalCartPrice(data.data.totalCartPrice);
      setCartId(data.cartId);
    } 
    finally {
      setIsLoading(false);
    }
  }

  async function removeCartItem(id: string): Promise<CartResponse | null> {
    try {
      const data: Cart = await removeCartItemAction(id);
      setNumOfCart(data.numOfCartItems);
      setProducts(data.data.products);
      setTotalCartPrice(data.data.totalCartPrice);
      return { status: "success", message: "Item removed" };
    } 
    catch {
      return { status: "error", message: "Failed to remove item" };
    }
  }

  async function updateCart(id: string, count: number): Promise<CartResponse | null> {
    try {
      const data = await updateCartAction(id, count);
      setNumOfCart(data.numOfCartItems);
      setProducts(data.data.products);
      setTotalCartPrice(data.data.totalCartPrice);
      return { status: "success", message: "Cart updated" };
    } 
    catch {
      return { status: "error", message: "Failed to update cart" };
    }
  }

  async function clearCart() {
    try {
      await clearCartAction();
      setNumOfCart(0);
      setTotalCartPrice(0);
      setProducts([]);
    } catch (error) {
      console.log(error);
    }
  }

  function afterPayment() {
    setCartId("");
    setNumOfCart(0);
    setTotalCartPrice(0);
    setProducts([]);
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <cartContext.Provider
      value={{
        numOfCart,
        products,
        totalCartPrice,
        isLoading,
        AddProductToCart,
        removeCartItem,
        updateCart,
        clearCart,
        cartId,
        afterPayment,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};

export default CartContextProvider;
