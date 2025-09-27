"use server"
import { getAuthToken } from "@/utilities/token";
import axios from "axios";


export async function onlinePaymentAction(id: string, values: object) {
    const token = await getAuthToken();
    if (!token) {
        throw Error("Login First")
    }
    const { data } = await axios.post(`${process.env.API_BASE_URL}orders/checkout-session/${id}?url=http://localhost:3000`,values,{
        headers: {
            token: token as string
        }
    })
    return data
}

