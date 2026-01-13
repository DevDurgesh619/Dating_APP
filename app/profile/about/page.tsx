import { UploadAbout } from "@/app/components/onboardingComponents/upload-about";
import { getUser } from "@/lib/getUser";
export default async function AboutPage() {
  const user = await getUser();

  if (!user) {
    return <div>Please login</div>;
  }

  return (
    <UploadAbout user={user} />
  );
}
