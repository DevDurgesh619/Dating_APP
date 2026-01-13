"use client"

import { BicepsFlexed, Briefcase, Cake, ChevronRight, Cigarette, HomeIcon, Languages, LocationEdit, Mars, Ruler, School, Search, Smile, Star, Wine } from "lucide-react"
import Link from "next/link"

export function MoreAboutComponent({user}:{user:any}){
    return(
        <div className="p-4">
            <div className="flex justify-between">
                <h1 className="font-bold text-lg">More about you</h1>
            </div>
            <p className="text-sm text-gray-600">Cover the things most people are curious about.</p>
            <div className="flex flex-col gap-3">
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Ruler/>
                        <h1 className="text-black font-medium text-md">Height</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.height}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <BicepsFlexed/>
                        <h1 className="text-black font-medium text-md">Exercise</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.exercise||"Add"}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Wine/>
                        <h1 className="text-black font-medium text-md">Drinking</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.drinking||"Add"}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Cigarette/>
                        <h1 className="text-black font-medium text-md">Smoking</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.smoking||"Add"}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Search/>
                        <h1 className="text-black font-medium text-md">Looking for</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.lookingFor||"Add"}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Smile/>
                        <h1 className="text-black font-medium text-md">Religion</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.religion||"Add"}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Star/>
                        <h1 className="text-black font-medium text-md">Star sign</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.starSign||"Add"}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Languages/>
                        <h1 className="text-black font-medium text-md">Languages</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{`${user.languages} `||"Add"}</h1>
                        <Link href={"/profile/more-about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}