"use server"
import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../route";
import swal from "sweetalert";


export default async function(to : string , amount : number){
    const session = await getServerSession(authOptions);
    const from = session?.user?.id;
    try{

        const toUser = await prisma.user.findFirst({
            where:{
                number: to
            }
        })
        if(!toUser){
            return {
                message:"User does not exist"
            }
        }
        if(toUser.id == Number(from)){
            return {
                message:"Cannot process transaction!"
            }
        }
        await prisma.$transaction(async (prisma) =>{
            const fromBalance = await prisma.balance.findFirst({
                where:{
                    userId:Number(from)
                }
            })
            if(!fromBalance || fromBalance.amount < amount){
                return {
                    message:"Insufficiant Balance!"
                }
            }
            const toBalance = await prisma.balance.findFirst({
                where: {
                    userId:toUser.id
                }
            })
            if(!toBalance){
                return {
                    message:"Invalid Account Entered!"
                }
            }
            await prisma.balance.update({
                where: {
                    userId:Number(from)
                } ,
                data:{
                    amount:{
                        decrement:amount
                    }
                }
            }) 
            await prisma.balance.update({
                where: {
                    userId: toUser.id
                } ,
                data:{
                    amount:{
                        increment:amount
                    }
                }
            })
            const transactionP2P = await prisma.p2PTransaction.create({
                data:{
                    status:'Success' ,
                    to: toUser.id,
                    from: Number(from),
                    startTime: new Date(),
                    userId: Number(from),
                    amount: amount,
                    receiver: toUser.name || "",
                    sender: session?.user?.name || ""
                }
            })
        })
        return {
            message:"Tranfer Success!"
        }
    }
    catch(e){
        console.log(e);
        return {
            message:"transfer failed!"
        }
    }
    
}