import { signIn, signOut } from "next-auth/react";
import { AppBar } from "../../../../../packages/ui/src/AppBar";
import Feautures from "../../../components/Feautures";
import ComingFeatures from "../../../components/ComingFeatures";



export default function () {

    return <div className="w-full">
        <div className="flex justify-center w-full">
            <Feautures />
        </div>
        <div>
            <ComingFeatures/>
        </div>

    </div>
}