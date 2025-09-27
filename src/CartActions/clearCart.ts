"use server"
import { getAuthToken } from "@/utilities/token"
import axios from "axios";

export async function clearCartAction(){
     const token = await getAuthToken();
    if (!token) {
        throw Error("Login First")
    }

    const {data} = await axios.delete(`${process.env.API_BASE_URL}cart`,{
        headers: {
            token: token as string
        }
    })
    return data;
}