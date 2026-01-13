"use client"

import { bioSchema } from "@/app/zod-schema/zodSchema"
import { useOnboardingStore } from "@/app/ZustandStore/store"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export function UploadBio({ userId }: { userId: string }){
        const {profile,setProfile}=useOnboardingStore()
        const router = useRouter()
        const [error,setError] = useState<{bio:string | undefined}>({
            bio:""
        })
        async function handleClick(){
            const result = bioSchema.safeParse(profile.bio)
            if(!result.success){
                setError({
                    bio:result.error.message
                })
            }
            const bioData = result.data
            console.log(bioData)
            const payload = {
                bioData,
                userId
            }
            const saveBio = await fetch("/api/upload-bio",{
                method:"POST",
                headers:{ "Content-Type": "application/json" },
                body:JSON.stringify(payload)
            })
            router.push("/profile")
        }
    return(
        <div  className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto p-4 ml-[6px] pb-16 ">
            <div className="flex justify-between p-4">
                <h1 className="ont-bold text-lg">Bio</h1>
                <Link href={"/profile"}>
                    <ChevronLeft/>
                </Link>
            </div>
            <div className="flex flex-col items-center p-4 gap-8">
                <input type="text" value={profile.bio} onChange={(e)=>setProfile({bio:e.target.value})}
                placeholder="Tell something more about you" className="w-full mt-2 h-20 rounded-xl outline-gray-800">
                </input>
                <button className="w-36 h-8 rounded-xl bg-black text-white hover:bg-gray-700 hover:cursor-pointer"
                onClick={handleClick}>Save</button>
            </div>
        </div>
    )
}