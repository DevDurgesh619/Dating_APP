import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try{
        const {fromUserId,toUserId} = await req.json();
        const like = await prisma.likes.upsert({
            where:{
                fromUserId_toUserId:{fromUserId,toUserId}
            },
            update:{},
            create:{fromUserId,toUserId}
            })
        const reverse_like = await prisma.likes.findUnique({
            where:{
                fromUserId_toUserId:{fromUserId: toUserId,
          toUserId: fromUserId}
            }
        })
        console.log("reverse_like",reverse_like)
        const [user1Id,user2Id] = fromUserId>toUserId ? [fromUserId,toUserId] : [toUserId,fromUserId]
        const alreadyMatched = await prisma.match.findUnique({
            where:{
                user1Id_user2Id:{user1Id,user2Id}
            }
        })
        if(alreadyMatched){
            return NextResponse.json({
                message:"already matched"
            })
        }
         //chrck
        if(reverse_like){
            const [user1Id,user2Id] = fromUserId>toUserId ? [fromUserId,toUserId] : [toUserId,fromUserId]
            await prisma.match.upsert({
                where:{
                    user1Id_user2Id:{user1Id,user2Id}
                },
                update:{},
                create:{user1Id,user2Id}
            })
            console.log("succesfully upserted match")
            return NextResponse.json({ message: "Match created" ,matched:true})
        }
        return NextResponse.json({ message: "Like created"})
    }catch(e){
        console.error("This is the Error: ",e)
        return NextResponse.json({
            message:"failed to send like to the user"
        },{status:500})
    }
}
export async function GET(req:NextRequest){
    try {
        const {searchParams} = new URL(req.url)
        const userId = searchParams.get("user")
        const matches = await prisma.match.findMany({
            where:{
                OR:[
                    {user1Id:String(userId)},
                    {user2Id:String(userId)}
                ]
            }
        })
        const matchedUserIds = matches.map((m:any)=> m.user1Id === userId? m.user2Id :m.user1Id)
        const users = await prisma.likes.findMany({
           include:{
            fromUser:{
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
            }
           },
           where:{
            toUserId:String(userId),
            fromUserId:{
                notIn:matchedUserIds
            }
           }
        })
        const likedUsers = users.map((likedUser)=>likedUser.fromUser)
        return NextResponse.json({users:likedUsers})
    }catch(e){
        console.log("This the error :",e)
        return NextResponse.json({message:"failed to fetch liked users"})
    }
}