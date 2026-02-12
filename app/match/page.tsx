import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import MatchClient from "./MatchClient";
import SignUpPage from "../auth/signup/page";

export default async function MatchPage(){
      //@ts-ignore
    const session = await auth.api.getSession({ headers: headers() });
    
      if (!session?.user) return <div><SignUpPage/></div>;
    
      const user = await prisma.user.findUnique({
        where: { id: session.user.id }
      });
      return(
        <MatchClient user = {user} />
      )
}