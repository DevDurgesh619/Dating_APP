import prisma from "@/lib/prisma";
import { Gender, LookingFor, Religion } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){
    try{

        const {searchParams} = new URL(req.url)
        const gender = searchParams.get("gender");
        console.log("Gender is ",gender)
        const religionParam = searchParams.get("religion");
        let searchGender ;
        if(gender ==="MALE") {
            searchGender = "FEMALE"
        }else if(gender==="FEMALE"){
            searchGender==="MALE"
        }
        
        const topUsers = await prisma.user.findMany({
            include:{
                photos:true 
            },
            where:{
                gender:searchGender as Gender,
                religion:religionParam as Religion
            },
            take:20
        })
        return NextResponse.json({topUsers},{status:200})
    }catch(e){
        console.error("This is the error :",e)
        return NextResponse.json({
            message:" Request Faild see the error log"
        },{status:500})
    }
    
}