import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(){
     const session = await auth.api.getSession();



  const email = session?.user.email;

  const user = await prisma.user.findUnique({
    where: { email }
  });
}