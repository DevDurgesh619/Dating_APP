import { bioSchema } from "@/app/zod-schema/zodSchema";
import prisma from "@/lib/prisma";
import { success } from "better-auth";
import { NextResponse } from "next/server";
import {z} from "zod";

export async function POST(req:Request){
    try{
       const {userId,bioData} = await req.json();
       const result = bioSchema.safeParse(bioData)
       if(!result.success){
        return NextResponse.json({
            error:result.error.flatten(),
            message:"invalid data from user"
        })
       }
       const bio = result.data
        const response = await prisma.user.update({
            where:{id:userId},
            data:{bio:bio}
        })
        return Response.json({success:true,data:response})
    }
    catch(e){
        console.error("This is the error: ",e)
        return Response.json({mesasge:"Invalid bio data"})
    }
}