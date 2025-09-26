"use server"
import axios from "axios"

export async function forgotPasswordAction(email: string) {
    const values = {
        email: email
    }
    
    const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`, values)
    return data
}
