import prisma from "@/lib/prisma";
import { User2 } from "lucide-react";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest) {
    try{
        const {searchParams} = new URL(req.url)
        const chatId = searchParams.get("chatId");
        const userId = searchParams.get("user")
        const MP = await prisma.chat.findFirst({
            where:{id:String(chatId)},
            include:{
                user1:{
                    include:{
                        photos:{
                    select:{
                        url:true
                    },
                    orderBy:{
                        order:'asc'
                    },
                    take:1
                
                },
                    prompts:true
                    }
                },
                 user2:{
                    include:{
                        photos:{
                    select:{
                        url:true
                    },
                    orderBy:{
                        order:'asc'
                    },
                    take:1
                
                },
                    prompts:true
                    }
                },
                messages:true,
            }
        })
        const User = MP?.user1Id  === userId ? MP.user2: MP?.user1
        return  NextResponse.json({
            user:User,
            messages:MP?.messages
        })
     }catch(e){
        console.error("This is the be error: ",e)
        return NextResponse.json({
            message:"incorrect chatId"
        })
     }
}