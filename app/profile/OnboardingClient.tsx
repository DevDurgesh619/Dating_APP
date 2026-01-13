 // app/profile/OnboardingClient.tsx
"use client";

import Topbar from "../components/onboardingComponents/topbar";
import ProfileComponent, { ProfileModal } from "../components/onboardingComponents/ProfileIcon";
import PhotoUploader from "../components/PhotoUploader";
import IntrestsComponent from "../components/onboardingComponents/IntrestComponent";
import QualitiesComponent from "../components/onboardingComponents/QualitiesComponent";
import PromptComponent from "../components/onboardingComponents/PromptComponent";
import { BioComponent } from "../components/onboardingComponents/BioComponent";
import { AboutYouComponent } from "../components/onboardingComponents/AboutYouComponent";
import { MoreAboutComponent } from "../components/onboardingComponents/MoreAboutComponent";
import { useState } from "react";
import { useUIStore } from "../ZustandStore/store";
import { usePathname } from "next/navigation";
//@ts-ignore
export default function OnboardingClient({ user, photos, prompts,interests ,qualities,bio}) {
    const {isProfileModalOpen,openProfileModal,closeProfileModal}= useUIStore()
    const pathname = usePathname();
    const pageName = pathname.substring(pathname.lastIndexOf('/') + 1);
  return (
    <div>
      {isProfileModalOpen ?
      <ProfileModal model={isProfileModalOpen} onClose={()=>closeProfileModal()}
        user={user} prompts={prompts} Photos={photos}/>:
        <div className="border rounded-2xl bg-gray-300 sm:h-screen sm:w-3xl h-screen w-auto overflow-y-auto ml-[6px] pb-16">
        <Topbar pageName = {pageName}/>
         <div className="p-4">
        <ProfileComponent
          age={user.age ?? 21}
          name={user.name ?? "Durgesh"}
          photo={photos?.[0]?.url ?? "/placeholder.png"}
          onClick={()=>openProfileModal()}
        />
      </div>
        <PhotoUploader initialPhotos={photos} userId={user!.id} />
        <IntrestsComponent interests={interests}/>
        <QualitiesComponent qualities={user?.qualities ?? []} />
        <PromptComponent prompts={prompts} />
        <BioComponent bio={bio}/>
        <AboutYouComponent user={user}/>
        <MoreAboutComponent user={user}/>
        </div>}
    </div>
  );
}
