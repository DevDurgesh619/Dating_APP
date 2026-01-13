import { aboutSchema } from "@/app/zod-schema/zodSchema";
import prisma from "@/lib/prisma";
import { success } from "better-auth";
import { NextResponse } from "next/server";
import { z } from "zod/mini";

export async function POST(req:Request){
    try{
        const body = await req.json();

        const apiSchema = aboutSchema.extend({
            userId:z.string()
        })
        const parsed = apiSchema.safeParse(body)
        if(!parsed.success){
            return NextResponse.json(
            { error: parsed.error.flatten() },
            { status: 400 }
            );
        }
        const {userId,...aboutData} = parsed.data
        const response = await prisma.user.update({
            where:{id:userId},
            data:aboutData
        })
        return Response.json({success:true,data:response})
    }
    catch(e){
        console.error("This is the error: ",e)
        return Response.json({mesasge:"Invalid bio data"})
    }
}