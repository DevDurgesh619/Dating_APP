import Image from "next/image";
import Sidebar from "./components/sidebar";
import Dashboard from "./dashboard/page";
import Membership from "./components/membership";
import Main from "./components/main";
import OnboardingPage from "./profile/page";
import Topbar from "./components/onboardingComponents/topbar";
import UploadPhoto from "./components/onboardingComponents/uploadPhoto";
import PhotoFrame from "./components/photoContainer";
import PromptComponent from "./components/onboardingComponents/PromptComponent";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import SignUpPage from "./auth/signup/page";

export default async function Home() {
    const h = await headers();
    const session = await auth.api.getSession({ headers:h});
  
    if (!session?.user) {
      return   <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto pb-16 ">
           <SignUpPage/>
        </div>;
    }
  return (
      
        <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto pb-16 ">
            Home Page
        </div>
  )
}
