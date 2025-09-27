"use server"
import axios from "axios"

export async function forgotPasswordAction(email: string) {
    const values = {
        email: email
    }
    
    const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}v1/auth/forgotPasswords`, values)
    return data
}
