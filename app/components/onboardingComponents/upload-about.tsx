"use client"

import { aboutSchema } from "@/app/zod-schema/zodSchema";
import { useOnboardingStore } from "@/app/ZustandStore/store"
import { EducationLevel, Gender } from "@prisma/client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function UploadAbout({user}:{user:any}){
    type FormErrors =Partial<{
            age: string;
            location: string;
            hometown: string;
            work: string;
            educationLevel: string;
            gender: string;
    }>;
        const {basic,setBasic}= useOnboardingStore();
        const [errors,setErrors]= useState<FormErrors>({})
        const router = useRouter()
        async function handleClick(){
            console.log(basic)
            const result = aboutSchema.safeParse(basic)
            console.log("button Clicked",result)
            if(!result.success){
                console.log("error")
                const fieldErrors = result.error.flatten().fieldErrors;
                setErrors({
                    age:fieldErrors.age?.[0],
                    location:fieldErrors.location?.[0],
                    hometown:fieldErrors.hometown?.[0],
                    work:fieldErrors.work?.[0],
                    educationLevel:fieldErrors.educationLevel?.[0],
                    gender:fieldErrors.gender?.[0]
                })
                return
            }
            const data = result.data
            console.log(data)
            const payload = {
            ...data, 
            userId:user.id,        
            };
            const saveAbout = await fetch("/api/upload-about",{
                method:"POST",
                headers:{ "Content-Type": "application/json" },
                body:JSON.stringify(payload)
            })
            router.push("/profile")
        }
    return(
        <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto p-4 ml-[6px] pb-16 ">
           <div className="p-2">
             <div className="flex justify-between">
                <h1 className="font-bold text-lg">About you</h1>
                <Link href={"/profile"}>
                    <ChevronRight/>
                </Link>
            </div>
            <div className="flex flex-col ">
                 <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Age
                    </p>

                    {/* Input */}
                    <input
                    type="number"
                    placeholder="What's your age?"
                    value={basic.age ?? ""}
                    onChange={(e) =>
                        setBasic({
                        age: Number(e.target.value),
                        })
                    }
                    className="
                        w-48
                        px-4 py-2.5
                        rounded-2xl
                        border border-gray-300
                        bg-white
                        text-gray-900
                        placeholder-gray-400
                        shadow-sm
                        outline-none
                        transition-all
                        duration-200

                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                        focus:shadow-md

                        hover:border-gray-400
                        text-right
                    "
                    />
                    
                </div>
                <div className="flex items-center justify-between p-2">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Work
                    </p>

                    {/* Input */}
                    <input
                    type="text"
                    placeholder="What's your work?"
                    value={basic.work ?? ""}
                    onChange={(e) =>
                        setBasic({
                        work:(e.target.value),
                        })
                    }
                    className="
                        w-48
                        px-4 py-2.5
                        rounded-2xl
                        border border-gray-300
                        bg-white
                        text-gray-900
                        placeholder-gray-400
                        shadow-sm
                        outline-none
                        transition-all
                        duration-200

                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                        focus:shadow-md

                        hover:border-gray-400
                        text-right
                    "
                    />
                    
                </div>
                 <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Education Level
                    </p>

                    <select
                        value={basic.educationLevel ?? ""}
                        onChange={(e) =>
                            setBasic({
                            educationLevel: e.target.value as EducationLevel,
                            })
                        }
                        className="
                            w-48
                        px-4 py-2.5
                        rounded-2xl
                        border border-gray-300
                        bg-white
                        text-gray-900
                        placeholder-gray-400
                        shadow-sm
                        outline-none
                        transition-all
                        duration-200

                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                        focus:shadow-md

                        hover:border-gray-400
                        text-right
                        "
                        >
                        <option value="" disabled>
                            Select education level
                        </option>

                        {Object.values(EducationLevel).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Gender
                    </p>

                    <select
                        value={basic.gender ?? ""}
                        onChange={(e) =>
                            setBasic({
                            gender:e.target.value as Gender,
                            })
                        }
                        className="
                            w-48
                        px-4 py-2.5
                        rounded-2xl
                        border border-gray-300
                        bg-white
                        text-gray-900
                        placeholder-gray-400
                        shadow-sm
                        outline-none
                        transition-all
                        duration-200

                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                        focus:shadow-md

                        hover:border-gray-400
                        text-right
                        "
                        >
                        <option value="" disabled>
                            Select gender 
                        </option>

                        {Object.values(Gender).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Location
                    </p>

                    {/* Input */}
                    <input
                    type="text"
                    placeholder="What's your location?"
                    value={basic.location ?? ""}
                    onChange={(e) =>
                        setBasic({
                        location:(e.target.value),
                        })
                    }
                    className="
                        w-48
                        px-4 py-2.5
                        rounded-2xl
                        border border-gray-300
                        bg-white
                        text-gray-900
                        placeholder-gray-400
                        shadow-sm
                        outline-none
                        transition-all
                        duration-200

                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                        focus:shadow-md

                        hover:border-gray-400
                        text-right
                    "
                    />
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Hometown
                    </p>

                    {/* Input */}
                    <input
                    type="text"
                    placeholder="What's your hometown?"
                    value={basic.hometown ?? ""}
                    onChange={(e) =>
                        setBasic({
                        hometown:(e.target.value),
                        })
                    }
                    className="
                        w-48
                        px-4 py-2.5
                        rounded-2xl
                        border border-gray-300
                        bg-white
                        text-gray-900
                        placeholder-gray-400
                        shadow-sm
                        outline-none
                        transition-all
                        duration-200

                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-100
                        focus:shadow-md

                        hover:border-gray-400
                        text-right
                    "
                    />
                    
                </div>
                <div className="flex justify-center mt-5">
                    <button className="w-36 h-8 rounded-xl bg-black text-white hover:bg-gray-700 hover:cursor-pointer"
                        onClick={handleClick}>
                        Save
                    </button>
                </div>
            </div>
            </div>

        </div>
    )
}