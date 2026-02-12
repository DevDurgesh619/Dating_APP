import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(){
     const session = await auth.api.getSession();



  const email = session?.user.email;

  const user = await prisma.user.findUnique({
    where: { email }
  });
}
export async function POST(req:NextRequest){
 try{
    const {userId} = await req.json()
    const user = await prisma.user.findUnique({
      where: { id:userId }
    });
    return NextResponse.json({user})
 }catch(e){
  console.error("This is the error from be ,",e)
 }
}