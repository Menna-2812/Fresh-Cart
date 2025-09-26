"use client";

import React, { useContext, useEffect, useState } from "react";
import { wishlistContext } from "./../../../Context/WishlistContext";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const AddToWishlistBtn = ({ id }: { id: string }) => {
  const { AddProductToWishlist, products } = useContext(wishlistContext);
  const router = useRouter();

  const [isInWishlist, setIsInWishlist] = useState(false);

  // ✅ check if this product is already in wishlist
  useEffect(() => {
    if (products?.some((p: any) => p._id === id)) {
      setIsInWishlist(true);
    } else {
      setIsInWishlist(false);
    }
  }, [products, id]);

  async function handleAddToWishlist() {
    // prevent double-adding
    if (isInWishlist) {
      toast.info("This product is already in your wishlist!", {
        duration: 1000,
        position: "top-center",
      });
      return;
    }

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
      toast.success(data.message, {
        duration: 1000,
        position: "top-center",
      });
      setIsInWishlist(true); // ✅ update UI
    }
  }

  return (
    <i
      onClick={handleAddToWishlist}
      className={`fa-solid fa-heart text-2xl text-center cursor-pointer transition-colors duration-300 ${
        isInWishlist ? "text-red-500" : "text-black"
      }`}
    ></i>
  );
};

export default AddToWishlistBtn;
