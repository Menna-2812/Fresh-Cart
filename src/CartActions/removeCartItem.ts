"use server"
import { getAuthToken } from '@/utilities/token';
import axios from 'axios';


export async function removeCartItemAction(id: string){
    const token = await getAuthToken()
    if(!token){
        throw Error("Login first")
    }
    const {data} = await axios.delete(`${process.env.API_BASE_URL}cart/${id}`,{
        headers: {
            token : token as string
        }
    })

    return data
}