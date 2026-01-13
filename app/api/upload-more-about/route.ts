import { moreAboutSchema } from "@/app/zod-schema/zodSchema";
import prisma from "@/lib/prisma";
import { success } from "better-auth";
import { NextResponse } from "next/server";
import { z } from "zod";

export async function POST(req:Request){
    try{
        const body = await req.json();
        const apiSchema = moreAboutSchema.extend({
            userId:z.string()
        })
        const result = apiSchema.safeParse(body);
        if(!result.success){
            return NextResponse.json({
                error:result.error.flatten(),
                message:"zod error/ data from fe is not in formate"
            })
        }
        const {userId,...moreAboutData} = result.data
        const response = await prisma.user.update({
            where:{id:String(userId)},
            data:moreAboutData
        })
        return Response.json({success:true,data:response})
    }
    catch(e){
        console.error("This is the error: ",e)
        return Response.json({mesasge:"Invalid bio data"})
    }
}