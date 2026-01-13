import UploadQualities from "@/app/components/onboardingComponents/upload-qualities";
import { getUser } from "@/lib/getUser";

export default async function QualityPage(){
    const user = await getUser();
    
      if (!user) {
        return <div>Please login</div>;
      }
    
      return (
        <UploadQualities userId={user.id} />
      );
}