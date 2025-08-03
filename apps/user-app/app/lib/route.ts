import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from 'bcrypt'
import prisma from "@repo/db/client";


export const authOptions = {
    providers :[
        CredentialsProvider({
            name:"Credentials",
            credentials:{
                name : {label :"Name", placeholder:"Enter Your Name", type:"text" ,required:true},
                phone : {label :"Phone Number", placeholder:"Enter Your Mobile No.", type:"text" ,required:true},
                password : {label :"Password", placeholder:"Enter The Password.", type:"password" ,required:true}

            },
            //@ts-ignore
            async authorize (credentials:any){
                const hashedPassword = await bcrypt.hash(credentials.password , 10);
                const existingUser = await prisma.user.findFirst({
                    where :{
                        number: credentials.phone
                    }
                })
                if(existingUser){
                    const passwordValidation = await bcrypt.compare(credentials.password , existingUser.password)
                    if(passwordValidation){
                        return {
                            id : existingUser.id,
                            name: existingUser.name,
                            email: existingUser.email
                        }
                        
                    }
                    return null;
                }

                try{
                    const user = await prisma.user.create({
                        data:{
                            number: credentials.phone , 
                            password: hashedPassword ,
                            name:credentials.name
                        }
                    })
                    await prisma.balance.create({
                        data:{
                            userId:user.id , 
                            amount : 0,
                            locked: 0
                        }
                    })
                    return {
                        id: user.id , 
                        name: user.name,
                        email: user.email
                    }

                }
                catch(e){
                    console.log(e);
                }
                return null
            },
        })
    ],
    secret :  process.env.JWT_SECRET || "secret",
    callbacks : {
        async session({ token, session }: any) {
            session.user.id = token.sub

            return session
    }
    
}
}