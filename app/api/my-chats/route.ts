import prisma from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req:NextRequest){
    try {
        const {searchParams} = new URL(req.url)
        const userId = searchParams.get("user")
        const chats = await prisma.chat.findMany({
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
               },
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
               },
            },
            
           },
           where:{
            OR:[
                {user1Id:String(userId)},
                {user2Id:String(userId)}
            ]
           }
        })
        const chatList = chats.map((chat)=>{
            const otherUser = chat.user1Id === userId ? chat.user2 : chat.user1
            return {
               ...otherUser,
               chatId:chat.id
            }
        })
        return NextResponse.json({users:chatList})
    }catch(e){
        console.log("This the error :",e)
        return NextResponse.json({message:"failed to fetch liked users"})
    }
}