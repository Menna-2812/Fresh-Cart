// types/cartContext.type.ts
import { Product } from "./cart.type";

export type CartResponse = {
  status: "success" | "error";
  message?: string;
  numOfCartItems?: number;
  data?: {
    products: Product[];
    totalCartPrice: number;
  };
};

export interface CartContextType {
  numOfCart: number;
  products: Product[];
  totalCartPrice: number;
  isLoading: boolean;
  cartId: string;
  AddProductToCart: (id: string) => Promise<CartResponse | null>;
  removeCartItem: (id: string) => Promise<CartResponse | null>;
  updateCart: (id: string, count: number) => Promise<CartResponse | null>;
  clearCart: () => Promise<void>;
  afterPayment: () => void;
}

