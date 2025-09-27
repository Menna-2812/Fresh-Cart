"use server"
import { getAuthToken } from "@/utilities/token"
import axios from "axios"
import { jwtDecode } from "jwt-decode"

export async function getUserOrder(){
    const token = await getAuthToken()

    const { id }: {id: string} = jwtDecode(token as string)
    if(!token){
        throw new  Error ("Login First")
    }
    const { data } = await axios.get(`${process.env.API_BASE_URL}orders/user/${id}`)

    return data 
}