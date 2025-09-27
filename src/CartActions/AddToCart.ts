"use server"

import { getAuthToken } from "@/utilities/token";
import axios from "axios";

export async function AddToCartAction(id: string) {
  const token = await getAuthToken();

  if (!token) {
    throw new Error("Login first"); 
  }

  const values = { productId: id };

  const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/cart`,
    values,
    {
      headers: {
        token: token as string,
      },
    }
  );

  return data;
}
