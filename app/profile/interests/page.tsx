import { getUser } from "@/lib/getUser";
import UploadIntrests from "@/app/components/onboardingComponents/upload-interests";
export default async function InterestsPage() {
  const user = await getUser();

  if (!user) {
    return <div>Please login</div>;
  }

  return (
    <UploadIntrests userId={user.id} />
  );
}
