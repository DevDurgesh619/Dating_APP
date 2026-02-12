import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import ChatListClient from "./ChatListClient";

export default async function MatchPage(){
      //@ts-ignore
    const session = await auth.api.getSession({ headers: headers() });
    
      if (!session?.user) return <div>You are not logged in.</div>;
    
     
      return(
        <ChatListClient user = {session.user} />
      )
}