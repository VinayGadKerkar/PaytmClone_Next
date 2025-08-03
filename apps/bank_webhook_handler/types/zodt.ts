import z from 'zod'

export const bankInput = z.object({
    token : z.string(),
    user_identifier : z.string(),
    amount : z.string()
}) 