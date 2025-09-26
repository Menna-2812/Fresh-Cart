import * as z from "zod";


export const loginSchema = z.object({
      email: z.email("Invalid Email"),
      password:  z.string().min(6,"Min length is 4 letter").max(20,"Max length is 20 letter"),

})

export type LoginSchemaType = z.infer<typeof loginSchema>
