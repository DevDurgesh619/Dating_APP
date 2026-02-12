import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import PeopleClient from "./PeopleClient";
import SignUpPage from "../auth/signup/page";

export default async function PeoplePage(){
      //@ts-ignore
    const session = await auth.api.getSession({ headers: headers() });
    
      if (!session?.user) return <div><SignUpPage/></div>;
    const activeUser = session.user
    const likedUsers = await prisma.likes.findMany({
        where:{
            fromUserId:activeUser.id
        },
        select:{
            toUserId:true
        }
    })
    const rejectedUsers = await prisma.reject.findMany({
        where:{
            RejectFromId:activeUser.id
        },
        select:{
            RejectToId:true
        }
    })
    const excludeUsers = [
        activeUser.id,
        ...likedUsers.map((u)=>u.toUserId),
        ...rejectedUsers.map((u)=>u.RejectToId)
    ]
      const users = await prisma.user.findMany({
       include:{
        photos:true,
        prompts:true
       },
       where:{
        id: {
            notIn:excludeUsers
        }
       },
       orderBy:{
        createdAt:"desc"
       },
       take:20,
      });
      return(
        <PeopleClient users = {users} activeUser = {activeUser}/>
      )
}