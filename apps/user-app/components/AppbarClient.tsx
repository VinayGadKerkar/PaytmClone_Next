"use client"
import { signIn, signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { AppBar } from "../../../packages/ui/src/AppBar";
import { authOptions } from "../app/lib/route";



export function AppbarClient(){
     const session = useSession();
     const router = useRouter();

     return <div>
        <AppBar onSignin={signIn} onSignout={async () =>{
             await signOut()
            router.push('/api/auth/signin')
        }} user = {session.data?.user} />
     </div>
}