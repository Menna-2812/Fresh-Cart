"use server"
import { getMyToken } from "@/utilities/token"
export async function getUserWishlistAction() {
    const token = await getMyToken()
    if (!token) {
        throw Error("Login First")
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}wishlist`, {
        headers: {
            token: token as string
        }
    })
    const data = await response.json()
    console.log(data)
    return data
}