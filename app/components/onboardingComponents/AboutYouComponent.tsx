"use client"

import { Briefcase, Cake, ChevronRight, HomeIcon, LocationEdit, Mars, School } from "lucide-react"
import Link from "next/link"

export function AboutYouComponent({user}:{user:any}){
    return(
        <div className="p-4">
            <div className="flex justify-between">
                <h1 className="font-bold text-lg">About you</h1>
            </div>
            <div className="flex flex-col gap-3">
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Cake/>
                        <h1 className="text-black font-medium text-md">Age</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.age}</h1>
                        <Link href={"/profile/about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Briefcase/>
                        <h1 className="text-black font-medium text-md">Work</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.work||"Add"}</h1>
                        <Link href={"/profile/about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <School/>
                        <h1 className="text-black font-medium text-md">Education</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.educationLevel||"Add"}</h1>
                        <Link href={"/profile/about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <Mars/>
                        <h1 className="text-black font-medium text-md">Gender</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.gender||"Add"}</h1>
                        <Link href={"/profile/about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <LocationEdit/>
                        <h1 className="text-black font-medium text-md">Location</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.location||"Add"}</h1>
                        <Link href={"/profile/about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
                <div className="flex justify-between ">
                    <div className="flex justify-start gap-4">
                        <HomeIcon/>
                        <h1 className="text-black font-medium text-md">Hometown</h1>
                    </div>
                    <div className="flex justify-end gap-4">
                        <h1 className="text-black font-medium text-sm">{user.hometown||"Add"}</h1>
                        <Link href={"/profile/about"}>
                            <ChevronRight/>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}