import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try {
        const {RejectFromId,RejectToId} = await req.json()
        const findLikedEntry = await prisma.likes.findUnique({
            where:{
                fromUserId_toUserId:{fromUserId:RejectToId,toUserId:RejectFromId}
            }
        })
        if(findLikedEntry){
            await prisma.likes.deleteMany({
               where:{
                AND:[
                    {toUserId:RejectFromId},
                    {fromUserId:RejectToId}
                ]
               }
            })
             await prisma.reject.create({
            data:{
                RejectFromId,
                RejectToId
            }
        })
              return NextResponse.json({
            message:"like entry deleted and reject"
        })
        }else{
            await prisma.reject.create({
            data:{
                RejectFromId,
                RejectToId
            }
        })
        return NextResponse.json({
            message:"user send in reject model"
        })
        }
    }catch(e){
        console.error("This is the error, ",e)
        return NextResponse.json({
            message:" user not send to reject model"
        })
    }
}