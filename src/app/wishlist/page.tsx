"use client";

import React, { useContext } from "react";
import { wishlistContext } from "@/Context/WishlistContext";
import Image from "next/image";
import { Wishlist } from "@/types/wishlist.type";
import { Button } from "@/components/ui/button";

const WishList = () => {
  const context = useContext(wishlistContext);

  if (!context) {
    return <p className="text-center text-red-500">Wishlist context not available</p>;
  }

  const { products, isLoading, removeWishlistItem } = context;

  if (isLoading) {
    return <p className="text-center">Loading wishlist...</p>;
  }

  if (products.length === 0) {
    return <p className="text-center">Your wishlist is empty.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Wishlist</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((item: Wishlist) => (
          <div
            key={item._id}
            className="rounded-2xl shadow-md border p-4 flex flex-col"
          >
            <div className="relative w-full h-48 mb-4">
              <Image
                src={item.imageCover}
                alt={item.title}
                fill
                className="object-cover rounded-xl"
              />
            </div>
            <h2 className="text-lg font-semibold mb-2 line-clamp-1">{item.title}</h2>
            <p className="text-gray-600 text-sm mb-2">${item.price}</p>

            <Button
              variant="destructive"
              onClick={() => removeWishlistItem(item._id)}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishList;
