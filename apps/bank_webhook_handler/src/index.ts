import express from "express"
import { bankInput } from "../types/zodt"
import prisma from "@repo/db/client";

const app = express();

app.use(express.json());

app.post("/hdfcwebhook" , async (req: express.Request, res: express.Response) =>{
    const input = req.body;
    const inputValidation = bankInput.safeParse(input);
    if(!inputValidation.success){
        return res.status(411).json({
            message:"Incorrect Inputs Provided"
        })
    }
    const paymentInfo:{
        token : string,
        userId: string,
        amount: string
    } = {
        token : input.token,
        userId: input.user_identifier,
        amount: input.amount
    };

    try {
        await prisma.$transaction([
            prisma.balance.updateMany({
                where:{
                    userId: Number(paymentInfo.userId) 
                },
                data: {
                    amount : {
                        increment: Number(paymentInfo.amount)
                    }
                }
            }),
            prisma.onRampTransaction.updateMany({
                where:{
                    token : paymentInfo.token
                },
                data:{
                    status:"Success"
                }
            })

        ]);
        res.json({
            message: "Captured"
        })

    }
    catch(e){
        console.error(e);
        res.status(411).json({
            message: "Error while processing webhook"
        })
    }

})
app.listen(3003);