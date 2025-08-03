"use server"

import { getServerSession } from "next-auth";
import { authOptions } from "../route";
import prisma from "@repo/db/client";


export async function createOnRampTransaction( amount : number , provider : string){
     const session = await getServerSession(authOptions);
     const token = Math.random().toString();
     const user = Number(session.user.id);
     if(!user){
        return {
            message:"User not logged In!"
        }
     }
     await prisma.onRampTransaction.create({
        data:{
            status:"Processing" , 
            provider:provider ,
            amount:amount ,
            userId:user ,
            startTime: new Date(),
            token
        }
     })

     
     return {
         message:"OnRampTransaction Added!"
     }
}
