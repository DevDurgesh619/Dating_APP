"use client"

import { useRouter } from "next/navigation"
import { authClient } from "../auth/auth-client"

export function LogoutClient(){
    const router = useRouter()
    return(
        <div className="flex  justify-center items-center ">
            <button className="bg-red-500 hover:bg-red-300 text-white font-bold text-xl rounded-xl w-24 h-auto "
            onClick={async () => {
  await authClient.signOut()
  router.push("/")
}}
>
                Logout
            </button>
        </div>
    )
}