"use server"
import { getMyToken } from '@/utilities/token';
import axios from 'axios';


export async function removeWishlistItemAction(id: string){
    const token = await getMyToken()
    if(!token){
        throw Error("Login first")
    }
    const {data} = await axios.delete(`${process.env.NEXT_PUBLIC_API_BASE_URL}wishlist/${id}`,{
        headers: {
            token : token as string
        }
    })

    return data
}