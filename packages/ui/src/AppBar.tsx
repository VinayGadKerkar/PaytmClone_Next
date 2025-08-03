import { Button } from "./button"
import { useRouter } from "next/navigation";

interface appbarProps{
    user:{
        name?:string|null,
        email?:string | null,
        
    },
    onSignin:any,
    onSignout:any
}
    


export function Avatar({ name }: { name: string }) {
    return <div className=" flex justify center flex-col relative inline-flex items-center justify-center w-14 h-14 overflow-hidden bg-gray-100 rounded-full dark:bg-gray-600">
        <span className="font-sm text-gray-600 dark:text-gray-300">{name[0]}</span>
    </div>
}

export function AppBar({
    user, 
    onSignin, 
    onSignout
}:appbarProps){
    
    const router = useRouter();
    return <div className="flex justify-between border-b px-4">
        <button  onClick={() =>{
                router.push('/dashboard')
            }}>
            <div className="text-xl flex flex-col justify-center font-bold">
                PayTM
            </div>
        </button>
   
    <div className="flex justify-center pt-2">
        <div className="flex flex-col justify-center">
            <Button onClick={user ? onSignout : onSignin}>{user ? "Logout" : "Login"}</Button>
        </div>
        <div className="p-2 flex flex-col justify-center">
    
                 <Avatar name = {user?.name || "U"} />
        </div>
    </div>
</div>
}