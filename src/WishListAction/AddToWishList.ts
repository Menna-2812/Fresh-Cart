import { getAuthToken } from "@/utilities/token";
import axios from "axios";

export async function AddToWishlistAction(id: string) {
    const token = await getAuthToken();
    if (!token) {
        throw Error("Login First")
    }

    const values = {
        productId: id
    }

    const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/wishlist`, values, {
        headers: {
            token: token as string
        }
    })
    
    return data
}