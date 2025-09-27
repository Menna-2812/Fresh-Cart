"use server";

import { getMyToken } from "@/utilities/token";
import axios, { AxiosResponse } from "axios";

interface AddToCartResponse {
  success: boolean;
  message: string;
  data?: {
    cartId: string;
    productId: string;
    quantity: number;
  };
}

export async function AddToCartAction(id: string): Promise<AddToCartResponse> {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Login first");
  }

  const values = { productId: id };

  const response: AxiosResponse<AddToCartResponse> = await axios.post(
    `${process.env.API_BASE_URL}cart`,
    values,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data;
}
