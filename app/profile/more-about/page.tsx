import { UploadAbout } from "@/app/components/onboardingComponents/upload-about";
import { UploadMoreAbout } from "@/app/components/onboardingComponents/upload-more-about";
import { getUser } from "@/lib/getUser";
export default async function MoreAboutPage() {
  const user = await getUser();

  if (!user) {
    return <div>Please login</div>;
  }

  return (
    <UploadMoreAbout user={user} />
  );
}
