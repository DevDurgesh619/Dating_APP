"use client"

import { promptSchema } from "@/app/zod-schema/zodSchema"
import { useOnboardingStore } from "@/app/ZustandStore/store"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function UploadPrompt({userId}:{userId:string}){
    const {setProfile} = useOnboardingStore()
    const [answer,setAnswer] = useState("")
    const [answer1,setAnswer1] = useState("")
    const [answer2,setAnswer2] = useState("")
    async function handleClick(){
         const Prompts = [
        {"question":"Send me a like if",answer},
        {"question":"I am hoping you",answer:answer1},
        {"question":"What if i told you that",answer:answer2}
        ].filter((p)=>p.answer.trim()!="");
        const result = promptSchema.safeParse(Prompts);
        if (!result.success) {
        console.error(result.error.flatten());
        return; 
        }
        const validPrompts = result.data
        setProfile({
         prompts: validPrompts,
        });

        const savePrompts = await fetch("/api/upload-prompt",{
            method:"POST",
            headers:{ "Content-Type": "application/json" },
            body:JSON.stringify({
                userId,
               prompts: validPrompts
            })
        })
    }

    return(
        <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto p-4 ml-[6px] pb-16 ">
            <div className="p-4 flex justify-between">
                <h1 className="font-bold text-lg text-black ">Prompts</h1>
                <Link href={"/profile"}>
                    <ChevronLeft/>
                </Link>
            </div>
            <div className=" p-4 flex flex-col gap-4 ">
                
                <div className="border  rounded-2xl p-2">
                    <h1 className="font-bold">Send me a like if </h1>
                    <input className="w-full mt-2 outline-none" placeholder="Say it how you might say it to a friend..." type="text" value={answer} onChange={(e)=>setAnswer(e.target.value)}></input>
                </div>
                <div className="border rounded-2xl p-2">
                    <h1 className="font-bold">I am hoping you</h1>
                    <input className="w-full mt-2 outline-none" placeholder="Say it how you might say it to a friend..." type="text" value={answer1} onChange={(e)=>setAnswer1(e.target.value)}></input>
                </div>
                <div className="border rounded-2xl p-2">
                    <h1 className="font-bold">What if i told you that </h1>
                    <input className="w-full mt-2 outline-none" placeholder="Say it how you might say it to a friend..." type="text" value={answer2} onChange={(e)=>setAnswer2(e.target.value)}></input>
                </div>
                <button className="border self-center-safe h-12 w-48 bg-black text-white font-bold rounded-2xl hover:bg-gray-800 hover:cursor-pointer" onClick={handleClick}>Save</button>
            </div>
        </div>
    )
}