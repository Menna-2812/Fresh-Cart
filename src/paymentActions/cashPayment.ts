
import { getAuthToken } from '@/utilities/token';
import axios from 'axios';

export async function cashPaymentAction(id: string, values: object){
    const token = await getAuthToken();
    if(!token){
        throw Error("Login First")
    }

    const { data } = await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${id}`,values,{
        headers: {
            token: token as string
        }
    })

    return data
}

//https://ecommerce.routemisr.com/api/v1/orders/65cb72e38462ab02c71ee050