"use server"

import { getMyToken } from "@/utilities/token"
import axios from "axios"


export async function changePasswordAction(currentPassword: string, password: string, passwordConfirm: string) {
    const token = await getMyToken()
    const values = {
        currentPassword: currentPassword,
        password: password,
        rePassword: passwordConfirm
    }

    const { data } = await axios.put(`${process.env.NEXT_PUBLIC_API_BASE_URL}users/changeMyPassword`, values, {
        headers: {
            token: token as string
        }
    })
    return data

}
