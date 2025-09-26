"use client";

import React, { useContext, useEffect, useState } from "react";
import { wishlistContext } from "@/Context/WishlistContext";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Wishlist } from "@/types/wishlist.type";

const AddToWishlistBtn = ({ id }: { id: string }) => {
  const wishlistCtx = useContext(wishlistContext);
  const router = useRouter();
  const [isInWishlist, setIsInWishlist] = useState(false);

  if (!wishlistCtx) {
    throw new Error("WishlistContext not found");
  }

  const { AddProductToWishlist, products, isLoading } = wishlistCtx;

  
  useEffect(() => {
    if (!isLoading) {
      setIsInWishlist(products?.some((p: Wishlist) => p._id === id) ?? false);
    }
  }, [products, id, isLoading]);

  async function handleAddToWishlist() {
    if (isInWishlist) {
      toast.info("This product is already in your wishlist!", {
        duration: 1000,
        position: "top-center",
      });
      return;
    }

    try {
      const data = await AddProductToWishlist(id);

      if (!data || data.status === "error") {
        if (data?.message === "Login first") {
          toast.error("Please login first!", {
            duration: 1000,
            position: "top-center",
          });
          router.push("/login");
        } else {
          toast.error(data?.message || "Failed to add product", {
            duration: 1000,
            position: "top-center",
          });
        }
        return;
      }

      if (data.status === "success") {
        toast.success(data.message ?? "Added to wishlist!", {
          duration: 1000,
          position: "top-center",
        });
        setIsInWishlist(true); 
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong!",
        { duration: 1000, position: "top-center" }
      );
    }
  }

 
  if (isLoading) return <i className="fa-solid fa-heart text-2xl text-gray-300 cursor-pointer"></i>;

  return (
    <i
      onClick={handleAddToWishlist}
      className={`fa-solid fa-heart text-2xl cursor-pointer transition-colors duration-300 ${
        isInWishlist ? "text-red-500" : "text-black"
      }`}
    ></i>
  );
};

export default AddToWishlistBtn;
