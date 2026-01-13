"use client"

import { ChevronRight } from "lucide-react"
import Link from "next/link"

export function BioComponent({bio}:{bio:string}){

    return(
        <div className="p-4">
            <div className="flex justify-between">
                <h1 className="font-bold text-lg">Bio</h1>
                <Link href={"/profile/bio"}>
                    <ChevronRight/>
                </Link>
            </div>
            <div className="w-full h-24 border-1 rounded-2xl p-3">
                <p className="text-sm text-gray-600">{bio}</p>
            </div>
        </div>
    )
}