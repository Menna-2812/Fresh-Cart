"use server"

import { getAuthToken } from "@/utilities/token"

export async function getUserCartAction(){
    const token = await getAuthToken()
    if(!token){
        throw Error("Login First")
    }

    const response = await fetch(`${process.env.API_BASE_URL}cart`,{
        headers: {
            token: token as string
        }
    })
    const data = await response.json()
    return data 
}