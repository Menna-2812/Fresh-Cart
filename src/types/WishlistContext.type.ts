// src/types/wishlistContext.type.ts
import { Wishlist } from "./wishlist.type";

export interface WishlistContext {
  isLoading: boolean;
  products: Wishlist[];
  AddProductToWishlist: (id: string) => Promise<{ status: string; message?: string } | undefined>;
  removeWishlistItem: (id: string) => Promise<{ status: string; message?: string } | undefined>;
}
