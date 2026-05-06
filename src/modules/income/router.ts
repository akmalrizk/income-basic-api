import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { prisma } from "../../utils/prisma.js";
import { CreateIncomeSchema, UpdateIncomeSchema } from "./schema.js";


export const incomeRouter = new Hono()
    .get("/", async (c) => {
        const income = await prisma.income.findMany();
        return c.json(income);
    })
    .get("/:id", async (c) => {
        const id = c.req.param("id");

        const income = await prisma.income.findUnique({
            where: {
                id: Number(id)
            }
        })
        if (!income) {
            return c.json({ message: "Income not found" }, 404)
        }
        return c.json(income)
    })
    .post("/", zValidator("json", CreateIncomeSchema), async (c) => {
        const body = c.req.valid("json");
        
        const newIncome = await prisma.income.create({
            data: {
                detail: body.detail,
                amount: body.amount
            }
        })

        return c.json(newIncome, 201)
    })
    .patch("/:id", zValidator("json", UpdateIncomeSchema), async (c) => {
        const id = c.req.param("id");
        const body = c.req.valid("json");
        
        const updatedIncome = await prisma.income.update({
            where: {
                id: Number(id)
            },
            data: {
                detail: body.detail
            }
        })

        return c.json(updatedIncome)
    })
    .delete("/:id", async (c) => {
        const id = c.req.param("id");

        await prisma.income.delete({
            where: {
                id: Number(id)
            }
        })

        return c.json({ message: "Income is deleted succesfully!" })
    })
    .post("/:id/mark-as-expenses", async (c) => {
        const id = c.req.param("id");

        const updatedIncome = await prisma.income.update({
            where: {
                id: Number(id)
            },
            data: {
                status: false
            }
        })

        return c.json(updatedIncome)
    })