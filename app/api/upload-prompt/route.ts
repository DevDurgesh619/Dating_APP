import { promptSchema } from "@/app/zod-schema/zodSchema"
import prisma from "@/lib/prisma"
import { success } from "better-auth"
import { NextResponse } from "next/server"

export async function POST(req:Request) {
    try{
        
        const {userId,prompts} = await req.json()
        const result = promptSchema.safeParse(prompts)
        if(!result.success){
            return NextResponse.json({
                error:result.error.flatten(),
                message:"invalid data"
            },{status:400})
        }
        const validPrompt = result.data
        const response=  await prisma.user.update({
                where: { id: userId },
                data: {
                    prompts: {
                    deleteMany: {},
                    create: validPrompt,
                    },
                },
         });

        return Response.json({success:true,data:response})
    }
    catch(e){
        console.log("This is the Error :",e)
        return Response.json({message:"invalid request"})

    }
}