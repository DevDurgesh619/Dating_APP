"use client";
import { Interests } from "@/app/components/items";
import { interestSchema } from "@/app/zod-schema/zodSchema";
import { useOnboardingStore } from "@/app/ZustandStore/store"; 
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
export default function UploadIntrests({ userId }: { userId: string }){
    const {profile,setProfile} = useOnboardingStore();
    async function ToggleInterests(name:string){
         const result = interestSchema.safeParse(profile.interests)
         if(!result.success){
            return
         }
         const interests = result.data
        const exists =interests.includes(name)
        if (!exists && interests.length >= 3) {
        return
        };
        const nextInterests = exists
      ? interests.filter((i) => i !== name)
      : [...interests, name];
        setProfile({
            interests:nextInterests
        })
        const saveIntrest= await fetch("/api/upload-intrests",{
            method:"POST",
            headers:{ "Content-Type": "application/json" },
            body:JSON.stringify({
                userId,
                interests:nextInterests,
            })
        })
    }
    return(
        <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto p-4 ml-[6px] pb-16 ">
             <div className="flex justify-between">
                <h1 className="font-bold text-lg text-black ">Intrests</h1>
                <Link href={"/profile"}>
                     <ChevronLeft/>
                </Link>
            </div>
            <h1 className="font-normal text-sm text-gray-600">Get specific about the thing you love</h1>
            <div className="grid grid-cols-3 gap-3 p-4">
        {Interests.map((item, i) => {
          const active = profile.interests.includes(item.name);

          return (
            <div
              key={i}
              onClick={() => ToggleInterests(item.name)}
              className={`cursor-pointer flex justify-between rounded-xl p-2 text-center
                ${active ? "bg-blue-500 text-white" : "bg-gray-200"}
              `}
            >
              {item.name} {item.plus}
            </div>
          );
        })}
      </div>
        </div>
    )

}