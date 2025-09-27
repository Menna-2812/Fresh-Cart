"use server"

import axios from "axios"

export async function verifyResetCodeAction(resetCode: string) {
    const values = {
        resetCode: resetCode
    }

    const { data } = await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}v1/auth/verifyResetCode`, values)
    return data

}
