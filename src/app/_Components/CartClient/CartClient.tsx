"use client";
import React, { useContext } from "react";
import { cartContext } from "@/Context/CartContext";
import { Button } from "@/components/ui/button";
import { Product } from "@/types/cart.type";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import Loading from "@/app/loading";

const CartClient = () => {
  const { isLoading, products, totalCartPrice, removeCartItem, updateCart, clearCart } =
  useContext(cartContext)!; 


  async function removeItem(id: string) {
    const data = await removeCartItem(id);
    if (data?.status === "success") {
      toast.success("Success to remove this item", {
        duration: 1000,
        position: "top-center",
      });
    } else {
      toast.error("Failed to remove this item", {
        duration: 1000,
        position: "top-center",
      });
    }
  }

  async function updateCartItem(id: string, count: number) {
    const data = await updateCart(id, count);
    if (data?.status === "success") {
      toast.success("Success to update this item number", {
        duration: 1000,
        position: "top-center",
      });
    } else {
      toast.error("Failed to update this item number", {
        duration: 1000,
        position: "top-center",
      });
    }
  }

  if (isLoading) {
    return <Loading />;
  }

  if (products.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-red-600 text-3xl font-bold">No Data to Display</h2>
      </div>
    );
  }

  return (
    <div className="w-full md:w-[80%] mx-auto my-10 px-5 md:px-0 bg-slate-100">
      <div className="p-5">
        <h1 className="text-2xl mb-5 font-bold">Shop Cart</h1>
        <p className="my-3 text-green-700 font-mono">
          Total Price : {totalCartPrice} EGP
        </p>
        <Button onClick={clearCart} className="mb-10">
          Clear Cart
        </Button>
        <Button className="mb-10 ml-5">
          <Link href="/payment">Check out</Link>
        </Button>
        <div className="allProducts">
          {products.map((product: Product, idx: number) => (
            <div
              key={idx}
              className="flex items-center justify-between py-3 border border-b-[1px] border-green-700/35"
            >
              <div className="pl-5 flex items-center gap-3 ">
                <div className="w-[75%]">
                  <Image
                    src={product.product.imageCover}
                    alt=""
                    height={200}
                    width={200}
                  />
                </div>
                <div>
                  <h2>{product.product.title}</h2>
                  <p className="my-3 text-green-700">
                    Price : {product.price}
                  </p>
                  <Button onClick={() => removeItem(product.product.id)}>
                    Remove
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2 pr-5">
                <Button onClick={() => updateCartItem(product.product.id, product.count + 1) }>
                  +
                </Button>
                <p>{product.count}</p>
                <Button onClick={() =>updateCartItem(product.product.id, product.count - 1)}>
                  -
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CartClient;
