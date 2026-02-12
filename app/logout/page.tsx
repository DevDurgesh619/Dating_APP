import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import SignUpPage from "../auth/signup/page";
import { LogoutClient } from "./LogoutClient";

export default async function MatchPage(){
      //@ts-ignore
    const session = await auth.api.getSession({ headers: headers() });
    
      if (!session?.user) return <div><SignUpPage/></div>;
    
      const user = await prisma.user.findUnique({
        where: { id: session.user.id }
      });
      return(
        <LogoutClient />
      )
}