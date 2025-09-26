"use client";
import React, { useContext, useEffect } from "react";
import { wishlistContext } from "@/Context/WishlistContext";
import Image from "next/image";
import { Wishlist } from "@/types/wishlist.type";
import AddToCartBtn from "../_Components/AddToCartBtn/AddToCartBtn";
import Loading from "@/app/loading";
import { toast } from "sonner";

const WishList = () => {
    useEffect(() => {
        document.title = "Wish List"
    }, [])
    const context = useContext(wishlistContext);

    if (!context) {
        return <p className="text-center text-red-500">Wishlist context not available</p>;
    }

    const { products, isLoading, removeWishlistItem } = context;

    if (isLoading) {
        return <Loading />;
    }

    if (products.length === 0) {
        return <p className="flex items-center justify-center text-3xl text-red-600 font-bold h-screen">Your wishlist is empty.</p>;
    }

    async function removeItem (id: string) {
        const data = await removeWishlistItem(id);
        
        if (data?.status === "success") {
            toast.success("Success to remove this item", {
                duration: 1000,
                position: "top-center",
            });
        } 
        else {
            toast.error("Failed to remove this item", {
                duration: 1000,
                position: "top-center",
            });
        };
    }

    return (
        <div className="w-[75%] md:w-[80%] mx-auto my-15 px-5 md:px-0 bg-slate-100">
            <div className="p-10">
                <h1 className="text-3xl mb-5 font-semibold pl-10 pb-5">My Wish List</h1>
                <div className="allProducts px-10">
                    {products.map((product: Wishlist, idx: number) => (
                        <div
                            key={idx}
                            className="flex items-center justify-between py-3 border border-b-[1px] border-green-700/35">
                            <div className="pl-5 flex items-center gap-5 ">
                                <div>
                                    <Image
                                        src={product.imageCover}
                                        alt={product.title}
                                        height={200}
                                        width={200}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="text-xl font-semibold text-gray-800">
                                        {product.title}
                                    </h2>
                                    <h2 className="text-green-600 font-semibold">
                                        {product.price} EGP
                                    </h2>
                                    <span
                                        onClick={() => removeItem(product.id)}
                                        className="text-red-600 cursor-pointer"
                                    >
                                        <i className="fa-solid fa-trash"></i> Remove
                                    </span>
                                </div>
                            </div>
                            <div className="pr-5">
                                <AddToCartBtn id={product.id} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default WishList;
