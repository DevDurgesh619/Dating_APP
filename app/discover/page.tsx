import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import  DiscoverClient  from "./DiscoverClient";

export default async function Discover(){
      //@ts-ignore
    const session = await auth.api.getSession({ headers: headers() });
    
      if (!session?.user) return <div>You are not logged in.</div>;
    
      const user = await prisma.user.findUnique({
        where: { id: session.user.id }
      });
      return(
        <DiscoverClient user = {user} />
      )
}