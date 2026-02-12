import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";
import  DiscoverClient  from "./DiscoverClient";
import SignUpPage from "../auth/signup/page";

export default async function Discover(){
      //@ts-ignore
    const session = await auth.api.getSession({ headers: headers() });
    
      if (!session?.user) return <div><SignUpPage/></div>;
      return(
        <DiscoverClient userId = {session.user.id} />
      )
}