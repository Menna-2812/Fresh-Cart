"use client";

import React, { useContext } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cartContext } from "@/Context/CartContext";
import { useRouter } from "next/navigation";

type CartResponse = {
  status: "success" | "error";
  message: string;
};

const AddToCartBtn = ({ id }: { id: string }) => {
  const { AddProductToCart } = useContext(cartContext) as {
    AddProductToCart: (id: string) => Promise<CartResponse | null>;
  };

  const router = useRouter();

  async function handleAddToCart() {
    const data = await AddProductToCart(id);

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
    }
  }

  return (
    <Button
      onClick={handleAddToCart}
      className="w-full bg-green-500 hover:bg-green-700 cursor-pointer"
      variant="default"
    >
      Add to cart
    </Button>
  );
};

export default AddToCartBtn;
