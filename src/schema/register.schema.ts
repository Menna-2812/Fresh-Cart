import * as z from "zod";


export const registerSchema = z.object({
      name: z.string().min(4,"Min length is 4 letter").max(20,"Max length is 20 letter"),
      email: z.email("Invalid Email"),
      password:  z.string().min(6,"Min length is 4 letter").max(20,"Max length is 20 letter"),
      rePassword: z.string().min(6,"Min length is 4 letter").max(20,"Max length is 20 letter"),
      phone: z.string().regex(/^01[0125][0-9]{8}$/, "Invalid phone number")

}).refine(function(object){
    if(object.password === object.rePassword){
        return true
    }
    return false 
},{
    path: ["rePassword"],
    error: "The rePassword doesn't match with the Password"
})

export type RegisterSchemaType = z.infer<typeof registerSchema>
