"use server"

import axios from "axios"

export async function resetPasswordAction(email: string, newPassword: string) {
    const values = {
        email: email,
        newPassword: newPassword
    }

    const { data } = await axios.put(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`, values)
    return data

}
