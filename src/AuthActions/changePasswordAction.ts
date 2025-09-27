"use server"

import { getAuthToken } from "@/utilities/token"
import axios from "axios"


export async function changePasswordAction(currentPassword: string, password: string, passwordConfirm: string) {
    const token = await getAuthToken()
    const values = {
        currentPassword: currentPassword,
        password: password,
        rePassword: passwordConfirm
    }

    const { data } = await axios.put(`https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`, values, {
        headers: {
            token: token as string
        }
    })
    return data

}
