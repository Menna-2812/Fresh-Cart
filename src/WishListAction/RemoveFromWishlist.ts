"use server"
import { getAuthToken } from '@/utilities/token';
import axios from 'axios';


export async function removeWishlistItemAction(id: string){
    const token = await getAuthToken()
    if(!token){
        throw Error("Login first")
    }
    const {data} = await axios.delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${id}`,{
        headers: {
            token : token as string
        }
    })

    return data
}