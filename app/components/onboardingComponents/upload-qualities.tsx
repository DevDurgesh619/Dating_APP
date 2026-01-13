"use client"

import { useOnboardingStore } from "@/app/ZustandStore/store"
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Qualities } from "../items";

export default function UploadQualities({userId}:{userId:string}){
    const {profile,setProfile} = useOnboardingStore();
    async function ToggleQualities(name:string){
        const exists = profile.qualities.includes(name)
        if(!exists && profile.qualities.length>=3) return ;
        const newQualities = exists? profile.qualities.filter((i)=> i!=name):[...profile.qualities,name]
        setProfile({
            qualities:newQualities
        })
        const saveData = fetch("/api/upload-qualities",{
            method:"POST",
            headers:{ "Content-Type": "application/json" },
            body:JSON.stringify({
                userId,
                qualities:newQualities
            })
        })
    }
    return(
        <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto p-4 ml-[6px] pb-16 ">
            <div className="flex justify-between">
                <h1 className="font-bold text-lg text-black ">Tell us what you value in a person</h1>
                <Link href={"/profile"}>
                    <ChevronLeft/>
                </Link>
            </div>
            <p className="font-normal text-sm text-gray-600">Which qualities speaks to your soul</p>
            <div className="grid grid-cols-3 p-4 gap-3">
                {Qualities.map((item,i)=>{
                    const active = profile.qualities.includes(item.name);
                    return(
                        <div key={i} onClick={()=>ToggleQualities(item.name)} 
                        className={`cursor-pointer flex justify-between rounded-xl p-2 text-center ${active ?"bg-blue-500 text-white" : "bg-gray-200"}`}>
                            {item.name} {item.icon}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}