"use server"

import axios from "axios"

export async function resetPasswordAction(email: string, newPassword: string) {
    const values = {
        email: email,
        newPassword: newPassword
    }

    const { data } = await axios.put(`${process.env.NEXT_PUBLIC_API_BASE_URL}v1/auth/resetPassword`, values)
    return data

}
