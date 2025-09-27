"use server"

import axios from "axios"

export async function verifyResetCodeAction(resetCode: string) {
    const values = {
        resetCode: resetCode
    }

    const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`, values)
    return data

}
