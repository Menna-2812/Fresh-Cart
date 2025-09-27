"use server"

import { getMyToken } from "@/utilities/token";
import axios from "axios";

export async function AddToCartAction(id: string) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Login first"); 
  }

  const values = { productId: id };

  const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}cart`,
    values,
    {
      headers: {
        token: token as string,
      },
    }
  );

  return data;
}
