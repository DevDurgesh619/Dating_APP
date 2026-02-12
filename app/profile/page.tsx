// app/profile/page.tsx
export const dynamic = "force-dynamic";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import OnboardingClient from "./OnboardingClient";
import SignUpPage from "../auth/signup/page";

export default async function OnboardingPage() {
  //@ts-ignore
  const session = await auth.api.getSession({ headers: headers() });

  if (!session?.user) return <div><SignUpPage/></div>;

  const user = await prisma.user.findUnique({
    where: { id: session.user.id }
  });

  const photos = await prisma.photo.findMany({
    where: { userId: session.user.id },
    orderBy: { order: "asc" },
  });

  const prompts = await prisma.prompt.findMany({
    where: { userId: session.user.id },
  });

  return (
    <OnboardingClient
      user={user}
      photos={photos}
      prompts={prompts}
      interests={user?.interests}
      qualities={user?.qualities ?? []}
      bio={user?.bio}
    />
  );
}
