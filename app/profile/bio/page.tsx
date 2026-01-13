import { UploadBio } from "@/app/components/onboardingComponents/upload-bio";
import { getUser } from "@/lib/getUser";
export default async function BioPage() {
  const user = await getUser();

  if (!user) {
    return <div>Please login</div>;
  }

  return (
    <UploadBio userId={user.id} />
  );
}
