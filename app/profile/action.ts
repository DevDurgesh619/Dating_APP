"use server"

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { headers } from "next/headers";

export async function UpdateOnboarding(data: any) {
  const h = await headers(); // get headers first
  const session = await auth.api.getSession({ headers: h });

  if (!session?.user) return null;

    await prisma.onboarding.upsert({
    where: { userId: session.user.id },
    create: {
      userId: session.user.id,
      ...data
    },
    update: {
      ...data
    }
  });

  return { success: true };
}

