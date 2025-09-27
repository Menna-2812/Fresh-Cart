"use client";
import React, { useContext, useEffect, useState } from "react";
import { wishlistContext } from "@/Context/WishlistContext";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const AddToWishlistBtn = ({ id }: { id: string }) => {
  const context = useContext(wishlistContext);

  if (!context) {
    throw new Error("AddToWishlistBtn must be used within a WishlistContextProvider");
  }

  const { AddProductToWishlist, products } = context;
  const router = useRouter();
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    if (products.some((item) => item._id === id)) {
      setIsInWishlist(true);
    }
  }, [products, id]);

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

  return (
    <i onClick={handleAddToWishlist}
      className={`fa-solid fa-heart text-2xl cursor-pointer transition-colors duration-300 ${
        isInWishlist ? "text-red-500" : "text-black"}`}>
    </i>
  );
};

export default AddToWishlistBtn;
