import { interestSchema } from "@/app/zod-schema/zodSchema";
import prisma from "@/lib/prisma"
import { error } from "console";
import { NextResponse } from "next/server";

export async function POST(req:Request){
    try{
         const {interests,userId} = await req.json()
        const interestsData = interestSchema.safeParse(interests)
        if(!interestsData.success){
            return NextResponse.json({
                error:interestsData.error.message,
                message:"incorrect intrests"
            })
        }

        const resposne = await prisma.user.update({
            where:{id:userId},
            data:{
                interests:interestsData.data
            }
        })
        return Response.json({ success: true ,resposne});
    }
    catch(e){
        console.error("This is the error: ",e)
        return Response.json({Message:"interest not added"})
    }
}