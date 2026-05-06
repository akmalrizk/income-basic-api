import z from "zod";

export const CreateIncomeSchema = z.object({
    detail: z.string().min(1),
    amount: z.number()
})

export const UpdateIncomeSchema = z.object({
    detail: z.string().min(1)
})