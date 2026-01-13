// lib/getUser.ts
import { headers } from "next/headers";
import { auth } from "@/lib/auth"; // or better-auth
import prisma from "@/lib/prisma";

export async function getUser() {
   const h = await headers();
        const session = await auth.api.getSession({ headers:h});
        if (!session?.user) {
            return null
      }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  return user;
}
