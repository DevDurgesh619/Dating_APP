import { getUser } from "@/lib/getUser";
import UploadPrompt from "@/app/components/onboardingComponents/upload-prompt";
import prisma from "@/lib/prisma";
export default async function PromptPage() {
  const user = await getUser();

  if (!user) {
    return <div>Please login</div>;
  }
  
  return (
    <UploadPrompt userId={user.id} />
  );
}