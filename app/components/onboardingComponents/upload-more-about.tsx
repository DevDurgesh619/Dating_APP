"use client"

import { moreAboutSchema } from "@/app/zod-schema/zodSchema";
import { useOnboardingStore } from "@/app/ZustandStore/store"
import { LookingFor, Gender, Religion, ExerciseLevel, Drinking, Smoking, StarSign } from "@prisma/client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
export function UploadMoreAbout({user}:{user:any}){
    console.log(user.id)
    type ErrorType ={
        height:string | undefined,
    }
        const {about,setAbout}= useOnboardingStore();
        const [errors,setErrors] = useState <ErrorType>({
            height:"",
        })
        const router = useRouter()
        async function handleClick(){
            const result = moreAboutSchema.safeParse(about);
            if(!result.success){
                const fieldError = result.error.flatten().fieldErrors;
                setErrors({
                    height:fieldError.height?.[0],
                })
            }
            setErrors({
                height:"",
            })
            const moreAboutData = result.data
            const payload = {
                ...moreAboutData,
                userId:user.id as string
            }
            const saveAbout = await fetch("/api/upload-more-about",{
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
                <h1 className="font-bold text-lg">More about you</h1>
                <Link href={"/profile"}>
                    <ChevronRight/>
                </Link>
            </div>
            <div className="flex flex-col ">
                 <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    height
                    </p>

                    {/* Input */}
                    <input
                    type="number"
                    placeholder="What's your height?"
                    value={about.height ?? ""}
                    onChange={(e) =>
                        setAbout({
                        height: Number(e.target.value),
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
                    Looking for
                    </p>

                    <select
                        value={about.lookingFor ?? ""}
                        onChange={(e) =>
                            setAbout({
                            lookingFor: e.target.value as LookingFor,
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
                            Select Looking for
                        </option>

                        {Object.values(LookingFor).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Religion
                    </p>

                    <select
                        value={about.religion ?? ""}
                        onChange={(e) =>
                            setAbout({
                            religion:e.target.value as Religion,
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
                            Select religion 
                        </option>

                        {Object.values(Religion).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Languages
                    </p>

                    {/* Input */}
                    <input
                    type="text"
                    placeholder="What's your languages?"
                    value={about.languages ?? ""}
                    onChange={(e) =>
                        setAbout({
                        languages:[(e.target.value)],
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
                    Exercise
                    </p>

                    <select
                        value={about.exercise ?? ""}
                        onChange={(e) =>
                            setAbout({
                            exercise:e.target.value as ExerciseLevel,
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
                            Select exercise 
                        </option>

                        {Object.values(ExerciseLevel).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Drinking
                    </p>

                    <select
                        value={about.drinking ?? ""}
                        onChange={(e) =>
                            setAbout({
                            drinking:e.target.value as Drinking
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
                            Select drinking 
                        </option>

                        {Object.values(Drinking).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Smoking
                    </p>

                    <select
                        value={about.smoking ?? ""}
                        onChange={(e) =>
                            setAbout({
                            smoking:e.target.value as Smoking,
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
                            Select exercise 
                        </option>

                        {Object.values(Smoking).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
                </div>
                <div className="flex items-center justify-between p-2 ">
                    {/* Label */}
                    <p className="text-gray-800 font-medium text-lg whitespace-nowrap">
                    Star sign
                    </p>

                    <select
                        value={about.starSign ?? ""}
                        onChange={(e) =>
                            setAbout({
                            starSign:e.target.value as StarSign,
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
                            Select star sign 
                        </option>

                        {Object.values(StarSign).map((level) => (
                            <option key={level} value={level}>
                            {level.replace("_", " ")}
                            </option>
                        ))}
                    </select>
                    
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